<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class JobPosting extends Model
{
    protected $fillable = [
        'sector_id',
        'company',
        'role',
        'url',
        'body',
        'captured_at',
    ];

    protected function casts(): array
    {
        return ['captured_at' => 'date'];
    }

    public function sector(): BelongsTo
    {
        return $this->belongsTo(Sector::class);
    }

    public function cvs(): BelongsToMany
    {
        return $this->belongsToMany(Cv::class)
            ->withPivot(['status', 'sent_at'])
            ->withTimestamps();
    }
}
