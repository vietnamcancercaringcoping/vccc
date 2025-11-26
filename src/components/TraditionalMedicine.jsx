import { traditional_medicine } from './information/traditional-medicine.js';
import Reveal from './Reveal.jsx';


function revealTraditionalMedicine(material, isLeft) {
  if (isLeft) {
    return <Reveal dir='left' delay={3} style={{ marginTop: '1%', display: 'flex', flexFlow: 'row wrap', alignItems: 'stretch', justifyContent: 'center' }}>
      <div className="card" style={{ display: 'flex', flexFlow: 'column nowrap', alignItems: 'stretch', flex: 1, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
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
      <div className="card" style={{ display: 'flex', flexFlow: 'column nowrap', alignItems: 'stretch', flex: 1, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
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


export default function TraditionalMedicine() {
  return (
    <section className="section">
      <h1>Treatment of cancer with traditional medicine may conflict with modern medicine. Watch the videos below to learn more...</h1>
            {traditional_medicine.map((care, i) => (
                revealTraditionalMedicine(care, (i % 2 == 0))
            ))}

    </section>
  );
}
