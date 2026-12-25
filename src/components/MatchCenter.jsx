import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Clock } from 'lucide-react';
import Reveal from './Reveal';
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
    <div className="mc-countdown" aria-label="Countdown to the match">
      {boxes.map((box) => (
        <div className="cd-box" key={box.label}>
          <div className="cd-value">{box.value}</div>
          <div className="cd-label">{box.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function MatchCenter() {
  const target = useMemo(() => matchDateTime(UPCOMING_MATCHES[0]), []);

  return (
    <section className="section-sm" style={{ paddingBottom: 0 }}>
      <div className="container">
        <Reveal>
          <div className="match-center">
            <div>
              <span className="match-status off">
                <CalendarDays size={14} /> Match Center
              </span>
              <h2>
                Matches <span>Revealing Soon</span>
              </h2>
              <p className="mc-text">
                Match fixtures and details are being revealed soon. Keep the countdown
                and come back for the full schedule.
              </p>
              <div className="mc-actions">
                <Link to="/matches" className="btn btn-gold">
                  Full Schedule <ArrowRight size={16} />
                </Link>
                <Link to="/challenge" className="btn btn-outline">
                  Challenge Us
                </Link>
              </div>
            </div>

            <div className="mc-side">
              <div className="mc-countdown-title">
                Next Matches Schedule... Revealing Soon
              </div>
              <Countdown target={target} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}