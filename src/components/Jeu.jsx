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

    function fabriquerCorde() {
        if (fibres < 2) { return; }
        setFibres(quantitePrecedente => quantitePrecedente - 2);
        setCordes(quantitePrecedente => quantitePrecedente + 1);
        setConstructionsDecouvertes(true);
    }

    function construireAbri() {
        if (abriRenforce) { return; }
        if (bois < 4 || cordes < 1) { return; }
        if (!constructionsDecouvertes) { return; }
        setBois(quantitePrecedente => quantitePrecedente - 4);
        setCordes(quantitePrecedente => quantitePrecedente - 1);
        setAbriRenforce(true);

    }

    function construireCuisine() {
        if (coinCuisine) { return; }
        if (pierres < 2 || bois < 2 || cordes < 1) { return; }
        if (!constructionsDecouvertes) { return; }
        setBois(quantitePrecedente => quantitePrecedente - 2);
        setCordes(quantitePrecedente => quantitePrecedente - 1);
        setPierres(quantitePrecedente => quantitePrecedente - 2);
        setCoinCuisine(true);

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
                        {constructionsDecouvertes && <button onClick={construireAbri} disabled={abriRenforce || bois < 4 ||
                            cordes < 1}>Renforcer l’abri — 4 bois + 1 corde</button>}
                        {constructionsDecouvertes && <button onClick={construireCuisine} disabled={coinCuisine || pierres < 2 || bois < 2 ||
                            cordes < 1}>Construire le coin cuisine — 2 pierres + 2 bois + 1 corde</button>}
                        <button onClick={recolterBois} disabled={recoltesJour.bois >= 4}>Récolter du bois</button>
                        <button onClick={recolterFibres} disabled={recoltesJour.fibres >= 4}>Récolter des fibres</button>
                        <button onClick={recolterPierres} disabled={recoltesJour.pierres >= 2}>Récolter de la pierre</button>
                        <button onClick={fabriquerCorde} disabled={fibres < 2}>Fabriquer une corde — 2 fibres</button>

                    </div>                  

                    <div>
                        <Carte changerLieu={changerLieu} />
                    </div>
                </div>

            </div>
        </main>
    );
}