import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import logo from '../assets/MON-JAI-XI-Logo.jpeg';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Team', to: '/team' },
  { label: 'Players', to: '/players' },
  { label: 'Matches', to: '/matches' },
  { label: 'Branches', to: '/branches' },
  { label: 'Challenge', to: '/challenge' },
  { label: 'Sponsors', to: '/sponsors' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const HERO_PATHS = ['/', '/about', '/team', '/players', '/matches', '/branches', '/register', '/challenge', '/sponsors', '/contact'];
  const hasHero = HERO_PATHS.includes(location.pathname);
  const overlay = hasHero && !scrolled && !open;

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''} ${overlay ? 'overlay' : ''}`}>
        <div className="container nav-inner">
          <Link to="/" className="nav-brand" aria-label="MON-JAI-XI Home">
            <img src={logo} alt="MON-JAI-XI Logo" />
            <span className="nav-brand-text">
              <span className="nav-brand-name">
                MON-JAI-<span>XI</span>
              </span>
              <span className="nav-brand-sub">Cricket Community</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Link to="/register" className="btn btn-gold btn-sm">
              Join the Team
            </Link>
            <button
              type="button"
              className="nav-burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.03 * i, duration: 0.25 }}
              >
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}
                >
                  {link.label}
                  <ChevronRight size={18} />
                </NavLink>
              </motion.div>
            ))}
            <div className="mobile-cta">
              <Link to="/register" className="btn btn-gold btn-block">
                Register as a Player
              </Link>
              <Link to="/challenge" className="btn btn-outline btn-block">
                Challenge MON-JAI-XI
              </Link>
              <Link to="/sponsors" className="btn btn-ghost btn-block">
                Become a Sponsor
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
