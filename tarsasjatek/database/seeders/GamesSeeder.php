<?php

namespace Database\Seeders;

use App\Models\Game;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class GamesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Game::create([
            'name' => "Csillagkikötő",
            'category' => "Stratégia",
            'duration_minutes' => 75,
            'available' => true
        ]);
        Game::create([
            'name' => "Zseberdő",
            'category' => "Családi",
            'duration_minutes' => 20,
            'available' => true
        ]);
        Game::create([
            'name' => "Éjféli járat",
            'category' => "Kooperatív",
            'duration_minutes' => 45,
            'available' => false
        ]);
        Game::create([
            'name' => "Rézváros",
            'category' => "Stratégia",
            'duration_minutes' => 100,
            'available' => false
        ]);
    }
}
