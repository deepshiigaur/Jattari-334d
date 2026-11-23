import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Compass, ArrowLeft } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

export default function NotFound() {
  const reduced = usePrefersReducedMotion();
  return (
    <>
      <Seo title="Page Not Found" description="The page you were looking for could not be found." path="/404" />
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-royal-deep px-4 text-center">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-gold/15 blur-3xl animate-aurora" />
          <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-maroon/30 blur-3xl animate-aurora" style={{ animationDelay: '4s' }} />
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <motion.h1
            animate={reduced ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="font-display text-[8rem] font-bold leading-none shimmer-text sm:text-[12rem]"
          >
            404
          </motion.h1>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-2 font-display text-3xl font-bold text-cream sm:text-4xl"
        >
          This Page Wandered Off
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-4 max-w-md text-cream/70"
        >
          Perhaps it followed the heritage trail into the old bazaar. Let us guide you back to familiar ground.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          <Link to="/" className="btn-gold">
            <Home className="h-5 w-5" /> Back to Home
          </Link>
          <Link to="/explore" className="btn-outline">
            <Compass className="h-5 w-5" /> Explore Jattari
          </Link>
        </motion.div>

        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-1.5 text-sm text-cream/50 hover:text-gold transition"
        >
          <ArrowLeft className="h-4 w-4" /> Return to jattari.in
        </Link>
      </section>
    </>
  );
}
