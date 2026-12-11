import { useNavigate } from "react-router";
import { useRef } from "react";
import gsap from "gsap";
import Carte from "../Carte";

// Récolter les ressources avec une limite par jour et découvrir la corde (MAXIME)
export default function Jeu({ recoltesJour, setRecoltesJour, bois, setBois, fibres, setFibres, pierres, setPierres, cordes,
    cordeDecouverte, setCordeDecouverte }) {

    const boisRef = useRef(null);
    const naviguer = useNavigate();

    // Aller à l'abri en cliquant sur le bouton de la carte (MAXIME)
    function changerLieu(destination) {
        if (destination === "abri") {
            naviguer("/abri");
        }
    }



    function recolterBois() {
        if (recoltesJour.bois >= 4) { return; }
        setBois(quantitePrecedente => quantitePrecedente + 1);
        setRecoltesJour(quantitePrecedente => ({ ...quantitePrecedente, bois: quantitePrecedente.bois + 1 }));
        // Fait bouger le compteur quand on récolte du bois (MAXIME)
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
        <main className="page-ile">
            <div className="gameHUD">
                <div className="container">
                    <div className="actionBar">
                        <div className="inventaire">
                            <h2>Inventaire</h2>
                            <div className="discovery">
                                {cordeDecouverte && <p>Recette découverte : corde — 2 fibres.</p>}
                            </div>
                            <div className="ressources">
                                <div className="resource-tile">
                                    <span>Bois</span>
                                    <span ref={boisRef}>{bois}</span>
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
                    </div>
                   

                    <div className="zone-ile">
                        <h1>Une nouvelle vie sur l'île</h1>
                        <Carte />
                         <div className="actionBar">
                        <button className="bouton-abri" onClick={() => changerLieu("abri")}>L'abri</button>
                        <button onClick={recolterBois} disabled={recoltesJour.bois >= 4}>Récolter du bois</button>
                        <button onClick={recolterFibres} disabled={recoltesJour.fibres >= 4}>Récolter des fibres</button>
                        <button onClick={recolterPierres} disabled={recoltesJour.pierres >= 2}>Récolter de la pierre</button>
                    </div>
                    </div>
                </div>

            </div>
        </main>
    );
}