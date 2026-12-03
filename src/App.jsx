import Jeu from './components/Jeu'
import './App.css'

// recoltesJour: fonction pour tous les ressources de l'île, qui sont limitées par jour (NICO)
//@MAXIME: fonction recoltesJour remplaces les fonctions boisRecoltesJour, fibresRecoltesJour et pierresRecoltesJour (NICO)
//je le mets ici pour que l'état soit accessible à tous les composants (Sleep, Jeu, Abri) (NICO)
function App({ recoltesJour, setRecoltesJour }) {
  return (
    <Jeu recoltesJour={recoltesJour} setRecoltesJour={setRecoltesJour} />
  )
}

export default App
