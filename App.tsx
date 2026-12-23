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
        I’m a backend engineer in San Francisco. I build event-driven services, move large databases without taking them
        offline, and lately work on the LLM systems that sit on top of them.
      </p>
      <h2 id="work">Experience</h2>
      <Timeline items={EXPERIENCE} />
      <Projects />
      <Skills />
      <h2 id="education">Education</h2>
      <Timeline items={EDUCATION} />
      <p className="certs">
        I’m also certified as an AWS Solutions Architect, and hold Google’s Cybersecurity Professional Certificate.
      </p>
      <Contact />
    </main>
    <div className="night">
      <Lake scene="night" />
    </div>
  </>
);

export default App;
