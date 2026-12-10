import { Link } from "react-router";

//page "Abri" pour la deuxième environnement du site (NICO)
//1: Creer des bels visuels pour l'état de sommeil (p5js) (NICO)
//2: Ajouter un animation GSAP pour la transition de l'état de sommeil à l'état de réveil (NICO)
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

  const canvasCase = useRef(null); //pas utilise
  const canvas = useRef(null);

  const nightReady = useRef(false); //trigger pour les visuels de nuit, faux par defaut (NICO)
  
  const [sleep, setSleep] = useState(false); //migration de l'état de sommeil vers le composant Sleep.jsx (NICO)
  const sleepRef = useRef(sleep); //Créer une référence pour l'état de sommeil (NICO)

  // Mettre à jour la référence de sommeil lorsque l'état change
  useEffect(() => {
    sleepRef.current = sleep;
  }, [sleep]);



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
      backgroundColor: "#000000",
      duration:3,
      ease: "back.in"
    }, "<+=1")
    .to(titleRef.current,{
      delay: .75,
      opacity: 1,
      color: "#3adada",
      duration: 3,
      text: "Vos rêves",
      ease: "back.out"
    })

    //could be earlier / smoother (NICO)
    .call(() => {
      nightReady.current=true;
    });
    return () => {
      timelineTitle.revert();
      split.revert();
      nightReady.current = false;
  };
  // termination du "cleanup"/reset
  },[sleep]);

  // sketch p5.js du jour + canvas setup (DANY)
  useEffect(() => {
    const sketch = (p) => {
      p.setup = () => {
        p.createCanvas(640, 360);
        p.noStroke();
      };

      p.draw = () => {
        // Utiliser la référence de sommeil pour déterminer l'état actuel (NICO)
        const sleeping = sleepRef.current;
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

        //visuels de la nuit
        //test objet
        if (nightReady.current){
          p.fill("#000000")
          p.rect(290, 180, 60, 70);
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
    
      <div ref={canvasCase}>
        <div ref={canvas} className={`abri-canvas ${sleep ? "sleeping" : ""}`} />
      </div>

      <div className="controls">
        <Sleep sleep={sleep} setSleep={setSleep} setRecoltesJour={setRecoltesJour} />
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
// https://gsap.com/docs/v3/GSAP/Timeline/call()/ call (NICO)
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
