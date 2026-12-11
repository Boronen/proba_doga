import { useState } from "react";
import { useGamesContext } from "../contexts/GamesContext";
import Game from "./Game";
import GamesForm from "./GamesForm";

export default function Games() {
  const { gamesList, load, error, addGame, removeGame } = useGamesContext();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [order, setOrder] = useState("original");

  if (load) return <p>Játékok betöltése...</p>;
  if (error) return <p role="alert">{error}</p>;

  const categories = [...new Set(gamesList.map((game) => game.category))];
  const search = query.trim().toLocaleLowerCase("hu");
  const visible = gamesList.filter(
    (game) =>
      game.name.toLocaleLowerCase("hu").includes(search) &&
      (category === "" || game.category === category) &&
      (!onlyAvailable || game.available),
  );

  if (order === "asc") {
    visible.sort((a, b) => a.duration_minutes - b.duration_minutes);
  } else if (order === "desc") {
    visible.sort((a, b) => b.duration_minutes - a.duration_minutes);
  }

  return (
    <>
      <h2>Új játék felvétele</h2>
      <GamesForm onSaved={addGame} />

      <h2>Játékok</h2>
      <label>
        Név szerinti keresés
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <label>
        Kategória
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Összes kategória</option>
          {categories.map((value) => (
            <option
              key={value}
              value={value}
            >
              {value}
            </option>
          ))}
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={onlyAvailable}
          onChange={(e) => setOnlyAvailable(e.target.checked)}
        />
        Csak kölcsönözhető
      </label>
      <label>
        Játékidő
        <select
          value={order}
          onChange={(e) => setOrder(e.target.value)}
        >
          <option value="original">Eredeti sorrend</option>
          <option value="asc">Legrövidebb elöl</option>
          <option value="desc">Leghosszabb elöl</option>
        </select>
      </label>

      <section>
        {visible.map((game) => (
          <Game
            key={game.id}
            elem={game}
            onDeleted={removeGame}
          />
        ))}
        {visible.length === 0 && (
          <p>
            {gamesList.length === 0
              ? "Még nincsenek játékok."
              : "Nincs találat."}
          </p>
        )}
      </section>
    </>
  );
}
