<?php

namespace App\Policies;

use App\Models\Booking;
use App\Models\User;

class BookingPolicy
{
    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->role === 'parent';
    }

    /**
     * Determine whether the user can update the model (teacher can accept/reject).
     */
    public function update(User $user, Booking $booking): bool
    {
        return $user->id === $booking->offer->user_id || $user->role === 'admin';
    }
}
