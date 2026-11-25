import { places } from '@/data/places';
import { markets } from '@/data/markets';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

const items = [
  ...places.slice(0, 6).map((p) => p.name),
  ...markets.slice(0, 5).map((m) => m.name),
  'Jattari 334d',
  'Heritage Walk',
  'Chaat Galli',
  'Marigold Gardens',
  'Doab Plains',
];

export function Marquee() {
  const reduced = usePrefersReducedMotion();
  const visibleItems = reduced ? items : [...items, ...items];
  return (
    <div className={`relative border-y border-gold/30 bg-royal-deep py-3 ${reduced ? 'overflow-x-auto no-scrollbar' : 'overflow-hidden'}`}>
      <div className={`flex w-max gap-8 whitespace-nowrap ${reduced ? '' : 'animate-marquee'}`}>
        {visibleItems.map((item, i) => (
          <span
            key={i}
            aria-hidden={!reduced && i >= items.length}
            className="flex items-center gap-3 font-display text-sm uppercase tracking-widest text-gold/80"
          >
            {item}
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}
