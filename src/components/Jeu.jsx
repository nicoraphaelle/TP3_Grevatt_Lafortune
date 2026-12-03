import { useState } from "react";

export default function Jeu() {
    const [bois, setBois] = useState(0);
    const [fibres, setFibres] = useState(0);
    const [pierres, setPierres] = useState(0);
    const [boisRecoltesJour, setBoisRecoltesJour] = useState(0);
    const [fibresRecolteesJour, setFibresRecolteesJour] = useState(0);
    const [pierresRecolteesJour, setPierresRecolteesJour] = useState(0);
    const [cordes, setCordes] = useState(0);

    function recolterBois() {
        if (boisRecoltesJour >= 4) { return; }
        setBois(quantitePrecedente => quantitePrecedente + 1);
        setBoisRecoltesJour(quantitePrecedente => quantitePrecedente + 1);
    }

    function recolterFibres() {
        if (fibresRecolteesJour >= 4) { return; }
        setFibres(quantitePrecedente => quantitePrecedente + 1);
        setFibresRecolteesJour(quantitePrecedente => quantitePrecedente + 1);
    }

    function recolterPierres() {
        if (pierresRecolteesJour >= 2) { return; }
        setPierres(quantitePrecedente => quantitePrecedente + 1);
        setPierresRecolteesJour(quantitePrecedente => quantitePrecedente + 1);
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
        </div>
    );
}