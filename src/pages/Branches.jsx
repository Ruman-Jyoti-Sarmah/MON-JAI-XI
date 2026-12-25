import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, MapPin, Users } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import branchesHero from '../assets/photos/branches-hero.jpg';
import { BRANCHES } from '../data/siteData';

export default function Branches() {
  return (
    <>
      <PageHero
        eyebrow="Our Branches"
        title="Our"
        accent="branches"
        subtitle="Eight branches in Assam and Meghalaya. Find the one closest to you."
        image={branchesHero}
        imageAlt="Tea garden in Assam"
      />

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Find Us"
            title="Where We"
            accent="Play"
            subtitle="Every branch runs its own practice sessions, tournaments and community programmes."
          />

          <div className="cards-grid">
            {BRANCHES.map((branch, i) => (
              <Reveal key={branch.name} delay={i * 0.06}>
                <div className={`branch-card ${i === 0 ? 'featured' : ''}`} style={{ height: '100%' }}>
                  <span className="branch-number">{String(i + 1).padStart(2, '0')}</span>
                  <div className="branch-icon">
                    <MapPin size={22} />
                  </div>
                  <h3>{branch.name.replace(' Branch', '')}</h3>
                  <span className="branch-city">
                    <MapPin size={14} /> {branch.city}, {branch.state}
                  </span>
                  <div className="branch-meta">
                    <span>
                      <strong>{branch.players}+</strong> Players
                    </span>
                    <span style={{ textAlign: 'right' }}>
                      <strong>Since {branch.founded}</strong> Branch
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="city-banner">
              <div>
                <h3>
                  Wait For Your <span>City?</span>
                </h3>
                <p>
                  We are growing fast and your city could be next. Tell us where you are from and
                  help us bring the MON-JAI-XI family to your town. New branches will be
                  announced here soon.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn-gold">
                  <Globe2 size={16} /> Bring Us To Your City
                </Link>
                <Link to="/register" className="btn btn-outline">
                  Register Now <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 32,
              marginTop: 44,
              flexWrap: 'wrap',
            }}
          >
            <span className="hero-trust-item">
              <MapPin size={18} /> 8 Branches across Assam &amp; Meghalaya
            </span>
            <span className="hero-trust-item">
              <Users size={18} /> 300+ Players and growing
            </span>
          </div>
        </div>
      </section>

      <CTABand
        title="Start a branch in"
        accent="your city"
        text="Register as a player from any city, or contact us to start a new branch where you live."
      />
    </>
  );
}
