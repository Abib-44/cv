<?php

namespace App\Models;

use App\Enums\ApplicationStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class JobApplication extends Model
{
    protected $fillable = [
        'sector_id',
        'company',
        'role',
        'status',
        'applied_at',
        'offer_url',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'applied_at' => 'date',
            'status' => ApplicationStatus::class,
        ];
    }

    public function sector(): BelongsTo
    {
        return $this->belongsTo(Sector::class);
    }
}
