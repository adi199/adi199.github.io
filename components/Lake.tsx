import React, { useEffect, useRef } from 'react';
import { mountLake, type SceneName } from '../art/lake';

interface Props {
  scene: SceneName;
  /** Leave out when the picture is only decoration. */
  alt?: string;
}

/** Fills its parent, which needs a height and `position: relative`. */
const Lake: React.FC<Props> = ({ scene, alt }) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => mountLake(canvas.current!, scene), [scene]);
  return <canvas ref={canvas} className="lake" {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })} />;
};

export default Lake;
