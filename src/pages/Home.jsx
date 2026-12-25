import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Palette,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react';
import logo from '../assets/MON-JAI-XI-Logo.jpeg';
import Reveal from '../components/Reveal';
import Counter from '../components/Counter';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import MatchCenter from '../components/MatchCenter';
import { STATS, PILLARS, UPCOMING_MATCHES, BRANCHES, MANAGEMENT } from '../data/siteData';
import { dateParts, getUpcomingMatches } from '../utils/format';

const TICKER_ITEMS = [
  "India's Largest Cricket Community",
  '8 Branches & Growing',
  'Cricket · Culture · Education',
  'Scholarship Exams',
  'Community First, Always',
  'Challenge Us On The Field',
  'Join The MON-JAI-XI Family',
];

const PILLAR_ICONS = [Trophy, Palette, GraduationCap, HeartHandshake];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Home() {
  const upcomingMatches = getUpcomingMatches(UPCOMING_MATCHES);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="hero-glow g1" />
        <div className="hero-glow g2" />

        <div className="container hero-inner">
          <div className="hero-content">
            <motion.span
              className="hero-badge"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="dot" />
              India&apos;s Largest Cricket Community
            </motion.span>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="line">
                MON-JAI-<span className="gold">XI</span>
              </span>
              <span className="line">One Family.</span>
            </motion.h1>

            <motion.p
              className="hero-sub"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              More than a cricket team. We are a movement of{' '}
              <strong>cricket, culture, education and community</strong> — standing strong with
              our people in every inning of life.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link to="/register" className="btn btn-gold btn-lg">
                Join Mon-Jai-Xi <ArrowRight size={18} />
              </Link>
              <Link to="/challenge" className="btn btn-outline btn-lg">
                Challenge Us
              </Link>
            </motion.div>

            <motion.div
              className="hero-trust"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <span className="hero-trust-item">
                <ShieldCheck size={18} /> 8 Branches
              </span>
              <span className="hero-trust-item">
                <Users size={18} /> 150+ Players
              </span>
              <span className="hero-trust-item">
                <GraduationCap size={18} /> Scholarship Exams
              </span>
            </motion.div>
          </div>

        </div>
      </section>

      {/* ---------- Ticker ---------- */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span className="ticker-item" key={`${item}-${i}`}>
              {item}
              <span className="star">★</span>
            </span>
          ))}
        </div>
      </div>

      {/* ---------- Match Center (today / next match) ---------- */}
      <MatchCenter matches={UPCOMING_MATCHES} />

      {/* ---------- Stats ---------- */}
      <section className="section-sm">
        <div className="container">
          <div className="stats-grid">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="stat-card">
                  <div className="stat-value">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- About preview + pillars ---------- */}
      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal className="split-text">
              <span className="eyebrow">Who We Are</span>
              <h2 className="section-title">
                More Than A Game. <span className="accent">A Way Of Life.</span>
              </h2>
              <p>
                <strong>MON-JAI-XI</strong> started with a bat, a ball and a big dream. Today it
                is India&apos;s largest cricket community — a family that plays hard on the field
                and works even harder for its people off it.
              </p>
              <p>
                From local tournaments to scholarship exams, from cultural nights to standing
                beside families in difficult times — we show up, every single time.
              </p>
              <ul className="check-list">
                <li>
                  <CheckCircle2 size={18} /> Competitive cricket across 8 branches
                </li>
                <li>
                  <CheckCircle2 size={18} /> Scholarship exams and study support for students
                </li>
                <li>
                  <CheckCircle2 size={18} /> Cultural programmes that keep our roots alive
                </li>
                <li>
                  <CheckCircle2 size={18} /> Community service in times of crisis
                </li>
              </ul>
              <div style={{ marginTop: 28 }}>
                <Link to="/about" className="btn btn-outline">
                  Know Our Story <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>

            <Reveal className="split-media" delay={0.15}>
              <img src={logo} alt="MON-JAI-XI emblem" />
            </Reveal>
          </div>

          <div className="pillars-grid" style={{ marginTop: 72 }}>
            {PILLARS.map((pillar, i) => {
              const Icon = PILLAR_ICONS[i];
              return (
                <Reveal key={pillar.title} delay={i * 0.08}>
                  <div className="pillar-card">
                    <div className="pillar-icon">
                      <Icon size={24} />
                    </div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Upcoming matches ---------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Fixtures"
            title="Upcoming"
            accent="Matches"
            subtitle="Come cheer for the team. Every match is a festival for our community."
          />
          <div className="match-list">
            {upcomingMatches.length === 0 && (
              <p className="empty-note">
                No upcoming matches right now. New fixtures will be announced soon.
              </p>
            )}
            {upcomingMatches.slice(0, 3).map((match, i) => {
              const d = dateParts(match.date);
              return (
                <Reveal key={`${match.title}-${match.date}`} delay={i * 0.08}>
                  <div className="match-card">
                    <div className="match-date">
                      <div className="day">{d.day}</div>
                      <div className="month">{d.month}</div>
                    </div>
                    <div>
                      <h3 className="match-title">{match.title}</h3>
                      <div className="match-meta">
                        <span>
                          <MapPin size={15} /> {match.venue}
                        </span>
                        <span>
                          <Clock size={15} /> {match.time}
                        </span>
                        <span>
                          <Trophy size={15} /> {match.format} · {match.type}
                        </span>
                      </div>
                    </div>
                    <div className="match-badge-wrap">
                      <span className="match-badge">{match.format}</span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/matches" className="btn btn-ghost">
              View All Matches & Results <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Leadership preview ---------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Leadership"
            title="The Minds Behind"
            accent="The Mission"
            subtitle="A team of young leaders who carry MON-JAI-XI forward with vision and heart."
          />
          <div className="team-grid">
            {MANAGEMENT.map((person, i) => (
              <Reveal key={person.name} delay={i * 0.08}>
                <div className="person-card">
                  <div className="avatar">{person.initials}</div>
                  <span className="person-role">{person.role}</span>
                  <h3 className="person-name">{person.name}</h3>
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/team" className="btn btn-ghost">
              Meet The Full Team <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Branches preview ---------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Our Presence"
            title="Eight Branches."
            accent="One Family."
            subtitle="From Pathsala to Shillong, MON-JAI-XI is growing city by city."
          />
          <div className="cards-grid">
            {BRANCHES.slice(0, 4).map((branch, i) => (
              <Reveal key={branch.name} delay={i * 0.08}>
                <div className={`branch-card ${i === 0 ? 'featured' : ''}`}>
                  <span className="branch-number">{String(i + 1).padStart(2, '0')}</span>
                  <div className="branch-icon">
                    <MapPin size={22} />
                  </div>
                  <h3>{branch.name.replace(' Branch', '')}</h3>
                  <span className="branch-city">
                    <MapPin size={14} /> {branch.city}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/branches" className="btn btn-ghost">
              View All Branches <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <CTABand title="Your Game. Your City." accent="Your MON-JAI-XI." />
    </>
  );
}
