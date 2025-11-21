<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\IncidentController;


Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');


require __DIR__.'/settings.php';


Route::get('/index', function(){
    return view('index');
});


Route::get('dashboard', [IncidentController::class, 'index']);