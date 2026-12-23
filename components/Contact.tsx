import React from 'react';
import { EMAIL, LINKEDIN_URL } from '../constants';

const Contact: React.FC = () => (
  <>
    <h2 id="contact">Contact</h2>
    <p className="intro contact">
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <br />
      <a href={LINKEDIN_URL}>LinkedIn</a>
    </p>
  </>
);

export default Contact;
