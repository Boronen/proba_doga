import type { GamesType } from "../types/GamesType";

export default function Game({elem}:{elem:GamesType}) {
  return (
    <article>
    <div>
      <p>{elem.category}</p>
      <h2>{elem.name}</h2>
      <p>{elem.duration_minutes} perc</p>
      <p>{elem.available ? "Kölcsönözhető" : "Kikölcsönözve"}</p>
    </div>
    </article>
  )
}
