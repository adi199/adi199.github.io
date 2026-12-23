import React from 'react';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Lake from './components/Lake';
import { EDUCATION, EXPERIENCE } from './constants';

const App: React.FC = () => (
  <>
    <Hero />
    <main>
      <p className="intro">
        Hi, I’m Aditya, a software engineer. I like taking a product from first idea to something people use, and lately
        I’ve been building AI agents.
      </p>
      <h2 id="work">Experience</h2>
      <Timeline items={EXPERIENCE} />
      <Projects />
      <Skills />
      <h2 id="education">Education</h2>
      <Timeline items={EDUCATION} />
      <Contact />
    </main>
    <div className="night">
      <Lake scene="night" />
    </div>
  </>
);

export default App;
