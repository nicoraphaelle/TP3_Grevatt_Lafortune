import { useState } from "react";
import Carte from "./Carte";
import Abri from "./Abri";

function NavigationIle({setRecoltesJour}) {
  const [lieu, setLieu] = useState("carte");

  return (
    <div>
      {lieu === "carte" && (
        <Carte changerLieu={setLieu} />
      )}
      </div>
  );
}
export default NavigationIle;
      
//COMMENTED OUT (conflit de syst. navigation) (NICO)
      /*{lieu === "plage" && (
        <h1>La plage</h1>
      )}

      {lieu === "interieur" && (
        <h1>L'intérieur de l'île</h1>
      )}

      {lieu === "abri" && (
        <Abri setRecoltesJour={setRecoltesJour} />
      )}

      {lieu !== "carte" && (
        <button onClick={() => setLieu("carte")}>
          Retour à la carte
        </button>
      )}*/
      
    
