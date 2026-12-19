import octopusImg from '../assets/octopus.webp';
import squidImg from '../assets/squid.webp';
import turtleImg from '../assets/turtle.webp';

import '../styles/AuthPage.css';

export function AuthPageAnimals() {
  return (
    <>
      <img src={octopusImg} className='octopus' />
      <img src={turtleImg} className='turtle' />
      <img src={squidImg} className='squid' />
    </>
  );
}
