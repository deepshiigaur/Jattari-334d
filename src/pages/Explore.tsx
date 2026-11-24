import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { PageBanner } from '@/components/PageBanner';
import { LazyImage } from '@/components/LazyImage';
import { Reveal } from '@/components/Reveal';
import { places, placeCategories, type PlaceCategory } from '@/data/places';
import { img } from '@/data/images';

export default function Explore() {
  const [category, setCategory] = useState<PlaceCategory | 'All'>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return places.filter((place) => {
      const matchCategory = category === 'All' || place.category === category;
      const term = query.trim().toLowerCase();
      const matchQuery = !term || `${place.name} ${place.short} ${place.category}`.toLowerCase().includes(term);
      return matchCategory && matchQuery;
    });
  }, [category, query]);

  return (
    <>
      <Seo
        title="Explore Jattari"
        description="Explore the heritage, nature, food, religious and cultural attractions of Jattari, Uttar Pradesh."
        path="/explore"
      />
      <PageBanner
        title={<>Explore <span className="shimmer-text">Jattari</span></>}
        subtitle="Heritage ruins, sacred shrines, a serene wetland, a food street and hidden craft colonies — 12 places to discover."
        crumbs={[{ label: 'Explore' }]}
        image={img('explore-banner', 1600, 900)}
      />

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-6 border-b border-gold/35 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {placeCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={`filter-link ${category === item ? 'active' : ''}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <label className="relative block w-full lg:max-w-xs">
              <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-gold" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search places…"
                className="w-full border-b border-gold/45 bg-transparent py-2 pl-7 text-sm text-charcoal outline-none placeholder:text-charcoal/45 focus:border-gold dark:text-cream dark:placeholder:text-cream/45"
                aria-label="Search places"
              />
            </label>
          </div>

          <p className="mt-5 flex items-center gap-2 text-sm text-charcoal/60 dark:text-cream/60">
            <SlidersHorizontal className="h-4 w-4 text-gold" />
            Showing <strong className="text-royal dark:text-gold">{filtered.length}</strong> of {places.length} places
          </p>

          <div className="mt-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((place) => {
                const index = places.findIndex((item) => item.slug === place.slug);
                return (
                  <motion.article
                    key={place.slug}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    className="explore-row"
                  >
                    <Link to={`/explore/${place.slug}`} className="explore-row-link">
                      <span className="explore-index">{String(index + 1).padStart(2, '0')}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                          <h2 className="explore-place-title font-display">{place.name}</h2>
                          <span className="editorial-kicker">{place.category}</span>
                        </div>
                        <div className="explore-inline-image">
                          <LazyImage
                            src={place.image}
                            alt={place.imageAlt ?? `${place.name} — ${place.category}`}
                            aspect="aspect-[16/9]"
                          />
                        </div>
                        <p className="mt-2 max-w-2xl text-sm text-charcoal/65 dark:text-cream/65 sm:text-base">{place.short}</p>
                        <div className="mt-2 flex items-center gap-2 text-sm text-charcoal/65 dark:text-cream/65">
                          {place.rating !== undefined && (
                            <>
                              <span className="text-gold">{place.rating.toFixed(1)} ★</span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <span>{place.location}</span>
                        </div>
                        <span className="editorial-link mt-3">
                          View Details <span className="editorial-arrow">→</span>
                        </span>
                      </div>
                    </Link>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <Reveal className="py-16 text-center">
              <p className="text-lg text-charcoal/60 dark:text-cream/60">
                No places match your search. Try a different category or keyword.
              </p>
            </Reveal>
          )}
        </div>
      </section>

    </>
  );
}
