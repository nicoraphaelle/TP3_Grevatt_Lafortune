import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { BrowserRouter, Route, Routes } from 'react-router'
import App from './App.jsx'
import Abri from './Abri.jsx' //import pour avoir la page "Abri" (NICO)

//AppRoutes: routeur pour gérer les routes de l'application et partager les données (NICO)

function AppRoutes() {
  // Ces compteurs sont partagés entre le jeu et l'abri.
  const [recoltesJour, setRecoltesJour] = useState({
    bois: 0,
    fibres: 0,
    pierres: 0,
  })

  const [bois, setBois] = useState(0);
  const [fibres, setFibres] = useState(0);
  const [pierres, setPierres] = useState(0);
  const [cordes, setCordes] = useState(0);
  const [cordeDecouverte, setCordeDecouverte] = useState(false);
  const [constructionsDecouvertes, setConstructionsDecouvertes] = useState(false);
  const [abriRenforce, setAbriRenforce] = useState(false);
  const [coinCuisine, setCoinCuisine] = useState(false);

  return (
    <Routes>
      <Route
        path="/"
        element={<App recoltesJour={recoltesJour} setRecoltesJour={setRecoltesJour} bois={bois} setBois={setBois}
          fibres={fibres} setFibres={setFibres} pierres={pierres} setPierres={setPierres} cordes={cordes} setCordes={setCordes}
          cordeDecouverte={cordeDecouverte} setCordeDecouverte={setCordeDecouverte} constructionsDecouvertes={constructionsDecouvertes}
          setConstructionsDecouvertes={setConstructionsDecouvertes} abriRenforce={abriRenforce} setAbriRenforce={setAbriRenforce}
          coinCuisine={coinCuisine} setCoinCuisine={setCoinCuisine}
        />}
      />
      <Route
        path="/abri"
        element={<Abri setRecoltesJour={setRecoltesJour} bois={bois} setBois={setBois}
          fibres={fibres} setFibres={setFibres} pierres={pierres} setPierres={setPierres}
          cordes={cordes} setCordes={setCordes} cordeDecouverte={cordeDecouverte}
          constructionsDecouvertes={constructionsDecouvertes}
          setConstructionsDecouvertes={setConstructionsDecouvertes} abriRenforce={abriRenforce} setAbriRenforce={setAbriRenforce}
          coinCuisine={coinCuisine} setCoinCuisine={setCoinCuisine} />}
      />
    </Routes>
  )
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>,
)
