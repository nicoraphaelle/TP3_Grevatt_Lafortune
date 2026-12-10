
import { Link } from "react-router";
import DecorAbri from "./DecorAbri.jsx";
import { useEffect, useRef, useState } from "react";

import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(SplitText);
gsap.registerPlugin(TextPlugin);

import "./Abri.css";
import Sleep from "./components/Sleep.jsx";

export default function Abri({ setRecoltesJour }) {

  // References pour les animations (NICO)
  const pageRef = useRef(null);
  const titleRef = useRef(null);
  const nightMix = useRef({ value: 0 });
  const sleepButton = useRef(null);

  // Etat du sommeil (NICO)
  const [sleep, setSleep] = useState(false);

  // Etat de la vue interieur/exterieur (DANY)
  const [interieur, setInterieur] = useState(false);

  // Animation du sommeil (NICO)
  useEffect(() => {
    if (!sleep || !titleRef.current) return;

    const timelineTitle = gsap.timeline();
    const split = new SplitText(titleRef.current, {
      type: "chars"
    });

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
      .to(pageRef.current, {
        backgroundColor: "#080322",
        duration: 3,
        ease: "back.in"
      }, "<+=1")
      .to(nightMix.current, {
        value: 1,
        duration: 3,
        ease: "power1.inOut"
      }, "<")
      .to(titleRef.current, {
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
      }, "<");

    return () => {
      timelineTitle.revert();
      split.revert();
    };
  }, [sleep]);

  return (
    <main ref={pageRef}>

      <h1 ref={titleRef}>
        Votre Abri
      </h1>

      <div className={`abri-canvas ${sleep ? "sleeping" : ""}`}>
        <DecorAbri
          nightMix={nightMix}
          interieur={interieur}
        />
      </div>

      <div className="controls">

        <Sleep
          sleep={sleep}
          setSleep={setSleep}
          setRecoltesJour={setRecoltesJour}
          buttonRef={sleepButton}
        />

        {/* Navigation interieur/exterieur (DANY) */}
        {!sleep && (
          <button
            className="buttonLook"
            onClick={() => setInterieur(!interieur)}
          >
            {interieur
              ? "Sortir de l'abri"
              : "Entrer dans l'abri"}
          </button>
        )}

        {!sleep && (
          <Link className="buttonLook" to="/">
            Retour à l'île
          </Link>
        )}

      </div>
    </main>
  );
}

// References (NICO)
// https://react.dev/learn/conditional-rendering
// https://gsap.com/docs/v3/Plugins/TextPlugin/
// https://gsap.com/docs/v3/GSAP/gsap.utils/
// https://gsap.com/docs/v3/Eases/CustomEase/#description
// https://gsap.com/resources/position-parameter/
// https://gsap.com/docs/v3/GSAP/CorePlugins/CSS
// https://p5js.org/reference/p5/mix/

// References (DANY)
// Cours - Semaine 12 : useState et onClick
// https://react.dev/reference/react/useState
// https://react.dev/learn/conditional-rendering
// https://react.dev/learn/responding-to-events