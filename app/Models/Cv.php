<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Facades\Storage;
use RuntimeException;

class Cv extends Model
{
    protected $fillable = [
        'title',
        'sector_id',
        'job_application_id',
        'lang',
        'data',
        'letter_data',
        'pdf_path',
        'photo_path',
    ];

    protected static function booted(): void
    {
        static::deleting(function (Cv $cv): void {
            $paths = array_values(array_filter([$cv->pdf_path, $cv->photo_path]));

            if ($paths !== [] && ! Storage::disk('minio')->delete($paths)) {
                throw new RuntimeException('CV files could not be removed from MinIO.');
            }
        });
    }

    public function sector(): BelongsTo
    {
        return $this->belongsTo(Sector::class);
    }

    public function jobApplication(): BelongsTo
    {
        return $this->belongsTo(JobApplication::class);
    }

    public function jobPostings(): BelongsToMany
    {
        return $this->belongsToMany(JobPosting::class)
            ->withPivot(['status', 'sent_at'])
            ->withTimestamps();
    }
}
