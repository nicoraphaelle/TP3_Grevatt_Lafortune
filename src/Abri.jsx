import { Link } from "react-router"; //(MAXIME)

//page "Abri" pour la deuxième environnement du site (NICO)
import Sleep from './components/Sleep.jsx'
//pendant que le joueur dort, les ressources de l'île sont regénérées (NICO)
export default function Abri({ setRecoltesJour }) {
  return (
    <main>
      <h1>Votre Abri</h1>
      <Sleep setRecoltesJour={setRecoltesJour} />
      <Link to="/">Retour à l'île</Link>
    </main>
  )
}