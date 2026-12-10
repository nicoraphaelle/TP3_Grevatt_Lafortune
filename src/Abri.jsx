
import { useEffect, useRef } from "react";
import p5 from "p5";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./Abri.css";

gsap.registerPlugin(useGSAP);

function Abri() {
  const container = useRef();
  const canvas = useRef(null);

  useEffect(() => {
    const sketch = (p) => {
      p.setup = () => {
        p.createCanvas(640, 360);
        p.noStroke();
      };

      p.draw = () => {
        // Herbe
        p.background("#83AE65");

        // Terrain du campement
        p.fill("#E8D2A0");
        p.rect(100, 90, 440, 200);
        p.rect(130, 65, 380, 250);

        // Chemin
        p.fill("#CDB683");
        p.rect(290, 290, 60, 70);

        // Arbres
        for (let x = 45; x < 600; x += 100) {
          // Tronc
          p.fill("#795336");
          p.rect(x + 12, 65, 9, 20);

          // Feuillage
          p.fill("#345C3B");
          p.rect(x, 40, 34, 30);
          p.rect(x + 7, 30, 20, 35);

          p.fill("#53834B");
          p.rect(x + 5, 37, 24, 23);

          p.fill("#79A55C");
          p.rect(x + 9, 34, 12, 12);
        }

        // Ombre de l'abri
        p.fill("#CDB683");
        p.rect(210, 235, 220, 25);

        // Structure de l'abri
        p.fill("#AD794D");
        p.rect(220, 130, 200, 120);

        // Planches de bois
        p.fill("#8C5F3D");

        for (let y = 145; y < 250; y += 20) {
          p.rect(220, y, 200, 4);
        }

        // Toit
        p.fill("#684831");
        p.rect(190, 115, 260, 25);
        p.rect(210, 90, 220, 25);
        p.rect(240, 65, 160, 25);
        p.rect(270, 40, 100, 25);

        // Details du toit
        p.fill("#936B43");
        p.rect(200, 115, 240, 8);
        p.rect(220, 90, 200, 8);
        p.rect(250, 65, 140, 8);

        // Porte
        p.fill("#563B26");
        p.rect(290, 180, 60, 70);

        // Poignee
        p.fill("#EAD397");
        p.rect(340, 215, 5, 5);

        // Contours des fenetres
        p.fill("#684831");
        p.rect(235, 160, 35, 35);
        p.rect(370, 160, 35, 35);

        // Fenetres
        p.fill("#EAD397");
        p.rect(240, 165, 25, 25);
        p.rect(375, 165, 25, 25);

        // Details des fenetres
        p.fill("#684831");
        p.rect(250, 165, 5, 25);
        p.rect(240, 175, 25, 5);
        p.rect(385, 165, 5, 25);
        p.rect(375, 175, 25, 5);

        // Coffre
        p.fill("#825637");
        p.rect(130, 225, 55, 35);

        p.fill("#B68A55");
        p.rect(125, 220, 65, 10);

        p.fill("#EAD397");
        p.rect(152, 230, 10, 12);

        // Reserve de bois
        for (let x = 465; x <= 505; x += 20) {
          p.fill("#825637");
          p.rect(x, 245, 15, 35);

          p.fill("#B68A55");
          p.rect(x, 245, 15, 8);
        }

        // Petites herbes
        p.fill("#527E42");

        for (let y = 140; y < 350; y += 75) {
          p.rect(25, y, 5, 12);
          p.rect(33, y + 5, 5, 7);

          p.rect(560, y, 5, 12);
          p.rect(568, y + 5, 5, 7);
        }
      };
    };

    const dessin = new p5(sketch, canvas.current);

    return () => dessin.remove();
  }, []);

  // Animation GSAP de l'abri
  useGSAP(() => {
    gsap.from(canvas.current, {
      y: 30,
      opacity: 0,
      duration: 1,
      ease: "power2.inOut"
    });
  }, [container]);

  return (
    <div className="abri" ref={container}>
      <h1>L'abri</h1>
      <div ref={canvas}></div>
    </div>
  );
}

export default Abri;
