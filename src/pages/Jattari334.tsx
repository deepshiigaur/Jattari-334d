import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  Target,
  Eye,
  MapPin,
  Landmark,
  Mail,
  Building2,
  Flag,
  Waves,
  Route,
  Heart,
  Users,
  Sun,
  GraduationCap,
  Store,
  Leaf,
  Facebook,
  Twitter,
  Linkedin,
  ArrowRight,
  Compass,
  CalendarDays,
  Languages,
  Train,
  Plane,
  Hash,
  Copy,
  RotateCcw,
  RotateCw,
  Shapes,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { Seo } from '@/components/Seo';
import { CtaOrnament } from '@/components/CtaOrnament';
import { PageBanner } from '@/components/PageBanner';
import { SectionHeading, GoldDivider, ButtonLink } from '@/components/ui';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/Reveal';
import { GalleryLightbox } from '@/components/GalleryLightbox';
import { img } from '@/data/images';
import { cultureStories } from '@/data/culture';
import type { GalleryItem } from '@/data/gallery';
import { historyTimeline, team, type TimelineEvent } from '@/data/team';
import { keyFacts, type KeyFact } from '@/data/facts';
import { siteConfig } from '@/data/site';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import { useToast } from '@/hooks/useToast';

const timelineIcons: Record<TimelineEvent['icon'], typeof MapPin> = {
  landmark: Landmark,
  civic: Building2,
  postal: Mail,
  heritage: Compass,
  faith: Landmark,
  environment: Waves,
};

const cultureBowlPositionClasses = [
  'culture-bowl-option--0',
  'culture-bowl-option--1',
  'culture-bowl-option--2',
] as const;

export default function Jattari334() {
  return (
    <>
      <Seo
        title="Jattari 334 — About the Town"
        description="What is Jattari 334? History, mission, culture, key facts and community leaders of Jattari town in Aligarh, Uttar Pradesh."
        path="/jattari-334"
      />
      <PageBanner
        title={<>Jattari <span className="shimmer-text">334</span></>}
        subtitle="The story, mission and people of a doab-plains town with 700 years of heritage — and a community writing its next chapter."
        crumbs={[{ label: 'Jattari 334' }]}
        image={img('jattari-334-banner', 1600, 900)}
      />

      <Intro />
      <Timeline />
      <MissionVision />
      <Culture />
      <KeyFacts />
      <Team />
      <MapSection />
      <ClosingCta />
    </>
  );
}

function Intro() {
  const sectionRef = useRef<HTMLElement>(null);
  const [storyExpanded, setStoryExpanded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const hasEntered = reducedMotion || isInView;
  const highlights = [
    {
      icon: MapPin,
      title: 'In the doab plains',
      description: 'Between the Ganga and the Yamuna, in Aligarh district.',
    },
    {
      icon: Landmark,
      title: 'Built around a fort',
      description: 'Founded by Jat clans, who raised a stone fort.',
    },
    {
      icon: Mail,
      title: 'A name from the post',
      description: '334 is the sub-office code, now a badge of local pride.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className={`jattari334-intro ${imageLoaded ? 'is-loaded' : ''}`}
      aria-labelledby="what-is-jattari-334-heading"
    >
      <motion.div
        className="jattari334-intro-photo"
        initial={reducedMotion ? false : { clipPath: 'inset(0 100% 0 0)' }}
        animate={{
          clipPath: hasEntered ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
        }}
        transition={{ duration: reducedMotion ? 0 : 1.1, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="jattari334-intro-skeleton" aria-hidden="true" />
        <motion.img
          src="/images/jattari-fort.jpg"
          alt="Ruined stone wall and pointed arch of the Jattari fort"
          loading="eager"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageFailed(true)}
          className={`jattari334-intro-image ${imageLoaded ? 'is-loaded' : ''} ${imageFailed ? 'is-failed' : ''}`}
          initial={reducedMotion ? false : { scale: 1.15 }}
          animate={{ scale: hasEntered ? 1 : reducedMotion ? 1 : 1.15 }}
          transition={{ duration: reducedMotion ? 0 : 1.8, ease: [0.2, 0.8, 0.2, 1] }}
        />
        <motion.div
          className="jattari334-intro-caption"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: hasEntered ? 1 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 1.1 }}
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Jattari fort ruins</span>
        </motion.div>
      </motion.div>

      <div className="jattari334-intro-copy">
        <div className="jattari334-intro-content">
          <motion.div
            className="jattari334-intro-eyebrow"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: hasEntered ? 1 : 0, y: hasEntered ? 0 : 18 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.08 }}
          >
            <span aria-hidden="true" />
            <span>Introduction</span>
          </motion.div>

          <motion.h2
            id="what-is-jattari-334-heading"
            className="jattari334-intro-heading"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: hasEntered ? 1 : 0, y: hasEntered ? 0 : 18 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.17 }}
          >
            What is <span>Jattari 334</span>?
          </motion.h2>

          <motion.p
            className="jattari334-intro-lead"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: hasEntered ? 1 : 0, y: hasEntered ? 0 : 18 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.26 }}
          >
            A town in Aligarh district, Uttar Pradesh, that grew around a stone fort and carries a postal
            code in its name.
          </motion.p>

          <ul className="jattari334-highlights" aria-label="Jattari highlights">
            {highlights.map(({ icon: Icon, title, description }, index) => (
              <motion.li
                key={title}
                className="jattari334-highlight"
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: hasEntered ? 1 : 0, y: hasEntered ? 0 : 18 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.45,
                  delay: reducedMotion ? 0 : 0.35 + index * 0.09,
                }}
              >
                <span className="jattari334-highlight-icon">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="jattari334-highlight-copy">
                  <strong>{title}</strong>
                  <span>{description}</span>
                </span>
              </motion.li>
            ))}
          </ul>

          <motion.div
            className="jattari334-story-control"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: hasEntered ? 1 : 0, y: hasEntered ? 0 : 18 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.65 }}
          >
            <button
              type="button"
              className="jattari334-story-button"
              aria-expanded={storyExpanded}
              aria-controls="jattari-334-full-story"
              onClick={() => setStoryExpanded((expanded) => !expanded)}
            >
              <span>{storyExpanded ? 'Hide the full story' : 'Read the full story'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <div
              id="jattari-334-full-story"
              className="jattari334-full-story"
              aria-hidden={!storyExpanded}
            >
              <AnimatePresence initial={false}>
                {storyExpanded && (
                  <motion.div
                    key="jattari-334-full-story"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.35, ease: 'easeInOut' }}
                  >
                    <p>
                      Jattari is a town in Aligarh district of western Uttar Pradesh, lying in the fertile
                      doab plains between the Ganga and the Yamuna. Local tradition traces its founding to
                      Jat clans who settled here in the medieval period and built a stone fort around which
                      the village grew. The "334" in its name comes from the postal sub-office code assigned
                      to Jattari under the Aligarh postal division. Over the decades, residents adopted
                      "Jattari 334" as a badge of local pride, a shorthand for the town&apos;s distinct
                      identity in a region of villages.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.2'],
  });
  const progress = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    let frame = 0;
    const updateActiveRow = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const viewportCenter = window.innerHeight / 2;
        let closestIndex = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        rowRefs.current.forEach((row, index) => {
          if (!row) return;
          const bounds = row.getBoundingClientRect();
          const distance = Math.abs((bounds.top + bounds.bottom) / 2 - viewportCenter);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        });

        setActiveIndex((current) => current === closestIndex ? current : closestIndex);
      });
    };

    updateActiveRow();
    window.addEventListener('scroll', updateActiveRow, { passive: true });
    window.addEventListener('resize', updateActiveRow);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateActiveRow);
      window.removeEventListener('resize', updateActiveRow);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="history-timeline-section bg-cream/60 pt-20 dark:bg-royal-deep/40"
      aria-label="Our Timeline"
    >
      <div className="container-x">
        <SectionHeading
          eyebrow="History"
          title={<>Our <span className="gold-text">Timeline</span></>}
          subtitle="Seven centuries of settlement, struggle, faith and revival."
        />
        <div className="history-timeline-wrap">
          <div className="history-timeline-track" aria-hidden="true">
            <motion.div
              className="history-timeline-progress"
              style={{ scaleY: reduced ? 1 : progress }}
            />
          </div>
          <ol className="history-timeline-list">
            {historyTimeline.map((event, index) => (
              <li
                key={`${event.year}-${event.title}`}
                ref={(element) => { rowRefs.current[index] = element; }}
                className={`history-timeline-row ${index % 2 === 0 ? 'text-left' : 'text-right'} ${activeIndex === index ? 'is-active' : ''}`}
              >
                <motion.div
                  className="history-timeline-copy"
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : 0.04 }}
                >
                  <div className="timeline-entry">
                    <span className="history-timeline-year">{event.year}</span>
                    <h3 className="history-timeline-title">{event.title}</h3>
                    <p className="history-timeline-text">{event.text}</p>
                    <span className="history-timeline-tag">{event.tag}</span>
                  </div>
                </motion.div>
                <div className="history-timeline-node-column" aria-hidden="true">
                  <motion.span
                    className="history-timeline-node"
                    initial={reduced ? false : { scale: 0 }}
                    whileInView={{ scale: activeIndex === index ? 1.15 : 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 16 }}
                  >
                    <span className={`history-timeline-node-diamond${activeIndex === index ? ' active' : ''}`} />
                    {!reduced && (
                      <motion.span
                        className="history-timeline-node-ring"
                        initial={{ opacity: 0, scale: 0.6 }}
                        whileInView={{ opacity: [0, 0.7, 0], scale: [0.6, 1.6, 2] }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.9, times: [0, 0.42, 1] }}
                      />
                    )}
                  </motion.span>
                </div>
                <TimelineVisual event={event} />
              </li>
            ))}
          </ol>
          <div className="history-timeline-today">
            <span className="history-timeline-today-dot" aria-hidden="true" />
            <span>Today</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineVisual({ event }: { event: TimelineEvent }) {
  const Icon = timelineIcons[event.icon];
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <figure className="history-timeline-visual">
      <div className={`history-timeline-photo${imageLoaded ? ' is-loaded' : ''}${imageFailed ? ' is-failed' : ''}`}>
        <div className="history-timeline-photo-skeleton" aria-hidden="true" />
        {!imageFailed && (
          <img
            src={event.image}
            alt={event.alt}
            loading="lazy"
            decoding="async"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageFailed(true)}
          />
        )}
        {imageFailed && (
          <div className="history-timeline-photo-fallback" aria-hidden="true">
            <Icon size={34} strokeWidth={1.4} />
            <span>{event.place}</span>
          </div>
        )}
        <div className="history-timeline-photo-shade" aria-hidden="true" />
        <span className="history-timeline-place">{event.place}</span>
        <span className="history-timeline-watermark" aria-hidden="true">{event.watermark}</span>
      </div>
      <figcaption className="history-timeline-caption">{event.caption}</figcaption>
    </figure>
  );
}

function MissionVision() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const hasEntered = reducedMotion || isInView;
  const principles = [
    {
      icon: Target,
      number: '01',
      eyebrow: 'PURPOSE',
      tone: 'mission',
      title: 'Our Mission',
      text: 'To preserve Jattari\'s heritage while building modern, sustainable infrastructure that improves daily life for every resident — and to share our town warmly with visitors.',
      highlights: [
        { icon: Landmark, label: 'Preserve heritage' },
        { icon: Route, label: 'Modern infrastructure' },
        { icon: Heart, label: 'Better daily life' },
        { icon: Users, label: 'Welcome visitors' },
      ],
    },
    {
      icon: Eye,
      number: '02',
      eyebrow: 'FUTURE',
      tone: 'vision',
      title: 'Our Vision',
      text: 'A self-reliant, culturally proud town where clean energy, skilled youth, thriving markets and a revived ecology make Jattari a model doab-plains community.',
      highlights: [
        { icon: Sun, label: 'Clean energy' },
        { icon: GraduationCap, label: 'Skilled youth' },
        { icon: Store, label: 'Thriving markets' },
        { icon: Leaf, label: 'Revived ecology' },
      ],
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="mission-vision-section"
      aria-labelledby="mission-vision-heading"
    >
      <div className="mission-vision-container">
        <header className="mission-vision-heading">
          <p className="mission-vision-heading-label">Purpose and future</p>
          <h2 id="mission-vision-heading">What drives <span>Jattari</span></h2>
          <span className="mission-vision-heading-divider" aria-hidden="true" />
        </header>
        <div className="mission-vision-panels">
          <div className="mission-vision-gap-ornament" aria-hidden="true">
            <span className="mission-vision-gap-line" />
            <motion.span
              className="mission-vision-gap-diamond"
              initial={reducedMotion ? false : { scale: 0 }}
              animate={hasEntered ? { scale: 1 } : { scale: 0 }}
              transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 340, damping: 14 }}
            >
              <span />
            </motion.span>
          </div>
          {principles.map((principle, index) => {
            const PrincipleIcon = principle.icon;

            return (
              <motion.article
                key={principle.title}
                className={`mission-vision-panel ${principle.tone === 'mission' ? 'mission-vision-panel--mission' : 'mission-vision-panel--vision'}`}
                aria-labelledby={`mission-vision-title-${index}`}
                initial={reducedMotion ? false : { opacity: 0, y: 30 }}
                animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.8,
                  delay: reducedMotion ? 0 : index * 0.18,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
                whileHover={reducedMotion ? undefined : { y: -6 }}
              >
                <span className="mission-vision-number" aria-hidden="true">{principle.number}</span>
                <motion.span
                  className="mission-vision-medallion-wrap"
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.6 }}
                  animate={hasEntered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
                  transition={reducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 300, damping: 18, delay: 0.12 + index * 0.18 }}
                >
                  <span className="mission-vision-medallion">
                    <PrincipleIcon size={25} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </motion.span>
                <div className="mission-vision-panel-content">
                  <p className="mission-vision-eyebrow">{principle.eyebrow}</p>
                  <h3 id={`mission-vision-title-${index}`} className="mission-vision-title">{principle.title}</h3>
                  <p className="mission-vision-copy">{principle.text}</p>
                  <div className="mission-vision-rule" aria-hidden="true" />
                  <ul className="mission-vision-highlights" aria-label={`${principle.title} priorities`}>
                    {principle.highlights.map((highlight, highlightIndex) => {
                      const HighlightIcon = highlight.icon;

                      return (
                        <motion.li
                          key={highlight.label}
                          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                          animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                          transition={{
                            duration: reducedMotion ? 0 : 0.4,
                            delay: reducedMotion ? 0 : 0.24 + index * 0.18 + highlightIndex * 0.12,
                            ease: [0.2, 0.8, 0.2, 1],
                          }}
                        >
                          <HighlightIcon size={17} strokeWidth={1.8} aria-hidden="true" />
                          <span>{highlight.label}</span>
                        </motion.li>
                      );
                    })}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Culture() {
  const sectionRef = useRef<HTMLElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dragRef = useRef<{ pointerId: number; angle: number; rotation: number } | null>(null);
  const timerRef = useRef<number | null>(null);
  const remainingTimeRef = useRef(6000);
  const timerStartedAtRef = useRef(0);
  const timerCompletedRef = useRef(false);
  const reducedMotion = usePrefersReducedMotion();
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const rotation = useMotionValue(reducedMotion ? 0 : -90);
  const springRotation = useSpring(rotation, { stiffness: 90, damping: 20 });
  const visibleRotation = reducedMotion ? rotation : springRotation;
  const counterRotation = useTransform(visibleRotation, (value) => -value);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [autoTurn, setAutoTurn] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [loadedPhotos, setLoadedPhotos] = useState<Record<string, boolean>>({});
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const isPaused = isHovered || hasFocus;
  const selectedStory = cultureStories[selectedIndex];
  const bowlIcons = [Sparkles, Utensils, Shapes];

  useEffect(() => {
    if (isInView) rotation.set(0);
  }, [isInView, rotation]);

  const turnToStory = useCallback((index: number, stopAutoTurn = true) => {
    const nextIndex = (index + cultureStories.length) % cultureStories.length;
    const targetRotation = -nextIndex * 120;
    const currentRotation = rotation.get();
    const shortestDelta = ((targetRotation - currentRotation + 540) % 360) - 180;
    rotation.set(currentRotation + shortestDelta);
    setSelectedIndex(nextIndex);
    if (stopAutoTurn) setAutoTurn(false);
  }, [rotation]);

  useEffect(() => {
    if (!autoTurn || reducedMotion || !isInView || isPaused) return;

    timerStartedAtRef.current = Date.now();
    timerCompletedRef.current = false;
    timerRef.current = window.setTimeout(() => {
      timerCompletedRef.current = true;
      remainingTimeRef.current = 6000;
      turnToStory(selectedIndex + 1, false);
    }, remainingTimeRef.current);

    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (!timerCompletedRef.current) {
        remainingTimeRef.current = Math.max(
          0,
          remainingTimeRef.current - (Date.now() - timerStartedAtRef.current),
        );
      }
    };
  }, [autoTurn, isInView, isPaused, reducedMotion, selectedIndex, turnToStory]);

  const activateStory = (index: number) => {
    if (index === selectedIndex) {
      setAutoTurn(false);
      setLightboxIndex(0);
    } else {
      turnToStory(index);
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (
      event.button !== 0 ||
      (event.target instanceof Element && event.target.closest('button'))
    ) {
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    dragRef.current = {
      pointerId: event.pointerId,
      angle: Math.atan2(event.clientY - centerY, event.clientX - centerX),
      rotation: rotation.get(),
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const angle = Math.atan2(
      event.clientY - (bounds.top + bounds.height / 2),
      event.clientX - (bounds.left + bounds.width / 2),
    );
    const radians = angle - dragRef.current.angle;
    const degrees = ((radians * 180) / Math.PI + 540) % 360 - 180;
    rotation.set(dragRef.current.rotation + degrees);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    turnToStory(Math.round(-rotation.get() / 120));
  };

  const handleStoryKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const direction = ['ArrowRight', 'ArrowDown'].includes(event.key)
      ? 1
      : ['ArrowLeft', 'ArrowUp'].includes(event.key)
        ? -1
        : 0;
    if (!direction) return;
    event.preventDefault();
    const nextIndex = (index + direction + cultureStories.length) % cultureStories.length;
    turnToStory(nextIndex);
    optionRefs.current[nextIndex]?.focus();
  };

  const lightboxItems: GalleryItem[] = selectedStory.photos.map((photo) => ({
    id: `culture-${selectedStory.id}-${photo.id}`,
    category: 'Culture',
    title: photo.title,
    caption: photo.caption,
    image: photo.image,
    alt: photo.alt,
    size: 'square',
  }));
  const SelectedIcon = bowlIcons[selectedIndex];

  return (
    <section
      ref={sectionRef}
      className="culture-section"
      aria-labelledby="culture-section-heading"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
          setHasFocus(false);
        }
      }}
    >
      <div className="container-x">
        <header className="culture-heading">
          <span className="section-eyebrow">Culture &amp; Heritage</span>
          <h2 id="culture-section-heading">
            A <span className="gold-text">Living</span> Culture
          </h2>
          <GoldDivider className="mt-4" />
          <p>Festivals, food and craft that you can still see, taste and touch today.</p>
        </header>

        <div className="culture-stage">
          <div className="culture-plate-column">
            <div
              className="culture-thali"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <motion.div
                className="culture-thali-group"
                initial={reducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={reducedMotion || isInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.85 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.8,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
                style={{ rotate: visibleRotation }}
              >
                <svg
                  className="culture-thali-plate"
                  viewBox="0 0 400 400"
                  aria-hidden="true"
                >
                  <circle cx="200" cy="200" r="187" fill="#EAD9A5" stroke="#B8860B" strokeWidth="4" />
                  <circle cx="200" cy="200" r="171" fill="none" stroke="#D4AF37" strokeWidth="8" />
                  <circle cx="200" cy="200" r="158" fill="#F3E7C4" stroke="#B8860B" strokeOpacity=".42" strokeWidth="2" />
                  <g className="culture-thali-engraving">
                    {Array.from({ length: 36 }, (_, index) => {
                      const angle = (index * Math.PI) / 18;
                      const cx = 200 + Math.cos(angle) * 142;
                      const cy = 200 + Math.sin(angle) * 142;
                      return <circle key={index} cx={cx} cy={cy} r="2.2" fill="#B8860B" opacity=".8" />;
                    })}
                  </g>
                  <path d="M200 184 216 200 200 216 184 200Z" fill="#D4AF37" stroke="#B8860B" strokeWidth="2" />
                  <circle cx="200" cy="200" r="3" fill="#800000" />
                </svg>

                <div className="culture-bowl-list" role="listbox" aria-label="Culture stories">
                  {cultureStories.map((story, index) => {
                    const BowlIcon = bowlIcons[index];
                    const photo = story.photos[0];
                    const isSelected = selectedIndex === index;
                    const loaded = loadedPhotos[photo.id];
                    const failed = failedPhotos[photo.id];

                    return (
                      <motion.button
                        key={story.id}
                        ref={(element) => { optionRefs.current[index] = element; }}
                        id={`culture-option-${story.id}`}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        aria-label={`${story.title}: ${photo.alt}`}
                        aria-controls="culture-story-panel"
                        tabIndex={isSelected ? 0 : -1}
                        className={`culture-bowl-option ${cultureBowlPositionClasses[index]}`}
                        initial={reducedMotion ? false : { opacity: 0, y: -18 }}
                        animate={reducedMotion || isInView
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: -18 }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.45,
                          delay: reducedMotion ? 0 : index * 0.06,
                          ease: [0.2, 0.8, 0.2, 1],
                        }}
                        onClick={() => activateStory(index)}
                        onKeyDown={(event) => handleStoryKeyDown(event, index)}
                      >
                        <motion.span
                          className="culture-bowl-shell"
                          style={{ rotate: counterRotation }}
                          animate={{ scale: isSelected ? 1.3 : 1 }}
                          transition={reducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 260, damping: 20 }}
                        >
                          <span className={`culture-bowl-photo ${loaded ? 'is-loaded' : ''}`}>
                            {!loaded && !failed && <span className="culture-bowl-skeleton" />}
                            {!failed && (
                              <img
                                src={photo.image}
                                alt={photo.alt}
                                loading="lazy"
                                decoding="async"
                                onLoad={() => setLoadedPhotos((current) => ({ ...current, [photo.id]: true }))}
                                onError={() => setFailedPhotos((current) => ({ ...current, [photo.id]: true }))}
                              />
                            )}
                            {failed && <BowlIcon className="culture-bowl-fallback" aria-hidden="true" />}
                          </span>
                          <span className="culture-bowl-rim-glint" aria-hidden="true" />
                        </motion.span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            <div className="culture-thali-controls" aria-label="Turn the thali">
              <button
                type="button"
                className="culture-turn-button"
                aria-label={`Turn the thali to ${cultureStories[(selectedIndex + 2) % cultureStories.length].title}`}
                onClick={() => turnToStory(selectedIndex - 1)}
              >
                <RotateCcw aria-hidden="true" />
              </button>
              <span className={`culture-progress ${autoTurn ? '' : 'is-stopped'}`} aria-hidden="true">
                <span
                  key={selectedIndex}
                  className="culture-progress-line"
                  style={{ animationPlayState: isPaused || !isInView || !autoTurn ? 'paused' : 'running' }}
                />
              </span>
              <button
                type="button"
                className="culture-turn-button"
                aria-label={`Turn the thali to ${cultureStories[(selectedIndex + 1) % cultureStories.length].title}`}
                onClick={() => turnToStory(selectedIndex + 1)}
              >
                <RotateCw aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            id="culture-story-panel"
            className="culture-story-panel"
            role="tabpanel"
            aria-labelledby={`culture-option-${selectedStory.id}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={selectedStory.id}
                className="culture-story-content"
                initial={reducedMotion ? false : { opacity: 0, y: 18, clipPath: 'inset(0 0 100% 0)' }}
                animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, clipPath: 'inset(0 0 100% 0)' }}
                transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <span className="culture-story-number">{selectedStory.number}</span>
                <p className="culture-story-label">Culture &amp; Heritage</p>
                <h3 className="culture-story-title">{selectedStory.title}</h3>
                <p className="culture-story-copy">{selectedStory.text}</p>
                <ul className="culture-story-chips" aria-label={`${selectedStory.title} highlights`}>
                  {selectedStory.chips.map((chip) => <li key={chip}>{chip}</li>)}
                </ul>
                <button
                  type="button"
                  className="culture-gallery-link"
                  onClick={() => {
                    setAutoTurn(false);
                    setLightboxIndex(0);
                  }}
                >
                  View the photos <ArrowRight aria-hidden="true" />
                </button>
                <span className="culture-story-icon" aria-hidden="true">
                  <SelectedIcon />
                </span>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <GalleryLightbox
        items={lightboxItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNav={setLightboxIndex}
        reducedMotion={reducedMotion}
      />
    </section>
  );
}

function KeyFacts() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const reducedMotion = usePrefersReducedMotion();
  const hasEntered = reducedMotion || isInView;
  const [locationFact, districtFact, stateFact, pinFact, postalFact, languageFact, bestTimeFact, railFact, airportFact] = keyFacts;
  const pinDigits = pinFact.value.split('');
  const languages = languageFact.value.split(', ');
  const months = [
    { name: 'January', short: 'J' },
    { name: 'February', short: 'F' },
    { name: 'March', short: 'M' },
    { name: 'April', short: 'A' },
    { name: 'May', short: 'M' },
    { name: 'June', short: 'J' },
    { name: 'July', short: 'J' },
    { name: 'August', short: 'A' },
    { name: 'September', short: 'S' },
    { name: 'October', short: 'O' },
    { name: 'November', short: 'N' },
    { name: 'December', short: 'D' },
  ];
  const activeMonths = new Set([0, 1, 2, 9, 10, 11]);
  const seasonOrder = [9, 10, 11, 0, 1, 2];

  return (
    <section
      ref={sectionRef}
      id="key-facts"
      aria-labelledby="key-facts-heading"
      className="facts-section scroll-mt-24 py-24 pb-32"
    >
      <div className="container-x">
        <SectionHeading
          eyebrow="Reference"
          title={<>Key <span className="gold-text">Facts</span></>}
          subtitle="Everything you need to know about Jattari at a glance."
          titleId="key-facts-heading"
        />
        <div className="facts-grid mx-auto mt-12">
          <motion.article
            aria-labelledby="facts-where-title"
            className="facts-panel facts-panel--where"
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0 }}
            whileHover={reducedMotion ? undefined : { y: -4 }}
          >
            <PanelHeading id="facts-where-title" icon={MapPin} label="Where" />
            <dl className="facts-where-list">
              {[
                { fact: locationFact, Icon: MapPin },
                { fact: districtFact, Icon: Building2 },
                { fact: stateFact, Icon: Flag },
              ].map(({ fact, Icon }) => (
                <div className="facts-where-row" key={fact.label}>
                  <span className="facts-round-icon" aria-hidden="true"><Icon /></span>
                  <div>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </motion.article>

          <motion.article
            aria-labelledby="facts-pin-title"
            className="facts-panel facts-panel--pin"
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.12 }}
            whileHover={reducedMotion ? undefined : { y: -4 }}
          >
            <PanelHeading id="facts-pin-title" icon={Hash} label="PIN Code" />
            <dl className="facts-pin-content">
              <dt className="sr-only">{pinFact.label}</dt>
              <dd className="facts-pin-row">
                <span className="sr-only">{pinFact.value}</span>
                <div className="facts-pin-digits" aria-hidden="true">
                  {pinDigits.map((digit, index) => (
                    <span className="facts-digit-box" key={`${digit}-${index}`}>
                      <motion.span
                        initial={reducedMotion ? false : { y: '110%', opacity: 0 }}
                        animate={hasEntered ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.48, delay: reducedMotion ? 0 : index * 0.09 }}
                      >
                        {digit}
                      </motion.span>
                    </span>
                  ))}
                </div>
                <CopyPinButton pin={pinFact.value} />
              </dd>
            </dl>
          </motion.article>

          <motion.article
            aria-labelledby="facts-postal-title"
            className="facts-panel facts-panel--postal"
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.24 }}
            whileHover={reducedMotion ? undefined : { y: -4 }}
          >
            <PanelHeading id="facts-postal-title" icon={Mail} label="Postal sub-code" inverse />
            <dl className="facts-postal-content">
              <dt className="sr-only">{postalFact.label}</dt>
              <dd className="facts-postal-row">
                <motion.span
                  className="facts-postal-number"
                  initial={reducedMotion ? false : { rotate: -2 }}
                  animate={hasEntered ? { rotate: 0 } : { rotate: -2 }}
                  transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 0.32 }}
                  aria-hidden="true"
                >
                  334
                </motion.span>
                <span>{postalFact.value}</span>
              </dd>
            </dl>
          </motion.article>

          <motion.article
            aria-labelledby="facts-language-title"
            className="facts-panel facts-panel--language"
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.36 }}
            whileHover={reducedMotion ? undefined : { y: -4 }}
          >
            <PanelHeading id="facts-language-title" icon={Languages} label="Language" />
            <dl>
              <dt className="sr-only">{languageFact.label}</dt>
              <dd>
                <ul className="facts-language-chips">
                  {languages.map((language) => <li key={language}>{language}</li>)}
                </ul>
              </dd>
            </dl>
          </motion.article>

          <motion.article
            aria-labelledby="facts-season-title"
            className="facts-panel facts-panel--season"
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.48 }}
            whileHover={reducedMotion ? undefined : { y: -4 }}
          >
            <PanelHeading id="facts-season-title" icon={CalendarDays} label="Best time to visit" />
            <dl>
              <dt className="sr-only">{bestTimeFact.label}</dt>
              <dd>
                <p className="facts-season-summary">{bestTimeFact.label}: October to March</p>
                <div className="facts-month-label" aria-hidden="true">BEST TIME TO VISIT · OCTOBER - MARCH</div>
                <div className="facts-month-strip" role="list">
                  {months.map((month, index) => {
                    const active = activeMonths.has(index);
                    const rank = seasonOrder.indexOf(index);
                    return (
                      <motion.span
                        key={month.name}
                        role="listitem"
                        className={`facts-month-cell${active ? ' facts-month-cell--active' : ''}`}
                        initial={reducedMotion ? false : { backgroundColor: '#F3E7C4', color: '#4B5563', y: 0 }}
                        animate={hasEntered && active
                          ? { backgroundColor: '#5B0F1A', color: '#FFF8E7', y: -3 }
                          : { backgroundColor: '#F3E7C4', color: '#4B5563', y: 0 }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.28,
                          delay: reducedMotion || !active ? 0 : rank * 0.08,
                        }}
                        title={`${month.name}, best time to visit`}
                        aria-label={`${month.name}, best time to visit`}
                      >
                        {month.short}
                      </motion.span>
                    );
                  })}
                </div>
              </dd>
            </dl>
          </motion.article>

          <motion.article
            aria-labelledby="facts-getting-title"
            className="facts-panel facts-panel--getting"
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.6 }}
            whileHover={reducedMotion ? undefined : { y: -4 }}
          >
            <PanelHeading id="facts-getting-title" icon={Route} label="Getting there" />
            <dl className="facts-distance-list">
              <DistanceRow
                fact={railFact}
                Icon={Train}
                label="Nearest railhead"
                place="Aligarh Junction"
                distance={38}
                percent={34.5}
                color="#5B0F1A"
                active={hasEntered}
                reducedMotion={reducedMotion}
              />
              <DistanceRow
                fact={airportFact}
                Icon={Plane}
                label="Nearest airport"
                place="Indira Gandhi Intl., Delhi"
                distance={110}
                percent={100}
                color="#D4AF37"
                active={hasEntered}
                reducedMotion={reducedMotion}
              />
            </dl>
            <p className="facts-distance-caption">Distances are approximate, measured from Jattari.</p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

function PanelHeading({
  id,
  icon: Icon,
  label,
  inverse = false,
}: {
  id: string;
  icon: typeof MapPin;
  label: string;
  inverse?: boolean;
}) {
  return (
    <div className={`facts-panel-heading${inverse ? ' facts-panel-heading--inverse' : ''}`}>
      <Icon aria-hidden="true" />
      <h3 id={id}>{label}</h3>
    </div>
  );
}

function CopyPinButton({ pin }: { pin: string }) {
  const [status, setStatus] = useState('');
  const { notify } = useToast();

  useEffect(() => {
    if (!status) return;
    const timeout = window.setTimeout(() => setStatus(''), 1800);
    return () => window.clearTimeout(timeout);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pin);
      setStatus('Copied');
    } catch {
      setStatus('Unable to copy');
      notify('Unable to copy the PIN code. Please copy 202137 manually.');
    }
  };

  return (
    <div className="facts-copy-wrap">
      <button type="button" className="facts-copy-button" onClick={copy} aria-label="Copy PIN code" title="Copy PIN code">
        <Copy aria-hidden="true" />
        <span>Copy</span>
      </button>
      <span className="facts-copy-status" role="status" aria-live="polite">{status}</span>
    </div>
  );
}

function DistanceRow({
  fact,
  Icon,
  label,
  place,
  distance,
  percent,
  color,
  active,
  reducedMotion,
}: {
  fact: KeyFact;
  Icon: typeof Train;
  label: string;
  place: string;
  distance: number;
  percent: number;
  color: string;
  active: boolean;
  reducedMotion: boolean;
}) {
  const distanceValue = useMotionValue(0);
  const roundedDistance = useTransform(distanceValue, (value) => Math.round(value));

  useEffect(() => {
    if (!active) {
      distanceValue.set(0);
      return;
    }
    if (reducedMotion) {
      distanceValue.set(distance);
      return;
    }
    const controls = animate(distanceValue, distance, { duration: 1.4, ease: [0.2, 0.8, 0.2, 1] });
    return controls.stop;
  }, [active, distance, distanceValue, reducedMotion]);

  return (
    <div className="facts-distance-row">
      <dt className="sr-only">{fact.label}</dt>
      <dd>
        <div className="facts-distance-copy" aria-hidden="true">
          <span className="facts-distance-icon" aria-hidden="true"><Icon /></span>
          <span className="facts-distance-route">
            <strong>{label} - </strong>{place}
          </span>
          <span className="facts-distance-number" style={{ color }}>
            <motion.span>{roundedDistance}</motion.span> km
          </span>
        </div>
        <div className="facts-distance-track" aria-hidden="true">
          <motion.div
            className="facts-distance-fill"
            style={{ backgroundColor: color }}
            initial={{ width: reducedMotion ? `${percent}%` : '0%' }}
            animate={{ width: active ? `${percent}%` : '0%' }}
            transition={{ duration: reducedMotion ? 0 : 1.4, ease: [0.2, 0.8, 0.2, 1] }}
          />
        </div>
        <span className="sr-only">{fact.value}</span>
      </dd>
    </div>
  );
}

function Team() {
  const socialIcon: Record<string, typeof Facebook> = { facebook: Facebook, twitter: Twitter, linkedin: Linkedin };
  return (
    <section className="bg-cream/60 py-20 dark:bg-royal-deep/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="People"
          title={<>Community <span className="gold-text">Leaders</span></>}
          subtitle="The people driving Jattari's heritage, infrastructure and community programmes."
        />
        <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <StaggerItem key={m.name}>
              <div className="h-full border-t border-gold/35 py-6 text-center">
                <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full border-2 border-gold/40">
                  <img src={m.avatar} alt={m.name} loading="lazy" className="h-full w-full object-cover transition group-hover:scale-110" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-royal-deep dark:text-cream">{m.name}</h3>
                <p className="text-xs font-semibold text-gold-dark dark:text-gold">{m.role}</p>
                <p className="mt-2 text-xs text-charcoal/70 dark:text-cream/70">{m.bio}</p>
                <div className="mt-3 flex justify-center gap-2">
                  {Object.entries(m.social).map(([k, v]) => {
                    const Icon = socialIcon[k] || Facebook;
                    return (
                      <a
                        key={k}
                        href={v}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${m.name} on ${k}`}
                        className="rounded-lg border border-gold/30 p-1.5 text-gold/80 transition hover:bg-gold hover:text-royal-deep"
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function MapSection() {
  return (
    <section className="py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Find Us"
          title={<>Jattari on the <span className="gold-text">Map</span></>}
        />
        <Reveal delay={0.1}>
          <div className="mt-10 overflow-hidden">
            <iframe
              title="Map of Jattari"
              src={siteConfig.mapsEmbed}
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-royal-deep via-maroon to-royal py-16">
      <CtaOrnament className="pointer-events-none absolute inset-0 h-full w-full text-gold" />
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-bold text-cream sm:text-4xl">
            Come See Jattari for Yourself
          </h2>
          <GoldDivider className="my-5" />
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/explore" variant="gold">
              <Compass className="h-5 w-5" /> Explore Places <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline">
              Contact Us <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
