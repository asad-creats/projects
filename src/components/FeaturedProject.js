import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCheck, FaChevronLeft, FaChevronRight, FaExternalLinkAlt, FaLock, FaStar } from 'react-icons/fa';

// Showcase cards for projects flagged `featured` in Home's project list, shown
// as an auto-advancing carousel. Each card has copy on the left and a small,
// decorative, animated mock of the app on the right (picked by `p.mock`).
// A project with `requestNote` is private work: no link, "Available on request".

const SLIDE_MS = 6000; // time each featured project stays on screen

/* ── App mocks (aria-hidden; all names and numbers are made up) ── */
function MockFrame({ title, tag, children }) {
  return (
    <div className="feat-mock" aria-hidden="true">
      <div className="feat-mock-bar">
        <span className="feat-dots"><i /><i /><i /></span>
        <span>{title}</span>
        <span className="feat-mock-session">{tag}</span>
      </div>
      <div className="feat-mock-body">{children}</div>
    </div>
  );
}

const ROLL = [['014', 'P'], ['027', 'LT'], ['031', 'P'], ['042', 'SL'], ['058', 'A'], ['063', 'P']];
const MARK_LABEL = { P: 'On time', LT: 'Late', SL: 'Short leave', A: 'Absent' };

function RegisterMock() {
  return (
    <MockFrame title="Attendance Register" tag="Session 12">
      <div className="feat-mock-head"><span>Roll call · Group 3</span><span>6 / 7 marked</span></div>
      {ROLL.map(([roll, mark], i) => (
        <div className="feat-row" key={roll} style={{ '--i': i }}>
          <span className="feat-avatar" />
          <span className="feat-roll">#{roll}</span>
          <span className="feat-line" />
          <span className={`feat-mark m-${mark}`}>{MARK_LABEL[mark]}</span>
        </div>
      ))}
      <div className="feat-week">
        <div className="feat-week-top"><span>Weekly absentee reports</span><b>6 of 7 groups</b></div>
        <div className="feat-track"><span style={{ '--w': '86%' }} /></div>
        <div className="feat-week-chips">
          <span>Sick</span><span>Out of city</span><span>Travelling</span><span className="ok"><FaCheck /> Reviewed</span>
        </div>
      </div>
    </MockFrame>
  );
}

const TEAM = [['BK', 7, 'Full', 'LT'], ['MC', 3, 'Has room', 'P'], ['OF', 10, 'Overloaded', 'A'], ['LP', 5, 'Has room', 'P']];

function QuorumMock() {
  return (
    <MockFrame title="Quorum" tag="Today">
      <div className="feat-mock-head"><span>Team availability</span><span>8h a day each</span></div>
      {TEAM.map(([who, hours, label, tone], i) => (
        <div className="feat-row" key={who} style={{ '--i': i }}>
          <span className="feat-avatar feat-initials">{who}</span>
          <span className="feat-bar"><span className={`m-${tone}`} style={{ '--w': `${Math.min(100, hours / 8 * 100)}%` }} /></span>
          <span className="feat-hours">{hours}h</span>
          <span className={`feat-mark m-${tone}`}>{label}</span>
        </div>
      ))}
      <div className="feat-week">
        <div className="feat-week-top"><span>Accessibility audit · 3h</span><b>3 of 4 agreed</b></div>
        <div className="feat-track"><span style={{ '--w': '75%' }} /></div>
        <div className="feat-week-chips">
          <span>New task</span><span>Team vote</span><span className="ok"><FaCheck /> Sealed · 86f2…93fd</span>
        </div>
      </div>
    </MockFrame>
  );
}

const DEADLINES = [['412 Oak Hollow Dr', 'Inspection', '2 days', 'A'], ['88 Cedar Bend Ln', 'Appraisal', '5 days', 'LT'],
  ['1520 Mesa Ridge Ct', 'Loan approval', '9 days', 'SL'], ['77 Willow Park Way', 'Closing', '14 days', 'P']];

function CommandCenterMock() {
  return (
    <MockFrame title="TC Command Center" tag="Daily Brief">
      <div className="feat-mock-head"><span>Deadlines this fortnight</span><span>4 active deals</span></div>
      {DEADLINES.map(([addr, what, when, tone], i) => (
        <div className="feat-row" key={addr} style={{ '--i': i }}>
          <span className="feat-avatar feat-house" />
          <span className="feat-deal"><b>{addr}</b><small>{what}</small></span>
          <span className={`feat-mark m-${tone}`}>{when}</span>
        </div>
      ))}
      <div className="feat-week">
        <div className="feat-week-top"><span>Reading purchase_contract.pdf</span><b>24 fields found</b></div>
        <div className="feat-track"><span style={{ '--w': '92%' }} /></div>
        <div className="feat-week-chips">
          <span>Parties</span><span>Price</span><span>Deadlines</span><span className="ok"><FaCheck /> Checklist built</span>
        </div>
      </div>
    </MockFrame>
  );
}

const SOURCES = [['Referral', 23.8, 'P'], ['Zillow', 6, 'LT'], ['Website (IDX)', 4.3, 'SL'], ['Open house', 0, 'A']];

function PipelineMock() {
  return (
    <MockFrame title="Pipeline" tag="Demo CRM">
      <div className="feat-mock-head"><span>Which lead sources closed best?</span><span>412 leads</span></div>
      {SOURCES.map(([src, pct, tone], i) => (
        <div className="feat-row" key={src} style={{ '--i': i }}>
          <span className="feat-deal"><b>{src}</b></span>
          <span className="feat-bar"><span className={`m-${tone}`} style={{ '--w': `${Math.max(2, pct / 25 * 100)}%` }} /></span>
          <span className="feat-hours">{pct}%</span>
        </div>
      ))}
      <div className="feat-week">
        <div className="feat-week-top"><span>Referral closed best: 5 of 21 leads</span><b>23.8%</b></div>
        <div className="feat-track"><span style={{ '--w': '100%' }} /></div>
        <div className="feat-week-chips">
          <span>Leads</span><span>Agents</span><span>Deals</span><span className="ok"><FaCheck /> Answered from live data</span>
        </div>
      </div>
    </MockFrame>
  );
}

const MOCKS = { register: RegisterMock, quorum: QuorumMock, tc: CommandCenterMock, pipeline: PipelineMock };

// Real app screenshots, fanned out as phones. Used instead of the drawn mock
// when a project lists `screens` ({ src, alt }); the middle one sits in front.
function PhoneFan({ screens }) {
  const front = Math.floor((screens.length - 1) / 2);
  return (
    <div className="feat-phones" style={{ '--n': screens.length }}>
      {screens.map((s, i) => (
        <figure key={s.src} className="feat-phone" style={{ '--k': i - (screens.length - 1) / 2, zIndex: 10 - Math.abs(i - front) }}>
          <img src={s.src} alt={s.alt} loading="lazy" decoding="async" width="480" height="1040" />
        </figure>
      ))}
    </div>
  );
}

/* ── One card ── */
export function FeaturedProject({ p }) {
  const Mock = MOCKS[p.mock] || RegisterMock;
  const onRequest = Boolean(p.requestNote);
  return (
    <article className="feat-card" aria-label={`${p.title}, featured project`}>
      <div className="feat-copy">
        <div className="feat-badges">
          <span className="feat-badge-star"><FaStar /> Featured</span>
          <span className="feat-badge">{p.category}</span>
        </div>
        <div className="feat-title-row">
          <div className="feat-logo">{p.logo}</div>
          <div>
            <h3>{p.title}</h3>
            {p.subtitle && <div className="feat-subtitle">{p.subtitle}</div>}
          </div>
        </div>
        <p className="feat-desc">{p.description}</p>
        <ul className="feat-highlights">
          {(p.highlights || []).map((h) => (
            <li key={h}><span className="feat-tick"><FaCheck /></span>{h}</li>
          ))}
        </ul>
        <div className="proj-tech">
          {(p.tech || []).map((t) => <span key={t}>{t}</span>)}
        </div>
        <div className="feat-foot">
          {onRequest ? (
            <>
              <span className="feat-request"><FaLock /> Available on request</span>
              <span className="feat-foot-note">{p.requestNote}</span>
            </>
          ) : (
            <>
              {p.link ? (
                <Link className="home-btn primary" to={p.link}>Try the demo <FaArrowRight /></Link>
              ) : (
                <a className="home-btn primary" href={p.externalLink} target="_blank" rel="noopener noreferrer">
                  {p.isApp ? 'Open the app' : 'Try the demo'} <FaExternalLinkAlt />
                </a>
              )}
              {p.demoLink && (
                <a className="home-btn" href={p.demoLink} target="_blank" rel="noopener noreferrer">
                  Instant demo <FaExternalLinkAlt />
                </a>
              )}
              {p.footNote && <span className="feat-foot-note">{p.footNote}</span>}
            </>
          )}
        </div>
      </div>
      {p.screens ? <PhoneFan screens={p.screens} /> : <Mock />}
    </article>
  );
}

/* ── Carousel ── */
// Moves to the next slide every SLIDE_MS, always: hovering, focus and clicks do not
// stop it. Using an arrow, a dot or a swipe jumps there and restarts the count.
// There is deliberately no "tab hidden" pause: a page opened in a background tab
// could miss the visibility event and stay paused for good, and browsers already
// slow timers in background tabs. Under prefers-reduced-motion it still
// advances, but switches instantly instead of sliding (see CSS).
// Off-screen slides are inert, so Tab never lands in them.
export default function FeaturedCarousel({ projects }) {
  const n = projects.length;
  const [index, setIndex] = useState(0);
  const [restart, setRestart] = useState(0); // bumped by manual moves to restart the timer
  const slideRefs = useRef([]);
  const touchX = useRef(null);

  const go = (i) => setIndex(((i % n) + n) % n);
  const goByUser = (i) => { setRestart((r) => r + 1); go(i); };
  const paused = n < 2;

  // Keep the index valid when search narrows the list.
  useEffect(() => { if (index >= n) setIndex(0); }, [n, index]);

  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % n), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, paused, n, restart]);

  useEffect(() => {
    slideRefs.current.forEach((el, i) => { if (el) el.inert = i !== index; });
  }, [index, n]);

  if (n === 0) return null;

  return (
    <section className={`feat-carousel${paused ? ' is-paused' : ''}`} aria-roledescription="carousel" aria-label="Featured projects"
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) goByUser(index + (dx < 0 ? 1 : -1));
      }}>
      <div className="feat-viewport">
        <div className="feat-track-slides" style={{ transform: `translateX(-${index * 100}%)` }}>
          {projects.map((p, i) => (
            <div key={p.title} className={`feat-slide${i === index ? ' is-active' : ''}`} ref={(el) => { slideRefs.current[i] = el; }}
              role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`} aria-hidden={i !== index}>
              <FeaturedProject p={p} />
            </div>
          ))}
        </div>
      </div>
      {n > 1 && (
        <div className="feat-controls">
          <button type="button" className="feat-arrow" aria-label="Previous featured project" onClick={() => goByUser(index - 1)}><FaChevronLeft /></button>
          <div className="feat-dots-nav" role="tablist" aria-label="Choose a featured project">
            {projects.map((p, i) => (
              <button key={p.title} type="button" role="tab" aria-selected={i === index} aria-label={p.title}
                className={`feat-dot${i === index ? ' is-active' : ''}`} onClick={() => goByUser(i)}>
                <span className="feat-dot-label">{p.title}</span>
                {/* re-keyed on every slide (and manual move) so the timer bar restarts */}
                <span className="feat-dot-fill" key={i === index ? `on-${index}-${restart}` : 'off'} style={{ animationDuration: `${SLIDE_MS}ms` }} />
              </button>
            ))}
          </div>
          <button type="button" className="feat-arrow" aria-label="Next featured project" onClick={() => goByUser(index + 1)}><FaChevronRight /></button>
        </div>
      )}
    </section>
  );
}
