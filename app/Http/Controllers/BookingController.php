<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class BookingController extends Controller
{
    public function store(Request $request)
    {
        Gate::authorize('create', Booking::class);

        $validated = $request->validate([
            'offer_id' => 'required|exists:offers,id',
        ]);

        $request->user()->bookings()->create([
            'offer_id' => $validated['offer_id'],
            'status' => 'pending',
        ]);

        return back()->with('success', 'Booking requested.');
    }

    public function update(Request $request, Booking $booking)
    {
        Gate::authorize('update', $booking);

        $validated = $request->validate([
            'status' => 'required|in:confirmed,rejected',
        ]);

        $booking->update(['status' => $validated['status']]);
        return back()->with('success', 'Booking updated.');
    }
}
