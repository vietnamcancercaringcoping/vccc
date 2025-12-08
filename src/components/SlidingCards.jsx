import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
// The import 'misconceptions' from './information/misconceptions' is removed
// because data is now fetched via the i18n hook.

export default function SlidingCards() {
  const { t } = useTranslation('misconceptions');
  
  // Fetch the localized misconceptions array from the translation file.
  // We use useMemo to cache this array unless the language changes (which triggers 't').
  const misconceptions = useMemo(() => {
    // Looks for the 'misconceptions' key in translation.json and returns it as a JS array.
    return t('misconceptions', { returnObjects: true }) || [];
  }, [t]);

  const [current, setCurrent] = useState(0);

  // Guard against empty data
  if (misconceptions.length === 0) {
    return <div style={{textAlign: 'center', color: 'var(--muted)'}}>No misconception data available.</div>;
  }

  // Navigation handlers
  function prev() {
    setCurrent((c) => (c === 0 ? misconceptions.length - 1 : c - 1));
  }
  function next() {
    setCurrent((c) => (c === misconceptions.length - 1 ? 0 : c + 1));
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.2rem',
          textAlign: 'center', // Added for better centering of fetched content
        }}
      >
        {/* Content fetched from the current index of the localized array */}
        <h3>{misconceptions[current].name}</h3>
        <p>{misconceptions[current].content}</p>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <button className="btn" onClick={prev} style={{ padding: '0.5rem 1rem' }}>
          {/* Button text fetched using i18n key */}
          {t('sliding_cards_prev')}
        </button>
        <button className="btn" onClick={next} style={{ padding: '0.5rem 1rem' }}>
          {/* Button text fetched using i18n key */}
          {t('sliding_cards_next')}
        </button>
      </div>
    </div>
  );
}