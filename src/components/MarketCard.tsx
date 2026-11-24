import { Link } from 'react-router-dom';
import { MapPin, Phone, Navigation, ArrowRight, Clock, Star } from 'lucide-react';
import { getMarketAvailability, type Market } from '@/data/markets';
import { LazyImage } from './LazyImage';

export function MarketCard({ market, imageAlt = market.name }: { market: Market; imageAlt?: string }) {
  const availability = getMarketAvailability(market);
  return (
    <article className="editorial-listing group">
      <div className="editorial-listing-link">
        <Link to={`/markets-malls/${market.slug}`} className="editorial-listing-image-link">
          <LazyImage
            src={market.image}
            alt={market.imageAlt || imageAlt}
            aspect="aspect-[4/3]"
            className="editorial-listing-image"
            imgClassName="group-hover:scale-105"
          />
        </Link>
        <div className="editorial-listing-copy">
          <span className="editorial-kicker">{market.type} <span className="mx-1 text-gold">·</span> {availability.label}</span>
          <Link to={`/markets-malls/${market.slug}`}>
            <h3 className="font-display text-2xl font-semibold text-royal-deep transition-colors hover:text-gold-dark dark:text-cream dark:hover:text-gold sm:text-3xl">
              {market.name}
            </h3>
          </Link>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-charcoal/65 dark:text-cream/65">
          {market.rating !== undefined && (
            <span className="flex items-center gap-1 font-medium text-gold-dark dark:text-gold">
              <Star className="h-4 w-4" /> {market.rating.toFixed(1)}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-gold" />
            {market.distanceKm === undefined
              ? 'In Jattari'
              : `${market.distanceApprox ? '~' : ''}${market.distanceKm} km`}
          </span>
          <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-gold" /> {market.hours}</span>
        </div>
          <p className="mt-3 max-w-2xl text-sm text-charcoal/70 dark:text-cream/70">{market.description}</p>
          <p className="mt-3 text-xs tracking-wide text-charcoal/60 dark:text-cream/60">{market.tags.slice(0, 3).join(' · ')}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            <Link to={`/markets-malls/${market.slug}`} className="editorial-link">
              View Details <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={`https://www.google.com/maps?q=${encodeURIComponent(market.mapsQuery)}`} target="_blank" rel="noopener noreferrer" className="editorial-link">
              <Navigation className="h-4 w-4" /> Directions
            </a>
            {market.phone && (
              <a href={`tel:${market.phone.replace(/[^\d+]/g, '')}`} className="editorial-link">
                <Phone className="h-4 w-4" /> Call
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
