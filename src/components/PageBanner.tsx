import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { Breadcrumb, type Crumb } from './Breadcrumb';
import { img } from '@/data/images';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

export function PageBanner({
  title,
  subtitle,
  crumbs,
  image,
  imageLayoutId,
  children,
  disableParallax = false,
  className = '',
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  crumbs: Crumb[];
  image?: string;
  imageLayoutId?: string;
  children?: ReactNode;
  disableParallax?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced || disableParallax ? 0 : 120]);

  return (
    <section ref={ref} className={`relative isolate flex min-h-[52vh] items-end overflow-hidden pt-24 ${className}`}>
      <motion.div style={{ y }} className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-br from-royal-deep via-royal to-maroon-deep dark:to-royal-deep">
        <motion.img
          layoutId={imageLayoutId}
          src={image || img('jattari-banner', 1600, 900)}
          alt={typeof title === 'string' ? title : 'Jattari'}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
          onError={(event) => { event.currentTarget.style.opacity = '0'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-royal-deep/80 via-royal-deep/70 to-royal-deep/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-maroon/40 to-transparent dark:from-royal/40" />
      </motion.div>

      <div className="container-x w-full pb-12 pt-16">
        <div className="max-w-3xl">
          <Breadcrumb items={crumbs} />
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-bold text-cream sm:text-5xl lg:text-6xl text-balance"
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 max-w-2xl text-lg text-cream/80"
            >
              {subtitle}
            </motion.p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
