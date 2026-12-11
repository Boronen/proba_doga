<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;


class Game extends Model
{
    protected $fillable = ['name', 'category', 'duration_minutes', 'available'];
    protected function casts(): array
{
    return ['available' => 'boolean'];
}
}
