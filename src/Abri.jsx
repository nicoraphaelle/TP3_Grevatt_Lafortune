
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
