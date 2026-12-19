import { GAMES, EVENT } from '../lib/games';
import MoreGames from '../components/MoreGames';

function StepButton({ step, n }) {
  if (!step.form) return <span className="cta cta-soon">விரைவில் · Opening soon</span>;
  return (
    <a className="cta" href={step.form} target="_blank" rel="noopener" aria-label={`Step ${n}: ${step.en}`}>
      படிவம் {n} · Form {n} <i aria-hidden="true">→</i>
    </a>
  );
}

// Title: Tamil name with the English under it, or just the English name.
function Title({ game }) {
  return game.ta ? <h2>{game.ta}<small>{game.en}</small></h2> : <h2 className="en-only">{game.en}</h2>;
}

function CardTop({ game, index }) {
  return (
    <>
      <div className="card-photo">
        <img src={game.img} alt="" loading="lazy" decoding="async" />
        <span className="card-rays" aria-hidden="true" />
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
          <span className="card-shine" aria-hidden="true" />
          <CardTop game={game} index={index} />
          <div className="card-body">
            <Title game={game} />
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
        <span className="card-shine" aria-hidden="true" />
        <CardTop game={game} index={index} />
        <div className="card-body">
          <Title game={game} />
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

// The AED 5 Lucky Draw: the star of the page, in a Las Vegas marquee.
function LuckyDraw({ game }) {
  const sparks = [[8, 18], [92, 14], [14, 78], [88, 70], [50, 6], [30, 90], [72, 92], [4, 46], [96, 42]];
  return (
    <section className="lucky" aria-labelledby="lucky-title">
      <svg className="bulbs" aria-hidden="true">
        <rect className="bulbs-dim" width="100%" height="100%" rx="26" />
        <rect className="bulbs-on" width="100%" height="100%" rx="26" />
      </svg>
      {sparks.map(([x, y], i) => <i key={i} className="spark" style={{ left: `${x}%`, top: `${y}%`, '--s': i }} aria-hidden="true" />)}

      <div className="lucky-inner">
        <div className="lucky-stage">
          <span className="rays" aria-hidden="true" />
          <span className="halo" aria-hidden="true" />
          <img className="prize" src={game.img} alt="Lucky Draw prize hamper" fetchPriority="high" />
          <span className="chip" aria-label="AED 5 ticket">
            <span className="chip-face"><small>AED</small>5</span>
          </span>
        </div>

        <div className="lucky-text">
          <p className="marquee-top"><span>★</span> ஜாக்பாட் · Jackpot <span>★</span></p>
          <h2 id="lucky-title" className="lucky-title">
            <span className="lt-ta">{game.ta}</span>
            <span className="lt-en">Lucky Draw</span>
          </h2>
          <p className="mega"><b>3</b> மெகா பரிசுகள் <span>· 3 Mega Prizes</span></p>
          <div className="ticket">
            <span className="ticket-price"><small>AED</small>5</span>
            <span className="ticket-text">{game.note.ta}<small>{game.note.en}</small></span>
          </div>
          <a className="cta cta-lucky" href={game.form} target="_blank" rel="noopener" aria-label="Lucky Draw – register">
            இப்போதே பதிவு செய்க · Register now <i aria-hidden="true">→</i>
          </a>
          <p className="lucky-who">{game.who.ta} · {game.who.en}</p>
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  const raffle = GAMES.find((g) => g.id === 'raffle');
  const others = GAMES.filter((g) => g !== raffle);
  return (
    <div className="page">
      <header className="top">
        <img className="corner logo" src="/img/ats-logo.webp" alt="Ameeraga Tamil Sangam (ATS)" />
        <img className="emblem" src="/img/emblem.webp" alt="முப்பெரும் விழா – Muperum Vizha" />
        <img className="corner" src="/img/sheelu.webp" alt="Dr. Sheelu" />
      </header>

      <section className="hero">
        <h1>ATS முப்பெரும் விழா விளையாட்டுகள்<small>ATS Muperum Vizha Games</small></h1>
        <p className="date">{EVENT.ta} · {EVENT.en}</p>
      </section>

      <main>
        <LuckyDraw game={raffle} />
        <MoreGames previews={others.map(({ id, ta, en, img }) => ({ id, ta, en, img }))}>
          <ol className="cards">
            {others.map((g, i) => <GameCard key={g.id} game={g} index={i} />)}
          </ol>
        </MoreGames>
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
