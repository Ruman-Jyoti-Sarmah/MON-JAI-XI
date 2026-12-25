import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, accent, subtitle, align = 'center' }) {
  return (
    <div className={`section-head ${align === 'left' ? 'left' : ''}`}>
      <Reveal>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="section-title">
          {title} {accent && <span className="accent">{accent}</span>}
        </h2>
        {subtitle && <p className="section-sub">{subtitle}</p>}
      </Reveal>
    </div>
  );
}
