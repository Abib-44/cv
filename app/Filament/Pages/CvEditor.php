<?php

namespace App\Filament\Pages;

use Filament\Pages\Page;
use Illuminate\Contracts\Support\Htmlable;

class CvEditor extends Page
{
    protected string $view = 'filament.pages.cv-editor';

    protected static ?string $title = 'Editor CV';

    protected static ?string $navigationLabel = 'Editor CV';

    protected static string|\BackedEnum|null $navigationIcon = 'heroicon-o-document-text';

    protected static ?int $navigationSort = -1;

    public function getMaxContentWidth(): ?string
    {
        return 'full';
    }

    public function getHeading(): string|Htmlable
    {
        return '';
    }

    public function getBreadcrumbs(): array
    {
        return [];
    }
}
