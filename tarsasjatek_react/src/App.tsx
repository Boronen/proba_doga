import "./App.css";
import { GamesProvider } from "./contexts/GamesProvider";
import Games from "./components/Games";

function App() {
  return (
    <GamesProvider>
      <header>Társasjáték api</header>
      <article>
        <Games />
      </article>
      <footer>Készítette: Kovács Kevin</footer>
    </GamesProvider>
  );
}

export default App;
