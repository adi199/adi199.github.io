import React from 'react';
import Lake from './Lake';
import { GITHUB_URL, RESUME_URL } from '../constants';

const Hero: React.FC = () => (
  <header className="hero">
    <Lake
      scene="dusk"
      alt="Pixel art of a lake at dusk. A small cabin with lit windows stands among pine trees under snowy mountains."
    />
    <div className="who">
      <h1>Aditya Singh</h1>
      <p>Senior Backend Engineer</p>
      <nav>
        <a href="#work">Experience</a>
        <a href="#projects">Projects</a>
        <a href={RESUME_URL}>Resume</a>
        <a href={GITHUB_URL}>GitHub</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>
  </header>
);

export default Hero;
