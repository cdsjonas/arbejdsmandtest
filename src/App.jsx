const PHONE_DISPLAY = '27 85 05 80';
const PHONE_HREF = 'tel:+4527850580';

// ─── Atoms ────────────────────────────────────────────────────────────────────

function YellowBtn({ label, large, href, onClick, fullWidth }) {
  const style = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    background: 'var(--accent)',
    color: 'var(--accent-text)',
    fontFamily: 'var(--font)',
    fontWeight: 800,
    fontSize: large ? '18px' : '15px',
    padding: large ? '18px 36px' : '13px 24px',
    borderRadius: '8px',
    textDecoration: 'none',
    cursor: 'pointer',
    border: 'none',
    whiteSpace: 'nowrap',
    width: fullWidth ? '100%' : undefined,
  };
  if (onClick) {
    return <button onClick={onClick} style={style}>{label}</button>;
  }
  return <a href={href || PHONE_HREF} style={style}>{label}</a>;
}

function GhostBtn({ label, dark, onClick }) {
  return (
    <button onClick={onClick} style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'transparent',
      color: dark ? '#fff' : 'var(--blue)',
      fontFamily: 'var(--font)',
      fontWeight: 600,
      fontSize: '15px',
      padding: '13px 24px',
      borderRadius: '8px',
      cursor: 'pointer',
      border: `2px solid ${dark ? 'rgba(255,255,255,0.4)' : 'var(--blue)'}`,
      whiteSpace: 'nowrap',
    }}>{label}</button>
  );
}

function Badge({ children }) {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '5px',
      background: 'var(--light-blue)',
      color: '#fff',
      fontSize: '12px',
      fontWeight: 700,
      padding: '5px 13px',
      borderRadius: '100px',
      fontFamily: 'var(--font)',
    }}>{children}</span>
  );
}

function scrollToCallback() {
  document.getElementById('callback')?.scrollIntoView({ behavior: 'smooth' });
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

function Nav() {
  const links = ['Ydelser', 'Om os', 'Referencer', 'Kontakt'];
  return (
    <nav style={{
      background: '#fff',
      borderBottom: '1px solid #e4e8f0',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div className="wrap" style={{ display: 'flex', alignItems: 'center', height: '68px', gap: 0 }}>
        {/* Logo */}
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, marginRight: '40px', flexShrink: 0 }}>
          <span style={{ fontFamily: 'var(--font-condensed)', fontWeight: 900, fontSize: '26px', color: 'var(--blue)', letterSpacing: '0.06em' }}>CDS</span>
          <span style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: '9px', color: '#999', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Byggepladsservice</span>
        </div>

        {/* Nav links – hidden on mobile */}
        <div className="nav-links">
          {links.map(l => (
            <a key={l} href="#" style={{
              fontFamily: 'var(--font)',
              fontWeight: 500,
              fontSize: '14px',
              color: '#556',
              textDecoration: 'none',
              padding: '8px 14px',
              borderRadius: '6px',
            }}>{l}</a>
          ))}
        </div>

        {/* Phone + CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginLeft: 'auto' }}>
          <a href={PHONE_HREF} className="nav-phone-text" style={{
            fontFamily: 'var(--font)',
            fontWeight: 700,
            fontSize: '16px',
            color: 'var(--blue)',
            textDecoration: 'none',
            letterSpacing: '0.01em',
          }}>📞 {PHONE_DISPLAY}</a>
          <YellowBtn label="Ring nu" />
        </div>
      </div>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <div className="hero-grid">
      {/* Left: content */}
      <div className="hero-content">
        <div style={{ maxWidth: '560px' }}>
          <div style={{
            display: 'inline-block',
            background: 'var(--light-blue)',
            color: '#fff',
            fontFamily: 'var(--font)',
            fontWeight: 800,
            fontSize: '11px',
            padding: '4px 12px',
            borderRadius: '4px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '20px',
          }}>⚡ Klar i morgen</div>

          <h1 className="hero-h1">
            Mangler<br />du folk<br /><span style={{ color: 'var(--accent)' }}>nu?</span>
          </h1>

          <p style={{
            fontFamily: 'var(--font)',
            fontSize: '18px',
            lineHeight: 1.6,
            color: 'rgba(255,255,255,0.82)',
            margin: '0 0 32px',
            maxWidth: '460px',
          }}>
            Pålidelig arbejdskraft med erfaring fra Kastrup, NCC og Per Aarsleff. Vi leverer typisk dagen efter — ring nu eller få en tilbagekaldelse inden for 1 time.
          </p>

          <div className="hero-cta-row">
            <YellowBtn label={`📞 Ring ${PHONE_DISPLAY}`} large />
            <GhostBtn dark label="Få et opkald tilbage" onClick={scrollToCallback} />
          </div>

          <div className="badge-row">
            {['🕐 24/7 tilgængelig', '✅ 3F-medlem', '⭐ 5+ års erfaring'].map(b => (
              <Badge key={b}>{b}</Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Right: image – hidden on mobile via CSS */}
      <div className="hero-image-col">
        <img src="./hero-photo.png" alt="CDS medarbejder på byggeplads" />
      </div>
    </div>
  );
}

// ─── Two-track ────────────────────────────────────────────────────────────────

function TwoTrack() {
  const card = (icon, title, bullets, cta) => (
    <div style={{
      flex: 1,
      background: '#F5F6FA',
      borderRadius: '14px',
      padding: '36px 32px',
      border: '1px solid #E2E5F0',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{ fontSize: '36px', marginBottom: '14px' }}>{icon}</div>
      <h3 style={{
        fontFamily: 'var(--font-condensed)',
        fontWeight: 900,
        fontSize: '28px',
        color: 'var(--blue)',
        margin: '0 0 16px',
        textTransform: 'uppercase',
      }}>{title}</h3>
      <ul style={{
        margin: '0 0 28px',
        padding: '0 0 0 20px',
        fontFamily: 'var(--font)',
        fontSize: '16px',
        color: '#445',
        lineHeight: 1.8,
        flex: 1,
      }}>
        {bullets.map((b, i) => <li key={i}>{b}</li>)}
      </ul>
      <a href={PHONE_HREF} style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--blue)',
        color: '#fff',
        fontFamily: 'var(--font)',
        fontWeight: 700,
        fontSize: '15px',
        padding: '14px 24px',
        borderRadius: '8px',
        textDecoration: 'none',
      }}>{cta}</a>
    </div>
  );

  return (
    <section className="section-pad" style={{ background: '#fff' }}>
      <div className="wrap">
        <h2 className="section-h2" style={{ color: 'var(--blue)' }}>Hvad har du brug for?</h2>
        <p style={{
          fontFamily: 'var(--font)',
          fontSize: '17px',
          color: '#556',
          marginBottom: '36px',
          maxWidth: '520px',
          lineHeight: 1.6,
        }}>Vi løser det meste — fra akut mandskab i morgen til faste folk på lange projekter.</p>
        <div className="two-col">
          {card('🏗️', 'Fast arbejdsmand',
            ['Til længerevarende projekter', 'Kender jeres plads og rutiner', 'Skalér op og ned efter behov'],
            '📞 Ring om fast bemanding')}
          {card('⚡', 'Akut hjælp',
            ['Når I mangler folk nu', 'Vi leverer typisk dagen efter', 'Altid mindst én erfaren pladsmand med'],
            '📞 Ring om akut mandskab')}
        </div>
      </div>
    </section>
  );
}

// ─── Trust ────────────────────────────────────────────────────────────────────

function Trust() {
  const logos = ['NCC', 'Per Aarsleff', 'Hoffmann', 'Enemærke & Petersen', 'Einar Kornerup', 'Jakon'];
  return (
    <section className="section-pad" style={{ background: '#F5F6FA' }}>
      <div className="wrap">
        <h2 className="section-h2" style={{ color: 'var(--blue)' }}>Vores kunder</h2>
        <p style={{
          fontFamily: 'var(--font)',
          fontSize: '17px',
          color: '#556',
          marginBottom: '32px',
          lineHeight: 1.6,
        }}>Vi løser opgaver for de største navne i dansk byggeri.</p>

        <div className="logo-pills">
          {logos.map(l => (
            <span key={l} style={{
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: '14px',
              color: 'var(--blue)',
              background: '#fff',
              border: '1px solid #D0D5E8',
              padding: '10px 18px',
              borderRadius: '6px',
              letterSpacing: '0.02em',
            }}>{l}</span>
          ))}
        </div>

        <div className="two-col" style={{ alignItems: 'stretch' }}>
          {/* Airport story */}
          <div style={{
            flex: 1,
            background: 'var(--blue)',
            color: '#fff',
            borderRadius: '14px',
            padding: '32px',
          }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>✈️</div>
            <p style={{ fontFamily: 'var(--font)', fontSize: '17px', lineHeight: 1.65, margin: 0 }}>
              <strong>Vi er leverandør på Kastrup Lufthavns terminaludvidelse</strong> — et projekt til over 2 milliarder kroner for Per Aarsleff.
            </p>
          </div>

          {/* Quote */}
          <div style={{
            flex: 1,
            background: '#fff',
            border: '1px solid #E2E5F0',
            borderRadius: '14px',
            padding: '32px',
            borderLeft: '5px solid var(--light-blue)',
          }}>
            <p style={{
              fontFamily: 'var(--font)',
              fontSize: '17px',
              lineHeight: 1.7,
              color: '#334',
              margin: '0 0 16px',
              fontStyle: 'italic',
            }}>
              "CDS leverer det, de siger de leverer. Vores pladsmænd er altid briefede og klar til at løse opgaven, og vi slipper for at bruge tid på at følge op."
            </p>
            <p style={{ fontFamily: 'var(--font)', fontSize: '14px', fontWeight: 700, color: 'var(--blue)', margin: 0 }}>
              — Casper Leidesdorff, Byggeleder, Hovedstadens Bygningsentreprise
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── First-timer ──────────────────────────────────────────────────────────────

function FirstTimer() {
  const items = [
    ['🏢', 'Hvilken type byggeplads, og hvor ligger den?'],
    ['📅', 'Hvornår og hvor længe har I brug for folk?'],
    ['👷', 'Skal de køre selvstændigt eller arbejde under jeres folk?'],
    ['🔧', 'Særlige krav? (certifikater, stiger, maskiner)'],
  ];

  return (
    <section className="section-pad" style={{ background: '#EBF6FD', borderTop: '4px solid var(--light-blue)' }}>
      <div className="wrap">
        <div className="first-timer-layout">
          {/* Left column */}
          <div className="first-timer-left">
            <h2 className="section-h2" style={{ color: 'var(--blue)' }}>
              Skal du bestille mandskab for første gang?
            </h2>
            <p style={{
              fontFamily: 'var(--font)',
              fontSize: '17px',
              color: '#445',
              marginBottom: '28px',
              lineHeight: 1.6,
            }}>
              Her er hvad vi typisk aftaler, så du har det klar når du ringer:
            </p>
            <div className="two-col-grid">
              {items.map(([icon, text], i) => (
                <div key={i} style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  background: '#fff',
                  borderRadius: '10px',
                  padding: '16px',
                  border: '1px solid #BDE1F5',
                }}>
                  <span style={{ fontSize: '20px', lineHeight: 1, flexShrink: 0 }}>{icon}</span>
                  <span style={{ fontFamily: 'var(--font)', fontSize: '14px', color: '#334', lineHeight: 1.5 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="first-timer-right">
            <div style={{ background: 'rgba(48,162,219,0.1)', borderRadius: '12px', padding: '24px' }}>
              <p style={{
                fontFamily: 'var(--font)',
                fontSize: '16px',
                color: '#334',
                margin: 0,
                lineHeight: 1.65,
                fontStyle: 'italic',
              }}>
                💬 <strong>Kan du ikke svare på det hele? Det er helt fint</strong> — ring alligevel, så hjælper vi dig igennem det.
              </p>
            </div>
            <YellowBtn label={`📞 Ring ${PHONE_DISPLAY}`} large fullWidth />
            <p style={{ fontFamily: 'var(--font)', fontSize: '14px', color: '#778', margin: 0, lineHeight: 1.5 }}>
              Vi vender typisk tilbage inden for 1 time på hverdage — og er tilgængelige 24/7.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── How we work ─────────────────────────────────────────────────────────────

function HowWeWork() {
  const cards = [
    ['🦺', 'Pladsmænd / formænd', 'Erfarne ledere der selvstændigt sikrer opgaveløsning. Dit bindeled i dagligdagen på større projekter.'],
    ['👷', 'Faste arbejdsmænd', 'Vores stabile kerne. Selvstændige, effektive og serviceorienterede — rygraden i vores leverance.'],
    ['🔨', 'Junior arbejdsmænd', 'Den rette indstilling, stadig under oplæring. Sendes aldrig alene — altid med en erfaren kollega.'],
  ];

  return (
    <section className="section-pad" style={{ background: '#fff' }}>
      <div className="wrap">
        <h2 className="section-h2" style={{ color: 'var(--blue)', marginBottom: '8px' }}>Sådan arbejder vi</h2>
        <p style={{
          fontFamily: 'var(--font)',
          fontSize: '17px',
          color: '#556',
          margin: '0 0 36px',
          maxWidth: '440px',
          lineHeight: 1.6,
        }}>Vi matcher altid den rigtige profil til din opgave.</p>

        <div className="three-col">
          {cards.map(([icon, title, body], i) => (
            <div key={i} style={{
              background: '#F5F6FA',
              borderRadius: '12px',
              padding: '28px 24px',
              border: '1px solid #E2E5F0',
            }}>
              <span style={{ fontSize: '32px', display: 'block', marginBottom: '14px' }}>{icon}</span>
              <h4 style={{
                fontFamily: 'var(--font-condensed)',
                fontWeight: 900,
                fontSize: '20px',
                textTransform: 'uppercase',
                color: 'var(--blue)',
                margin: '0 0 10px',
              }}>{title}</h4>
              <p style={{ fontFamily: 'var(--font)', fontSize: '15px', color: '#556', margin: 0, lineHeight: 1.65 }}>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA / Callback ───────────────────────────────────────────────────────────

const inputStyle = {
  display: 'block',
  width: '100%',
  fontFamily: 'var(--font)',
  fontSize: '15px',
  padding: '13px 16px',
  border: '1px solid rgba(255,255,255,0.2)',
  borderRadius: '8px',
  background: 'rgba(255,255,255,0.12)',
  color: '#fff',
  marginBottom: '12px',
  outline: 'none',
};

function CTASection() {
  return (
    <section id="callback" className="section-pad" style={{ background: 'var(--blue)' }}>
      <div className="wrap">
        <div className="cta-layout">
          {/* Left: headline + phone */}
          <div style={{ flex: 1 }}>
            <h2 className="section-h2" style={{ color: '#fff', marginBottom: '16px' }}>
              Brug for arbejdsmænd på din plads?
            </h2>
            <p style={{
              fontFamily: 'var(--font)',
              fontSize: '17px',
              color: 'rgba(255,255,255,0.8)',
              margin: '0 0 32px',
              lineHeight: 1.65,
            }}>
              Ring nu — vi vender typisk tilbage inden for 1 time. Eller udfyld formularen, så ringer vi dig op.
            </p>
            <YellowBtn label={`📞 Ring ${PHONE_DISPLAY}`} large />
          </div>

          {/* Right: callback form */}
          <div style={{ flex: 1 }}>
            <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '14px', padding: '32px' }}>
              <p style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: '16px', color: '#fff', margin: '0 0 20px' }}>
                Få et opkald tilbage
              </p>
              {['Dit navn', 'Telefonnummer', 'Hvornår har du brug for folk?'].map(pl => (
                <input key={pl} placeholder={pl} style={inputStyle} />
              ))}
              <button style={{
                display: 'block',
                width: '100%',
                background: '#fff',
                color: 'var(--blue)',
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: '16px',
                padding: '14px',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                marginTop: '4px',
              }}>Send — vi ringer dig op</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer style={{ background: '#0e1f3e', color: '#aaa', padding: '40px 0' }}>
      <div className="wrap">
        <div className="footer-inner">
          <div>
            <div style={{
              fontFamily: 'var(--font-condensed)',
              fontWeight: 900,
              fontSize: '22px',
              color: '#fff',
              marginBottom: '6px',
              letterSpacing: '0.06em',
            }}>CDS BYGGEPLADSSERVICE</div>
            <p style={{ fontFamily: 'var(--font)', fontSize: '13px', margin: '0 0 2px' }}>Rugmarken 35B, 3520 Farum</p>
            <p style={{ fontFamily: 'var(--font)', fontSize: '13px', margin: 0 }}>kontakt@cdsbyggepladsservice.dk</p>
          </div>
          <YellowBtn label={`📞 Ring ${PHONE_DISPLAY}`} large />
        </div>
      </div>
    </footer>
  );
}

// ─── Sticky bar (mobile only) ─────────────────────────────────────────────────

function StickyBar() {
  return (
    <div className="sticky-bar">
      <a href={PHONE_HREF} style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        color: 'var(--accent-text)',
        textDecoration: 'none',
        fontFamily: 'var(--font-condensed)',
        fontWeight: 900,
        fontSize: '22px',
        padding: '16px',
        letterSpacing: '0.02em',
      }}>📞 Ring {PHONE_DISPLAY}</a>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div>
      <Nav />
      <main>
        <Hero />
        <TwoTrack />
        <Trust />
        <FirstTimer />
        <HowWeWork />
        <CTASection />
      </main>
      <Footer />
      <StickyBar />
    </div>
  );
}
