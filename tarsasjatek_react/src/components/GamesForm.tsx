import { useState, type FormEvent } from "react";
import { API_URL } from "../services/GamesServices";
import type { GamesType } from "../types/GamesType";

type Props = { onSaved: (game: GamesType) => void };

export default function GamesForm({ onSaved }: Props) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || ""),
      duration_minutes: Number(formData.get("duration_minutes")),
      category: String(formData.get("category") || ""),
      available: formData.has("available"), // true, ha be van pipálva, különben false
    };

    setError("");
    setBusy(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const problem = await res.json();
        throw new Error(problem.message || "Mentési hiba");
      }

      const game: GamesType = await res.json();
      onSaved(game);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Mentési hiba");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save}>
      <div>
        <label>
          Cím: <input type="text" name="name" required />
        </label>
      </div>

      <div>
        <label>
          Játékidő (perc):{" "}
          <input
            type="number"
            name="duration_minutes"
            min="1"
            max="300"
            step="1"
            required
          />
        </label>
      </div>

      <div>
        <label>
          Kategória: <input type="text" name="category" required />
        </label>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            name="available"
            defaultChecked={true}
          />
          Kölcsönözhető
        </label>
      </div>

      <button type="submit" disabled={busy}>
        {busy ? "Mentés..." : "Mentés"}
      </button>

      {error && <p role="alert" style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
