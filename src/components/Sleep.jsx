export default function Sleep({ sleep, setSleep, setRecoltesJour, buttonRef }) {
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
    <button ref={buttonRef} onClick={toggleSleep}>{sleep ? 'Se réveiller' : 'Dormir'}</button> 
    );
}