import { Link } from "react-router";

//@MAXIME: fonction recoltesJour remplaces les fonctions boisRecoltesJour, fibresRecoltesJour et pierresRecoltesJour (NICO)
//@MAXIME: neccessaire pour donne accès à l'état de recoltesJour et le modi dans le composant Sleep (NICO)
export default function Jeu({ recoltesJour, setRecoltesJour, bois, setBois, fibres, setFibres, pierres, setPierres, cordes,
    setCordes, cordeDecouverte, setCordeDecouverte, constructionsDecouvertes, setConstructionsDecouvertes, abriRenforce, setAbriRenforce, coinCuisine, setCoinCuisine }) {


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
                        <li>Bois {bois}</li>
                        <li>Fibres {fibres}</li>
                        <li>Pierres {pierres}</li>
                        <li>Cordes {cordes}</li>
                    </ul>
                </div>
                <div className="container">

                    <div className="actionBar">
                        {constructionsDecouvertes && <button onClick={construireAbri} disabled={abriRenforce || bois < 4 ||
                            cordes < 1}>Renforcer l’abri — 4 bois + 1 corde</button>}
                        {constructionsDecouvertes && <button onClick={construireCuisine} disabled={coinCuisine || pierres < 2 || bois < 2 ||
                            cordes < 1}>Construire le coin cuisine — 2 pierres + 2 bois + 1 corde</button>}
                        <button onClick={recolterBois} disabled={recoltesJour.bois >= 4}>Récolter du bois</button>
                        <button onClick={recolterFibres} disabled={recoltesJour.fibres >= 4}>Récolter des fibres</button>
                        <button onClick={recolterPierres} disabled={recoltesJour.pierres >= 2}>Récolter de la pierre</button>
                        <button onClick={fabriquerCorde} disabled={fibres < 2}>Fabriquer une corde — 2 fibres</button>
                        <Link to="/abri">Aller à l'abri</Link>
                    </div>
                    {abriRenforce && <p>Abri renforcé construit !</p>}
                    {coinCuisine && <p>Coin cuisine installé !</p>}
                    {abriRenforce && coinCuisine && <section>
                        <h2>Votre nouvelle vie commence !</h2>
                        <p>Votre abri est renforcé et votre coin cuisine est prêt. Vous avez aménagé votre campement !</p>
                    </section>}
                    <div className="canvasPlaceholder">
                    </div>
                </div>

            </div>
        </main>
    );
}