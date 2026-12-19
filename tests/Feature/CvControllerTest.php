<?php

namespace Tests\Feature;

use App\Models\Cv;
use App\Models\User;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class CvControllerTest extends TestCase
{
    use LazilyRefreshDatabase;

    public function test_authenticated_user_saves_pdf_and_photo_to_minio(): void
    {
        Storage::fake('minio');
        $user = User::factory()->create();

        $response = $this->actingAs($user)
            ->withHeader('Accept', 'application/json')
            ->post(route('cvs.store'), [
                'title' => 'CV test',
                'lang' => 'it',
                'data' => json_encode(['category' => 'design', 'avatarUrl' => '']),
                'pdf' => UploadedFile::fake()->createWithContent('cv.pdf', "%PDF-1.4\n%%EOF"),
                'photo' => UploadedFile::fake()->image('photo.png'),
            ]);

        $response->assertOk()->assertJsonStructure(['id', 'pdf_url', 'photo_url', 'warning']);

        $cv = Cv::findOrFail($response->json('id'));
        $this->assertModelExists($cv);
        Storage::disk('minio')->assertExists($cv->pdf_path);
        Storage::disk('minio')->assertExists($cv->photo_path);
        $this->assertSame('/cvs/'.$cv->id.'/photo', json_decode($cv->data, true)['avatarUrl']);
        $this->assertStringNotContainsString('data:image', $cv->data);
    }

    public function test_save_requires_a_pdf_and_does_not_create_a_cv_without_it(): void
    {
        Storage::fake('minio');
        $user = User::factory()->create();

        $response = $this->actingAs($user)
            ->withHeader('Accept', 'application/json')
            ->post(route('cvs.store'), [
                'title' => 'CV test',
                'lang' => 'it',
                'data' => json_encode(['category' => 'design']),
            ]);

        $response->assertUnprocessable()
            ->assertJsonPath('errors.pdf.0', 'The pdf field is required.');
        $this->assertDatabaseCount('cvs', 0);
    }

    public function test_save_rejects_a_non_image_photo(): void
    {
        Storage::fake('minio');
        $user = User::factory()->create();

        $response = $this->actingAs($user)
            ->withHeader('Accept', 'application/json')
            ->post(route('cvs.store'), [
                'title' => 'CV test',
                'lang' => 'it',
                'data' => json_encode(['category' => 'design']),
                'pdf' => UploadedFile::fake()->createWithContent('cv.pdf', "%PDF-1.4\n%%EOF"),
                'photo' => UploadedFile::fake()->createWithContent('photo.txt', 'not an image'),
            ]);

        $response->assertUnprocessable()
            ->assertJsonPath('errors.photo.0', 'The photo field must be an image.');
        $this->assertDatabaseCount('cvs', 0);
    }

    public function test_updating_a_cv_replaces_its_pdf_and_preserves_its_photo(): void
    {
        Storage::fake('minio');
        $user = User::factory()->create();
        $cv = Cv::create([
            'title' => 'Old CV',
            'lang' => 'fr',
            'data' => '{}',
            'pdf_path' => 'cvs/1/pdfs/old.pdf',
            'photo_path' => 'cvs/1/photos/photo.jpg',
        ]);
        $cv->data = json_encode(['avatarUrl' => '/cvs/'.$cv->id.'/photo']);
        $cv->save();
        Storage::disk('minio')->put($cv->pdf_path, '%PDF-old');
        Storage::disk('minio')->put($cv->photo_path, 'photo');

        $response = $this->actingAs($user)
            ->withHeader('Accept', 'application/json')
            ->post(route('cvs.store'), [
                'id' => $cv->id,
                'title' => 'Updated CV',
                'lang' => 'fr',
                'data' => json_encode(['avatarUrl' => '/cvs/'.$cv->id.'/photo']),
                'pdf' => UploadedFile::fake()->createWithContent('cv.pdf', "%PDF-1.4\n%%EOF"),
            ]);

        $response->assertOk();
        $cv->refresh();
        Storage::disk('minio')->assertMissing('cvs/1/pdfs/old.pdf');
        Storage::disk('minio')->assertExists($cv->pdf_path);
        Storage::disk('minio')->assertExists($cv->photo_path);
        $this->assertSame('Updated CV', $cv->title);
    }

    public function test_guest_cannot_read_a_private_cv_pdf(): void
    {
        Storage::fake('minio');
        $cv = Cv::create([
            'title' => 'Private CV',
            'lang' => 'fr',
            'data' => '{}',
            'pdf_path' => 'cvs/private.pdf',
        ]);
        Storage::disk('minio')->put($cv->pdf_path, '%PDF-1.4');

        $response = $this->get(route('cvs.pdf', $cv));

        $response->assertRedirect(route('filament.admin.auth.login'));
    }

    public function test_authenticated_user_can_preview_a_private_cv_pdf(): void
    {
        Storage::fake('minio');
        $cv = Cv::create([
            'title' => 'Private CV',
            'lang' => 'fr',
            'data' => '{}',
            'pdf_path' => 'cvs/private.pdf',
        ]);
        $pdf = "%PDF-1.4\n%%EOF";
        Storage::disk('minio')->put($cv->pdf_path, $pdf);

        $response = $this->actingAs(User::factory()->create())
            ->get(route('cvs.pdf', $cv));

        $response->assertOk()
            ->assertHeader('Content-Type', 'application/pdf')
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertStreamedContent($pdf);
    }

    public function test_authenticated_user_can_load_a_private_cv_photo(): void
    {
        Storage::fake('minio');
        $photo = UploadedFile::fake()->image('photo.png');
        $photoContents = file_get_contents($photo->getPathname());
        $cv = Cv::create([
            'title' => 'CV with photo',
            'lang' => 'fr',
            'data' => '{}',
            'photo_path' => 'cvs/photo.png',
        ]);
        Storage::disk('minio')->put($cv->photo_path, $photoContents);

        $response = $this->actingAs(User::factory()->create())
            ->get(route('cvs.photo', $cv));

        $response->assertOk()
            ->assertHeader('Content-Type', 'image/png')
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertStreamedContent($photoContents);
    }
}
