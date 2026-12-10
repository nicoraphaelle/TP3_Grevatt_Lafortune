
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
        p.background("#4798AD");

        // Vagues
        p.fill("#83C5CD");

        for (let x = 10; x < 640; x += 65) {
          p.rect(x, 20, 20, 3);
          p.rect(x + 15, 340, 20, 3);
          p.rect(x, 320, 12, 3);
        }

        // Bord de l'eau
        p.fill("#A7D6CF");
        p.rect(65, 110, 510, 150);
        p.rect(105, 75, 430, 220);
        p.rect(170, 45, 300, 280);

        // Sable
        p.fill("#E8D2A0");
        p.rect(75, 120, 490, 130);
        p.rect(115, 85, 410, 200);
        p.rect(180, 55, 280, 260);

        // Herbe
        p.fill("#83AE65");
        p.rect(135, 125, 370, 105);
        p.rect(185, 95, 260, 180);
        p.rect(155, 150, 375, 70);

        // Chemins
        p.fill("#CDB683");
        p.rect(145, 235, 345, 15);
        p.rect(305, 145, 20, 100);

        // Arbres
        for (let x = 185; x <= 425; x += 60) {

          // Tronc
          p.fill("#795336");
          p.rect(x + 12, 100, 9, 20);

          // Feuillage
          p.fill("#345C3B");
          p.rect(x, 75, 34, 30);
          p.rect(x + 7, 65, 20, 35);

          p.fill("#53834B");
          p.rect(x + 5, 72, 24, 23);

          p.fill("#79A55C");
          p.rect(x + 9, 69, 12, 12);
        }

        // Herbes
        p.fill("#527E42");

        for (let x = 180; x < 400; x += 45) {
          p.rect(x, 190, 4, 10);
          p.rect(x + 7, 194, 4, 6);
        }

        // Pierres
        p.fill("#737B70");
        p.rect(340, 150, 20, 12);
        p.rect(375, 130, 16, 10);

        p.fill("#A2A99A");
        p.rect(344, 146, 12, 7);
        p.rect(379, 126, 10, 7);

        // Bois sur la plage
        p.fill("#825637");
        p.rect(110, 210, 55, 15);

        p.fill("#B68A55");
        p.rect(114, 210, 45, 5);

        // Abri
        p.fill("#AD794D");
        p.rect(440, 170, 80, 60);

        // Planches de bois
        p.fill("#8C5F3D");

        for (let y = 180; y < 230; y += 12) {
          p.rect(440, y, 80, 3);
        }

        // Toit pixelise
        p.fill("#684831");
        p.rect(425, 160, 110, 15);
        p.rect(440, 145, 80, 15);
        p.rect(455, 130, 50, 15);

        // Porte
        p.fill("#563B26");
        p.rect(468, 195, 24, 35);

        // Fenetres
        p.fill("#EAD397");
        p.rect(447, 181, 15, 15);
        p.rect(498, 181, 15, 15);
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
<<<<<<< HEAD
      
=======
>>>>>>> maximelaf

      <div className="carte-zone">

        <div ref={canvas}></div>

        

      </div>
    </div>
  );
}

export default Carte;

//COMMENTED OUT (conflit de syst. navigation) (NICO)

//<h1>Une nouvelle vie sur l'île</h1>

      /*<button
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
      */
