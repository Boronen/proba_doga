import { useEffect, useState, type ReactNode } from "react";
import type { GamesType } from "../types/GamesType";
import { getGames } from "../services/GamesServices";

import { GamesContext } from "./GamesContext";
export function GamesProvider({ children }: { children: ReactNode }) {
  const [gamesList, setGamesList] = useState<GamesType[]>([]);
  const [load, setLoad] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getGames()
      .then((data) => {
        setGamesList(data);
        setError(null);
      })
      .catch(() => {
        setError("Nem sikerült betölteni az adatokat");
      })
      .finally(() => {
        setLoad(false);
      });
  }, []);

  function addGame(game: GamesType) {
    setGamesList((prev) => [...prev, game]);
  }

  function removeGame(id: number) {
    setGamesList((prev) => prev.filter((game) => game.id !== id));
  }

  return (
    <GamesContext.Provider
      value={{ gamesList, load, error, addGame, removeGame }}
    >
      {children}
    </GamesContext.Provider>
  );
}
