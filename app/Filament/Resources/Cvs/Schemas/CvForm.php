<?php

namespace App\Filament\Resources\Cvs\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class CvForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('title')
                    ->required(),
                FileUpload::make('pdf_path')
                    ->label('CV PDF')
                    ->disk('minio')
                    ->directory('cvs/pdfs')
                    ->acceptedFileTypes(['application/pdf'])
                    ->maxSize(20480)
                    ->visibility('private')
                    ->previewable(false)
                    ->required(),
                FileUpload::make('photo_path')
                    ->label('Photo')
                    ->image()
                    ->disk('minio')
                    ->directory('cvs/photos')
                    ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp'])
                    ->maxSize(5120)
                    ->visibility('private'),
                Select::make('sector_id')
                    ->relationship('sector', 'name'),
                Select::make('job_application_id')
                    ->relationship('jobApplication', 'id'),
                TextInput::make('lang')
                    ->required()
                    ->default('fr'),
                Textarea::make('data')
                    ->required()
                    ->columnSpanFull(),
            ]);
    }
}
