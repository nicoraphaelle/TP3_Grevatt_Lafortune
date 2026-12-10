import { useNavigate } from "react-router";
import { Link } from "react-router";
import { useRef, useEffect } from "react";
import NavigationIle from "../NavigationIle.jsx";
import gsap from "gsap";
import Carte from "../Carte";


export default function Jeu({ recoltesJour, setRecoltesJour, bois, setBois, fibres, setFibres, pierres, setPierres, cordes,
    setCordes, cordeDecouverte, setCordeDecouverte, constructionsDecouvertes, setConstructionsDecouvertes, abriRenforce, setAbriRenforce,
    coinCuisine, setCoinCuisine }) {

    const boisRef = useRef(null);
    const abriMessageRef = useRef(null);
    const naviguer = useNavigate();

    function changerLieu(destination) {
        if (destination === "abri") {
            naviguer("/abri");
        }
    }

    useEffect(() => {
        if (!abriRenforce) {
            return;
        }
        const animation = gsap.fromTo(abriMessageRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 });
        return () => {
            animation.revert();
        };
    }, [abriRenforce]);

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
            <div className="turn">
                    <h2> Veuillez mettre votre appareil en mode paysage pour voir l'île! </h2>
            </div>
            <div className="gameHUD">
                <div className="title">
                    <h1>Une nouvelle vie sur l'île</h1>
                </div>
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
                        {constructionsDecouvertes && <button onClick={construireAbri} disabled={abriRenforce || bois < 4 ||
                            cordes < 1}>Renforcer l’abri — 4 bois + 1 corde</button>}
                        {constructionsDecouvertes && <button onClick={construireCuisine} disabled={coinCuisine || pierres < 2 || bois < 2 ||
                            cordes < 1}>Construire le coin cuisine — 2 pierres + 2 bois + 1 corde</button>}
                        <button onClick={recolterBois} disabled={recoltesJour.bois >= 4}>Récolter du bois</button>
                        <button onClick={recolterFibres} disabled={recoltesJour.fibres >= 4}>Récolter des fibres</button>
                        <button onClick={recolterPierres} disabled={recoltesJour.pierres >= 2}>Récolter de la pierre</button>
                        <button onClick={fabriquerCorde} disabled={fibres < 2}>Fabriquer une corde — 2 fibres</button>
                        <Link className="buttonLook" to="/abri">Aller à l'abri</Link>

                    </div>
                    {abriRenforce && <p ref={abriMessageRef}>Abri renforcé construit !</p>}
                    {coinCuisine && <p>Coin cuisine installé !</p>}
                    {abriRenforce && coinCuisine && <section>
                        <h2>Votre nouvelle vie commence !</h2>
                        <p>Votre abri est renforcé et votre coin cuisine est prêt. Vous avez aménagé votre campement !</p>
                    </section>}
         </div>
    </main>
    );
}