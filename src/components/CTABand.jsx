import { Link } from 'react-router-dom';
import Reveal from './Reveal';

export default function CTABand({
  title = 'Be part of',
  accent = 'MON-JAI-XI',
  text = 'Join as a player, challenge us on the field or become a sponsor. Send a form and someone from the team will get back to you.',
}) {
  return (
    <section className="section-sm">
      <div className="container">
        <Reveal>
          <div className="cta-band">
            <div className="cta-band-content">
              <h2>
                {title} <span>{accent}</span>
              </h2>
              <p>{text}</p>
            </div>
            <div className="cta-band-actions">
              <Link to="/register" className="btn btn-gold btn-lg">
                Register as a Player
              </Link>
              <Link to="/challenge" className="btn btn-ghost btn-lg">
                Challenge Us
              </Link>
              <Link to="/sponsors" className="btn btn-outline btn-lg">
                Become a Sponsor
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
