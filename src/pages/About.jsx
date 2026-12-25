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
import aboutStory from '../assets/photos/about-story.jpg';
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
        subtitle="A cricket community from Assam, built around sport, culture, education and community work."
        image={aboutStory}
        imageAlt="Cricket match in action"
      />

      {/* Story */}
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="split">
            <Reveal className="split-text">
              <span className="eyebrow">Our Story</span>
              <h2 className="section-title">
                From one ground in Pathsala to <span className="accent">eight branches.</span>
              </h2>
              <p>
                MON-JAI-XI started in Pathsala with a group of friends who loved cricket. What
                began as one team has grown into a community with{' '}
                <strong>eight branches</strong> in Assam and Meghalaya.
              </p>
              <p>
                Cricket is not our only goal. Along with every match, we work to keep our{' '}
                <strong>culture</strong> alive, support <strong>education</strong> and stand with
                our community when times are hard.
              </p>
              <p>
                That is why we run scholarship exams for students, celebrate our festivals
                together and help out whenever our people need us.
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
                  To give young people a place to play, learn and lead, on the field and off it.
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
                  To grow into a respected cricket community across India, with a MON-JAI-XI
                  branch in every district.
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
                Our scholarship exam supports young players with their studies. Ask your branch
                about the next exam.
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
            eyebrow="Achievements"
            title="What we have"
            accent="won so far"
            subtitle="A few titles from the last few seasons."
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
        title="Play, study or support with"
        accent="MON-JAI-XI"
        text="Players, students, supporters and sponsors are all welcome here."
      />
    </>
  );
}
