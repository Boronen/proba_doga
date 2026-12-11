import { createContext, useContext } from "react";
import type { GamesType } from "../types/GamesType";
interface GamesContextType {
  gamesList: GamesType[];
  addGame: (game: GamesType) => void;
  removeGame: (id: number) => void;
  load: boolean;
  error: string | null;
}
export const GamesContext = createContext<GamesContextType | undefined>(
  undefined,
);
export function useGamesContext() {
  const context = useContext(GamesContext);
  if (context === undefined) {
    throw new Error("Csak a gamesProvideren belül használható");
  }
  return context;
}
