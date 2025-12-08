import { useTranslation } from "react-i18next";
import Reveal from './Reveal.jsx';

function AboutCard({ card, isLeft }) {
  const base = import.meta.env.BASE_URL || '/';
  
  if (isLeft) {
    return (
      <Reveal dir="left" delay={4} style={{ marginTop: '1%', display: 'flex', flexFlow: 'row wrap', alignItems: 'stretch', justifyContent: 'center' }}>
        <div className="card" style={{ display: 'flex', flexFlow: 'column wrap', alignItems: 'center', justifyContent: 'center', flex: 1, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
          <img src={`${base}${card.imagePath}`} />
        </div>
        <div className="card" style={{ display: 'flex', flexFlow: 'column nowrap', alignItems: 'stretch', justifyContent: 'center', flex: 2, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
          <h2>{card.title}</h2>
          <p>{card.description}</p>
        </div>
      </Reveal>
    )
  } else {
    return (
      <Reveal dir="right" delay={4} style={{ marginTop: '1%', display: 'flex', flexFlow: 'row wrap', alignItems: 'stretch', justifyContent: 'center' }}>
        <div className="card" style={{ display: 'flex', flexFlow: 'column nowrap', alignItems: 'stretch', justifyContent: 'center', flex: 2, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
          <h2>{card.title}</h2>
          <p>{card.description}</p>
        </div>
        <div className="card" style={{ display: 'flex', flexFlow: 'column wrap', alignItems: 'center', justifyContent: 'center', flex: 1, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
          <img src={`${base}${card.imagePath}`} />
        </div>
      </Reveal>
    )
  }
}

export default function About() {
  const { t } = useTranslation("about");
  const cards = t("cards", { returnObjects: true });

  return (
    <section className="section">
      <h1>{t("title")}</h1>
      {cards.map((card, i) => (
        <AboutCard key={card.key} card={card} isLeft={i % 2 === 0} />
      ))}
    </section>
  );
}
