import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Clock, MapPin, Trophy } from 'lucide-react';
import Reveal from './Reveal';
import { dateParts, getMatchCenter, matchDateTime } from '../utils/format';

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

export default function MatchCenter({ matches }) {
  const { todayMatch, nextMatch, daysUntil } = useMemo(() => getMatchCenter(matches), [matches]);

  const match = todayMatch || nextMatch;

  if (!match) {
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
                  No Match <span>Today</span>
                </h2>
                <p className="mc-text">
                  No upcoming match is scheduled right now. New fixtures will be announced soon.
                </p>
              </div>
              <div className="mc-side">
                <Link to="/matches" className="btn btn-gold btn-block">
                  View Matches <ArrowRight size={16} />
                </Link>
                <Link to="/challenge" className="btn btn-outline btn-block">
                  Challenge Us
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  const d = dateParts(match.date);
  const start = matchDateTime(match);
  const started = todayMatch ? start.getTime() <= Date.now() : false;

  let relative = '';
  if (todayMatch) relative = 'Today';
  else if (daysUntil === 1) relative = 'Tomorrow';
  else relative = `In ${daysUntil} days`;

  return (
    <section className="section-sm" style={{ paddingBottom: 0 }}>
      <div className="container">
        <Reveal>
          <div className="match-center">
            <div>
              {todayMatch ? (
                <>
                  <span className="match-status today">
                    <span className="dot" />
                    {started ? 'Match Live / Started' : 'Match Today'}
                  </span>
                  <h2>
                    Match Today: <span>Mon-Jai-Xi vs {match.title.split(/ vs /i)[1] || 'Opponent'}</span>
                  </h2>
                  <p className="mc-text">
                    The team plays today at <strong>{match.time}</strong>. Come to the ground and
                    cheer for MON-JAI-XI!
                  </p>
                </>
              ) : (
                <>
                  <span className="match-status off">
                    <CalendarDays size={14} /> Match Center
                  </span>
                  <h2>
                    No Match Today. <span>Next Match {relative}.</span>
                  </h2>
                  <p className="mc-text">
                    {match.title} on {d.weekday}, {d.full} at {match.time}. Save the date and come
                    support the team.
                  </p>
                </>
              )}

              <div className="match-meta" style={{ marginTop: 16 }}>
                <span>
                  <CalendarDays size={15} /> {d.weekday}, {d.full}
                </span>
                <span>
                  <Clock size={15} /> {match.time}
                </span>
                <span>
                  <MapPin size={15} /> {match.venue}
                </span>
                <span>
                  <Trophy size={15} /> {match.format} · {match.type}
                </span>
              </div>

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
                {todayMatch ? (started ? 'Match Time' : 'Starts In') : 'Countdown To Next Match'}
              </div>
              {todayMatch && started ? (
                <div className="mc-live-card">
                  <div className="mc-live-title">MATCH DAY!</div>
                  <p>Match started at {match.time}. Follow updates from the ground.</p>
                </div>
              ) : (
                <Countdown target={start} />
              )}
              <div className="mc-note">
                {todayMatch
                  ? `${match.format} · ${match.venue}`
                  : `${match.format} · ${relative} · ${match.venue}`}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
