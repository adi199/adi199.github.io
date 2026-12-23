import React, { useEffect, useRef } from 'react';
import { drawPlace, type PlaceName } from '../art/places';
import { mountTrail } from '../art/trail';
import type { TimelineItem } from '../types';

const Place: React.FC<{ name: PlaceName; alt: string }> = ({ name, alt }) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => drawPlace(canvas.current!, name), [name]);
  return <canvas ref={canvas} role="img" aria-label={alt} />;
};

const Timeline: React.FC<{ items: TimelineItem[] }> = ({ items }) => {
  const root = useRef<HTMLDivElement>(null);
  const path = useRef<HTMLCanvasElement>(null);
  useEffect(() => mountTrail(root.current!, path.current!), [items]);

  return (
    <div className="trail" ref={root}>
      <canvas ref={path} aria-hidden="true" />
      <ol>
        {items.map((item, i) => (
          <li key={item.title} className={i % 2 ? 'left' : 'right'}>
            <Place name={item.place} alt={item.placeAlt} />
            <div className="stop">
              <p className="when">{item.when}</p>
              <h3>{item.title}</h3>
              <p className="role">{item.role}</p>
              {item.summary && <p className="summary">{item.summary}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Timeline;
