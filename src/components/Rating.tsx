import { Star } from 'lucide-react';

export function Rating({ value, size = 16 }: { value: number; size?: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rating ${value} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < full;
        const isHalf = i === full && half;
        return (
          <span key={i} className="relative" style={{ width: size, height: size }}>
            <Star className="absolute inset-0 text-gold/30" style={{ width: size, height: size }} fill="currentColor" />
            {(filled || isHalf) && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: isHalf ? size / 2 : size }}
              >
                <Star className="text-gold" style={{ width: size, height: size }} fill="currentColor" />
              </span>
            )}
          </span>
        );
      })}
      <span className="ml-1 text-xs font-semibold text-charcoal/70 dark:text-cream/70">{value.toFixed(1)}</span>
    </div>
  );
}
