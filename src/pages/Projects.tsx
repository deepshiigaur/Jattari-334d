import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Plane,
  Route,
  ShoppingBag,
  Sun,
} from 'lucide-react';
import { Seo } from '@/components/Seo';
import { PageBanner } from '@/components/PageBanner';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/ui';
import { ProjectCard } from '@/components/ProjectCard';
import { projects } from '@/data/projects';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

const corridorHighlights = [
  {
    icon: Plane,
    title: 'Jewar Airport',
    description: 'Both developers position their projects near Noida International Airport.',
  },
  {
    icon: Route,
    title: 'Yamuna Expressway',
    description: 'The expressway is a key location reference across both project websites.',
  },
  {
    icon: Building2,
    title: 'Regional destinations',
    description: 'Anugrah Homes also highlights Film City, ICC Stadium, the Defence Corridor and planned metro access.',
  },
];

const regionalUpdates = [
  {
    icon: Sun,
    label: 'ALIGARH DISTRICT · 7 OCT 2026',
    title: 'Solar project commissioned at Kazimabad',
    description:
      'Agastya Energy reports commissioning a 2.7 MW (3.38 MWp) solar project in Aligarh district under the PM-KUSUM programme.',
    source: 'Energetica India',
    href: 'https://www.energetica-india.net/news/agastya-energy-commissions-27-mw-solar-project-in-aligarh',
    image: '/images/projects/rooftop-solar-india.jpg',
    imageAlt: 'Illustrative rooftop solar panels in India, not the Kazimabad installation.',
  },
  {
    icon: Plane,
    label: 'JEWAR · OFFICIAL PASSENGER PORTAL',
    title: 'Noida International Airport’s domestic network',
    description:
      'The airport’s passenger site lists flight information and destinations across India. Routes and timings can change, so confirm details with your airline before travel.',
    source: 'Noida International Airport',
    href: 'https://www.niairport.in/en/passengers',
    image: '/images/places/noida-airport-jewar.jpg',
    imageAlt: 'Illustrative airport image, not Noida International Airport.',
  },
  {
    icon: ShoppingBag,
    label: 'JATTARI · LOCAL BUSINESS',
    title: 'Patanjali Arogya Kendra in Jattari',
    description:
      'Google Maps lists a Patanjali Arogya Kendra on Usarah Road in Jattari. Check the listing for directions and current business details.',
    source: 'Google Maps',
    href: 'https://maps.google.com/maps?cid=2524087129895421300',
    image: '/images/places/patanjali-hub-storefront.png',
    imageAlt: 'Illustrative Patanjali Hub storefront; not a verified photo of the Jattari outlet.',
  },
];

export default function Projects() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const projectSetRef = useRef<HTMLDivElement>(null);
  const manualPauseUntilRef = useRef(0);
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const scrollProjects = useCallback((direction: -1 | 1) => {
    const carousel = carouselRef.current;
    const projectSet = projectSetRef.current;
    const firstCard = carousel?.querySelector<HTMLElement>('.project-carousel-card');
    if (!carousel || !projectSet || !firstCard) return;

    const cycleWidth = projectSet.getBoundingClientRect().width;
    if (cycleWidth <= carousel.clientWidth) return;

    const gap = Number.parseFloat(window.getComputedStyle(projectSet).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    if (carousel.scrollLeft >= cycleWidth) carousel.scrollLeft -= cycleWidth;
    if (direction < 0 && carousel.scrollLeft < step) carousel.scrollLeft += cycleWidth;

    manualPauseUntilRef.current = performance.now() + 900;
    carousel.scrollBy({ left: direction * step, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const updateScrollButtons = () => {
      const projectSet = projectSetRef.current;
      const canScroll = Boolean(projectSet && projectSet.scrollWidth > carousel.clientWidth + 1);
      setCanScrollPrevious((current) => current === canScroll ? current : canScroll);
      setCanScrollNext((current) => current === canScroll ? current : canScroll);
    };

    const resizeObserver = new ResizeObserver(updateScrollButtons);
    resizeObserver.observe(carousel);
    if (projectSetRef.current) resizeObserver.observe(projectSetRef.current);
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    const projectSet = projectSetRef.current;
    if (!carousel || !projectSet || projects.length < 2 || reducedMotion) return;

    let isVisible = false;
    let frameId: number | null = null;
    let previousFrameTime = 0;

    const stop = () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      frameId = null;
      previousFrameTime = 0;
    };

    const tick = (time: number) => {
      frameId = null;
      if (!isVisible || document.hidden || carousel.contains(document.activeElement)) {
        previousFrameTime = 0;
        return;
      }

      const elapsed = previousFrameTime ? Math.min(time - previousFrameTime, 50) : 0;
      previousFrameTime = time;
      if (time >= manualPauseUntilRef.current) {
        const cycleWidth = projectSet.getBoundingClientRect().width;
        if (cycleWidth > 0) {
          carousel.scrollLeft += elapsed * 0.035;
          if (carousel.scrollLeft >= cycleWidth) carousel.scrollLeft -= cycleWidth;
        }
      }

      frameId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (frameId === null && isVisible && !document.hidden && !carousel.contains(document.activeElement)) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) start();
      else stop();
    }, { threshold: 0.1 });
    const handleVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };
    const handleFocusChange = () => {
      if (carousel.contains(document.activeElement)) stop();
      else start();
    };

    observer.observe(carousel);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    carousel.addEventListener('focusin', handleFocusChange);
    carousel.addEventListener('focusout', handleFocusChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      carousel.removeEventListener('focusin', handleFocusChange);
      carousel.removeEventListener('focusout', handleFocusChange);
      stop();
    };
  }, [reducedMotion]);

  return (
    <>
      <Seo
        title="Featured Projects"
        description="Explore infrastructure, sustainability and community projects shaping the future of Jattari."
        path="/projects"
      />
      <PageBanner
        title={<>Featured <span className="shimmer-text">Projects</span></>}
        subtitle="Explore the community projects and infrastructure initiatives shaping Jattari's future."
        crumbs={[{ label: 'Projects' }]}
        image="/images/projects/flying-airplane-banner.jpg"
        className="projects-page-banner"
      />

      <section className="projects-page-projects py-16 sm:py-20 dark:bg-royal">
        <div className="container-x">
          <SectionHeading
            eyebrow="Town projects"
            title={<>A town in <span className="gold-text">progress</span></>}
            subtitle="Explore the public works and community initiatives shaping Jattari."
          />
          <div className="project-carousel-shell mt-10">
            <button
              type="button"
              className="project-carousel-nav-button project-carousel-nav-button-prev"
              aria-label="Previous town project"
              aria-controls="town-projects-carousel"
              disabled={!canScrollPrevious}
              onClick={() => scrollProjects(-1)}
            >
              <ArrowLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              type="button"
              className="project-carousel-nav-button project-carousel-nav-button-next"
              aria-label="Next town project"
              aria-controls="town-projects-carousel"
              disabled={!canScrollNext}
              onClick={() => scrollProjects(1)}
            >
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </button>
            <div
              ref={carouselRef}
              id="town-projects-carousel"
              role="region"
              aria-label="Town projects"
              aria-roledescription="carousel"
              tabIndex={0}
              onPointerDown={() => {
                manualPauseUntilRef.current = performance.now() + 900;
              }}
              className="project-carousel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <div className="project-carousel-track">
                <div ref={projectSetRef} className="project-carousel-set">
                  {projects.map((project) => (
                    <ProjectCard key={project.slug} project={project} compact />
                  ))}
                </div>
                <div className="project-carousel-set" aria-hidden="true">
                  {projects.map((project) => (
                    <ProjectCard key={`duplicate-${project.slug}`} project={project} compact decorative />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="projects-page-corridor corridor-gold-section py-16 sm:py-20">
        <div className="container-x">
          <div className="corridor-section-heading">
            <SectionHeading
              eyebrow="Location"
              title={<>Connected to a <span className="corridor-title-accent">growing corridor</span></>}
              subtitle="The developers highlight connectivity and nearby destinations as part of the appeal of this region."
            />
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {corridorHighlights.map(({ icon: Icon, title, description }) => (
              <Reveal key={title} className="border-t border-royal-deep/25 pt-6">
                <article className="h-full">
                  <span className="corridor-highlight-icon mb-5 flex h-10 w-10 items-center justify-center">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-2xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-royal-deep/80">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-royal-deep/70">
            Connectivity and upcoming-project information is based on developer descriptions; verify travel times and project status independently.
          </p>
        </div>
      </section>

      <section aria-labelledby="regional-updates-title" className="projects-page-updates py-16 sm:py-20 dark:bg-royal">
        <div className="container-x">
          <SectionHeading
            titleId="regional-updates-title"
            eyebrow="Regional updates"
            title={<>What’s developing new <span className="gold-text">in Jattari</span></>}
            subtitle="Sourced updates from Aligarh district and the wider region that may shape the area."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {regionalUpdates.map(({ icon: Icon, label, title, description, source, href, image, imageAlt }) => (
              <Reveal key={title} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-gold/30 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-gold dark:bg-royal-deep">
                  <div className="flex items-center gap-3">
                    {image ? (
                      <img
                        src={image}
                        alt={imageAlt ?? title}
                        className="h-11 w-11 shrink-0 rounded-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-maroon dark:text-gold">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                    )}
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-royal-deep dark:text-gold">
                      {label}
                    </p>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-royal-deep dark:text-cream">
                    {title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/75 dark:text-cream/75">
                    {description}
                  </p>
                  <a
                    className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-royal-deep transition-colors hover:text-maroon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold dark:text-gold dark:hover:text-gold-bright"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source: {source}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
          
        </div>
      </section>
    </>
  );
}
