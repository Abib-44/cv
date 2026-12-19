<?php

namespace App\Filament\Widgets;

use App\Enums\ApplicationStatus;
use App\Models\Cv;
use App\Models\JobApplication;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class ApplicationStats extends StatsOverviewWidget
{
    protected function getStats(): array
    {
        $byStatus = JobApplication::query()
            ->selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        return [
            Stat::make('Candidature', JobApplication::count()),
            Stat::make('Inviate', $byStatus[ApplicationStatus::Sent->value] ?? 0),
            Stat::make('Colloqui', $byStatus[ApplicationStatus::Interview->value] ?? 0),
            Stat::make('Offerte', $byStatus[ApplicationStatus::Offer->value] ?? 0),
            Stat::make('CV salvati', Cv::count()),
        ];
    }
}
