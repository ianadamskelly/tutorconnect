<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Booking>
 */
class BookingFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'offer_id' => \App\Models\Offer::factory(),
            'parent_id' => \App\Models\User::factory()->state(['role' => 'parent']),
            'status' => $this->faker->randomElement(['pending', 'confirmed', 'rejected']),
        ];
    }
}
