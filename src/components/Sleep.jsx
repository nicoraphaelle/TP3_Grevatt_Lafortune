//A FAIRE: 
//Ajouter un animation GSAP pour la transition de l'état de sommeil à l'état de réveil (NICO)
//Creer des bels visuels pour l'état de sommeil (NICO)

import { useEffect, useRef, useState } from 'react';
//https://react.dev/reference/react/useRef documentation pour useRef (NICO)

export default function Sleep({ setRecoltesJour }) {
    const [sleep, setSleep] = useState(false); //Définir l'état initial de "sleep" à false (NICO)
    const canvasRef = useRef(null);
    function draw(){
        const canvas = canvasRef.current;
    }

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
                    <canvas aria-label="Animation de sommeil" width="300" height="300"></canvas>
                </div>
            )}
        </div>
    );
}