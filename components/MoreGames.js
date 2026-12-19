'use client';
import { useRef, useState } from 'react';

// "More games": a preview panel with each game's photo, so people see what's inside,
// and a big button. The full game cards pop in when it's opened.
export default function MoreGames({ previews, children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  function show() {
    setOpen(true);
    setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 90);
  }

  return (
    <section ref={ref} className={`more${open ? ' is-open' : ''}`} aria-labelledby="more-title">
      {!open ? (
        <div className="teaser">
          <p className="teaser-kicker">இன்னும் இருக்கு! · There&apos;s more</p>
          <h2 id="more-title" className="teaser-title">மேலும் {previews.length} விளையாட்டுகள்<small>{previews.length} more games to play</small></h2>
          <ul className="peek">
            {previews.map((p, i) => (
              <li key={p.id} style={{ '--i': i }}>
                <button type="button" className="peek-tile" onClick={show} aria-label={`Show ${p.en}`}>
                  <span className="peek-photo"><img src={p.img} alt="" loading="lazy" decoding="async" /></span>
                  <span className="peek-name">{p.ta || p.en}{p.ta && <small>{p.en}</small>}</span>
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="more-btn" onClick={show} aria-expanded="false" aria-controls="more-games">
            <span>அனைத்தையும் பார்க்க<small>View all games</small></span>
            <i aria-hidden="true">↓</i>
          </button>
        </div>
      ) : (
        <h2 id="more-title" className="more-head">மேலும் விளையாட்டுகள்<small>More games</small></h2>
      )}
      <div id="more-games" className="more-list">
        {open && children}
      </div>
      {open && (
        <button type="button" className="more-hide" onClick={() => setOpen(false)} aria-expanded="true" aria-controls="more-games">
          மறை · Hide games ↑
        </button>
      )}
    </section>
  );
}
