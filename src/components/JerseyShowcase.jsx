import { useEffect, useState } from 'react';
import { RotateCw, Zap, ShieldCheck, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import Jersey3D from './Jersey3D';
import clubLogo from '../assets/MON-JAI-XI-Logo.jpeg';

const KIT_POINTS = [
  { icon: Zap, title: 'Lightning print', text: 'Electric blue bolts and gold lines across the front and sleeves.' },
  { icon: ShieldCheck, title: 'MON-JAI-XI crest', text: 'The club badge sits on the chest in gold and navy.' },
  { icon: Sparkles, title: 'Red trimmed hem', text: 'A patterned red border finishes the base of the jersey.' },
];

export default function JerseyShowcase() {
  const [side, setSide] = useState('front');

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const id = setInterval(() => setSide((s) => (s === 'front' ? 'back' : 'front')), 5000);
    return () => clearInterval(id);
  }, []);

  const toggleSide = () => setSide((s) => (s === 'front' ? 'back' : 'front'));

  return (
    <section className="section jersey-section">
      <div className="container">
        <div className="jersey-layout">
          <Reveal className="jersey-copy">
            <span className="eyebrow">Official Kit</span>
            <h2 className="section-title">
              Navy, lightning <span className="accent">and gold.</span>
            </h2>
            <p>
              Every MON-JAI-XI player wears one jersey. It carries the club crest, a lightning
              trail from shoulder to hem and a red patterned border at the base.
            </p>

            <ul className="jersey-points">
              {KIT_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <li key={point.title}>
                    <span className="jersey-point-icon">
                      <Icon size={18} />
                    </span>
                    <span>
                      <strong>{point.title}</strong>
                      <span className="jersey-point-text">{point.text}</span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="jersey-controls">
              <div className="jersey-toggle" role="group" aria-label="Jersey side">
                <button
                  type="button"
                  className={`tab ${side === 'front' ? 'active' : ''}`}
                  aria-pressed={side === 'front'}
                  onClick={() => setSide('front')}
                >
                  Front
                </button>
                <button
                  type="button"
                  className={`tab ${side === 'back' ? 'active' : ''}`}
                  aria-pressed={side === 'back'}
                  onClick={() => setSide('back')}
                >
                  Back
                </button>
              </div>
              <button type="button" className="btn btn-ghost" onClick={toggleSide}>
                <RotateCw size={16} /> Flip Jersey
              </button>
            </div>
            <p className="jersey-hint">Drag the jersey in 3D to rotate it. Use Flip to see the back.</p>
          </Reveal>

          <Reveal className="jersey-stage-wrap" delay={0.12}>
            <div className="jersey-stage">
              <div className="jersey-glow" aria-hidden="true" />

              <div className="jersey-stage-3d">
                <Jersey3D side={side} />
              </div>

              <div className="jersey-crest" aria-hidden="true">
                <img src={clubLogo} alt="" />
                <span>MON-JAI-XI</span>
              </div>

              <div className="jersey-side-tag" aria-live="polite">
                {side === 'front' ? 'Front view' : 'Back view'}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
