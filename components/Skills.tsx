import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => (
  <>
    <h2 id="skills">What I work with</h2>
    <dl>
      {SKILLS.map(group => (
        <div key={group.title}>
          <dt>{group.title}</dt>
          <dd>{group.skills}</dd>
        </div>
      ))}
    </dl>
  </>
);

export default Skills;
