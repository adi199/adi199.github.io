import React, { useEffect, useRef, useState } from 'react';
import { mountCarousel } from '../art/carousel';
import { PROJECTS } from '../constants';

const Arrow: React.FC<{ path: string }> = ({ path }) => (
  <svg viewBox="0 0 7 7" fill="currentColor" aria-hidden="true">
    <path d={path} />
  </svg>
);

const Projects: React.FC = () => {
  const reel = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLCanvasElement>(null);
  const string = useRef<HTMLDivElement>(null);
  const lamps = useRef<HTMLCanvasElement>(null);
  const carousel = useRef<ReturnType<typeof mountCarousel> | null>(null);
  const [selected, setSelected] = useState(0);
  // the text only steps in once someone has moved the carousel
  const [moved, setMoved] = useState(false);
  const project = PROJECTS[selected];

  useEffect(() => {
    const mounted = mountCarousel({
      reel: reel.current!,
      picture: picture.current!,
      string: string.current!,
      lamps: lamps.current!,
      names: PROJECTS.map(p => p.picture),
      onSelect: index => {
        setSelected(index);
        setMoved(true);
      },
    });
    carousel.current = mounted;
    return () => mounted.destroy();
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const by = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
    if (!by || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    carousel.current?.step(by);
  };

  return (
    <section
      id="projects"
      className="projects"
      aria-roledescription="carousel"
      aria-labelledby="projects-title"
      onKeyDown={onKeyDown}
    >
      <h2 id="projects-title">Projects</h2>
      <div className="reel" ref={reel}>
        <canvas ref={picture} role="img" aria-label={project.pictureAlt} />
      </div>
      <div className="controls">
        <button type="button" className="step" aria-label="Previous project" onClick={() => carousel.current?.step(-1)}>
          <Arrow path="M4 0h2v1H4zM3 1h2v1H3zM2 2h2v1H2zM1 3h2v1H1zM2 4h2v1H2zM3 5h2v1H3zM4 6h2v1H4z" />
        </button>
        <div className="lanterns" ref={string}>
          <canvas ref={lamps} aria-hidden="true" />
          <div>
            {PROJECTS.map((p, i) => (
              <button
                key={p.title}
                type="button"
                aria-current={i === selected ? 'true' : undefined}
                onClick={() => carousel.current?.goTo(i)}
              >
                <span>{p.title}</span>
              </button>
            ))}
          </div>
        </div>
        <button type="button" className="step" aria-label="Next project" onClick={() => carousel.current?.step(1)}>
          <Arrow path="M1 0h2v1H1zM2 1h2v1H2zM3 2h2v1H3zM4 3h2v1H4zM3 4h2v1H3zM2 5h2v1H2zM1 6h2v1H1z" />
        </button>
      </div>
      <div className="project" aria-live="polite">
        <div key={project.title} className={moved ? 'step-in' : undefined}>
          <h3>
            <a href={project.url}>{project.title}</a>
          </h3>
          <p>{project.description}</p>
          <p className="tech">{project.tech}</p>
        </div>
      </div>
    </section>
  );
};

export default Projects;
