import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import { PLAYERS } from '../data/siteData';
import { initials } from '../utils/format';

const FILTERS = [
  { label: 'All Players', value: 'all' },
  { label: 'Batters', value: 'Batter' },
  { label: 'All-Rounders', value: 'All-Rounder' },
  { label: 'Fast Bowlers', value: 'Fast Bowler' },
  { label: 'Spin Bowlers', value: 'Spin Bowler' },
  { label: 'Wicket-Keepers', value: 'Wicket-Keeper' },
];

export default function Players() {
  const [filter, setFilter] = useState('all');

  const visiblePlayers = useMemo(() => {
    if (filter === 'all') return PLAYERS;
    return PLAYERS.filter((p) => p.role.includes(filter));
  }, [filter]);

  return (
    <>
      <PageHero
        eyebrow="Our Squad"
        title="The Warriors Of"
        accent="Mon-Jai-Xi"
        subtitle="Meet the players who wear the navy and gold with pride. Every name here has earned the jersey."
      />

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Squad"
            title="Current"
            accent="Players"
            subtitle={`${PLAYERS.length} players in the main squad. Select a role to filter.`}
          />

          <div className="player-tabs" role="tablist" aria-label="Filter players by role">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={filter === f.value}
                className={`tab ${filter === f.value ? 'active' : ''}`}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <motion.div layout className="players-grid">
            <AnimatePresence mode="popLayout">
              {visiblePlayers.map((player) => (
                <motion.article
                  layout
                  key={player.name}
                  className="player-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="player-photo">
                    {player.photo ? (
                      <img
                        src={player.photo}
                        alt={`${player.name} — MON-JAI-XI ${player.role}`}
                        loading="lazy"
                      />
                    ) : (
                      <div className="player-photo-fallback">{initials(player.name)}</div>
                    )}
                    <span className="player-shirt">#{player.shirt}</span>
                    {player.tag && <span className="player-tag">{player.tag}</span>}
                  </div>
                  <div className="player-body">
                    <h3 className="player-name">{player.name}</h3>
                    <div className="player-role">{player.role}</div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {visiblePlayers.length === 0 && (
            <p className="empty-note">No players found in this category yet.</p>
          )}

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/register" className="btn btn-gold btn-lg">
              Want Your Name Here? Register <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <CTABand
        title="Think You Can Play"
        accent="With Us?"
        text="Register for trials or challenge the team directly. Talent is always welcome."
      />
    </>
  );
}
