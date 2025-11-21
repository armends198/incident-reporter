<?php

namespace Database\Seeders;

use App\Models\Location;
use Illuminate\Database\Seeder;

class LocationSeeder extends Seeder
{
    public function run(): void
    {
        $locations = [
            ['name' => 'Building A - Floor 1', 'description' => 'Main entrance and lobby'],
            ['name' => 'Building A - Floor 2', 'description' => 'Office spaces'],
            ['name' => 'Building A - Floor 3', 'description' => 'Meeting rooms'],
            ['name' => 'Building B - Floor 1', 'description' => 'Warehouse'],
            ['name' => 'Building B - Floor 2', 'description' => 'Storage'],
            ['name' => 'Parking Lot', 'description' => 'Outdoor parking area'],
            ['name' => 'Cafeteria', 'description' => 'Dining area'],
        ];

        foreach ($locations as $location) {
            Location::create($location);
        }
    }
}