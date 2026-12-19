<?php

namespace App\Filament\Resources\JobApplications\Schemas;

use App\Enums\ApplicationStatus;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

class JobApplicationForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Select::make('sector_id')
                    ->relationship('sector', 'name')
                    ->searchable()
                    ->preload()
                    ->createOptionForm([
                        TextInput::make('name')
                            ->required()
                            ->unique('sectors', 'name'),
                    ]),
                TextInput::make('company')
                    ->required(),
                TextInput::make('role')
                    ->required(),
                Select::make('status')
                    ->options(ApplicationStatus::class)
                    ->default(ApplicationStatus::Draft)
                    ->required(),
                DatePicker::make('applied_at'),
                TextInput::make('offer_url')
                    ->url(),
                Textarea::make('notes')
                    ->columnSpanFull(),
            ]);
    }
}
