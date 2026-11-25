import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { PageBanner } from '@/components/PageBanner';
import { LazyImage } from '@/components/LazyImage';
import { SectionHeading } from '@/components/ui';
import { faqs } from '@/data/faq';
import { img } from '@/data/images';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

const glimpses = [
  {
    title: 'Jattari Fort',
    image: '/images/gallery/jattari-fort.jpg',
    alt: 'Illustrative view of weathered stone fort walls.',
  },
  {
    title: 'Temple Courtyard',
    image: '/images/gallery/balaji-mandir.jpg',
    alt: 'Illustrative view of a Hanuman shrine and temple courtyard.',
  },
  {
    title: 'Local Food',
    image: '/images/gallery/chaat-galli.jpg',
    alt: 'Street-food vendor preparing Indian chaat.',
  },
  {
    title: 'Noida International Airport, Jewar',
    image: '/images/places/noida-airport-jewar.jpg',
    alt: 'Illustrative airport terminal image; not a photo of Noida International Airport.',
  },
  {
    title: 'Patanjali Arogya Kendra',
    image: '/images/places/patanjali-hub-storefront.png',
    alt: 'Illustrative Patanjali storefront; not a verified photo of the Jattari outlet.',
  },
  {
    title: 'International Film City',
    image: '/images/places/film-city.jpg',
    alt: 'Illustrative film production location; not official Film City photography.',
  },
  {
    title: 'Wetland Landscape',
    image: '/images/gallery/wetland-sunrise.jpg',
    alt: 'Illustrative wetland scene at sunrise.',
  },
  {
    title: 'Sunday Bazaar',
    image: '/images/gallery/sunday-bazaar-stalls.jpg',
    alt: 'Illustrative scene of a shaded Indian produce bazaar.',
  },
];

export default function Contact() {
  const reducedMotion = usePrefersReducedMotion();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <Seo
        title="FAQ"
        description="Find answers to common questions about Jattari, its heritage, markets, travel and community."
        path="/contact"
      />
      <PageBanner
        title={<><span className="shimmer-text">FAQ</span></>}
        subtitle="Quick answers about Jattari's heritage, travel, markets, community and local services."
        crumbs={[{ label: 'FAQ' }]}
        image={img('contact-banner', 1600, 900)}
      />
      <section
        aria-labelledby="contact-faq-heading"
        className="min-h-[70vh] scroll-mt-24 bg-cream/60 py-16 dark:bg-royal-deep/40 sm:py-20"
      >
        <div className="container-x">
          <SectionHeading
            eyebrow="Jattari help"
            title={<>Frequently Asked <span className="gold-text">Questions</span></>}
            titleId="contact-faq-heading"
          />
          <div className="mx-auto mt-10 grid max-w-6xl items-start gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="space-y-3" role="group" aria-labelledby="contact-faq-heading">
              {faqs.map((faq, index) => (
                <button
                  key={faq.question}
                  id={`contact-faq-question-${index}`}
                  type="button"
                  className={`card-royal flex min-h-20 w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:border-gold/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    openFaq === index ? 'border-gold/60 shadow-lg' : ''
                  }`}
                  aria-controls="contact-faq-answer"
                  aria-expanded={openFaq === index}
                  onMouseEnter={() => setOpenFaq(index)}
                  onFocus={() => setOpenFaq(index)}
                  onClick={() => setOpenFaq(index)}
                >
                  <span className="font-semibold text-royal-deep dark:text-cream">{faq.question}</span>
                  <ArrowRight
                    className={`h-5 w-5 shrink-0 text-gold transition-transform ${
                      openFaq === index ? 'translate-x-1' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>

            <div
              id="contact-faq-answer"
              className="card-royal min-h-[240px] overflow-hidden p-6 sm:min-h-[280px] sm:p-8 lg:sticky lg:top-28"
              role="region"
              aria-live="polite"
              aria-labelledby={`contact-faq-question-${openFaq}`}
            >
              <motion.div
                key={openFaq}
                initial={reducedMotion ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.22 }}
              >
                <span className="section-eyebrow">Answer</span>
                <h3 className="font-display text-xl font-semibold text-royal-deep dark:text-cream sm:text-2xl">
                  {faqs[openFaq].question}
                </h3>
                <p className="mt-5 text-sm leading-7 text-charcoal/70 dark:text-cream/70 sm:text-base">
                  {faqs[openFaq].answer}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="jattari-glimpses-heading" className="py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Photo gallery"
            title={<>Glimpses of <span className="gold-text">Jattari</span></>}
            titleId="jattari-glimpses-heading"
          />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {glimpses.map((glimpse) => (
              <figure key={glimpse.title} className="group overflow-hidden rounded-lg">
                <LazyImage
                  src={glimpse.image}
                  alt={glimpse.alt}
                  aspect="aspect-square sm:aspect-[4/3]"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="sr-only">{glimpse.title}</figcaption>
              </figure>
            ))}
          </div>
          
        </div>
      </section>
    </>
  );
}
