import { Link } from "react-router";
// Sépare le décor de Dany du code du sommeil de Nico pour les faire fonctionner ensemble (MAXIME)
import DecorAbri from "./DecorAbri.jsx";
import Atelier from "./components/Atelier.jsx";

//page "Abri" pour la deuxième environnement du site (NICO)

//3: CSS pour les boutons / liens
//4: *bonus* dreaming texte qui change 

import { useEffect, useRef, useState } from "react";

import {gsap} from "gsap"; //(NICO)

import { SplitText } from 'gsap/SplitText'; //outil que je veux utiliser pour l'animation du texte (NICO)
import { TextPlugin } from 'gsap/TextPlugin'; //outil que je veux utiliser pour transformation du contenu du texte (NICO)
gsap.registerPlugin(SplitText);
gsap.registerPlugin(TextPlugin);

import "./Abri.css"; //(DANY)
import Sleep from './components/Sleep.jsx' //(NICO)
//pendant que le joueur dort, les ressources de l'île sont regénérées (NICO)


export default function Abri({ setRecoltesJour, bois, setBois, fibres, setFibres,
  pierres, setPierres, cordes, setCordes, constructionsDecouvertes,
  setConstructionsDecouvertes, abriRenforce, setAbriRenforce, coinCuisine,
  setCoinCuisine }) {

  //refs pour gsap / transitions css du sommeil (NICO)
  const pageRef = useRef(null);
  const titleRef = useRef(null); //pour le gsap scatter animation du titre (NICO)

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

  return (
    <main className="page-abri" ref={pageRef}>
      <div className="turn">
                    <h2> Veuillez mettre votre appareil en mode paysage pour explorer l'île! </h2>
      </div>
      <div className="case">
        <div>
          <h1 ref={titleRef}>
            Votre Abri
          </h1>
          <div className={`abri-canvas ${sleep ? "sleeping" : ""}`}>
            <DecorAbri nightMix={nightMix} />
          </div>
        </div>
      <section className="actions">
        {/* Affiche les crafts dans l'abri quand on ne dort pas (MAXIME) */}
        {!sleep && <Atelier bois={bois} setBois={setBois}
        fibres={fibres} setFibres={setFibres}
        pierres={pierres} setPierres={setPierres}
        cordes={cordes} setCordes={setCordes}
        constructionsDecouvertes={constructionsDecouvertes}
        setConstructionsDecouvertes={setConstructionsDecouvertes}
        abriRenforce={abriRenforce} setAbriRenforce={setAbriRenforce}
        coinCuisine={coinCuisine} setCoinCuisine={setCoinCuisine} />}
        <div className="controlsContainer">
          <h2>Actions</h2>
        <div className="controls">
          <Sleep sleep={sleep} setSleep={setSleep} setRecoltesJour={setRecoltesJour} buttonRef={sleepButton} />
          {!sleep && <Link className="buttonLook"  to="/"> Retour à l'île </Link>}
          </div>
        </div>
        
      </section>
      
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
