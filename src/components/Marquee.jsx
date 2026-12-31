import { Zap } from 'lucide-react';

const DEFAULT_ITEMS = [
  '300+ Players',
  '8 Branches',
  '45+ Trophies & Titles',
  '200+ Matches Played',
  'One Family',
];

// Infinite scrolling strip. The track is repeated twice so the loop stays seamless.
export default function Marquee({ items = DEFAULT_ITEMS }) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((item, i) => (
          <span className="marquee-item" key={`${item}-${i}`}>
            {item}
            <Zap size={14} />
          </span>
        ))}
      </div>
    </div>
  );
}
