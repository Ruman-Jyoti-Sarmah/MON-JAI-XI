import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import matchesHero from '../assets/photos/matches-hero.jpg';
import { UPCOMING_MATCHES } from '../data/siteData';
import { matchDateTime } from '../utils/format';

function getCountdown(target) {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    mins: Math.floor((diff / 60000) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n) => String(n).padStart(2, '0');

function Countdown({ target }) {
  const [time, setTime] = useState(() => getCountdown(target));
  useEffect(() => {
    setTime(getCountdown(target));
    const id = setInterval(() => setTime(getCountdown(target)), 1000);
    return () => clearInterval(id);
  }, [target]);
  const boxes = [
    { label: 'Days', value: pad(time.days) },
    { label: 'Hours', value: pad(time.hours) },
    { label: 'Mins', value: pad(time.mins) },
    { label: 'Secs', value: pad(time.secs) },
  ];
  return (
    <div className="mc-countdown" aria-label="Countdown">
      {boxes.map((box) => (
        <div className="cd-box" key={box.label}>
          <div className="cd-value">{box.value}</div>
          <div className="cd-label">{box.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function Matches() {
  const target = matchDateTime(UPCOMING_MATCHES[0]);

  return (
    <>
      <PageHero
        eyebrow="Matches"
        title="Fixtures &"
        accent="Results"
        subtitle="Match schedule is coming soon. Stay tuned for fixtures, results and season numbers."
        image={matchesHero}
        imageAlt="Batsman and fielders during a match"
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="match-center">
              <div>
                <span className="match-status off">
                  <Clock size={14} /> Match Center
                </span>
                <h2>
                  Matches <span>Revealing Soon</span>
                </h2>
                <p className="mc-text">
                  Our match fixtures and results will be revealed soon. Keep the countdown
                  and come back for the full schedule.
                </p>
              </div>
              <div className="mc-side">
                <div className="mc-countdown-title">Next Matches Schedule... Revealing Soon</div>
                <Countdown target={target} />
              </div>
            </div>
          </Reveal>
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