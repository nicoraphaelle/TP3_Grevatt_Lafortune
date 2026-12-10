import { Link } from "react-router";
import NavigationIle from "../NavigationIle.jsx";

//@MAXIME: fonction recoltesJour remplaces les fonctions boisRecoltesJour, fibresRecoltesJour et pierresRecoltesJour (NICO)
//@MAXIME: neccessaire pour donne accès à l'état de recoltesJour et le modi dans le composant Sleep (NICO)
export default function Jeu({ recoltesJour, setRecoltesJour, bois, setBois, fibres, setFibres, pierres, setPierres, cordes, setCordes}) {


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
        <main>
            <h1>Une nouvelle vie sur l'île</h1>
            <div className="gameHUD">
                <div className="container">
                    <div className="inventaire">
                    <div className="ressources">
                        <div className="resource-tile">
                            <span>Bois</span>
                            <span>{bois}</span>
                        </div>
                        <div className="resource-tile">
                            <span>Fibres</span>
                            <span>{fibres}</span>
                        </div>
                        <div className="resource-tile">
                            <span>Pierres</span>
                            <span>{pierres}</span>
                        </div>
                        <div className="resource-tile">
                            <span>Cordes</span>
                            <span>{cordes}</span>
                        </div>
                    </div>
                    </div>
                    <NavigationIle setRecoltesJour={setRecoltesJour} />
                </div>
                <div className="actionBar">
                    <button onClick={recolterBois} disabled={recoltesJour.bois >= 4}>Récolter du bois</button>
                    <button onClick={recolterFibres} disabled={recoltesJour.fibres >= 4}>Récolter des fibres</button>
                    <button onClick={recolterPierres} disabled={recoltesJour.pierres >= 2}>Récolter de la pierre</button>
                    <button onClick={fabriquerCorde} disabled={fibres < 2}>Fabriquer une corde — 2 fibres</button>
                    <Link className="buttonLook" to="/abri">Aller à l'abri</Link>
                </div>
            </div>
        </main>
    );
}