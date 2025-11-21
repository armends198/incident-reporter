<?php

namespace Database\Seeders;

use App\Models\IncidentCategory;
use Illuminate\Database\Seeder;

class IncidentCategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Fire', 'description' => 'Fire related incidents'],
            ['name' => 'Security', 'description' => 'Security breaches or concerns'],
            ['name' => 'Equipment', 'description' => 'Equipment malfunction or damage'],
            ['name' => 'Safety', 'description' => 'Workplace safety hazards'],
            ['name' => 'Environmental', 'description' => 'Environmental issues'],
            ['name' => 'Medical', 'description' => 'Medical emergencies'],
            ['name' => 'Other', 'description' => 'Other incidents'],
        ];

        foreach ($categories as $category) {
            IncidentCategory::create($category);
        }
    }
}