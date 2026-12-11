<?php

namespace App\Http\Controllers\Api;

use App\Models\Game;
use Illuminate\Http\Request;

class GamesController
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Game::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100',
            'category' => 'required|string|max:50',
            'duration_minutes' => 'required|integer|min:1',
            'available' => 'boolean'
        ]);
        $game = Game::create($validated);
        return response()->json($game->refresh(), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Game $game)
    {
        return response()->json($game);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Game $game)
    {
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:100',
            'category' => 'sometimes|required|string|max:50',
            'duration_minutes' => 'sometimes|required|integer|min:1',
            'available' => 'sometimes|required|boolean',
        ]);

        $game->update($validated);

        return response()->json($game);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Game $game)
    {
        $game->delete();
        return response()->json([
            'message' => 'A játék sikeresen törölve!'
        ]);
    }
}
