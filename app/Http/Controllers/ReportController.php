<?php

namespace App\Http\Controllers;

use App\Models\Incident;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ReportController extends Controller
{
    // Reports dashboard
    public function index()
    {
        return Inertia::render('reports/index');
    }

    // Weekly report
    public function weekly()
    {
        $startOfWeek = Carbon::now()->startOfWeek();
        $endOfWeek = Carbon::now()->endOfWeek();

        $incidents = Incident::with('user')
            ->whereBetween('created_at', [$startOfWeek, $endOfWeek])
            ->get();

        $stats = [
            'total' => $incidents->count(),
            'pending' => $incidents->where('status', 'pending')->count(),
            'in_progress' => $incidents->where('status', 'in_progress')->count(),
            'resolved' => $incidents->where('status', 'resolved')->count(),
            'high_priority' => $incidents->where('priority', 'high')->count(),
            'medium_priority' => $incidents->where('priority', 'medium')->count(),
            'low_priority' => $incidents->where('priority', 'low')->count(),
        ];

        $byCategory = $incidents->groupBy('category')->map->count();
        $byLocation = $incidents->groupBy('location')->map->count();

        return Inertia::render('reports/weekly', [
            'incidents' => $incidents,
            'stats' => $stats,
            'byCategory' => $byCategory,
            'byLocation' => $byLocation,
            'dateRange' => [
                'start' => $startOfWeek->format('M d, Y'),
                'end' => $endOfWeek->format('M d, Y'),
            ],
        ]);
    }

    // Monthly report
    public function monthly()
    {
        $startOfMonth = Carbon::now()->startOfMonth();
        $endOfMonth = Carbon::now()->endOfMonth();

        $incidents = Incident::with('user')
            ->whereBetween('created_at', [$startOfMonth, $endOfMonth])
            ->get();

        $stats = [
            'total' => $incidents->count(),
            'pending' => $incidents->where('status', 'pending')->count(),
            'in_progress' => $incidents->where('status', 'in_progress')->count(),
            'resolved' => $incidents->where('status', 'resolved')->count(),
            'high_priority' => $incidents->where('priority', 'high')->count(),
            'medium_priority' => $incidents->where('priority', 'medium')->count(),
            'low_priority' => $incidents->where('priority', 'low')->count(),
        ];

        $byCategory = $incidents->groupBy('category')->map->count();
        $byLocation = $incidents->groupBy('location')->map->count();

        // Daily breakdown for the month
        $dailyData = $incidents->groupBy(function ($incident) {
            return Carbon::parse($incident->created_at)->format('Y-m-d');
        })->map->count();

        return Inertia::render('reports/monthly', [
            'incidents' => $incidents,
            'stats' => $stats,
            'byCategory' => $byCategory,
            'byLocation' => $byLocation,
            'dailyData' => $dailyData,
            'dateRange' => [
                'start' => $startOfMonth->format('M d, Y'),
                'end' => $endOfMonth->format('M d, Y'),
            ],
        ]);
    }

    // Custom date range report
    public function custom(Request $request)
    {
        $startDate = $request->input('start_date') 
            ? Carbon::parse($request->input('start_date'))->startOfDay()
            : Carbon::now()->subDays(30)->startOfDay();
            
        $endDate = $request->input('end_date')
            ? Carbon::parse($request->input('end_date'))->endOfDay()
            : Carbon::now()->endOfDay();

        $incidents = Incident::with('user')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->get();

        $stats = [
            'total' => $incidents->count(),
            'pending' => $incidents->where('status', 'pending')->count(),
            'in_progress' => $incidents->where('status', 'in_progress')->count(),
            'resolved' => $incidents->where('status', 'resolved')->count(),
            'high_priority' => $incidents->where('priority', 'high')->count(),
            'medium_priority' => $incidents->where('priority', 'medium')->count(),
            'low_priority' => $incidents->where('priority', 'low')->count(),
        ];

        $byCategory = $incidents->groupBy('category')->map->count();
        $byLocation = $incidents->groupBy('location')->map->count();

        return Inertia::render('reports/custom', [
            'incidents' => $incidents,
            'stats' => $stats,
            'byCategory' => $byCategory,
            'byLocation' => $byLocation,
            'dateRange' => [
                'start' => $startDate->format('M d, Y'),
                'end' => $endDate->format('M d, Y'),
            ],
            'filters' => [
                'start_date' => $startDate->format('Y-m-d'),
                'end_date' => $endDate->format('Y-m-d'),
            ],
        ]);
    }
}