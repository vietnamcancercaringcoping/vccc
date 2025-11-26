import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';

import { about_info } from './information/about-info.js';

function aboutTypes(material, isLeft) {
  const base = import.meta.env.BASE_URL || '/'; // to work locally and on GitHub Pages
  if (isLeft) {
    return <Reveal dir="left" delay={4} style={{ marginTop: '1%', display: 'flex', flexFlow: 'row wrap', alignItems: 'stretch', justifyContent: 'center' }}>
      <div className="card" style={{ display: 'flex', flexFlow: 'column wrap', alignItems: 'center', justifyContent: 'center', flex: 1, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
        <img src={`${base}${material['imagePath']}`} />
      </div>
      <div className="card" style={{ display: 'flex', flexFlow: 'column nowrap', alignItems: 'stretch', justifyContent: 'center', flex: 2, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
        <h2>{material['title']}</h2>
        <p>{material['description']}</p>
      </div>
    </Reveal>
  }
  else {
    return <Reveal dir="right" delay={4} style={{ marginTop: '1%', display: 'flex', flexFlow: 'row wrap', alignItems: 'stretch', justifyContent: 'center' }}>

      <div className="card" style={{ display: 'flex', flexFlow: 'column nowrap', alignItems: 'stretch', justifyContent: 'center', flex: 2, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
        <h2>{material['title']}</h2>
        <p>{material['description']}</p>
      </div>
      <div className="card" style={{ display: 'flex', flexFlow: 'column wrap', alignItems: 'center', justifyContent: 'center', flex: 1, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
        <img src={`${base}${material['imagePath']}`} />
      </div>
    </Reveal>

  }
}


export default function About() {
  return (

    <section className="section">
      <h1>About Us</h1>
      {about_info.map((about, i) => (
                aboutTypes(about, (i % 2 == 0))
            ))}

    </section>
  );
}
