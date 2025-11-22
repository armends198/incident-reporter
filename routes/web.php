<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\IncidentController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\IncidentCommentController;
use App\Http\Controllers\ReportController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

require __DIR__.'/settings.php';

// Dashboard (all authenticated users)
Route::get('dashboard', [IncidentController::class, 'dashboard'])
    ->name('dashboard')
    ->middleware(['auth', 'verified']);

// Routes for ALL logged-in users
Route::middleware(['auth', 'verified'])->group(function () {
    
    // Incident CRUD
    Route::resource('incidents', IncidentController::class);
    
    // Additional incident routes
    Route::get('/my-incidents', [IncidentController::class, 'myIncidents'])
        ->name('incidents.my');
    
    Route::get('/pending-incidents', [IncidentController::class, 'pending'])
        ->name('incidents.pending');
    
    Route::get('/resolved-incidents', [IncidentController::class, 'resolved'])
        ->name('incidents.resolved');
    
    // Incident Comments
    Route::post('/incidents/{incident}/comments', [IncidentCommentController::class, 'store'])
        ->name('incidents.comments.store');

    Route::delete('/comments/{comment}', [IncidentCommentController::class, 'destroy'])
        ->name('comments.destroy');

    // Reports
    Route::get('/reports', [ReportController::class, 'index'])->name('reports.index');
    Route::get('/reports/weekly', [ReportController::class, 'weekly'])->name('reports.weekly');
    Route::get('/reports/monthly', [ReportController::class, 'monthly'])->name('reports.monthly');
    Route::get('/reports/custom', [ReportController::class, 'custom'])->name('reports.custom');
});

// Admin ONLY routes
Route::middleware(['auth', 'verified', 'admin'])->group(function () {
    Route::resource('users', UserController::class);
});