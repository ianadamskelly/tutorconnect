<?php

namespace App\Http\Controllers;

use App\Models\Offer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;

class OfferController extends Controller
{
    public function index(Request $request)
    {
        $offers = $request->user()->offers()->get();
        $bookings = \App\Models\Booking::whereIn('offer_id', $offers->pluck('id'))
            ->with(['offer', 'parent'])
            ->get()
            ->map(function ($booking) {
                return [
                    'id' => (string) $booking->id,
                    'offerId' => (string) $booking->offer_id,
                    'parentName' => $booking->parent->name,
                    'parentEmail' => $booking->parent->email,
                    'status' => $booking->status,
                ];
            });

        $mappedOffers = $offers->map(function ($offer) use ($request) {
            return [
                'id' => (string) $offer->id,
                'teacherName' => $request->user()->name,
                'subject' => $offer->subject,
                'time' => $offer->time,
                'location' => $offer->location,
                'amount' => (float) $offer->amount,
                'curriculum' => $offer->curriculum,
                'description' => $offer->description,
            ];
        });

        return Inertia::render('TeacherDashboard', [
            'initialOffers' => $mappedOffers,
            'initialBookings' => $bookings,
        ]);
    }

    public function store(Request $request)
    {
        Gate::authorize('create', Offer::class);

        $validated = $request->validate([
            'subject' => 'required|string|max:255',
            'time' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'amount' => 'required|numeric|min:0',
            'curriculum' => 'required|string|max:255',
            'description' => 'required|string',
        ]);

        $request->user()->offers()->create($validated);
        return back()->with('success', 'Offer created.');
    }

    public function destroy(Offer $offer)
    {
        Gate::authorize('delete', $offer);
        $offer->delete();
        return back()->with('success', 'Offer deleted.');
    }
}
