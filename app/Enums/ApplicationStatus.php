<?php

namespace App\Enums;

use Filament\Support\Contracts\HasColor;
use Filament\Support\Contracts\HasLabel;

enum ApplicationStatus: string implements HasLabel, HasColor
{
    case Draft = 'draft';
    case Sent = 'sent';
    case Interview = 'interview';
    case Offer = 'offer';
    case Rejected = 'rejected';

    public function getLabel(): string
    {
        return match ($this) {
            self::Draft => 'Bozza',
            self::Sent => 'Inviata',
            self::Interview => 'Colloquio',
            self::Offer => 'Offerta',
            self::Rejected => 'Rifiutata',
        };
    }

    public function getColor(): string
    {
        return match ($this) {
            self::Draft => 'gray',
            self::Sent => 'info',
            self::Interview => 'warning',
            self::Offer => 'success',
            self::Rejected => 'danger',
        };
    }
}
