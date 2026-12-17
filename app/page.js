import { GAMES, EVENT } from '../lib/games';

function StepButton({ step, n }) {
  if (!step.form) return <span className="cta cta-soon">விரைவில் · Opening soon</span>;
  return (
    <a className="cta" href={step.form} target="_blank" rel="noopener" aria-label={`Step ${n}: ${step.en}`}>
      படிவம் {n} · Form {n} <i aria-hidden="true">→</i>
    </a>
  );
}

function CardTop({ game, index }) {
  return (
    <>
      <div className="card-photo">
        <img src={game.img} alt="" loading={index < 2 ? 'eager' : 'lazy'} decoding="async" />
        <span className="who">{game.who.ta}<small>{game.who.en}</small></span>
        {game.badge && <span className="badge">{game.badge}</span>}
      </div>
    </>
  );
}

function GameCard({ game, index }) {
  // Games with steps: each step has its own button, so the card itself is not a link.
  if (game.steps) {
    return (
      <li className="card-item" style={{ '--i': index }}>
        <div className="card card-steps">
          <CardTop game={game} index={index} />
          <div className="card-body">
            <h2>{game.ta}<small>{game.en}</small></h2>
            {game.note && <p className="note">{game.note.ta}<span>{game.note.en}</span></p>}
            <ol className="steps">
              {game.steps.map((step, i) => (
                <li key={i} className={step.form ? '' : 'step-soon'}>
                  <span className="step-no">{i + 1}</span>
                  <div className="step-text">
                    <p className="step-label">படி {i + 1} · Step {i + 1}</p>
                    <h3>{step.ta}<small>{step.en}</small></h3>
                    <p className="step-hint">{step.hint.ta}<span>{step.hint.en}</span></p>
                    {step.signIn && <p className="step-signin">🔒 {step.signIn.ta}<span>{step.signIn.en}</span></p>}
                    <StepButton step={step} n={i + 1} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </li>
    );
  }

  const open = Boolean(game.form);
  const Tag = open ? 'a' : 'div';
  const linkProps = open
    ? { href: game.form, target: '_blank', rel: 'noopener', 'aria-label': `${game.en} – register` }
    : { 'aria-disabled': 'true' };

  return (
    <li className="card-item" style={{ '--i': index }}>
      <Tag className={`card${open ? '' : ' card-soon'}`} {...linkProps}>
        <CardTop game={game} index={index} />
        <div className="card-body">
          <h2>{game.ta}<small>{game.en}</small></h2>
          {game.note && (
            <p className="note">{game.note.ta}<span>{game.note.en}</span></p>
          )}
          {game.coordinator && (
            <p className="coord">ஒருங்கிணைப்பாளர் · Coordinator: <b>{game.coordinator}</b></p>
          )}
          <span className="cta">
            {open ? <>பதிவு செய்க · Register <i aria-hidden="true">→</i></> : <>விரைவில் · Opening soon</>}
          </span>
        </div>
      </Tag>
    </li>
  );
}

export default function Page() {
  return (
    <div className="page">
      <header className="top">
        <img className="corner logo" src="/img/ats-logo.webp" alt="Ameeraga Tamil Sangam (ATS)" />
        <img className="emblem" src="/img/emblem.webp" alt="முப்பெரும் விழா – Muperum Vizha" />
        <img className="corner" src="/img/sheelu.webp" alt="Dr. Sheelu" />
      </header>

      <section className="hero">
        <h1>விளையாட்டுப் போட்டிகள்<small>ATS Games &amp; Registration</small></h1>
        <p className="date">{EVENT.ta} · {EVENT.en}</p>
        <p className="hint">
          <span>விளையாட்டைத் தொட்டு பதிவு செய்யுங்கள்</span>
          Tap a game to register
        </p>
      </section>

      <main>
        <ol className="cards">
          {GAMES.map((g, i) => <GameCard key={g.id} game={g} index={i} />)}
        </ol>
      </main>

      <div className="strip" aria-hidden="true">
        <img src="/img/performers-strip.webp" alt="" loading="lazy" decoding="async" />
      </div>

      <footer>
        <div className="scene" aria-hidden="true">
          <img src="/img/rangoli.webp" alt="" loading="lazy" decoding="async" />
          <img src="/img/mulaippari.webp" alt="" loading="lazy" decoding="async" />
        </div>
        <img className="festivals" src="/img/three-festivals.webp" alt="Pongal + Christmas + New Year" loading="lazy" decoding="async" />
        <p className="slogan">ஒற்றுமையில் வளர்வோம்</p>
        <p className="event">{EVENT.en} · {EVENT.venue}</p>
        <p className="org">Ameeraga Tamil Sangam (ATS) · முப்பெரும் விழா</p>
      </footer>

      <img className="side side-left" src="/img/dance-karagattam.webp" alt="" aria-hidden="true" />
      <img className="side side-right" src="/img/dance-peacock.webp" alt="" aria-hidden="true" />
    </div>
  );
}
