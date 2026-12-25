import { Link } from 'react-router-dom';
import {
  MapPin,
  Mail,
  Phone,
  Instagram,
  Facebook,
  Youtube,
  MessageCircle,
} from 'lucide-react';
import logo from '../assets/MON-JAI-XI-Logo.jpeg';
import { CONTACT, BRANCHES } from '../data/siteData';

const QUICK_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Team Management', to: '/team' },
  { label: 'Our Players', to: '/players' },
  { label: 'Matches & Results', to: '/matches' },
  { label: 'Branches', to: '/branches' },
  { label: 'Player Registration', to: '/register' },
  { label: 'Challenge Us', to: '/challenge' },
  { label: 'Sponsorship', to: '/sponsors' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img src={logo} alt="MON-JAI-XI Logo" />
              <span>
                <span className="footer-brand-name">
                  MON-JAI-<span>XI</span>
                </span>
                <span className="footer-brand-sub" style={{ display: 'block' }}>
                  India&apos;s Largest Cricket Community
                </span>
              </span>
            </div>
            <p className="footer-about">
              More than a cricket team. MON-JAI-XI brings together sport, culture, education
              and community service across Assam and beyond.
            </p>
            <div className="social-row">
              <a href="#instagram" className="social-btn" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#facebook" className="social-btn" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="#youtube" className="social-btn" aria-label="YouTube">
                <Youtube size={18} />
              </a>
              <a href="#whatsapp" className="social-btn" aria-label="WhatsApp">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <div className="footer-links">
              {QUICK_LINKS.map((link) => (
                <Link key={link.to} to={link.to} className="footer-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Branches</h4>
            <div className="footer-links">
              {BRANCHES.map((branch) => (
                <Link key={branch.name} to="/branches" className="footer-link">
                  {branch.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <div className="footer-contact-row">
              <MapPin size={16} />
              <span>{CONTACT.location}</span>
            </div>
            <div className="footer-contact-row">
              <Mail size={16} />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </div>
            <div className="footer-contact-row">
              <Phone size={16} />
              <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
            </div>
            <p className="footer-about" style={{ fontSize: '0.84rem', marginTop: 8 }}>
              Want a MON-JAI-XI branch in your city? Write to us.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} <strong>MON-JAI-XI</strong>. All rights reserved.
          </span>
          <span>Built with pride in Assam, India.</span>
        </div>
      </div>
    </footer>
  );
}
