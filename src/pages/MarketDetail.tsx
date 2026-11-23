import { useParams, Link, Navigate } from 'react-router-dom';
import { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Navigation,
  Star,
  Check,
  ArrowLeft,
  ArrowRight,
  Tag,
} from 'lucide-react';
import { Seo } from '@/components/Seo';
import { PageBanner } from '@/components/PageBanner';
import { LazyImage } from '@/components/LazyImage';
import { Lightbox } from '@/components/Lightbox';
import { MarketCard } from '@/components/MarketCard';
import { SectionHeading, GoldDivider } from '@/components/ui';
import { Reveal } from '@/components/Reveal';
import { getMarket, getMarketAvailability, markets } from '@/data/markets';
import { siteConfig } from '@/data/site';

export default function MarketDetail() {
  const { slug } = useParams();
  const market = slug ? getMarket(slug) : undefined;
  const [lightbox, setLightbox] = useState<number | null>(null);

  if (!market) return <Navigate to="/markets-malls" replace />;

  const availability = getMarketAvailability(market);
  const gallery = [market.image, ...market.gallery];
  const related = markets.filter((m) => m.slug !== market.slug && m.type === market.type).slice(0, 3);

  return (
    <>
      <Seo
        title={market.name}
        description={market.description.slice(0, 160)}
        path={`/markets-malls/${market.slug}`}
        image={market.image}
      />
      <PageBanner
        title={market.name}
        subtitle={market.description.slice(0, 120)}
        crumbs={[{ label: 'Markets & Malls', to: '/markets-malls' }, { label: market.name }]}
        image={market.image}
      >
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <span className="text-cream">{market.rating === undefined ? 'Not rated' : `${market.rating.toFixed(1)} ★`}</span>
          <span className="editorial-kicker">{market.type}</span>
          <span className="text-sm text-cream/85">
            {availability.label}
          </span>
          <span className="flex items-center gap-1.5 text-sm text-cream/80">
            <MapPin className="h-4 w-4 text-gold" /> {market.distanceApprox ? '~' : ''}{market.distanceKm} km{market.distanceApprox ? '*' : ''} from Jattari centre
          </span>
        </div>
      </PageBanner>

      <section className="detail-split">
        <div className="detail-split-image">
          <LazyImage src={market.image} alt={market.imageAlt || market.name} aspect="aspect-[16/10]" className="h-full" />
        </div>
        <div className="detail-split-copy">
          <span className="detail-number">02</span>
          <span className="editorial-kicker">{market.type}</span>
          <h2 className="font-display text-3xl font-semibold text-royal-deep dark:text-cream sm:text-4xl">A closer look</h2>
          <GoldDivider className="my-4 ml-0" />
          <p className="leading-relaxed text-charcoal/80 dark:text-cream/80">{market.description}</p>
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
                      alt={i === 0 ? market.imageAlt || market.name : `${market.name} photo ${i + 1}`}
                      aspect={i === 0 ? 'aspect-[16/10]' : 'aspect-square'}
                      imgClassName="group-hover:scale-110 transition duration-500"
                    />
                  </button>
                ))}
              </div>
            </Reveal>

            {market.facilities.length > 0 && <Reveal delay={0.15}>
              <h3 className="mt-10 font-display text-2xl font-bold text-royal-deep dark:text-cream">Facilities</h3>
              <ul className="mt-4 divide-y divide-gold/20">
                {market.facilities.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 py-3">
                    <Check className="h-5 w-5 text-gold" />
                    <span className="text-sm text-charcoal/80 dark:text-cream/80">{f}</span>
                  </li>
                ))}
              </ul>
            </Reveal>}

            <Reveal delay={0.2}>
              <h3 className="mt-10 font-display text-2xl font-bold text-royal-deep dark:text-cream">Categories</h3>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {market.tags.map((t) => (
                  <span key={t} className="editorial-kicker">
                    <Tag className="h-3 w-3" /> {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <aside className="space-y-6">
            <Reveal delay={0.15}>
              <div className="detail-info">
                <h3 className="font-display text-lg font-bold text-royal-deep dark:text-cream">Visit Information</h3>
                <ul className="mt-4 space-y-4 text-sm">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold text-royal-deep dark:text-cream">Address</p>
                      <p className="text-charcoal/70 dark:text-cream/70">{market.address}</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold text-royal-deep dark:text-cream">Opening hours</p>
                      <p className="text-charcoal/70 dark:text-cream/70">{market.hours}</p>
                    </div>
                  </li>
                  {market.phone && <li className="flex gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold text-royal-deep dark:text-cream">Phone</p>
                      <a href={`tel:${market.phone.replace(/[^\d+]/g, '')}`} className="text-charcoal/70 dark:text-cream/70 hover:text-gold">
                        {market.phone}
                      </a>
                    </div>
                  </li>}
                  <li className="flex gap-3">
                    <Star className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold text-royal-deep dark:text-cream">Rating</p>
                      <p className="text-charcoal/70 dark:text-cream/70">{market.rating === undefined ? 'Not rated' : `${market.rating.toFixed(1)} / 5`}</p>
                    </div>
                  </li>
                  {market.distanceApprox && <li className="text-xs text-charcoal/70 dark:text-cream/70">* approximate distance from Jattari.</li>}
                  {market.note && <li className="text-sm text-charcoal/70 dark:text-cream/70">{market.note}</li>}
                </ul>
                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={`https://www.google.com/maps?q=${encodeURIComponent(market.mapsQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold w-full !py-2.5"
                  >
                    <Navigation className="h-4 w-4" /> Get Directions
                  </a>
                  {market.phone && <a href={`tel:${market.phone.replace(/[^\d+]/g, '')}`} className="btn-outline w-full !py-2.5">
                    <Phone className="h-4 w-4" /> Call now
                  </a>}
                  {market.officialWebsite && (
                    <a href={market.officialWebsite} target="_blank" rel="noopener noreferrer" className="btn-outline w-full !py-2.5">
                      <ArrowRight className="h-4 w-4" /> Official website
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          </aside>
        </div>

        <div className="container-x mt-12">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border-2 border-gold/30 shadow-royal">
              <iframe
                title={`Map of ${market.name}`}
                src={siteConfig.mapsEmbed}
                className="h-[360px] w-full"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-cream/60 py-16 dark:bg-royal-deep/40">
          <div className="container-x">
            <SectionHeading eyebrow="Nearby" title={<>Similar <span className="gold-text">Places</span></>} />
            <div className="mt-10">
              {related.map((m) => (
                <MarketCard key={m.slug} market={m} />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="container-x flex flex-wrap justify-between gap-4 py-10">
        <Link to="/markets-malls" className="btn-outline">
          <ArrowLeft className="h-4 w-4" /> Back to Markets & Malls
        </Link>
        <Link to="/contact" className="btn-gold">
          Suggest an edit <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <Lightbox images={gallery} index={lightbox} onClose={() => setLightbox(null)} onNav={setLightbox} />
    </>
  );
}
