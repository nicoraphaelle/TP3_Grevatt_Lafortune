//A FAIRE: 
//Ajouter un animation GSAP pour la transition de l'état de sommeil à l'état de réveil (NICO)
//Creer des bels visuels pour l'état de sommeil (NICO)

import { gsap } from 'gsap'; //import pour utiliser GSAP (NICO)
import { SplitText } from 'gsap/SplitText'; //outil que je veux utiliser pour l'animation du texte (NICO)

gsap.registerPlugin(SplitText);

import { useEffect, useRef} from 'react';
//https://react.dev/reference/react/useRef documentation pour useRef (NICO)

export default function Sleep({ sleep, setSleep, setRecoltesJour }) {
    const sleepTitleRef = useRef(null); //Créer une référence pour le titre de sommeil (NICO)
                                       //migration de l'état de sommeil vers le composant Sleep.jsx (NICO)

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
    <button onClick={toggleSleep}>{sleep ? 'Se réveiller' : 'Dormir'}</button> 
    );
}