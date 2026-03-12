<?php

namespace App\Http\Controllers;

use App\Models\Offer;
use Inertia\Inertia;

class MarketplaceController extends Controller
{
    public function index()
    {
        $offers = Offer::with('user')->get()->map(function ($offer) {
            return [
                'id' => (string) $offer->id,
                'teacherName' => $offer->user->name,
                'subject' => $offer->subject,
                'time' => $offer->time,
                'location' => $offer->location,
                'amount' => (float) $offer->amount,
                'curriculum' => $offer->curriculum,
                'description' => $offer->description,
            ];
        });

        $bookings = [];
        if (auth()->check() && auth()->user()->role === 'parent') {
            $bookings = auth()->user()->bookings->map(function ($booking) {
                return [
                    'id' => (string) $booking->id,
                    'offerId' => (string) $booking->offer_id,
                    'status' => $booking->status,
                ];
            });
        }

        return Inertia::render('ParentMarketplace', [
            'initialOffers' => $offers,
            'initialBookings' => $bookings,
        ]);
    }
}
