
import { useEffect, useRef } from "react";
import p5 from "p5";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./Abri.css";

gsap.registerPlugin(useGSAP);

function DecorAbri({ nightMix, interieur }) {
  const container = useRef();
  const canvas = useRef(null);

  useEffect(() => {
    const sketch = (p) => {
      p.setup = () => {
        p.createCanvas(640, 360);
        p.noStroke();
      };

      p.draw = () => {

        // Transition des couleurs jour/nuit (NICO)
        const mix = (dayColor, nightColor) =>
          p.lerpColor(
            p.color(dayColor),
            p.color(nightColor),
            nightMix.current.value
          );

        const colors = {
          background: mix("#83AE65", "#080322"),
          camp: mix("#E8D2A0", "#565275"),
          chemin: mix("#CDB683", "#625742"),
          arbres: mix("#795336", "#493a32"),
          feulliage1: mix("#345C3B", "#1e392f"),
          feulliage2: mix("#53834B", "#2d5140"),
          feulliage3: mix("#79A55C", "#466044"),
          abri: mix("#AD794D", "#765940"),
          planches: mix("#8C5F3D", "#594536"),
          toit: mix("#684831", "#45372e"),
          toit2: mix("#936B43", "#5d4937"),
          fenetres: mix("#EAD397", "#b39f6f"),
          bois1: mix("#825637", "#513b2c"),
          bois2: mix("#B68A55", "#735638"),
          herbes: mix("#527E42", "#354b31"),
          porte: mix("#563B26", "#302921")
        };

        // INTERIEUR DE L'ABRI (DANY)

        if (interieur) {

          // Fond
          p.background(colors.porte);

          // Plancher
          p.fill(colors.bois2);
          p.rect(45, 65, 550, 265);

          // Planches du sol
          p.fill(colors.toit2);

          for (let y = 65; y < 330; y += 20) {
            p.rect(45, y, 550, 2);
          }

          for (let x = 45; x < 595; x += 110) {
            p.rect(x, 65, 2, 265);
          }

          // Murs
          p.fill(colors.arbres);
          p.rect(45, 25, 550, 45);

          p.fill(colors.toit);
          p.rect(45, 25, 12, 305);
          p.rect(583, 25, 12, 305);

          // Fenetre
          p.fill(colors.porte);
          p.rect(280, 30, 80, 35);

          p.fill(mix("#9CC7B8", "#344364"));
          p.rect(286, 35, 68, 25);

          p.fill(colors.arbres);
          p.rect(317, 35, 6, 25);

          // Structure du lit
          p.fill(colors.arbres);
          p.rect(80, 85, 100, 145);

          // Matelas
          p.fill(colors.camp);
          p.rect(90, 95, 80, 125);

          // Oreiller
          p.fill(mix("#FFF1D6", "#A29AB1"));
          p.rect(98, 103, 64, 35);

          // Couverture
          p.fill(colors.feulliage2);
          p.rect(90, 145, 80, 75);

          p.fill(colors.feulliage3);
          p.rect(90, 145, 80, 10);

          // Table de fabrication
          p.fill(colors.bois1);
          p.rect(425, 90, 125, 70);

          p.fill(colors.abri);
          p.rect(418, 83, 139, 50);

          // Outils sur la table
          p.fill(mix("#737B70", "#45485A"));
          p.rect(435, 95, 32, 22);

          p.fill(colors.toit);
          p.rect(485, 95, 50, 8);
          p.rect(500, 105, 8, 20);

          // Coffre
          p.fill(colors.bois1);
          p.rect(450, 230, 85, 50);

          p.fill(colors.abri);
          p.rect(445, 225, 95, 24);

          p.fill(colors.fenetres);
          p.rect(485, 242, 15, 12);

          // Tapis
          p.fill(colors.toit2);
          p.rect(235, 160, 160, 100);

          p.fill(colors.camp);
          p.rect(245, 170, 140, 80);

          p.fill(colors.background);
          p.rect(255, 180, 120, 60);

          // Motifs du tapis
          p.fill(colors.feulliage2);
          p.rect(305, 190, 20, 40);
          p.rect(295, 200, 40, 20);

          // Porte de sortie
          p.fill(colors.porte);
          p.rect(290, 310, 60, 50);

          p.fill(colors.bois1);
          p.rect(295, 315, 50, 45);

        } else {

          // EXTERIEUR DE L'ABRI (DANY)

          // Herbe
          p.background(colors.background);

          // Terrain du campement
          p.fill(colors.camp);
          p.rect(100, 90, 440, 200);
          p.rect(130, 65, 380, 250);

          // Chemin
          p.fill(colors.chemin);
          p.rect(290, 290, 60, 70);

          // Arbres
          for (let x = 45; x < 600; x += 100) {

            p.fill(colors.arbres);
            p.rect(x + 12, 65, 9, 20);

            p.fill(colors.feulliage1);
            p.rect(x, 40, 34, 30);
            p.rect(x + 7, 30, 20, 35);

            p.fill(colors.feulliage2);
            p.rect(x + 5, 37, 24, 23);

            p.fill(colors.feulliage3);
            p.rect(x + 9, 34, 12, 12);
          }

          // Ombre de l'abri
          p.fill(colors.chemin);
          p.rect(210, 235, 220, 25);

          // Structure de l'abri
          p.fill(colors.abri);
          p.rect(220, 130, 200, 120);

          // Planches de bois
          p.fill(colors.planches);

          for (let y = 145; y < 250; y += 20) {
            p.rect(220, y, 200, 4);
          }

          // Toit
          p.fill(colors.toit);
          p.rect(190, 115, 260, 25);
          p.rect(210, 90, 220, 25);
          p.rect(240, 65, 160, 25);
          p.rect(270, 40, 100, 25);

          // Details du toit
          p.fill(colors.toit2);
          p.rect(200, 115, 240, 8);
          p.rect(220, 90, 200, 8);
          p.rect(250, 65, 140, 8);

          // Porte
          p.fill(colors.porte);
          p.rect(290, 180, 60, 70);

          // Poignee
          p.fill(colors.fenetres);
          p.rect(340, 215, 5, 5);

          // Contours des fenetres
          p.fill(colors.toit);
          p.rect(235, 160, 35, 35);
          p.rect(370, 160, 35, 35);

          // Fenetres
          p.fill(colors.fenetres);
          p.rect(240, 165, 25, 25);
          p.rect(375, 165, 25, 25);

          // Details des fenetres
          p.fill(colors.toit);
          p.rect(250, 165, 5, 25);
          p.rect(240, 175, 25, 5);
          p.rect(385, 165, 5, 25);
          p.rect(375, 175, 25, 5);

          // Coffre
          p.fill(colors.bois1);
          p.rect(130, 225, 55, 35);

          p.fill(colors.bois2);
          p.rect(125, 220, 65, 10);

          p.fill(colors.fenetres);
          p.rect(152, 230, 10, 12);

          // Reserve de bois
          for (let x = 465; x <= 505; x += 20) {
            p.fill(colors.bois1);
            p.rect(x, 245, 15, 35);

            p.fill(colors.bois2);
            p.rect(x, 245, 15, 8);
          }

          // Petites herbes
          p.fill(colors.herbes);

          for (let y = 140; y < 350; y += 75) {
            p.rect(25, y, 5, 12);
            p.rect(33, y + 5, 5, 7);

            p.rect(560, y, 5, 12);
            p.rect(568, y + 5, 5, 7);
          }
        }
      };
    };

    const dessin = new p5(sketch, canvas.current);

    return () => dessin.remove();

  }, [interieur, nightMix]);

  // Animation GSAP de l'abri (DANY)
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
      <div ref={canvas}></div>
    </div>
  );
}

export default DecorAbri;

//references + tutorials:
// https://react.dev/learn/conditional-rendering#logical-and-operator (NICO)
// https://gsap.com/docs/v3/Plugins/TextPlugin/ text plugin (NICO)
// https://gsap.com/docs/v3/GSAP/gsap.utils/ ref pour random (NICO)
// https://gsap.com/docs/v3/Eases/CustomEase/#description eases (NICO)
// https://gsap.com/resources/position-parameter/ positions timeline (NICO)
// https://gsap.com/docs/v3/GSAP/CorePlugins/CSS css clear props (NICO)
// https://p5js.org/reference/p5/mix/ mix p5js (NICO)

// References (DANY)
// https://p5js.org/reference/p5/rect/
// https://p5js.org/reference/p5/fill/
// https://p5js.org/reference/p5/background/
// https://p5js.org/reference/p5/lerpColor/
// https://react.dev/reference/react/useEffect
