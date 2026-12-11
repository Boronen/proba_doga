import type { GamesType, NewGame } from "../types/GamesType";

const GRAPHQL_URL = "http://localhost:8000/graphql";

export async function getGames(): Promise<GamesType[]> {
  const query = /* GraphQL */ `
    query GetGames {
      games {
        id
        name
        category
        duration_minutes
        available
      }
    }
  `;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    throw new Error("Nem sikerült betölteni a játékokat.");
  }
  const json = await response.json();
  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.games;
}

export async function postGame(game: NewGame): Promise<GamesType> {
  const mutation = /* GraphQL */ `
    mutation CreateGame($input: GameInput!) {
      createGame(input: $input) {
        id
        name
        category
        duration_minutes
        available
      }
    }
  `;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ query: mutation, variables: { input: game } }),
  });

  if (!response.ok) {
    throw new Error("Nem sikerült elmenteni a játékot.");
  }
  const json = await response.json();
  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.createGame;
}

export async function deleteGame(id: number): Promise<void> {
  const mutation = /* GraphQL */ `
    mutation DeleteGame($id: ID!) {
      deleteGame(id: $id)
    }
  `;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ query: mutation, variables: { id } }),
  });

  if (!response.ok) {
    throw new Error("Nem sikerült törölni a játékot.");
  }
  const json = await response.json();
  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }
}
