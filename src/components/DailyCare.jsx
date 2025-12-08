import Reveal from "./Reveal.jsx";
import { useTranslation } from "react-i18next";

function revealTypes(video, isLeft) {
  if (isLeft) {
    return (
      <Reveal dir='left' delay={3} style={{ marginTop: '1%', display: 'flex', flexFlow: 'row wrap', alignItems: 'stretch', justifyContent: 'center' }}>
        <div className="card" style={{ display: 'flex', flexFlow: 'column nowrap', alignItems: 'stretch', justifyContent: 'center', flex: 1, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
          <h2>{video.title}</h2>
          <ul>
            {video.contentList.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
          <p>{video.videoPrimerDescription}</p>
        </div>
        <div className="card" style={{ display: 'flex', flexFlow: 'column wrap', alignItems: 'stretch', justifyContent: 'center', flex: 1, height: '45vh', minWidth: '350px' }}>
          <iframe width="100%" height="100%" src={video.videoLink} title="YouTube video player" frameBorder="0" allowFullScreen />
        </div>
      </Reveal>
    );
  } else {
    return (
      <Reveal dir='right' delay={3} style={{ marginTop: '1%', display: 'flex', flexFlow: 'row wrap', alignItems: 'stretch', justifyContent: 'center' }}>
        <div className="card" style={{ display: 'flex', flexFlow: 'column wrap', alignItems: 'stretch', justifyContent: 'center', flex: 1, height: '45vh', minWidth: '350px' }}>
          <iframe width="100%" height="100%" src={video.videoLink} title="YouTube video player" frameBorder="0" allowFullScreen />
        </div>
        <div className="card" style={{ display: 'flex', flexFlow: 'column nowrap', alignItems: 'stretch', justifyContent: 'center', flex: 1, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
          <h2>{video.title}</h2>
          <ul>
            {video.contentList.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
          <p>{video.videoPrimerDescription}</p>
        </div>
      </Reveal>
    );
  }
}

export default function DailyCare() {
  const { t } = useTranslation("dailyCare");
  const videos = t("videos", { returnObjects: true });

  return (
    <section className="section">
      <h1>{t("heading")}</h1>
      {videos.map((video, i) => revealTypes(video, i % 2 === 0))}
    </section>
  );
}
