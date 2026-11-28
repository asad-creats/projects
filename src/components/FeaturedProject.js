import React from 'react';
import { FaCheck, FaLock, FaStar } from 'react-icons/fa';

// Showcase card for a project flagged `featured` in Home's project list. It is
// deliberately not a link (private client work), so it ends with "Available on
// request" instead of a demo button. The right-hand panel is a decorative,
// animated mock of the app: a roll call and the weekly report progress.

const ROLL = [
  ['014', 'P'], ['027', 'LT'], ['031', 'P'], ['042', 'SL'], ['058', 'A'], ['063', 'P'],
];
const MARK_LABEL = { P: 'On time', LT: 'Late', SL: 'Short leave', A: 'Absent' };

function RegisterMock() {
  return (
    <div className="feat-mock" aria-hidden="true">
      <div className="feat-mock-bar">
        <span className="feat-dots"><i /><i /><i /></span>
        <span>Attendance Register</span>
        <span className="feat-mock-session">Session 12</span>
      </div>
      <div className="feat-mock-body">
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
          <div className="feat-track"><span /></div>
          <div className="feat-week-chips">
            <span>Sick</span><span>Out of city</span><span>Travelling</span><span className="ok"><FaCheck /> Reviewed</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProject({ p }) {
  return (
    <article className="feat-card" aria-label={`${p.title} (featured project, available on request)`}>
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
          <span className="feat-request"><FaLock /> Available on request</span>
          <span className="feat-foot-note">{p.requestNote}</span>
        </div>
      </div>
      <RegisterMock />
    </article>
  );
}
