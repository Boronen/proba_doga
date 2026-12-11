<?php

namespace App\GraphQL;

use App\Models\Game;
use GraphQL\Error\UserError;

class DeleteGame
{
    public function __invoke(mixed $root, array $args): bool
    {
        if (!Game::destroy($args['id'])) {
            throw new UserError('A játék már nem található.');
        }

        return true;
    }
}
