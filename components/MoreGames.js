'use client';
import { useRef, useState } from 'react';

// "View more games": the other games stay folded away so the Lucky Draw is the star.
export default function MoreGames({ count, children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  function toggle() {
    setOpen((o) => {
      if (!o) setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      return !o;
    });
  }
  return (
    <section className="more">
      <button type="button" className={`more-btn${open ? ' is-open' : ''}`} onClick={toggle} aria-expanded={open} aria-controls="more-games">
        <span className="more-label">
          {open ? 'மறை · Hide games' : 'மேலும் விளையாட்டுகள் · View more games'}
          {!open && <b>{count}</b>}
        </span>
        <i aria-hidden="true">⌄</i>
      </button>
      <div id="more-games" ref={ref} className="more-list">
        {open && children}
      </div>
    </section>
  );
}
