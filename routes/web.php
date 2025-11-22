<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\IncidentController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\IncidentCommentController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');


require __DIR__.'/settings.php';


Route::get('/index', function(){
    return view('index');
});


Route::get('dashboard', [IncidentController::class, 'dashboard'])->name('dashboard')->middleware(['auth', 'verified']);

// Incident Routes (only for logged-in users)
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
    
    // User Management (Admin only)
    Route::resource('users', UserController::class);
    
    // Incident Comments
    Route::post('/incidents/{incident}/comments', [IncidentCommentController::class, 'store'])
        ->name('incidents.comments.store');

    Route::delete('/comments/{comment}', [IncidentCommentController::class, 'destroy'])
        ->name('comments.destroy');
});