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

  return (
    <Routes>
      <Route
        path="/"
        element={<App recoltesJour={recoltesJour} setRecoltesJour={setRecoltesJour} />}
      />
      <Route
        path="/abri"
        element={<Abri setRecoltesJour={setRecoltesJour} />}
      />
    </Routes>
  )
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>,
)
