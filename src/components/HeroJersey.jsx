import Jersey3D from './Jersey3D';

// 3D jersey in the homepage hero. Spins with page scroll, tilts and rotates on drag.
export default function HeroJersey({ progress }) {
  return (
    <div className="hero-kit">
      <div className="hero-kit-glow" aria-hidden="true" />

      <div className="hero-kit-3d">
        <Jersey3D progress={progress} />
      </div>

      <div className="hero-kit-caption">
        <span>300+ Players</span>
        <span>One Jersey</span>
      </div>
      <span className="hero-kit-hint">Drag to rotate</span>
    </div>
  );
}
