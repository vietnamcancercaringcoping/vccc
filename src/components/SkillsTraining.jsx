
import Reveal from "./Reveal";

import { skills_training } from "./information/skills-training";


function revealSkillsTraining(material, isLeft) {
  if (isLeft) {
    return <Reveal dir='left' delay={3} style={{ marginTop: '1%', display: 'flex', flexFlow: 'row wrap', alignItems: 'stretch', justifyContent: 'center' }}>
      <div className="card" style={{ display: 'flex', flexFlow: 'column nowrap', alignItems: 'stretch', justifyContent: 'center', flex: 1, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
        <h2>{material['title']}</h2>
        <ul>
          {
            material['content'].map((content, _) => (
              <li>{content}</li>
            ))
          }
        </ul>
        <p>{material['videoPrimerDescription']}</p>
      </div>
      <div className="card" style={{ display: 'flex', flexFlow: 'column wrap', alignItems: 'stretch', justifyContent: 'center', flex: 1, height: '45vh', minWidth: '350px' }}>
        <iframe width="100%" height="100%" src={material['videoLink']} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
      </div>
    </Reveal>
  }
  else {
    return <Reveal dir='right' delay={3} style={{ marginTop: '1%', display: 'flex', flexFlow: 'row wrap', alignItems: 'stretch', justifyContent: 'center' }}>
      <div className="card" style={{ display: 'flex', flexFlow: 'column wrap', alignItems: 'stretch', justifyContent: 'center', flex: 1, height: '45vh', minWidth: '350px' }}>
        <iframe width="100%" height="100%" src={material['videoLink']} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
      </div>
      <div className="card" style={{ display: 'flex', flexFlow: 'column nowrap', alignItems: 'stretch', justifyContent: 'center', flex: 1, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
        <h2>{material['title']}</h2>
        <ul>
          {
            material['content'].map((content, _) => (
              <li>{content}</li>
            ))
          }
        </ul>
        <p>{material['videoPrimerDescription']}</p>
      </div>

    </Reveal>

  }
}

export default function SkillsTraining() {
  return (
    <section className="section">
      <h1>Skills training is very important in caring for people affected by cancer. Watch the videos below to learn about some skills you may need...</h1>
            {skills_training.map((care, i) => (
                revealSkillsTraining(care, (i % 2 == 0))
            ))}
      
    </section>
  )
}
