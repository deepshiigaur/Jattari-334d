import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import type { Place } from '@/data/places';
import { LazyImage } from './LazyImage';

export function PlaceCard({ place }: { place: Place }) {
  return (
    <article className="editorial-listing group">
      <Link to={`/explore/${place.slug}`} className="editorial-listing-link">
        <LazyImage
          src={place.image}
          alt={place.imageAlt ?? place.name}
          aspect="aspect-[4/3]"
          className="editorial-listing-image"
          imgClassName="group-hover:scale-105"
          layoutId={`place-image-${place.slug}`}
        />
        <div className="editorial-listing-copy">
          <span className="editorial-kicker">{place.category}</span>
          <h3 className="font-display text-2xl font-semibold text-royal-deep transition-colors group-hover:text-gold-dark dark:text-cream dark:group-hover:text-gold sm:text-3xl">
            {place.name}
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-charcoal/70 dark:text-cream/70">{place.short}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-charcoal/65 dark:text-cream/65">
            {place.rating !== undefined && (
              <span className="text-sm font-medium text-gold-dark dark:text-gold">{place.rating.toFixed(1)} ★</span>
            )}
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-gold" /> {place.location}
            </span>
          </div>
          <span className="editorial-link mt-4">
            View Details <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </article>
  );
}
