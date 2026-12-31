import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Palette,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react';
import heroBg from '../assets/hero-background.jpg';
import homeAbout from '../assets/photos/home-about.jpg';
import Reveal from '../components/Reveal';
import Counter from '../components/Counter';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import MatchCenter from '../components/MatchCenter';
import JerseyShowcase from '../components/JerseyShowcase';
import HeroJersey from '../components/HeroJersey';
import Marquee from '../components/Marquee';
import { STATS, PILLARS, BRANCHES, MANAGEMENT } from '../data/siteData';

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
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end end'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const textFade = useTransform(scrollYProgress, [0, 0.6, 1], [1, 1, 0.2]);

  return (
    <>
      {/* ---------- Hero (sticky stage + 3D jersey) ---------- */}
      <section className="hero-wrap" ref={heroRef}>
      <div className="hero" style={{ backgroundImage: `url(${heroBg})` }}>

        <div className="container hero-inner hero-grid">
          <motion.div className="hero-content" style={{ y: textY, opacity: textFade }}>
            <motion.span
              className="hero-badge"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              India&apos;s Largest Cricket Community
            </motion.span>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              MON-JAI-<span className="gold">XI</span>
            </motion.h1>

            <motion.p
              className="hero-sub"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              We are Largest Cricket Community in India with eight branches till now across
              Assam and many states of India and soon going globally.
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
                <Users size={18} /> 300+ Players
              </span>

            </motion.div>
          </motion.div>

          <HeroJersey progress={scrollYProgress} />
        </div>
      </div>
      </section>

      {/* ---------- Marquee strip ---------- */}
      <Marquee />

      {/* ---------- Match Center (today / next match) ---------- */}
      <MatchCenter />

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
                A cricket family of <span className="accent">eight branches.</span>
              </h2>
              <p>
                <strong>MON-JAI-XI</strong> started in Pathsala with a bat, a ball and a group of
                friends. Today we have eight branches across Assam and Meghalaya.
              </p>
              <p>
                We play local tournaments, run scholarship exams for students, celebrate our
                culture together and help families when times are hard.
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
              <img src={homeAbout} alt="MON-JAI-XI batter raising his bat" />
            </Reveal>
          </div>

          <div className="pillars-grid" style={{ marginTop: 56 }}>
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


      {/* ---------- Jersey showcase ---------- */}
      <JerseyShowcase />

      {/* ---------- Leadership preview ---------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Team Management"
            title="People behind"
            accent="MON-JAI-XI"
            subtitle="The team that handles the squad, the branches and the community work."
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
            eyebrow="Branches"
            title="Where we"
            accent="play"
            subtitle="Eight branches in Assam and Meghalaya. We are also open to new cities."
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
      <CTABand title="Join or support" accent="MON-JAI-XI" />
    </>
  );
}
