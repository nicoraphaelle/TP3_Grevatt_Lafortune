import Jeu from './components/Jeu'
import './App.css'

// recoltesJour: fonction pour tous les ressources de l'île, qui sont limitées par jour (NICO)
//@MAXIME: fonction recoltesJour remplaces les fonctions boisRecoltesJour, fibresRecoltesJour et pierresRecoltesJour (NICO)
//je le mets ici pour que l'état soit accessible à tous les composants (Sleep, Jeu, Abri) (NICO)
function App({ recoltesJour, setRecoltesJour, bois, setBois, fibres, setFibres, pierres, setPierres, cordes, setCordes }) {
  return (
    <Jeu recoltesJour={recoltesJour} setRecoltesJour={setRecoltesJour} bois={bois} setBois={setBois} fibres={fibres} setFibres={setFibres} pierres={pierres} setPierres={setPierres} cordes={cordes} setCordes={setCordes} />
  )
}

export default App
