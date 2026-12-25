import { CalendarDays, Clock, MapPin, Trophy } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import matchesHero from '../assets/photos/matches-hero.jpg';
import { UPCOMING_MATCHES, RESULTS } from '../data/siteData';
import { dateParts, getUpcomingMatches } from '../utils/format';

// Sample season numbers — update with real records.
const TEAM_RECORD = [
  { label: 'Matches Played', value: '200+' },
  { label: 'Won', value: '128' },
  { label: 'Lost', value: '58' },
  { label: 'Tied', value: '14' },
  { label: 'Win Rate', value: '64%' },
];

const TOP_PERFORMERS = [
  { name: 'Arnab Deka', stat: 'Runs', value: '1,248' },
  { name: 'Hirak Das', stat: 'Runs', value: '986' },
  { name: 'Kaushik Choudhury', stat: 'Wickets', value: '64' },
  { name: 'Nayan Pathak', stat: 'Wickets', value: '52' },
  { name: 'Rupam Kalita', stat: 'Dismissals', value: '38' },
];

const OUTCOME_LABEL = { win: 'Won', loss: 'Lost', tie: 'Tied' };

export default function Matches() {
  const upcomingMatches = getUpcomingMatches(UPCOMING_MATCHES);

  return (
    <>
      <PageHero
        eyebrow="Matches"
        title="Fixtures &"
        accent="Results"
        subtitle="Upcoming fixtures, recent results and season numbers for the senior team."
        image={matchesHero}
        imageAlt="Batsman and fielders during a match"
      />

      {/* Upcoming */}
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Fixtures"
            title="Upcoming"
            accent="Matches"
            subtitle="Mark your calendar and come support the team."
          />
          <div className="match-list">
            {upcomingMatches.length === 0 && (
              <p className="empty-note">
                No upcoming matches right now. New fixtures will be announced soon.
              </p>
            )}
            {upcomingMatches.map((match, i) => {
              const d = dateParts(match.date);
              return (
                <Reveal key={`${match.title}-${match.date}`} delay={i * 0.07}>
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
                          <CalendarDays size={15} /> {d.full}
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
        </div>
      </section>

      {/* Results */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Scoreboard"
            title="Recent"
            accent="Results"
            subtitle="How the team has performed in recent matches."
          />

          <div className="results-layout">
            <div className="match-list">
              {RESULTS.map((match, i) => {
                const d = dateParts(match.date);
                return (
                  <Reveal key={`${match.title}-${match.date}`} delay={i * 0.06}>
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
                            <Trophy size={15} /> {match.format}
                          </span>
                        </div>
                        <div className="match-summary">{match.summary}</div>
                      </div>
                      <div className="match-badge-wrap">
                        <span className={`match-badge ${match.outcome}`}>
                          {OUTCOME_LABEL[match.outcome]} · {match.result}
                        </span>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.12}>
              <div className="table-card">
                <div className="table-card-head">
                  <Trophy size={20} /> Season Record
                </div>
                <table className="data-table">
                  <tbody>
                    {TEAM_RECORD.map((row) => (
                      <tr key={row.label}>
                        <td>{row.label}</td>
                        <td style={{ textAlign: 'right', color: 'var(--gold-bright)' }}>
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="table-card" style={{ marginTop: 22 }}>
                <div className="table-card-head">
                  <Trophy size={20} /> Top Performers
                </div>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Player</th>
                      <th>Category</th>
                      <th style={{ textAlign: 'right' }}>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TOP_PERFORMERS.map((p) => (
                      <tr key={p.name}>
                        <td>{p.name}</td>
                        <td style={{ color: 'var(--muted)' }}>{p.stat}</td>
                        <td style={{ textAlign: 'right', color: 'var(--gold-bright)' }}>
                          {p.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand
        title="Challenge"
        accent="MON-JAI-XI"
        text="Send your team details and a preferred date through the challenge form."
      />
    </>
  );
}
