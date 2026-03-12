<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create an admin
        User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@tutorconnect.com',
            'role' => 'admin',
        ]);

        // Create a specific teacher to test the teacher dashboard
        $teacher = User::factory()->create([
            'name' => 'Sarah Jenkins (Test Teacher)',
            'email' => 'teacher@tutorconnect.com',
            'role' => 'teacher',
        ]);

        // Create a specific parent to test the marketplace
        $parent = User::factory()->create([
            'name' => 'John Doe (Test Parent)',
            'email' => 'parent@tutorconnect.com',
            'role' => 'parent',
        ]);

        // Create offers for the test teacher
        $offers = \App\Models\Offer::factory(3)->create(['user_id' => $teacher->id]);

        // Create random other teachers with offers
        \App\Models\Offer::factory(10)->create();

        // Create a booking for the test parent on one of the teacher's offers
        \App\Models\Booking::factory()->create([
            'offer_id' => $offers->first()->id,
            'parent_id' => $parent->id,
            'status' => 'pending',
        ]);
    }
}
