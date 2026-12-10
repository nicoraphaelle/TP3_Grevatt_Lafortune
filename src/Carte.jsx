
import { useEffect, useRef } from "react";
import p5 from "p5";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./Carte.css";

gsap.registerPlugin(useGSAP);

function Carte({ changerLieu }) {
  const container = useRef();
  const canvas = useRef(null);

  useEffect(() => {
    const sketch = (p) => {
      p.setup = () => {
        p.createCanvas(640, 360);
        p.noStroke();
      };

      p.draw = () => {
        // Ocean
        p.background("#65B1C4");

        // Sable
        p.fill("#E8D2A0");
        p.ellipse(320, 180, 520, 300);

        // Herbe
        p.fill("#83AE65");
        p.ellipse(320, 160, 440, 220);

        // Arbres
        for (let x = 220; x <= 400; x += 60) {
          p.fill("#94623F");
          p.rect(x, 65, 10, 35);

          p.fill("#3D5941");
          p.circle(x + 5, 55, 45);
        }

        // Bois sur la plage
        p.fill("#94623F");
        p.rect(110, 210, 55, 15);

        // Abri
        p.fill("#94623F");
        p.rect(440, 170, 80, 60);

        // Toit
        p.fill("#3D5941");
        p.triangle(425, 170, 480, 125, 535, 170);

        // Porte
        p.fill("#563B26");
        p.rect(468, 195, 24, 35);
      };
    };

    const dessin = new p5(sketch, canvas.current);

    return () => dessin.remove();
  }, []);

  // Animation GSAP de la carte
  useGSAP(() => {
    gsap.from(canvas.current, {
      opacity: 0,
      duration: 1
    });
  }, [container]);

  return (
    <div className="carte" ref={container}>
      <h1>Une nouvelle vie sur l'île</h1>

      <div className="carte-zone">

        <div ref={canvas}></div>

        <button
          className="bouton-plage"
          onClick={() => changerLieu("plage")}
        >
          La plage
        </button>

        <button
          className="bouton-interieur"
          onClick={() => changerLieu("interieur")}
        >
          L'intérieur
        </button>

        <button
          className="bouton-abri"
          onClick={() => changerLieu("abri")}
        >
          L'abri
        </button>

      </div>
    </div>
  );
}

export default Carte;
