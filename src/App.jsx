import Jeu from './components/Jeu'
import './App.css'

// Passe les ressources et les infos du jeu au composant Jeu (MAXIME)
function App({ recoltesJour, setRecoltesJour, bois, setBois, fibres, setFibres, pierres, setPierres, cordes,
  cordeDecouverte, setCordeDecouverte }) {
  return (
    <Jeu recoltesJour={recoltesJour} setRecoltesJour={setRecoltesJour} bois={bois} setBois={setBois} fibres={fibres}
      setFibres={setFibres} pierres={pierres} setPierres={setPierres} cordes={cordes} cordeDecouverte={cordeDecouverte}
      setCordeDecouverte={setCordeDecouverte} />
  )
}

export default App
