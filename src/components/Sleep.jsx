//A FAIRE: 
//Remettre les valueurs du ressources (bois, fibres, pierres) disponibles dans le jeu par dormir (NICO)
//Ajouter un animation GSAP pour la transition de l'état de sommeil à l'état de réveil (NICO)
//Creer des bels visuels pour l'état de sommeil (NICO)

import { useState } from 'react';
export default function Sleep() {
    const [sleep, setSleep] = useState(false); //Définir l'état initial de "sleep" à false (NICO)

//Montrer l'état de sommeil de l'utilisateur et mettre l'utilisateur capable de dormir ou se réveiller en cliquant sur le bouton (NICO)
//Sleep est un boolean qui peut être vrai ou faux. 
    return (
        <div>
            <button onClick={() => setSleep(!sleep)}>{sleep ? 'Se réveiller' : 'Dormir'}</button>  
            {sleep && (
                <div role="status">
                    <p aria-hidden="true">🌙</p> 
                    <p>Tu dors</p>
                </div>
            )}
        </div>
    );
}