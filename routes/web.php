<?php

use App\Http\Controllers\CvController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/admin/cv-editor')->middleware('auth');

Route::view('/cv-studio', 'cv-studio')->middleware('auth')->name('cv-studio');

Route::middleware('auth')->group(function (): void {
    Route::post('/cvs', [CvController::class, 'store'])->name('cvs.store');
    Route::get('/cvs/{cv}/pdf', [CvController::class, 'pdf'])->name('cvs.pdf');
    Route::get('/cvs/{cv}/photo', [CvController::class, 'photo'])->name('cvs.photo');
});
