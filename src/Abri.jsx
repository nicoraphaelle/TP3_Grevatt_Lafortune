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