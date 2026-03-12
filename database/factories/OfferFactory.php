<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Offer>
 */
class OfferFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => \App\Models\User::factory()->state(['role' => 'teacher']),
            'subject' => $this->faker->randomElement(['Mathematics', 'Physics', 'Spanish', 'Computer Science']),
            'time' => $this->faker->randomElement(['Flexible', 'Mon, Wed 4:00 PM - 6:00 PM', 'Weekends 10:00 AM - 1:00 PM']),
            'location' => $this->faker->randomElement(['Online', 'London, UK (In-person)', 'New York (In-person)']),
            'amount' => $this->faker->numberBetween(25, 80),
            'curriculum' => $this->faker->randomElement(['IGCSE', 'IB Diploma', 'All Levels']),
            'description' => $this->faker->paragraph(),
        ];
    }
}
