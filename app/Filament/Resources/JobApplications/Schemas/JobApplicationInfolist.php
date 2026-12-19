<?php

namespace App\Filament\Resources\JobApplications\Schemas;

use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Schema;

class JobApplicationInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextEntry::make('sector.name')
                    ->label('Sector')
                    ->placeholder('-'),
                TextEntry::make('company'),
                TextEntry::make('role'),
                TextEntry::make('status'),
                TextEntry::make('applied_at')
                    ->date()
                    ->placeholder('-'),
                TextEntry::make('offer_url')
                    ->placeholder('-'),
                TextEntry::make('notes')
                    ->placeholder('-')
                    ->columnSpanFull(),
                TextEntry::make('created_at')
                    ->dateTime()
                    ->placeholder('-'),
                TextEntry::make('updated_at')
                    ->dateTime()
                    ->placeholder('-'),
            ]);
    }
}
