<?php

namespace Tests\Feature;

use App\Models\User;
use Tests\TestCase;

class CvStudioAccessTest extends TestCase
{
    public function test_guest_is_redirected_to_filament_login(): void
    {
        $response = $this->get('/');

        $response->assertRedirect(route('filament.admin.auth.login'));
    }

    public function test_authenticated_user_is_redirected_to_filament_cv_editor(): void
    {
        $this->actingAs(User::factory()->make());

        $response = $this->get('/');

        $response->assertRedirect(route('filament.admin.pages.cv-editor'));
    }

    public function test_authenticated_user_can_load_the_embedded_cv_studio(): void
    {
        $this->actingAs(User::factory()->make());
        $this->withoutVite();

        $response = $this->get('/cv-studio');

        $response->assertOk();
    }
}
