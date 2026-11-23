import { type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';
import { CursorGlow } from './CursorGlow';
import { motion, useScroll } from 'framer-motion';

export function Layout({ children }: { children: ReactNode }) {
  useLocation();

  return (
    <>
      <ScrollToTop />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[150] h-[3px] origin-left bg-gold"
      style={{ scaleX: scrollYProgress }}
      aria-hidden="true"
    />
  );
}
