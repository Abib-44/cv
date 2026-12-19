<?php

namespace App\Filament\Resources\Cvs\Schemas;

use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Schema;

class CvInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextEntry::make('title'),
                TextEntry::make('sector.name')
                    ->label('Sector')
                    ->placeholder('-'),
                TextEntry::make('jobApplication.id')
                    ->label('Job application')
                    ->placeholder('-'),
                TextEntry::make('lang'),
                TextEntry::make('data')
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
