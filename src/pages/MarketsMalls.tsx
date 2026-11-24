import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownUp,
  ArrowRight,
  Clock3,
  ExternalLink,
  Film,
  MapPin,
  Navigation,
  Phone,
  Plane,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { PageBanner } from '@/components/PageBanner';
import { CtaOrnament } from '@/components/CtaOrnament';
import './MarketsMalls.css';
import {
  getMarketAvailability,
  marketTabs,
  markets,
  type Market,
  type MarketAvailabilityKind,
  type MarketTab,
} from '@/data/markets';

type SortKey = 'distance' | 'rating';

function parseTab(value: string | null): MarketTab {
  switch (value?.toLowerCase()) {
    case 'markets':
      return 'Market';
    case 'malls':
      return 'Mall';
    case 'supermarkets':
      return 'Supermarket';
    case 'jewar':
    case 'jewar-corridor':
      return 'Jewar corridor';
    default:
      return 'All';
  }
}

function tabQueryValue(tab: MarketTab) {
  if (tab === 'Market') return 'markets';
  if (tab === 'Mall') return 'malls';
  if (tab === 'Supermarket') return 'supermarkets';
  if (tab === 'Jewar corridor') return 'jewar';
  return 'all';
}

function tabLabel(tab: MarketTab) {
  if (tab === 'Market') return 'Markets';
  if (tab === 'Mall') return 'Malls';
  if (tab === 'Supermarket') return 'Supermarkets';
  return tab;
}

function distanceLabel(market: Market) {
  if (market.distanceKm === undefined) return 'In Jattari';
  return `${market.distanceApprox ? '~' : ''}${market.distanceKm} km${market.distanceApprox ? '*' : ''}`;
}

function statusDotClass(kind: MarketAvailabilityKind) {
  return `market-status-dot market-status-dot--${kind}`;
}

function mapsUrl(market: Market) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(market.mapsQuery)}`;
}

function phoneUrl(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

function MarketDetailsPanel({ market, now }: { market: Market; now: Date }) {
  const reducedMotion = useReducedMotion();
  const availability = getMarketAvailability(market, now);
  const mapHref = mapsUrl(market);

  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={market.slug}
        className="market-detail-panel"
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
        transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.2, 0.8, 0.2, 1] }}
        aria-label={`${market.name} details`}
      >
        <MarketPhoto key={market.slug} market={market} availability={availability} />
        <div className="market-detail-copy">
          <h2 className="market-detail-title">{market.name}</h2>
          <div className="market-meta-row">
            <span className="market-meta-item">
              <Star aria-hidden="true" className="market-star" />
              <span>{market.rating === undefined ? 'Not rated' : market.rating.toFixed(1)}</span>
            </span>
            <span className="market-meta-item">
              <MapPin aria-hidden="true" />
              <span>{market.distanceKm === undefined ? 'In Jattari' : `${distanceLabel(market)} from Jattari`}</span>
            </span>
            <span className="market-meta-item market-hours">
              <Clock3 aria-hidden="true" />
              <span>{market.hours}</span>
            </span>
          </div>

          <p className="market-description">{market.description}</p>
          {market.note && <p className="market-note">{market.note}</p>}
          {market.distanceApprox && <p className="market-approx-note">* approximate distance from Jattari.</p>}

          <ul className="market-tags" aria-label="Place categories">
            {market.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>

          <div className="market-actions">
            <Link to={`/markets-malls/${market.slug}`} className="market-action market-action-primary">
              View details <ArrowRight aria-hidden="true" />
            </Link>
            <a href={mapHref} target="_blank" rel="noopener noreferrer" className="market-action market-action-secondary">
              Directions <Navigation aria-hidden="true" />
            </a>
            {market.phone && (
              <a href={phoneUrl(market.phone)} className="market-action market-action-secondary">
                Call <Phone aria-hidden="true" />
              </a>
            )}
            {market.officialWebsite && (
              <a
                href={market.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="market-action market-action-secondary"
              >
                Official website <ExternalLink aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </AnimatePresence>
  );
}

function MarketPhoto({
  market,
  availability,
}: {
  market: Market;
  availability: ReturnType<typeof getMarketAvailability>;
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <div className="market-photo">
      {!imageFailed && (
        <img
          src={market.image}
          alt={market.imageAlt || market.name}
          className={imageLoaded ? 'is-loaded' : ''}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageFailed(true)}
        />
      )}
      <div className={`market-photo-skeleton ${imageLoaded ? 'is-hidden' : ''}`} aria-hidden="true">
        <ShoppingBag />
      </div>
      <span className="market-type-pill">{market.type}</span>
      <span className="market-photo-status">
        <span className={statusDotClass(availability.kind)} aria-hidden="true" />
        {availability.label}
      </span>
    </div>
  );
}

function JewarInfoStrip() {
  const airport = markets.find((market) => market.slug === 'noida-international-airport-jewar');
  const filmCity = markets.find((market) => market.slug === 'international-film-city');
  if (!airport || !filmCity) return null;

  return (
    <aside className="jewar-info-strip" aria-label="Jewar corridor distances">
      <p>Jewar is a growing aviation and film hub on the Yamuna Expressway, within reach of Jattari</p>
      <div className="jewar-route-line">
        <div className="jewar-route-stop">
          <span className="jewar-route-dot" aria-hidden="true" />
          <span className="jewar-route-title">Jattari</span>
          <span className="jewar-route-distance">Starting point</span>
        </div>
        <span className="jewar-route-connector" aria-hidden="true" />
        <div className="jewar-route-stop">
          <Plane aria-hidden="true" />
          <span className="jewar-route-title">Jewar airport</span>
          <span className="jewar-route-distance">{distanceLabel(airport)}</span>
        </div>
        <span className="jewar-route-connector" aria-hidden="true" />
        <div className="jewar-route-stop">
          <Film aria-hidden="true" />
          <span className="jewar-route-title">Film City</span>
          <span className="jewar-route-distance">
            {distanceLabel(filmCity)} · {filmCity.distanceFromAirportKm} km from airport
          </span>
        </div>
      </div>
      <small>* approximate</small>
    </aside>
  );
}

export default function MarketsMalls() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const tab = parseTab(searchParams.get('tab'));
  const sort: SortKey = searchParams.get('sort') === 'rating' ? 'rating' : 'distance';
  const openOnly = searchParams.get('open') === '1';
  const [now, setNow] = useState(() => new Date());
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const initialHash = useRef(location.hash);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const filtered = useMemo(() => {
    let list = markets.filter((market) => {
      if (tab === 'All') return true;
      if (tab === 'Jewar corridor') return market.isJewarCorridor === true;
      return market.type === tab;
    });
    if (openOnly) {
      list = list.filter((market) => getMarketAvailability(market, now).isOpenNow);
    }
    return [...list].sort((a, b) => {
      const priority = (market: Market) => {
        if (market.slug === 'noida-international-airport-jewar') return 0;
        if (market.slug === 'international-film-city') return 1;
        if (market.slug === 'patanjali-arogya-kendra') return 2;
        return 3;
      };
      return priority(a) - priority(b) || (sort === 'distance'
        ? (a.distanceKm ?? Number.POSITIVE_INFINITY) - (b.distanceKm ?? Number.POSITIVE_INFINITY)
        : (b.rating ?? -1) - (a.rating ?? -1));
    });
  }, [now, openOnly, sort, tab]);

  const hashSlug = location.hash.slice(1);
  const selectedMarket = filtered.find((market) => market.slug === hashSlug) ?? filtered[0];
  useEffect(() => {
    const normalized = new URLSearchParams(searchParams);
    let changed = false;
    if (!normalized.has('tab')) {
      normalized.set('tab', 'all');
      changed = true;
    }
    if (normalized.get('sort') !== 'distance' && normalized.get('sort') !== 'rating') {
      normalized.set('sort', 'distance');
      changed = true;
    }
    if (normalized.get('open') !== null && normalized.get('open') !== '1') {
      normalized.delete('open');
      changed = true;
    }
    if (changed) setSearchParams(normalized, { replace: true });
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    const nextHash = selectedMarket ? `#${selectedMarket.slug}` : '';
    if (location.hash !== nextHash) {
      navigate({ pathname: location.pathname, search: location.search, hash: nextHash }, { replace: true });
    }
  }, [location.hash, location.pathname, location.search, navigate, selectedMarket]);

  useEffect(() => {
    if (initialHash.current && window.matchMedia('(max-width: 767px)').matches) {
      setMobileDetailOpen(true);
    }
  }, []);

  useEffect(() => {
    if (mobileDetailOpen) closeButtonRef.current?.focus();
  }, [mobileDetailOpen]);

  const updateQuery = (nextTab: MarketTab, nextSort: SortKey, nextOpenOnly: boolean) => {
    const nextParams = new URLSearchParams();
    nextParams.set('tab', tabQueryValue(nextTab));
    nextParams.set('sort', nextSort);
    if (nextOpenOnly) nextParams.set('open', '1');
    navigate({
      pathname: location.pathname,
      search: `?${nextParams.toString()}`,
      hash: '',
    });
  };

  const selectMarket = (market: Market, openMobileDetail = true) => {
    navigate({
      pathname: location.pathname,
      search: location.search,
      hash: `#${market.slug}`,
    });
    if (openMobileDetail && window.matchMedia('(max-width: 767px)').matches) {
      setMobileDetailOpen(true);
    }
  };

  const handleOptionKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = Math.min(index + 1, filtered.length - 1);
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = Math.max(index - 1, 0);
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = filtered.length - 1;
    else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectMarket(filtered[index]);
      return;
    } else {
      return;
    }
    event.preventDefault();
    const nextMarket = filtered[nextIndex];
    if (nextMarket) {
      selectMarket(nextMarket, false);
      optionRefs.current[nextIndex]?.focus();
    }
  };

  const clearFilters = () => updateQuery('All', sort, false);

  return (
    <>
      <Seo
        title="Nearby Markets & Malls"
        description="Discover markets, malls and supermarkets near Jattari, Uttar Pradesh — with ratings, hours, directions and contact details."
        path="/markets-malls"
      />
      <section className="market-page" aria-labelledby="markets-page-title">
        <PageBanner
          title={<>Nearby Markets &amp; <span className="shimmer-text">Malls</span></>}
          subtitle="From a centuries-old bazaar to modern malls and supermarkets — everything you need to shop, eat and explore around Jattari."
          crumbs={[{ label: 'Markets & Malls' }]}
          image="/images/places/jattari-old-bazaar.jpg"
          disableParallax
          className="market-banner"
        >
          <div className="market-banner-actions mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => document.getElementById('market-listing')?.scrollIntoView({
                behavior: reducedMotion ? 'auto' : 'smooth',
              })}
              className="btn-gold"
            >
              Browse places <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
            <Link
              to="/markets-malls?tab=jewar&sort=distance#noida-international-airport-jewar"
              className="btn-outline-white"
            >
              Jewar corridor <Plane aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </PageBanner>

        <div className="market-container market-main-content" id="market-listing">
          <div className="market-toolbar">
            <div className="market-tabs" role="group" aria-label="Filter places by type">
              {marketTabs.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={tab === item}
                  className={`market-tab${tab === item ? ' is-active' : ''}`}
                  onClick={() => updateQuery(item, sort, openOnly)}
                >
                  {tabLabel(item)}
                </button>
              ))}
            </div>
            <div className="market-toolbar-controls">
              <button
                type="button"
                className={`market-open-toggle${openOnly ? ' is-active' : ''}`}
                aria-pressed={openOnly}
                onClick={() => updateQuery(tab, sort, !openOnly)}
              >
                <span className="market-open-toggle-dot" aria-hidden="true" />
                Open now
              </button>
              <label className="market-sort-control">
                <span>Sort</span>
                <ArrowDownUp aria-hidden="true" />
                <select
                  aria-label="Sort places"
                  value={sort}
                  onChange={(event) => updateQuery(tab, event.target.value as SortKey, openOnly)}
                >
                  <option value="distance">Distance</option>
                  <option value="rating">Rating</option>
                </select>
              </label>
            </div>
          </div>

          {tab === 'Jewar corridor' && <JewarInfoStrip />}

          <p className="market-count" aria-live="polite">
            Showing <strong>{filtered.length}</strong> of {markets.length} places
          </p>

          <div className="market-layout">
            <section className="market-list-column" aria-label="Places">
              {filtered.length > 0 ? (
                <div
                  className="market-listbox"
                  role="listbox"
                  aria-label="Markets, malls, supermarkets and Jewar corridor places"
                >
                  {filtered.map((market, index) => {
                    const availability = getMarketAvailability(market, now);
                    const selected = market.slug === selectedMarket?.slug;
                    return (
                      <motion.button
                        key={market.slug}
                        ref={(element) => { optionRefs.current[index] = element; }}
                        id={`market-option-${market.slug}`}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        className={`market-row${selected ? ' is-selected' : ''}`}
                        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: reducedMotion ? 0 : index * 0.06 }}
                        onClick={() => selectMarket(market)}
                        onKeyDown={(event) => handleOptionKeyDown(event, index)}
                      >
                        <span className="market-row-number">{String(index + 1).padStart(2, '0')}</span>
                        <span className="market-row-copy">
                          <span className="market-row-name">{market.name}</span>
                          <span className="market-row-meta">
                            {market.type} · {distanceLabel(market)} · {market.rating === undefined ? 'Not rated' : `${market.rating.toFixed(1)} rating`}
                          </span>
                        </span>
                        <span className="market-row-status">
                          <span className={statusDotClass(availability.kind)} aria-hidden="true" />
                          <span className="market-sr-only">{availability.label}</span>
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              ) : (
                <div className="market-empty-state">
                  <p>No places match these filters</p>
                  <button type="button" onClick={clearFilters}>Clear filters</button>
                </div>
              )}
              {selectedMarket && filtered.length > 0 && (
                <aside className="market-space-cta" aria-labelledby="market-space-cta-title">
                  <CtaOrnament className="market-space-cta-ornament" />
                  <div>
                    <p className="market-space-cta-eyebrow">A GROWING REGIONAL HUB</p>
                    <h2 id="market-space-cta-title">Explore the Jewar corridor</h2>
                    <p>
                      Discover the airport and planned Film City, both within reach of Jattari.
                    </p>
                  </div>
                  <Link
                    to="/markets-malls?tab=jewar&sort=distance#noida-international-airport-jewar"
                    className="market-space-cta-action"
                  >
                    View corridor places <ArrowRight aria-hidden="true" />
                  </Link>
                </aside>
              )}
            </section>

            {selectedMarket && (
              <aside className="market-detail-column" aria-label="Selected place details">
                <MarketDetailsPanel market={selectedMarket} now={now} />
              </aside>
            )}
          </div>

          <AnimatePresence>
            {mobileDetailOpen && selectedMarket && (
              <motion.div
                className="market-mobile-sheet-backdrop"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onMouseDown={(event) => {
                  if (event.target === event.currentTarget) setMobileDetailOpen(false);
                }}
              >
                <motion.div
                  className="market-mobile-sheet"
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${selectedMarket.name} details`}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                      event.preventDefault();
                      setMobileDetailOpen(false);
                      return;
                    }
                    if (event.key !== 'Tab') return;
                    const focusable = event.currentTarget.querySelectorAll<HTMLElement>(
                      'a[href], button:not(:disabled), select:not(:disabled)'
                    );
                    const first = focusable[0];
                    const last = focusable[focusable.length - 1];
                    if (event.shiftKey && document.activeElement === first) {
                      event.preventDefault();
                      last?.focus();
                    } else if (!event.shiftKey && document.activeElement === last) {
                      event.preventDefault();
                      first?.focus();
                    }
                  }}
                  initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 24 }}
                  transition={{ duration: 0.3 }}
                >
                  <button
                    type="button"
                    ref={closeButtonRef}
                    className="market-sheet-close"
                    aria-label="Close place details"
                    onClick={() => setMobileDetailOpen(false)}
                  >
                    <X aria-hidden="true" />
                  </button>
                  <MarketDetailsPanel market={selectedMarket} now={now} />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
