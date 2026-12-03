//A FAIRE: 
//Ajouter un animation GSAP pour la transition de l'état de sommeil à l'état de réveil (NICO)
//Creer des bels visuels pour l'état de sommeil (NICO)

import { useEffect, useRef, useState } from 'react';
//https://react.dev/reference/react/useRef documentation pour useRef (NICO)

export default function Sleep({ setRecoltesJour }) {
    const [sleep, setSleep] = useState(false); //Définir l'état initial de "sleep" à false (NICO)
    

    function toggleSleep() {
        if (!sleep) {
            // sleep est un toggle/boolean
            // regenérer les ressources de l'île 
            // Une nuit remet les compteurs à zéro, sans modifier l'inventaire pour rendre l'utilisateur capable de recupérer plus de ressources (NICO)
            setRecoltesJour({ bois: 0, fibres: 0, pierres: 0 });
        }
        setSleep(active => !active);
    }

    return (
        <div>
            <button onClick={toggleSleep}>{sleep ? 'Se réveiller' : 'Dormir'}</button> 
            {sleep && (
                <div role="status">
                    <p aria-hidden="true">🌙</p>
                    <p>Tu dors</p>
                </div>
            )}
        </div>
    );
}