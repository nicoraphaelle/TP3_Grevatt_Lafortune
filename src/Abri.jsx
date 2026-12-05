import { Link } from "react-router"; //(MAXIME)
import { useEffect, useRef, useState } from "react"; 
import p5 from "p5"; //(DANY)
import "./Abri.css"; //(DANY)

//page "Abri" pour la deuxième environnement du site (NICO)
import Sleep from './components/Sleep.jsx'
//pendant que le joueur dort, les ressources de l'île sont regénérées (NICO)
//p5js est le travail de DANY
export default function Abri({ setRecoltesJour }) {
   const canvas = useRef(null);
   const [sleep, setSleep] = useState(false); //migration de l'état de sommeil vers le composant Sleep.jsx (NICO)

  useEffect(() => {
    const sketch = (p) => {
      p.setup = () => {
        p.createCanvas(640, 360);
        p.noStroke();
      };

      p.draw = () => {
        // Herbe
        p.background("#83AE65");

        // Sable
        p.fill("#E8D2A0");
        p.rect(100, 80, 440, 220);

        // Abri
        p.fill("#94623F");
        p.rect(220, 130, 200, 120);

        // Toit
        p.fill("#3D5941");
        p.triangle(190, 130, 320, 40, 450, 130);

        // Porte
        p.fill("#563B26");
        p.rect(290, 180, 60, 70);
      };
    };

    const dessin = new p5(sketch, canvas.current);

    return () => dessin.remove();
  }, []);

  return (
    <main>
      <h1 className={sleep ? "sleeping" : ""}>Votre Abri</h1>
      <div
        ref={canvas}
        className={`abri-canvas ${sleep ? "sleeping" : ""}`}
      />
      <div className="controls">
        <Sleep sleep={sleep} setSleep={setSleep} setRecoltesJour={setRecoltesJour} />
        <Link to="/">Retour à l'île</Link>
      </div>
    </main>
  )
}