import { useState } from 'react';

export default function Sleep() {
    const [sleep, setSleep] = useState(false); //Définir l'état initial de "sleep" à false (NICO)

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