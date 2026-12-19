<?php

namespace App\Http\Controllers;

use App\Models\Cv;
use App\Models\Sector;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use League\Flysystem\UnableToDeleteFile;
use RuntimeException;
use Symfony\Component\HttpFoundation\StreamedResponse;

class CvController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'id' => ['nullable', 'integer', 'exists:cvs,id'],
            'title' => ['required', 'string', 'max:255'],
            'lang' => ['required', 'in:fr,en,it'],
            'data' => ['required', 'json', 'max:5120'],
            'pdf' => ['required', 'file', 'mimes:pdf', 'extensions:pdf', 'max:20480'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'extensions:jpg,jpeg,png,webp', 'max:5120'],
        ]);

        $decoded = json_decode($validated['data'], true, 512, JSON_THROW_ON_ERROR);

        if (! is_array($decoded)) {
            throw ValidationException::withMessages([
                'data' => 'The CV data must be a JSON object.',
            ]);
        }

        $avatarUrl = $decoded['avatarUrl'] ?? '';

        if (! is_string($avatarUrl)) {
            throw ValidationException::withMessages([
                'data' => 'The CV photo URL must be a string.',
            ]);
        }

        $category = $decoded['category'] ?? null;
        $slug = is_string($category) ? Str::slug($category) : '';

        $cv = isset($validated['id']) ? Cv::findOrFail($validated['id']) : null;
        $oldPdfPath = $cv?->pdf_path;
        $oldPhotoPath = $cv?->photo_path;
        $avatarUrl = trim($avatarUrl);
        $preservePhoto = $oldPhotoPath !== null
            && $avatarUrl === route('cvs.photo', $cv, false);

        if (! $request->hasFile('photo') && $avatarUrl !== '' && ! $preservePhoto) {
            throw ValidationException::withMessages([
                'photo' => 'Upload the photo again before saving it to MinIO.',
            ]);
        }

        $pdfFile = $request->file('pdf');

        if (! $pdfFile instanceof UploadedFile) {
            throw new RuntimeException('The validated CV PDF upload is missing.');
        }

        $directory = 'cvs/'.($cv?->getKey() ?? Str::uuid());
        $pdfPath = $directory.'/pdfs/'.Str::uuid().'.pdf';
        $photoFile = $request->file('photo');
        $photoPath = $preservePhoto ? $oldPhotoPath : null;
        $newPaths = [$pdfPath];

        if ($photoFile instanceof UploadedFile) {
            $photoPath = $directory.'/photos/'.Str::uuid().'.'.($photoFile->guessExtension() ?: 'jpg');
            $newPaths[] = $photoPath;
        }

        $persisted = false;

        try {
            if (! $pdfFile->storeAs(dirname($pdfPath), basename($pdfPath), 'minio')) {
                throw new RuntimeException('The CV PDF could not be stored in MinIO.');
            }

            if ($photoFile instanceof UploadedFile
                && ! $photoFile->storeAs(dirname($photoPath), basename($photoPath), 'minio')) {
                throw new RuntimeException('The CV photo could not be stored in MinIO.');
            }

            $cv = DB::transaction(function () use ($cv, $validated, $decoded, $slug, $category, $pdfPath, $photoPath): Cv {
                $sector = $slug !== ''
                    ? Sector::firstOrCreate(['slug' => $slug], ['name' => $category])
                    : null;

                $cv ??= new Cv;
                $cv->fill([
                    'title' => $validated['title'],
                    'lang' => $validated['lang'],
                    'sector_id' => $sector?->id,
                    'pdf_path' => $pdfPath,
                    'photo_path' => $photoPath,
                    'data' => json_encode(
                        array_merge($decoded, ['avatarUrl' => '']),
                        JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE,
                    ),
                ]);
                $cv->save();

                $decoded['avatarUrl'] = $photoPath ? route('cvs.photo', $cv, false) : '';
                $cv->data = json_encode(
                    $decoded,
                    JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE,
                );
                $cv->save();

                return $cv;
            });

            $persisted = true;
        } finally {
            if (! $persisted) {
                try {
                    if (! Storage::disk('minio')->delete($newPaths)) {
                        report(new RuntimeException('Temporary CV files could not be removed from MinIO.'));
                    }
                } catch (UnableToDeleteFile $exception) {
                    report($exception);
                }
            }
        }

        $obsoletePaths = array_values(array_diff(
            array_filter([$oldPdfPath, $oldPhotoPath]),
            array_filter([$cv->pdf_path, $cv->photo_path]),
        ));
        $warning = null;

        if ($obsoletePaths !== []) {
            try {
                if (! Storage::disk('minio')->delete($obsoletePaths)) {
                    $warning = 'The CV was saved, but an older file could not be removed from MinIO.';
                }
            } catch (UnableToDeleteFile $exception) {
                report($exception);
                $warning = 'The CV was saved, but an older file could not be removed from MinIO.';
            }
        }

        return response()->json([
            'id' => $cv->id,
            'pdf_url' => route('cvs.pdf', $cv),
            'photo_url' => $cv->photo_path ? route('cvs.photo', $cv) : null,
            'warning' => $warning,
        ]);
    }

    public function pdf(Cv $cv): StreamedResponse
    {
        abort_unless($cv->pdf_path && Storage::disk('minio')->exists($cv->pdf_path), 404);

        return Storage::disk('minio')->response(
            $cv->pdf_path,
            basename($cv->pdf_path),
            [
                'Cache-Control' => 'private, no-store',
                'Content-Type' => 'application/pdf',
                'X-Content-Type-Options' => 'nosniff',
            ],
            'inline',
        );
    }

    public function photo(Cv $cv): StreamedResponse
    {
        abort_unless($cv->photo_path && Storage::disk('minio')->exists($cv->photo_path), 404);

        return Storage::disk('minio')->response(
            $cv->photo_path,
            basename($cv->photo_path),
            [
                'Cache-Control' => 'private, no-store',
                'Content-Type' => Storage::disk('minio')->mimeType($cv->photo_path) ?: 'application/octet-stream',
                'X-Content-Type-Options' => 'nosniff',
            ],
            'inline',
        );
    }
}
