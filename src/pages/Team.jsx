import { UserRound, Users, Shield } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import teamHero from '../assets/photos/team-hero.jpg';
import { MANAGEMENT, ADVISORS, SUPPORT_STAFF } from '../data/siteData';

export default function Team() {
  return (
    <>
      <PageHero
        eyebrow="Team Management"
        title="The people behind"
        accent="MON-JAI-XI"
        subtitle="The core team, advisors and branch staff who run MON-JAI-XI."
        image={teamHero}
        imageAlt="Players walking onto the ground"
      />

      {/* Core management */}
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Core Team"
            title="Management"
            accent="and board"
            subtitle="The core team that runs MON-JAI-XI."
          />
          <div className="team-grid">
            {MANAGEMENT.map((person, i) => (
              <Reveal key={person.name} delay={i * 0.07}>
                <div className="person-card" style={{ height: '100%' }}>
                  <div className="avatar">{person.initials}</div>
                  <span className="person-role">{person.role}</span>
                  <h3 className="person-name">{person.name}</h3>
                  <p className="person-bio">{person.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Advisors */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Guidance"
            title="Our"
            accent="Advisors"
            subtitle="They help us make the right calls."
          />
          <div className="advisor-grid">
            {ADVISORS.map((advisor, i) => (
              <Reveal key={advisor.name} delay={i * 0.1}>
                <div className="advisor-card">
                  <div className="avatar">
                    {advisor.name
                      .split(' ')
                      .map((p) => p[0])
                      .join('')}
                  </div>
                  <div>
                    <span>{advisor.role}</span>
                    <h4>{advisor.name}</h4>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Support staff */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Branch Support Staff"
            title="Branch"
            accent="support staff"
            subtitle="Each branch has its own president and secretary."
          />
          <div className="staff-grid">
            {SUPPORT_STAFF.map((staff, i) => (
              <Reveal key={staff.branch} delay={i * 0.1}>
                <div className="staff-card" style={{ height: '100%' }}>
                  <div className="staff-branch">
                    <Shield size={20} /> {staff.branch}
                  </div>
                  <div className="staff-role-row">
                    <span className="staff-role">President</span>
                    <span className="staff-name">{staff.president}</span>
                  </div>
                  <div className="staff-role-row">
                    <span className="staff-role">{staff.secretaryLabel}</span>
                    <span className="staff-name">{staff.secretary}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 28, marginTop: 44, flexWrap: 'wrap' }}>
            <span className="hero-trust-item">
              <Users size={18} /> One team across 8 branches
            </span>
            <span className="hero-trust-item">
              <UserRound size={18} /> Players, coaches and volunteers
            </span>
          </div>
        </div>
      </section>

      <CTABand
        title="Want to join the"
        accent="team?"
        text="Players, coaches and volunteers are welcome."
      />
    </>
  );
}
