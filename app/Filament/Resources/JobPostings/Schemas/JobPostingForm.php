<?php

namespace App\Filament\Resources\JobPostings\Schemas;

use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

class JobPostingForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Select::make('sector_id')
                    ->relationship('sector', 'name'),
                TextInput::make('company')
                    ->required(),
                TextInput::make('role')
                    ->required(),
                TextInput::make('url')
                    ->url(),
                Textarea::make('body')
                    ->required()
                    ->columnSpanFull(),
                DatePicker::make('captured_at'),
            ]);
    }
}
