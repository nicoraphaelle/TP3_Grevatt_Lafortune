import { useRef, useEffect } from "react";
import gsap from "gsap";

// Fabriquer des cordes et construire les améliorations du campement (MAXIME)
export default function Atelier({ bois, setBois, fibres, setFibres, pierres, setPierres,
    cordes, setCordes, constructionsDecouvertes, setConstructionsDecouvertes,
    abriRenforce, setAbriRenforce, coinCuisine, setCoinCuisine }) {

    const abriMessageRef = useRef(null);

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
    // Fait apparaître le message quand on a renforcé l'abri (MAXIME)
    useEffect(() => {
        if (!abriRenforce) {
            return;
        }
        const animation = gsap.fromTo(abriMessageRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 });
        return () => {
            animation.revert();
        };
    }, [abriRenforce]);

    return (
        <section className="atelier">
            <h2>Atelier</h2>
            {constructionsDecouvertes && <button onClick={construireAbri} disabled={abriRenforce || bois < 4 ||
                cordes < 1}>Renforcer l’abri — 4 bois + 1 corde</button>}
            {constructionsDecouvertes && <button onClick={construireCuisine} disabled={coinCuisine || pierres < 2 || bois < 2 ||
                cordes < 1}>Construire le coin cuisine — 2 pierres + 2 bois + 1 corde</button>}
            <button onClick={fabriquerCorde} disabled={fibres < 2}>Fabriquer une corde — 2 fibres</button>
            {abriRenforce && <p ref={abriMessageRef}>Abri renforcé construit !</p>}
            {coinCuisine && <p>Coin cuisine installé !</p>}
            {abriRenforce && coinCuisine && <section>
                <h2>Votre nouvelle vie commence !</h2>
                <p>Votre abri est renforcé et votre coin cuisine est prêt. Vous avez aménagé votre campement !</p>
            </section>}
        </section>
    );
}