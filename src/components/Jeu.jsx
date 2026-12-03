import { useState } from "react";

//@MAXIME: fonction recoltesJour remplaces les fonctions boisRecoltesJour, fibresRecoltesJour et pierresRecoltesJour (NICO)
//@MAXIME: neccessaire pour donne accès à l'état de recoltesJour et le modi dans le composant Sleep (NICO)
export default function Jeu({ recoltesJour, setRecoltesJour }) {
    const [bois, setBois] = useState(0);
    const [fibres, setFibres] = useState(0);
    const [pierres, setPierres] = useState(0);
    const [cordes, setCordes] = useState(0);

    //ces trois fonctions permettent de récolter les ressources de l'île, mais seulement jusqu'à un certain nombre par jour (NICO)
    function recolterBois() {
        if (recoltesJour.bois >= 4) { return; }
        setBois(quantitePrecedente => quantitePrecedente + 1);
        setRecoltesJour(quantitePrecedente => ({ ...quantitePrecedente, bois: quantitePrecedente.bois + 1 }));
    }

    function recolterFibres() {
        if (recoltesJour.fibres >= 4) { return; }
        setFibres(quantitePrecedente => quantitePrecedente + 1);
        setRecoltesJour(quantitePrecedente => ({ ...quantitePrecedente, fibres: quantitePrecedente.fibres + 1 }));
    }

    function recolterPierres() {
        if (recoltesJour.pierres >= 2) { return; }
        setPierres(quantitePrecedente => quantitePrecedente + 1);
        setRecoltesJour(quantitePrecedente => ({ ...quantitePrecedente, pierres: quantitePrecedente.pierres + 1 }));
    }

    function fabriquerCorde() {
        if (fibres < 2) {return; }
        setFibres(quantitePrecedente => quantitePrecedente - 2);
        setCordes(quantitePrecedente => quantitePrecedente + 1);
    }
    return (
        <div>
            <h1>Une nouvelle vie sur l'île</h1>
            <h2>Inventaire</h2>
            
            <ul>
                <li>Bois {bois}</li> 
                <li>Fibres {fibres}</li>
                <li>Pierres {pierres}</li>
                <li>Cordes {cordes}</li>
            </ul>
            <button onClick={recolterBois} disabled={boisRecoltesJour >= 4}>Récolter du bois</button>
            <button onClick={recolterFibres} disabled={fibresRecolteesJour >= 4}>Récolter des fibres</button>
            <button onClick={recolterPierres} disabled={pierresRecolteesJour >= 2}>Récolter de la pierre</button>
            <button onClick={fabriquerCorde} disabled={fibres < 2}>Fabriquer une corde — 2 fibres</button>
            <button onClick={recolterBois} disabled={recoltesJour.bois >= 4}>Récolter du bois</button>
            <button onClick={recolterFibres} disabled={recoltesJour.fibres >= 4}>Récolter des fibres</button>
            <button onClick={recolterPierres} disabled={recoltesJour.pierres >= 2}>Récolter de la pierre</button>
        </div>
    );
}