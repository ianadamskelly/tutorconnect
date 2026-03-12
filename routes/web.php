<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\OfferController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\MarketplaceController;
use App\Http\Controllers\AIController;

Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

Route::get('/contact', function () {
    return Inertia::render('Contact');
})->name('contact');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Dashboard (Teacher view)
    Route::get('/dashboard', [OfferController::class, 'index'])->name('dashboard');
    Route::post('/offers', [OfferController::class, 'store'])->name('offers.store');
    Route::delete('/offers/{offer}', [OfferController::class, 'destroy'])->name('offers.destroy');

    // Marketplace (Parent view)
    Route::get('/marketplace', [MarketplaceController::class, 'index'])->name('marketplace');

    // Bookings
    Route::post('/bookings', [BookingController::class, 'store'])->name('bookings.store');
    Route::patch('/bookings/{booking}', [BookingController::class, 'update'])->name('bookings.update');
    // AI routes
    Route::post('/ai/generate-description', [AIController::class, 'generateDescription'])->name('ai.generate');
});

require __DIR__.'/auth.php';
