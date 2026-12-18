import "../styles/Login.css";

import octopusImg from "../assets/octopus.webp";
import turtleImg from "../assets/turtle.webp";
import squidImg from "../assets/squid.webp";

export function AuthPageAnimals() {
  return (
    <>
      <div className="octopus">
        <img src={octopusImg} className="octopus-image" />
      </div>

      <div className="turtle">
        <img src={turtleImg} className="turtle-image" />
      </div>

      <div className="squid">
        <img src={squidImg} className="squid-image" />
      </div>
    </>
  );
}
