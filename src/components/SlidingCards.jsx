import { useState } from 'react';
import { misconceptions } from './information/misconceptions';



export default function SlidingCards() {
  const [current, setCurrent] = useState(0);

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
        }}
      >
        <h3>{misconceptions[current].name}</h3>
        <p>{misconceptions[current].content}</p>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <button className="btn" onClick={prev} style={{ padding: '0.5rem 1rem' }}>
          Previous
        </button>
        <button className="btn" onClick={next} style={{ padding: '0.5rem 1rem' }}>
          Next
        </button>
      </div>
    </div>
  );
}
