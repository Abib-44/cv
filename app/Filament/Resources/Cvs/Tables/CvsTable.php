<?php

namespace App\Filament\Resources\Cvs\Tables;

use App\Models\Cv;
use Filament\Actions\Action;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\ViewAction;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Illuminate\Contracts\View\View;

class CvsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('title')
                    ->searchable(),
                TextColumn::make('sector.name')
                    ->searchable(),
                TextColumn::make('jobApplication.id')
                    ->searchable(),
                TextColumn::make('lang')
                    ->searchable(),
                TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('updated_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                //
            ])
            ->recordActions([
                Action::make('previewPdf')
                    ->label('Preview PDF')
                    ->icon(Heroicon::OutlinedEye)
                    ->visible(fn (Cv $record): bool => filled($record->pdf_path))
                    ->modalContent(fn (Cv $record): View => view('filament.resources.cvs.pdf-preview', [
                        'pdfUrl' => route('cvs.pdf', $record),
                    ]))
                    ->modalSubmitAction(false)
                    ->modalCancelActionLabel('Close')
                    ->modalWidth('7xl'),
                ViewAction::make(),
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
