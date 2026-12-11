import { useState } from "react";
import { deleteGame } from "../services/GamesServices";
import type { GamesType } from "../types/GamesType";

type Props = { elem: GamesType; onDeleted: (id: number) => void };

export default function Game({ elem, onDeleted }: Props) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function remove() {
    setBusy(true);
    setError("");
    try {
      await deleteGame(elem.id);
      onDeleted(elem.id);
    } catch (problem) {
      setError(
        problem instanceof Error ? problem.message : "Sikertelen törlés.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <article>
      <div>
        <p>{elem.category}</p>
        <h2>{elem.name}</h2>
        <p>{elem.duration_minutes} perc</p>
        <p>{elem.available ? "Kölcsönözhető" : "Kikölcsönözve"}</p>
        <button
          type="button"
          disabled={busy}
          onClick={remove}
        >
          Törlés
        </button>
        {error && <p role="alert">{error}</p>}
      </div>
    </article>
  );
}
