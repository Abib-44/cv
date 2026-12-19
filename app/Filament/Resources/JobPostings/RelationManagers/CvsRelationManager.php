<?php

namespace App\Filament\Resources\JobPostings\RelationManagers;

use App\Enums\ApplicationStatus;
use App\Filament\Resources\Cvs\CvResource;
use Filament\Actions\AttachAction;
use Filament\Actions\DetachAction;
use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\Select;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class CvsRelationManager extends RelationManager
{
    protected static string $relationship = 'cvs';

    protected static ?string $relatedResource = CvResource::class;

    public function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('title')
                    ->label('CV')
                    ->searchable(),
                TextColumn::make('lang')
                    ->label('Lingua')
                    ->badge(),
                TextColumn::make('pivot.status')
                    ->label('Stato')
                    ->badge()
                    ->formatStateUsing(fn (?string $state): ?string => ApplicationStatus::tryFrom((string) $state)?->getLabel() ?? $state)
                    ->color(fn (?string $state): string => ApplicationStatus::tryFrom((string) $state)?->getColor() ?? 'gray'),
                TextColumn::make('pivot.sent_at')
                    ->label('Inviato il')
                    ->dateTime('d/m/Y H:i')
                    ->placeholder('-'),
            ])
            ->headerActions([
                AttachAction::make()
                    ->preloadRecordSelect()
                    ->schema(fn (AttachAction $action): array => [
                        $action->getRecordSelect(),
                        Select::make('status')
                            ->label('Stato')
                            ->options(ApplicationStatus::class)
                            ->default(ApplicationStatus::Draft->value)
                            ->required(),
                        DateTimePicker::make('sent_at')
                            ->label('Inviato il'),
                    ]),
            ])
            ->recordActions([
                DetachAction::make(),
            ]);
    }
}
