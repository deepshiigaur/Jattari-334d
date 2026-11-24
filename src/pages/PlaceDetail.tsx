import { useParams, Link, Navigate } from 'react-router-dom';
import { useState } from 'react';
import {
  Clock,
  Calendar,
  MapPin,
  Navigation,
  ArrowLeft,
  ArrowUpRight,
  Phone,
  Sparkles,
} from 'lucide-react';
import { Seo } from '@/components/Seo';
import { PageBanner } from '@/components/PageBanner';
import { LazyImage } from '@/components/LazyImage';
import { Lightbox } from '@/components/Lightbox';
import { PlaceCard } from '@/components/PlaceCard';
import { SectionHeading, GoldDivider } from '@/components/ui';
import { Reveal } from '@/components/Reveal';
import { getPlace, places } from '@/data/places';
import { siteConfig } from '@/data/site';

export default function PlaceDetail() {
  const { slug } = useParams();
  const place = slug ? getPlace(slug) : undefined;
  const [lightbox, setLightbox] = useState<number | null>(null);

  if (!place) return <Navigate to="/explore" replace />;

  const gallery = [place.image, ...place.gallery];
  const related = places.filter((p) => place.nearby.includes(p.name)).slice(0, 3);
  const fallbackRelated = places.filter((p) => p.slug !== place.slug && p.category === place.category).slice(0, 3);
  const relatedPlaces = related.length >= 3 ? related : [...related, ...fallbackRelated].slice(0, 3);

  return (
    <>
      <Seo
        title={place.name}
        description={place.short}
        path={`/explore/${place.slug}`}
        image={place.image}
      />
      <PageBanner
        title={place.name}
        subtitle={place.short}
        crumbs={[{ label: 'Explore', to: '/explore' }, { label: place.name }]}
        image={place.image}
        imageLayoutId={`place-image-${place.slug}`}
      >
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <span className="text-cream">
            {place.rating === undefined ? 'Not rated' : `${place.rating.toFixed(1)} ★`}
          </span>
          <span className="editorial-kicker">{place.category}</span>
          <span className="flex items-center gap-1.5 text-sm text-cream/80">
            <MapPin className="h-4 w-4 text-gold" /> {place.location}
          </span>
        </div>
      </PageBanner>

      <section className="detail-split">
        <div className="detail-split-image">
          <LazyImage
            src={place.image}
            alt={place.imageAlt ?? place.name}
            aspect="aspect-[16/10]"
            className="h-full"
            priority
          />
        </div>
        <div className="detail-split-copy">
          <span className="detail-number">01</span>
          <span className="editorial-kicker">{place.category}</span>
          <h2 className="font-display text-3xl font-semibold text-royal-deep dark:text-cream sm:text-4xl">About this place</h2>
          <GoldDivider className="my-4 ml-0" />
          <p className="leading-relaxed text-charcoal/80 dark:text-cream/80">{place.description}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Reveal delay={0.1}>
              <h3 className="mt-10 font-display text-2xl font-bold text-royal-deep dark:text-cream">Gallery</h3>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {gallery.map((g, i) => (
                  <button
                    key={i}
                    onClick={() => setLightbox(i)}
                    className={`group relative overflow-hidden ${i === 0 ? 'col-span-2 sm:col-span-2' : ''}`}
                  >
                    <LazyImage
                      src={g}
                      alt={i === 0 && place.imageAlt ? place.imageAlt : `${place.name} photo ${i + 1}`}
                      aspect={i === 0 ? 'aspect-[16/10]' : 'aspect-square'}
                      imgClassName="group-hover:scale-110 transition duration-500"
                    />
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <aside className="space-y-6">
            <Reveal delay={0.15}>
              <div className="detail-info">
                <h3 className="font-display text-lg font-bold text-royal-deep dark:text-cream">Quick Info</h3>
                <ul className="mt-4 space-y-4 text-sm">
                  <li className="flex gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold text-royal-deep dark:text-cream">Timings</p>
                      <p className="text-charcoal/70 dark:text-cream/70">{place.timings}</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold text-royal-deep dark:text-cream">Best time to visit</p>
                      <p className="text-charcoal/70 dark:text-cream/70">{place.bestTime}</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <Navigation className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold text-royal-deep dark:text-cream">How to reach</p>
                      <p className="text-charcoal/70 dark:text-cream/70">{place.howToReach}</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold text-royal-deep dark:text-cream">Location</p>
                      <p className="text-charcoal/70 dark:text-cream/70">{place.location}</p>
                    </div>
                  </li>
                  {place.phone && (
                    <li className="flex gap-3">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                      <div>
                        <p className="font-semibold text-royal-deep dark:text-cream">Phone</p>
                        <a
                          href={`tel:${place.phone.replace(/\s/g, '')}`}
                          className="text-charcoal/70 hover:text-maroon dark:text-cream/70 dark:hover:text-gold"
                        >
                          {place.phone}
                        </a>
                      </div>
                    </li>
                  )}
                </ul>
                <a
                  href={place.mapsUrl ?? `https://www.google.com/maps?q=${encodeURIComponent(place.location + ', Jattari, Aligarh')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold mt-5 w-full !py-2.5"
                >
                  <Navigation className="h-4 w-4" /> Get Directions
                </a>
                {place.storeUrl && (
                  <a
                    href={place.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link mt-4 w-full justify-center"
                  >
                    Official store listing <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </Reveal>

            {place.nearby.length > 0 && (
              <Reveal delay={0.2}>
                <div className="detail-info mt-8 border-t border-gold/30 pt-6">
                  <h3 className="font-display text-lg font-bold text-royal-deep dark:text-cream">Nearby places</h3>
                  <ul className="mt-3 space-y-2">
                    {place.nearby.map((n) => (
                      <li key={n} className="flex items-center gap-2 text-sm text-charcoal/70 dark:text-cream/70">
                        <Sparkles className="h-3.5 w-3.5 text-gold" /> {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </aside>
        </div>

        <div className="container-x mt-12">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border-2 border-gold/30 shadow-royal">
              <iframe
                title={`Map of ${place.name}`}
                src={siteConfig.mapsEmbed}
                className="h-[360px] w-full"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {relatedPlaces.length > 0 && (
        <section className="related-places-section mx-4 overflow-hidden rounded-2xl bg-cream/60 py-16 dark:bg-royal-deep/40 sm:mx-6 lg:mx-8">
          <div className="container-x">
            <SectionHeading
              eyebrow="Keep exploring"
              title={<>Related <span className="gold-text">Places</span></>}
            />
            <div className="mt-10">
              {relatedPlaces.map((p) => (
                <PlaceCard key={p.slug} place={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="container-x flex flex-wrap justify-start gap-4 py-10">
        <Link to="/explore" className="btn-outline">
          <ArrowLeft className="h-4 w-4" /> Back to Explore
        </Link>
      </div>

      <Lightbox images={gallery} index={lightbox} onClose={() => setLightbox(null)} onNav={setLightbox} />
    </>
  );
}
