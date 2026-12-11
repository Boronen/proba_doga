import './App.css'
import { GamesProvider } from './contexts/GamesContext'
import Games from './components/Games'

function App() {

  return (
    <>
        <GamesProvider>
          <header>Társasjáték api</header>
          <article>
            <Games/>
          </article>
          <footer><p>Készitette:Kovács Kevin</p></footer>
        </GamesProvider>
    </>
  )
}

export default App
