import { Link } from 'react-router-dom';
import {
  ArrowRight,
  GraduationCap,
  HeartHandshake,
  Palette,
  Target,
  Trophy,
  Eye,
  CheckCircle2,
} from 'lucide-react';
import logo from '../assets/MON-JAI-XI-Logo.jpeg';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import { PILLARS, ACHIEVEMENTS } from '../data/siteData';

const PILLAR_ICONS = [Trophy, Palette, GraduationCap, HeartHandshake];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="The Story Of"
        accent="MON-JAI-XI"
        subtitle="India's largest cricket community — built on passion, culture, education and the promise to always stand by our people."
      />

      {/* Story */}
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="split">
            <Reveal className="split-text">
              <span className="eyebrow">Our Story</span>
              <h2 className="section-title">
                From A Local Ground To A <span className="accent">National Family.</span>
              </h2>
              <p>
                MON-JAI-XI began the way every great team begins — with friends, a shared love
                for cricket and the belief that sport can change lives. What started as one
                team in Pathsala has grown into a community spread across{' '}
                <strong>eight branches</strong> in Assam and Meghalaya.
              </p>
              <p>
                But cricket was never the only goal. Along with every match, we made a promise:
                to protect our <strong>culture</strong>, to support <strong>education</strong>{' '}
                and to stand with our community in times of trouble.
              </p>
              <p>
                That promise is why we run scholarship exams for students, celebrate our
                traditions together and step forward whenever our people need us.
              </p>
            </Reveal>
            <Reveal className="split-media" delay={0.15}>
              <img src={logo} alt="MON-JAI-XI emblem" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cards-grid cols-2">
            <Reveal>
              <div className="pillar-card" style={{ height: '100%' }}>
                <div className="pillar-icon">
                  <Target size={24} />
                </div>
                <h3>Our Mission</h3>
                <p style={{ marginBottom: 14 }}>
                  To give every young person a platform to play, learn and lead — on the cricket
                  field and beyond it.
                </p>
                <ul className="check-list">
                  <li>
                    <CheckCircle2 size={18} /> Build strong, disciplined and competitive teams
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> Support students through scholarship exams
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> Serve the community whenever it needs us
                  </li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="pillar-card" style={{ height: '100%' }}>
                <div className="pillar-icon">
                  <Eye size={24} />
                </div>
                <h3>Our Vision</h3>
                <p style={{ marginBottom: 14 }}>
                  To become the largest and most respected cricket community in India — where
                  every city has a MON-JAI-XI family.
                </p>
                <ul className="check-list">
                  <li>
                    <CheckCircle2 size={18} /> Branches in every district and beyond
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> A strong bridge between sport and education
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> A community known for character and kindness
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="What We Stand For"
            title="Four Pillars Of"
            accent="MON-JAI-XI"
            subtitle="Everything we do is built on these four values."
          />
          <div className="pillars-grid">
            {PILLARS.map((pillar, i) => {
              const Icon = PILLAR_ICONS[i];
              return (
                <Reveal key={pillar.title} delay={i * 0.08}>
                  <div className="pillar-card" style={{ height: '100%' }}>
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

          <div className="city-banner" style={{ marginTop: 40 }}>
            <div>
              <h3>
                Education Comes <span>First.</span>
              </h3>
              <p>
                Our scholarship exam helps young players chase their dreams without leaving the
                classroom behind. Ask your branch about the next exam.
              </p>
            </div>
            <Link to="/contact" className="btn btn-gold">
              Ask About Scholarships <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Journey"
            title="Achievements &"
            accent="Milestones"
            subtitle="A few moments from our journey so far."
          />
          <div className="timeline">
            {ACHIEVEMENTS.map((item, i) => (
              <Reveal key={`${item.year}-${item.title}`} delay={i * 0.08}>
                <div className="timeline-item">
                  <div className="timeline-year">{item.year}</div>
                  <div className="timeline-title">{item.title}</div>
                  <div className="timeline-detail">{item.detail}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Be Part Of The"
        accent="Next Chapter"
        text="Whether you are a player, a student, a supporter or a sponsor — there is a place for you here."
      />
    </>
  );
}
