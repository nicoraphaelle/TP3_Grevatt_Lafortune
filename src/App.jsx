import Jeu from './components/Jeu'
import './App.css'

// recoltesJour: fonction pour tous les ressources de l'île, qui sont limitées par jour (NICO)
//@MAXIME: fonction recoltesJour remplaces les fonctions boisRecoltesJour, fibresRecoltesJour et pierresRecoltesJour (NICO)
//je le mets ici pour que l'état soit accessible à tous les composants (Sleep, Jeu, Abri) (NICO)
function App({ recoltesJour, setRecoltesJour, bois, setBois, fibres, setFibres, pierres, setPierres, cordes,
  setCordes, cordeDecouverte, setCordeDecouverte, constructionsDecouvertes, setConstructionsDecouvertes }) {
  return (
    <Jeu recoltesJour={recoltesJour} setRecoltesJour={setRecoltesJour} bois={bois} setBois={setBois} fibres={fibres}
      setFibres={setFibres} pierres={pierres} setPierres={setPierres} cordes={cordes} setCordes={setCordes} cordeDecouverte={cordeDecouverte}
      setCordeDecouverte={setCordeDecouverte} constructionsDecouvertes={constructionsDecouvertes} setConstructionsDecouvertes={setConstructionsDecouvertes} />
  )

import { useState } from "react";
import Carte from "./Carte";
import Abri from "./Abri";

function App() {
  const [lieu, setLieu] = useState("carte");

  return (
    <div>
      {lieu === "carte" && (
        <Carte changerLieu={setLieu} />
      )}

      {lieu === "plage" && (
        <h1>La plage</h1>
      )}

      {lieu === "interieur" && (
        <h1>L'intérieur de l'île</h1>
      )}

      {lieu === "abri" && (
        <Abri />
      )}

      {lieu !== "carte" && (
        <button onClick={() => setLieu("carte")}>
          Retour à la carte
        </button>
      )}
    </div>
  );
}

export default App;
