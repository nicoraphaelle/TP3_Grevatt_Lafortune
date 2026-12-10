import { useNavigate } from "react-router";
import { useRef } from "react";
import gsap from "gsap";
import Carte from "../Carte";


export default function Jeu({ recoltesJour, setRecoltesJour, bois, setBois, fibres, setFibres, pierres, setPierres, cordes,
    setCordes, cordeDecouverte, setCordeDecouverte, constructionsDecouvertes, setConstructionsDecouvertes, abriRenforce, setAbriRenforce,
    coinCuisine, setCoinCuisine }) {

    const boisRef = useRef(null);
    const naviguer = useNavigate();

    function changerLieu(destination) {
        if (destination === "abri") {
            naviguer("/abri");
        }
    }

    

    function recolterBois() {
        if (recoltesJour.bois >= 4) { return; }
        setBois(quantitePrecedente => quantitePrecedente + 1);
        setRecoltesJour(quantitePrecedente => ({ ...quantitePrecedente, bois: quantitePrecedente.bois + 1 }));
        gsap.fromTo(boisRef.current, { y: -8 }, { y: 0, duration: 0.4, ease: "bounce.out" });
    }

    function recolterFibres() {
        if (recoltesJour.fibres >= 4) { return; }
        setFibres(quantitePrecedente => quantitePrecedente + 1);
        setRecoltesJour(quantitePrecedente => ({ ...quantitePrecedente, fibres: quantitePrecedente.fibres + 1 }));
        setCordeDecouverte(true);
    }

    function recolterPierres() {
        if (recoltesJour.pierres >= 2) { return; }
        setPierres(quantitePrecedente => quantitePrecedente + 1);
        setRecoltesJour(quantitePrecedente => ({ ...quantitePrecedente, pierres: quantitePrecedente.pierres + 1 }));
    }

    return (
        <main>
            <h1>Une nouvelle vie sur l'île</h1>
            <div className="gameHUD">
                <div className="inventaire">
                    <h2>Inventaire</h2>
                    {cordeDecouverte && <p>Recette découverte : corde — 2 fibres.</p>}
                    <ul className="ressources">
                        <li ref={boisRef}>Bois {bois}</li>
                        <li>Fibres {fibres}</li>
                        <li>Pierres {pierres}</li>
                        <li>Cordes {cordes}</li>
                    </ul>
                </div>
                <div className="container">

                    <div className="actionBar">
                        <button onClick={recolterBois} disabled={recoltesJour.bois >= 4}>Récolter du bois</button>
                        <button onClick={recolterFibres} disabled={recoltesJour.fibres >= 4}>Récolter des fibres</button>
                        <button onClick={recolterPierres} disabled={recoltesJour.pierres >= 2}>Récolter de la pierre</button>
                    </div>
                  

                    <div className="canvasPlaceholder">
                        <Carte changerLieu={changerLieu} />
                    </div>
                </div>

            </div>
        </main>
    );
}