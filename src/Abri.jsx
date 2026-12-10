//page "Abri" pour la deuxième environnement du site (NICO)

//3: CSS pour les boutons / liens
//4: *bonus* dreaming texte qui change 

import { Link } from "react-router"; //(MAXIME)
import { useEffect, useRef, useState } from "react"; 

import {gsap} from "gsap"; //(NICO)

import { SplitText } from 'gsap/SplitText'; //outil que je veux utiliser pour l'animation du texte (NICO)
import { TextPlugin } from 'gsap/TextPlugin'; //outil que je veux utiliser pour transformation du contenu du texte (NICO)
gsap.registerPlugin(SplitText); 
gsap.registerPlugin(TextPlugin); 

import p5 from "p5"; //(DANY)
import "./Abri.css"; //(DANY)
import Sleep from './components/Sleep.jsx' //(NICO)
//pendant que le joueur dort, les ressources de l'île sont regénérées (NICO)


export default function Abri({ setRecoltesJour }) {

   //refs pour gsap / transitions css du sommeil (NICO)
  const pageRef = useRef(null);
  const titleRef = useRef(null); //pour le gsap scatter animation du titre (NICO)

  const container = useRef();    //(DANY)
  const canvas = useRef(null);   //(DANY)

  const nightMix = useRef({ value: 0 });     // refs pour la transition visuelle vers la nuit (NICO)
  const sleepButton = useRef(null);          
  
  const [sleep, setSleep] = useState(false); //migration de l'état de sommeil vers le composant Sleep.jsx (NICO)



  //gsap scatter animation du titre, transition à l'état de sommeil (NICO)
  useEffect(() => {
    if (!sleep || !titleRef.current) return;

    const timelineTitle = gsap.timeline();
    const split = new SplitText(titleRef.current, { type: "chars" });
    timelineTitle
    .to(split.chars, {
      x: () => gsap.utils.random(-300, 300),
      y: () => gsap.utils.random(-300, 300),
      rotation: () => gsap.utils.random(-360, 360),
      opacity: 0,
      stagger: 0.025,
      duration: 3.5,
      ease: "back.in"
    })
    .to(pageRef.current,{
      backgroundColor: "#080322",
      duration:3,
      ease: "back.in"
    }, "<+=1")
    .to(nightMix.current, {
      value: 1,
      duration: 3,
      ease: "power1.inOut"
    }, "<")
    .to(titleRef.current,{
      opacity: 1,
      color: "#84d3d3",
      duration: 3,
      text: "Vos rêves",
      ease: "back.out"
    })
    .to(sleepButton.current, {
      backgroundColor: "#84d3d3",
      color: "#080322",
      duration: 3,
      ease: "power1.inOut"
    }, "<")

    return () => {
      timelineTitle.revert();
      split.revert();
  };
  // termination du "cleanup"/reset
  },[sleep]);

  // sketch p5.js du jour + canvas setup (DANY)
  // nightMix (NICO)
  useEffect(() => {
    const sketch = (p) => {
      p.setup = () => {
        p.createCanvas(640, 360);
        p.noStroke();
      };

      p.draw = () => {
        const mix = (dayColor, nightColor) =>
          p.lerpColor(p.color(dayColor), p.color(nightColor), nightMix.current.value);
        const colors = {
          background: mix("#83AE65", "#080322"),
          camp: mix("#E8D2A0", "#565275"),
          path: mix("#CDB683", "#625742"),
          tree: mix("#795336", "#493a32"),
          foliage: mix("#345C3B", "#1e392f"),
          foliageLight: mix("#53834B", "#2d5140"),
          foliageLightest: mix("#79A55C", "#466044"),
          shelter: mix("#AD794D", "#765940"),
          planks: mix("#8C5F3D", "#594536"),
          roof: mix("#684831", "#45372e"),
          roofDetail: mix("#936B43", "#5d4937"),
          window: mix("#EAD397", "#b39f6f"),
          wood: mix("#825637", "#513b2c"),
          woodLight: mix("#B68A55", "#735638"),
          grass: mix("#527E42", "#354b31"),
          outline: mix("#563B26", "#302921"),
        };

        // Herbe
        p.background(colors.background);

        // Terrain du campement
        p.fill(colors.camp);
        p.rect(100, 90, 440, 200);
        p.rect(130, 65, 380, 250);

        // Chemin
        p.fill(colors.path);
        p.rect(290, 290, 60, 70);

        // Arbres
        for (let x = 45; x < 600; x += 100) {
          // Tronc
          p.fill(colors.tree);
          p.rect(x + 12, 65, 9, 20);

          // Feuillage
          p.fill(colors.foliage);
          p.rect(x, 40, 34, 30);
          p.rect(x + 7, 30, 20, 35);

          p.fill(colors.foliageLight);
          p.rect(x + 5, 37, 24, 23);

          p.fill(colors.foliageLightest);
          p.rect(x + 9, 34, 12, 12);
        }

        // Ombre de l'abri
        p.fill(colors.path);
        p.rect(210, 235, 220, 25);

        // Structure de l'abri
        p.fill(colors.shelter);
        p.rect(220, 130, 200, 120);

        // Planches de bois
        p.fill(colors.planks);

        for (let y = 145; y < 250; y += 20) {
          p.rect(220, y, 200, 4);
        }

        // Toit
        p.fill(colors.roof);
        p.rect(190, 115, 260, 25);
        p.rect(210, 90, 220, 25);
        p.rect(240, 65, 160, 25);
        p.rect(270, 40, 100, 25);

        // Details du toit
        p.fill(colors.roofDetail);
        p.rect(200, 115, 240, 8);
        p.rect(220, 90, 200, 8);
        p.rect(250, 65, 140, 8);

        // Porte
        p.fill(colors.outline);
        p.rect(290, 180, 60, 70);

        // Poignee
        p.fill(colors.window);
        p.rect(340, 215, 5, 5);

        // Contours des fenetres
        p.fill(colors.roof);
        p.rect(235, 160, 35, 35);
        p.rect(370, 160, 35, 35);

        // Fenetres
        p.fill(colors.window);
        p.rect(240, 165, 25, 25);
        p.rect(375, 165, 25, 25);

        // Details des fenetres
        p.fill(colors.roof);
        p.rect(250, 165, 5, 25);
        p.rect(240, 175, 25, 5);
        p.rect(385, 165, 5, 25);
        p.rect(375, 175, 25, 5);

        // Coffre
        p.fill(colors.wood);
        p.rect(130, 225, 55, 35);

        p.fill(colors.woodLight);
        p.rect(125, 220, 65, 10);

        p.fill(colors.window);
        p.rect(152, 230, 10, 12);

        // Reserve de bois
        for (let x = 465; x <= 505; x += 20) {
          p.fill(colors.wood);
          p.rect(x, 245, 15, 35);

          p.fill(colors.woodLight);
          p.rect(x, 245, 15, 8);
        }

        // Petites herbes
        p.fill(colors.grass);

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

  //
  return (
    <main ref={pageRef} >

      <div className="topText">
        <h1 ref={titleRef}>
         Votre Abri
         </h1>
      </div>
    
      <div className="abri" ref={container}>
        <div ref={canvas} className={`abri-canvas ${sleep ? "sleeping" : ""}`} />
      </div>

      <div className="controls">
        <Sleep sleep={sleep} setSleep={setSleep} setRecoltesJour={setRecoltesJour} buttonRef={sleepButton} />
        {!sleep && <Link  to="/"> Retour à l'île </Link>}
      </div>
      
    </main>
  )
}

//references + tutorials:
// https://react.dev/learn/conditional-rendering#logical-and-operator (NICO)
// https://gsap.com/docs/v3/Plugins/TextPlugin/ text plugin (NICO)
// https://gsap.com/docs/v3/GSAP/gsap.utils/ ref pour random (NICO)
// https://gsap.com/docs/v3/Eases/CustomEase/#description eases (NICO)
// https://gsap.com/resources/position-parameter/ positions timeline (NICO)
// https://gsap.com/docs/v3/GSAP/CorePlugins/CSS css clear props (NICO)
// https://p5js.org/reference/p5/mix/ mix p5js (NICO)