import React, { useEffect, useRef, useState } from 'react';
import {
  FaSearch, FaQuran, FaUserCheck, FaGithub, FaArrowRight,
  FaExternalLinkAlt, FaEnvelope, FaRobot, FaHome, FaLayerGroup, FaMoon, FaSun,
  FaLinkedin, FaFileAlt,
} from "react-icons/fa";
import { Link } from 'react-router-dom';
import StyleMenu, { readStyle } from '../components/StyleMenu';
import FeaturedCarousel from '../components/FeaturedProject';
import './Home.css';
import './HomeStyles.css';

// Brand logos (inline SVG) for the flagship projects.
const AttendanceRegisterLogo = () => (
  <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
    <defs>
      <linearGradient id="register-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#34d399" />
        <stop offset="1" stopColor="#047857" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="38" height="38" rx="11" fill="url(#register-g)" />
    <rect x="11" y="9" width="18" height="23" rx="3" fill="none" stroke="#fff" strokeWidth="2.2" />
    <path d="M16 9v-1.5a1.5 1.5 0 0 1 1.5-1.5h5a1.5 1.5 0 0 1 1.5 1.5V9" fill="none" stroke="#fff" strokeWidth="2.2" />
    <path d="M15 17.5l2 2 3.5-3.5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M22.5 18h3M15 25h10" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const CommandCenterLogo = () => (
  <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
    <defs>
      <linearGradient id="tccc-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#818cf8" />
        <stop offset="1" stopColor="#4338ca" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="38" height="38" rx="11" fill="url(#tccc-g)" />
    <path d="M9.5 20 20 11l10.5 9" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12.5 18v11h15V18" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M16.5 23.5l2.5 2.5 4.5-4.5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const QuorumLogo = () => (
  <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
    <defs>
      <linearGradient id="quorum-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5b63ff" />
        <stop offset="1" stopColor="#3b45d6" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="38" height="38" rx="11" fill="url(#quorum-g)" />
    <g fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="12.7" y="10.7" width="9" height="7" rx="3.5" transform="rotate(45 17.2 14.2)" />
      <rect x="18.3" y="22.3" width="9" height="7" rx="3.5" transform="rotate(45 22.8 25.8)" />
    </g>
  </svg>
);

const DocProcessorLogo = () => (
  <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
    <defs>
      <linearGradient id="doc-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5eead4" />
        <stop offset="1" stopColor="#3b82f6" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="38" height="38" rx="11" fill="url(#doc-g)" />
    <g fill="none" stroke="#0b1220" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 10h7l5 5v15a1 1 0 0 1-1 1H16a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1z" />
      <path d="M23 10v5h5" />
      <path d="M18.5 22h7M18.5 26h4.5" />
    </g>
  </svg>
);

const LeadRadarLogo = () => (
  <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
    <defs>
      <linearGradient id="leadradar-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fb7185" />
        <stop offset="1" stopColor="#e11d48" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="38" height="38" rx="11" fill="url(#leadradar-g)" />
    <g fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
      <circle cx="20" cy="20" r="10" opacity="0.55" />
      <circle cx="20" cy="20" r="5" />
      <path d="M20 20l7-7" />
    </g>
    <circle cx="26.5" cy="24.5" r="2" fill="#fff" />
  </svg>
);

const PipelineLogo = () => (
  <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
    <defs>
      <linearGradient id="pipeline-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2dd4bf" />
        <stop offset="1" stopColor="#0f766e" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="38" height="38" rx="11" fill="url(#pipeline-g)" />
    <g fill="#fff">
      <rect x="11" y="22" width="4.5" height="8" rx="1.5" />
      <rect x="17.75" y="16" width="4.5" height="14" rx="1.5" />
      <rect x="24.5" y="11" width="4.5" height="19" rx="1.5" />
    </g>
  </svg>
);

const TriangleHomesLogo = () => (
  <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
    <rect x="1" y="1" width="38" height="38" rx="11" fill="#0F2A44" />
    <path d="M11 19.5L20 12l9 7.5V29a1 1 0 0 1-1 1h-5v-6h-6v6h-5a1 1 0 0 1-1-1z" fill="none"
      stroke="#C9A227" strokeWidth="2.4" strokeLinejoin="round" />
  </svg>
);

const EhataLogo = () => (
  <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
    <rect x="1" y="1" width="38" height="38" rx="11" fill="#0d3b2e" />
    <path d="M14 11h12M14 20h10M14 29h12M14 11v18" fill="none" stroke="#e3a72f" strokeWidth="3.4"
      strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Display order of the category groups; "Real Estate" leads.
const GROUP_ORDER = ["Real Estate", "Team & Community Apps", "AI & Vision"];

// Personal details shown in the hero, About and Contact sections.
// Edit these to change what the page says about you.
const PROFILE = {
  name: "Asad",
  headline: "I turn messy, manual workflows into AI-powered apps that just run.",
  status: "Full-stack developer · open to work",
  tagline: "From AI document pipelines for realtors to team apps with real-time sync — I ship working products you can click through today, not just mockups.",
  aboutHeading: "I turn messy, real-world work into simple, AI-powered software.",
  bio: [
    "After five years as a transaction coordinator and virtual assistant for US real estate teams, and with daily hands-on work in real estate CRMs, I know the problems agents and coordinators face because I’ve faced them myself. That inside view shapes everything I build.",
    "I create full-stack web apps, agentic AI workflows, and business automations that take repetitive work off people’s plates, from processing documents to managing leads and generating reports. I use AI where it saves real time, never just for show.",
    "I learn by building, and every project sharpens the next. If your team is buried in manual work, I can help you automate it.",
  ],
  github: "https://github.com/asad-creats",
  // Fill these in to show the buttons in the hero and Contact sections.
  linkedin: "",
  resume: "", // e.g. "/Asad-Resume.pdf" with the PDF placed in /public
  email: "asadssubhani@gmail.com",
  contactNote: "I'm open to freelance projects and full-time roles, especially in real estate tech and AI tooling. Reach out and I'll get back to you quickly.",
};

// One real result, told as problem → what I built → outcome. The section
// stays hidden until `outcome` is filled in, so nothing made-up ever shows.
const CASE_STUDY = {
  kicker: "Case study",
  title: "",      // e.g. "Cutting contract set-up time for a TC team"
  problem: "",    // what was slow or error-prone, in the client's words
  built: "",      // what you built and which project it became
  outcome: "",    // the measured result, e.g. "set-up went from 25 to 5 minutes per file"
  link: "",       // optional: the matching demo
};

const THEME_KEY = "portfolio-theme";

// Large serif headings look broken when a line ends mid-word at a hyphen
// ("full-" / "stack"), so hyphenated words are kept on one line.
const keepHyphenated = (text) =>
  text.split(/(\S+-\S+)/).map((part, i) =>
    /\S+-\S+/.test(part) ? <span key={i} style={{ whiteSpace: 'nowrap' }}>{part}</span> : part);

// Blocks that fade and rise into view on scroll (see the effect in Home).
const REVEAL_SELECTOR = [
  ".home-hero-text", ".home-hero-photo", ".home-section-head",
  ".home-about > div", ".home-principle", "#skills > .home-kicker", "#skills > h2",
  ".home-skill-group", ".home-contact",
].join(", ");

const NAV = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const FOCUS = [
  { icon: <FaRobot />, title: "Practical AI", text: "Document classification, OCR, lead scoring and chat agents that call real tools." },
  { icon: <FaHome />, title: "Real estate tech", text: "Software for agents and transaction coordinators: deals, documents, follow-ups." },
  { icon: <FaLayerGroup />, title: "Full-stack products", text: "Auth, databases, row-level security, deploys — end to end, not just the UI." },
];

const PRINCIPLES = [
  { title: "Ship something real", text: "Every project has a working build. Most have a live demo you can try without signing up." },
  { title: "Explain it plainly", text: "Scores come with a reason, AI output gets a review step, and docs are written for people." },
  { title: "Keep costs sane", text: "Free tiers and local models by default, with paid AI as an opt-in upgrade." },
];

const SKILLS = [
  { group: "Frontend", items: ["React", "JavaScript", "Vite", "TanStack Query", "HTML & CSS"] },
  { group: "Backend", items: ["Python", "FastAPI", "REST APIs", "Docker"] },
  { group: "AI & Vision", items: ["Gemini API", "Claude API", "Ollama", "OCR", "OpenCV", "ONNX"] },
  { group: "Data & Cloud", items: ["Supabase", "Postgres + RLS", "Firebase", "SQLite", "Vercel"] },
  { group: "Mobile & Desktop", items: ["Capacitor", "Android", "Tkinter"] },
];

function Home() {
  // Order matters: `featured` sets the carousel order, and within each group
  // the grid keeps this order. Demo links carry ?demo so each app skips its
  // intro and opens straight into the sample data.
  const projects = [
    {
      featured: 1,
      mock: "pipeline",
      title: "Pipeline",
      subtitle: "Ask your CRM questions in plain English",
      description: "AI analytics for real estate teams: ask about leads, agents or deals in plain English, and an LLM looks the answer up in the CRM data and replies with the number and a chart.",
      highlights: [
        "The LLM answers by calling real query tools, never by guessing numbers",
        "Every answer shows the figure, a chart and the data behind it",
        "The demo runs a live Postgres database inside your browser",
        "Sample questions work instantly with no key or sign-up",
        "Add your own AI key to ask anything",
      ],
      footNote: "Opens straight into the demo. Try a sample question.",
      link: null,
      externalLink: "/pipeline/",
      logo: <PipelineLogo />,
      group: "Real Estate",
      category: "AI / Analytics",
      level: "Full-Stack",
      tech: ["React", "TypeScript", "LLM tool use", "Postgres", "Supabase"],
    },
    {
      featured: 2,
      mock: "tc",
      title: "TC Command Center",
      subtitle: "AI deal tracking for transaction coordinators",
      description: "A working product: upload a purchase contract and it pulls out the deal, the parties, the price and every deadline. It then builds the checklist, tracks documents and tasks, and starts each day with a brief of what's due.",
      highlights: [
        "Vision-based contract extraction that reads form fields, text and scanned pages",
        "A provider router across Gemini, Groq, Mistral and OpenRouter that falls back on rate limits and outages",
        "Bring your own OpenAI or Claude key, with a Models Log showing every AI call and fallback",
        "Two-pass compliance checks, with AI insights verified before they're shown",
        "A Daily Brief built from deadline rules, ranked and explained by AI",
      ],
      footNote: "Sign in with Google to run it on your own contracts, or try the instant demo (sample deals, simulated AI).",
      link: null,
      externalLink: "https://commandcenter-indol-zeta.vercel.app/",
      demoLink: "https://commandcenter-indol-zeta.vercel.app/?demo",
      isApp: true,
      logo: <CommandCenterLogo />,
      group: "Real Estate",
      category: "Full-Stack",
      level: "Full-Stack",
      tech: ["React", "Vite", "FastAPI", "Supabase Postgres", "Firebase Auth", "Multi-LLM router"],
    },
    {
      featured: 3,
      mock: "quorum",
      title: "Quorum",
      subtitle: "Fair task planning for teams",
      highlights: [
        "Availability worked out from the hours each person has committed today, reset daily",
        "Task hours agreed by a team vote, then recorded in a tamper-evident, hash-chained log",
        "Separate companies, each kept apart with Postgres row-level security",
        "Username and password logins with no email needed, plus HR password resets",
        "Live task timers, busy tracking and a personal view of the day",
      ],
      footNote: "Opens straight into a sample-team demo. You can also register your own team.",
      description: "Multi-user workforce app: HR adds employees and sets passwords, everyone logs in separately, and all tasks, timers and status persist to a database. Availability is computed from committed hours, and task times are agreed by the team.",
      link: "/quorum?demo",
      logo: <QuorumLogo />,
      group: "Team & Community Apps",
      category: "Full-Stack",
      level: "Full-Stack",
      tech: ["React", "Supabase", "Postgres RLS", "Edge Functions"],
    },
    {
      title: "Triangle Homes",
      description: "Real estate agency site with an AI lead-qualification chatbot. It qualifies buyers and sellers, scores each lead Hot/Warm/Cold, answers only from the agency's own listings and FAQ, and hands off to a human agent. Leads go to Google Sheets and Follow Up Boss, with an admin dashboard showing the funnel.",
      link: null,
      externalLink: "https://chatbot-nine-delta-97.vercel.app/",
      logo: <TriangleHomesLogo />,
      group: "Real Estate",
      category: "AI Chatbot",
      level: "Full-Stack",
      tech: ["React", "TypeScript", "Groq LLM", "Vercel Functions", "Google Sheets", "Follow Up Boss"],
    },
    {
      title: "Realtor Doc Processor",
      description: "AI pipeline that classifies, splits and renames the documents in a messy real estate PDF packet, then writes a transaction summary. Gemini reads both the text and the page images, with OCR for scanned pages. Try it with the built-in sample packet.",
      link: null,
      externalLink: "https://realtor-doc-processor.vercel.app/",
      isApp: true, // real AI on every run, not simulated
      logo: <DocProcessorLogo />,
      group: "Real Estate",
      category: "AI / Python",
      level: "Full-Stack",
      tech: ["Python", "FastAPI", "Gemini", "Vision", "OCR"],
    },
    {
      title: "LeadRadar",
      description: "Lead-scoring dashboard for Follow Up Boss. Syncs leads, calls, texts and deals, ranks every lead Hot/Warm/Cold with a plain-English reason, and builds a daily call list and HTML reports with charts. The demo runs on realistic sample data.",
      link: null,
      externalLink: "https://followupboss-psi.vercel.app/?demo",
      logo: <LeadRadarLogo />,
      group: "Real Estate",
      category: "Data / Python",
      level: "Full-Stack",
      tech: ["Python", "FastAPI", "SQLite", "Follow Up Boss API", "Charts"],
    },
    {
      title: "Ehata",
      description: "CRM for real-estate developers selling flats and plots. Agents get a plain-language call list, managers see where deals leak, and every plot sits on a satellite site map coloured by availability, with hold and book in one click. The demo runs on sample data.",
      link: null,
      externalLink: "https://asad-creats.github.io/ahaata/",
      logo: <EhataLogo />,
      group: "Real Estate",
      category: "CRM / Full-Stack",
      level: "Full-Stack",
      tech: ["React", "TypeScript", "Vite", "Leaflet", "GitHub Pages"],
    },
    {
      // Real screens of the course attendance app, captured with made-up students (no real data).
      screens: [
        { src: "/featured/attendance-sessions.webp", alt: "Sessions screen for the Fehm al Qur'an course, with today's session card and recent sessions" },
        { src: "/featured/attendance-roll-call.webp", alt: "Taking attendance for Tazkiyah e Qalb: each student marked present, absent or on leave" },
        { src: "/featured/attendance-report.webp", alt: "Session report for Tazkiyah e Qalb showing 78% attendance and absent students with WhatsApp and call buttons" },
        { src: "/featured/attendance-marks.webp", alt: "Marks for the Ilm al Tajweed course, with each student's quizzes done" },
      ],
      title: "Tune-Up Attendance Register",
      description: "Attendance system used by a course team. Group incharges take the roll on a PC or phone, report every absentee weekly, and the course incharge reviews it all in one place. Runs offline as a Windows app or online through Supabase, with PIN sign-in, an audit log and a fund ledger.",
      link: null,
      logo: <AttendanceRegisterLogo />,
      group: "Team & Community Apps",
      category: "Desktop + Mobile",
      level: "Desktop",
      staticNote: "Private app in use by a course team · walkthrough on request",
      tech: ["Python", "SQLite", "Supabase", "Postgres RLS", "Windows .exe", "Mobile web"],
    },
    {
      title: "Tilawah Together",
      description: "Cross-platform app for tracking Quran reading together. Native Android via Capacitor, with real-time sync through Firebase.",
      link: null,
      icon: <FaQuran />,
      group: "Team & Community Apps",
      category: "Mobile / Web",
      level: "Android",
      tech: ["Capacitor", "Firebase", "Android", "JavaScript"],
    },
    {
      title: "Face Recognition Attendance",
      description: "Desktop app that marks attendance from a webcam. Recognized faces are logged to Excel once per day; unknown faces get a provisional ID and can be named in one click. Runs fully offline with OpenCV's YuNet detector and SFace recognizer.",
      link: null,
      icon: <FaUserCheck />,
      group: "AI & Vision",
      category: "AI / Computer Vision",
      level: "Desktop",
      tech: ["Python", "OpenCV", "ONNX", "Tkinter", "Excel"],
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.group.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (project.level || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (project.tech || []).some(t => t.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (project.highlights || []).some(h => h.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // The featured project gets its own showcase card; the rest go in the grid.
  const featuredProjects = filteredProjects.filter(p => p.featured).sort((a, b) => a.featured - b.featured);
  const gridProjects = filteredProjects.filter(p => !p.featured);

  // Bucket the (filtered) projects into category groups, preserving GROUP_ORDER
  // and appending any unexpected group at the end.
  const groupNames = [
    ...GROUP_ORDER.filter(g => gridProjects.some(p => p.group === g)),
    ...[...new Set(gridProjects.map(p => p.group))].filter(g => !GROUP_ORDER.includes(g)),
  ];

  // Cards are real links, so they can be middle-clicked, opened in a new tab,
  // and followed by search engines. In-app routes use the router; everything
  // else (other sites and the static /pipeline/ app) opens in a new tab.
  const cardBody = (p, clickable) => (
    <>
      <div className="proj-top">
        <div className={`proj-icon${p.logo ? ' proj-logo' : ''}`}>{p.logo || p.icon}</div>
        <span className="proj-cat">{p.category}</span>
      </div>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <div className="proj-tech">
        {(p.tech || []).map((t) => <span key={t}>{t}</span>)}
      </div>
      <div className="proj-cta">
        {p.link && <>Try the demo <FaArrowRight /></>}
        {!p.link && p.externalLink && (p.isApp ? <>Open the app <FaExternalLinkAlt /></> : <>Try the demo <FaExternalLinkAlt /></>)}
        {!clickable && <span className="proj-cta-muted">{p.staticNote || `${p.level} app · demo on request`}</span>}
      </div>
    </>
  );

  const renderCard = (p, i) => {
    const key = p.title + i;
    if (p.link) {
      return <Link key={key} to={p.link} className="proj-card">{cardBody(p, true)}</Link>;
    }
    if (p.externalLink) {
      return (
        <a key={key} href={p.externalLink} className="proj-card" target="_blank" rel="noopener noreferrer">
          {cardBody(p, true)}
        </a>
      );
    }
    return <div key={key} className="proj-card is-static">{cardBody(p, false)}</div>;
  };

  const liveCount = projects.filter(p => p.link || p.externalLink).length;

  // Theme: follows the system until the visitor picks one, which is remembered.
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem(THEME_KEY); } catch { return null; }
  });
  const prefersLight = () => window.matchMedia('(prefers-color-scheme: light)').matches;
  const isLight = theme ? theme === 'light' : prefersLight();
  const toggleTheme = () => {
    const next = isLight ? 'dark' : 'light';
    setTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch { /* storage blocked: just this visit */ }
  };

  // Design style (see StyleMenu). Only Studio has light and dark variants;
  // the others carry their own palette, so the sun/moon button hides for them.
  const [designStyle, setDesignStyle] = useState(readStyle);

  // Fade-and-rise as blocks scroll into view. Skipped entirely under
  // prefers-reduced-motion, and without IntersectionObserver nothing is hidden.
  const wrapRef = useRef(null);
  useEffect(() => {
    const root = wrapRef.current;
    if (!root || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = [...root.querySelectorAll(REVEAL_SELECTOR)];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.setProperty('--reveal-i', i % 4);
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="home-wrap" ref={wrapRef} data-theme={theme || undefined} data-style={designStyle}>
      {/* Top navigation */}
      <header className="home-nav">
        <a href="#top" className="home-brand">
          <span className="home-brand-mark">{PROFILE.name[0]}</span>
          <span>{PROFILE.name}</span>
        </a>
        <nav className="home-nav-links">
          {NAV.map(n => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
        </nav>
        <StyleMenu value={designStyle} onChange={setDesignStyle} />
        {designStyle === 'studio' && (
          <button type="button" className="home-theme" onClick={toggleTheme}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}>
            {isLight ? <FaMoon /> : <FaSun />}
          </button>
        )}
        <a className="home-nav-cta" href={PROFILE.github} target="_blank" rel="noreferrer">
          <FaGithub /> <span>GitHub</span>
        </a>
      </header>

      {/* Hero */}
      <section className="home-hero" id="top">
        <div className="home-hero-text">
          <div className="home-eyebrow"><span className="home-pulse" /> {PROFILE.status}</div>
          <h1>
            I’m {PROFILE.name}.<br />
            <span className="home-hero-accent">{keepHyphenated(PROFILE.headline)}</span>
          </h1>
          <p>{PROFILE.tagline}</p>
          <div className="home-hero-actions">
            <a href="#work" className="home-btn primary">See my work <FaArrowRight /></a>
            {PROFILE.resume
              ? <a href={PROFILE.resume} className="home-btn" target="_blank" rel="noreferrer"><FaFileAlt /> Resume</a>
              : <a href="#about" className="home-btn">About me</a>}
          </div>
          {/* Quick numbers, kept small so the projects start right below the hero */}
          <dl className="home-stats">
            <div><dt>years in US real estate</dt><dd>5</dd></div>
            <div><dt>real estate tools</dt><dd>{projects.filter(p => p.group === 'Real Estate').length}</dd></div>
            <div><dt>live demos, no sign-up</dt><dd>{liveCount}</dd></div>
          </dl>
        </div>
        <div className="home-hero-photo">
          <img src="/profile.jpg" alt={PROFILE.name} className="home-avatar" />
        </div>
      </section>

      {/* Work */}
      <section className="home-section" id="work">
        <div className="home-section-head">
          <div>
            <div className="home-kicker">Selected work</div>
            <h2>Things I've built</h2>
          </div>
          <div className="home-search-wrap">
            <FaSearch className="home-search-icon" />
            <input
              type="text"
              className="home-search"
              placeholder="Search by name or tech…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <FeaturedCarousel projects={featuredProjects} />

        {groupNames.map((group) => (
          <div key={group} className="home-group">
            <h3 className="home-group-title">
              {group}
              <span className="home-group-count">
                {gridProjects.filter(p => p.group === group).length}
              </span>
            </h3>
            <div className="home-grid">
              {gridProjects.filter(p => p.group === group).map(renderCard)}
            </div>
          </div>
        ))}

        {filteredProjects.length === 0 && (
          <div className="home-empty">No projects found matching "{searchTerm}"</div>
        )}
      </section>

      {/* Case study (hidden until filled in) */}
      {CASE_STUDY.outcome && (
        <section className="home-section" id="case-study">
          <div className="home-contact">
            <div>
              <div className="home-kicker">{CASE_STUDY.kicker}</div>
              <h2>{CASE_STUDY.title}</h2>
              <p><strong>The problem.</strong> {CASE_STUDY.problem}</p>
              <p><strong>What I built.</strong> {CASE_STUDY.built}</p>
              <p><strong>The result.</strong> {CASE_STUDY.outcome}</p>
            </div>
            {CASE_STUDY.link && (
              <div className="home-contact-links">
                <a href={CASE_STUDY.link} className="home-btn primary" target="_blank" rel="noreferrer">
                  See it working <FaExternalLinkAlt />
                </a>
              </div>
            )}
          </div>
        </section>
      )}

      {/* About */}
      <section className="home-section" id="about">
        <div className="home-about">
          <div>
            <div className="home-kicker">About me</div>
            <h2>{keepHyphenated(PROFILE.aboutHeading)}</h2>
            {PROFILE.bio.map((para, i) => <p key={i} className="home-about-p">{para}</p>)}
          </div>
          <div className="home-focus">
            {FOCUS.map(f => (
              <div key={f.title} className="home-focus-card">
                <div className="home-focus-icon">{f.icon}</div>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="home-principles">
          {PRINCIPLES.map((p, i) => (
            <div key={p.title} className="home-principle">
              <span className="home-principle-num">0{i + 1}</span>
              <h4>{p.title}</h4>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="home-section" id="skills">
        <div className="home-kicker">Toolbox</div>
        <h2>Skills &amp; technologies</h2>
        <div className="home-skills">
          {SKILLS.map(s => (
            <div key={s.group} className="home-skill-group">
              <h4>{s.group}</h4>
              <div className="home-chips">
                {s.items.map(item => <span key={item}>{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="home-section" id="contact">
        <div className="home-contact">
          <div>
            <div className="home-kicker">Contact</div>
            <h2>Have a project or a role in mind?</h2>
            <p>{PROFILE.contactNote}</p>
          </div>
          <div className="home-contact-links">
            {PROFILE.email && (
              <a href={`mailto:${PROFILE.email}`} className="home-btn primary"><FaEnvelope /> Email me</a>
            )}
            <a href={PROFILE.github} target="_blank" rel="noreferrer"
              className={`home-btn${PROFILE.email ? '' : ' primary'}`}>
              <FaGithub /> GitHub
            </a>
            {PROFILE.linkedin && (
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="home-btn">
                <FaLinkedin /> LinkedIn
              </a>
            )}
            {PROFILE.resume && (
              <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="home-btn">
                <FaFileAlt /> Resume
              </a>
            )}
          </div>
        </div>
      </section>

      <footer className="home-foot">
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <span>Built with patience, practice, and curiosity.</span>
      </footer>
    </div>
  );
}

export default Home;
