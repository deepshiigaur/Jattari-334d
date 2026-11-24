import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Compass, MapPin, Moon, Sun } from 'lucide-react';
import { navItems } from '@/data/site';
import { useTheme } from '@/hooks/useTheme';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { theme, toggle } = useTheme();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[60] h-1 w-full origin-left bg-gold-gradient"
      />

      <header
        className="fixed inset-x-0 top-3 z-50 px-3"
      >
        <nav className="site-navbar mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full border border-gold-dark/50 bg-gold-gradient px-4 shadow-[0_12px_36px_rgba(11,31,75,0.22)] backdrop-blur-xl transition-all sm:h-20 sm:px-7">
          <Link to="/" className="group flex items-center gap-2.5" aria-label="Jattari home">
            <span className="relative">
              <span className="absolute -inset-1 rounded-lg bg-gold/30 blur-md opacity-0 group-hover:opacity-100 transition" />
              <img src="/images/jattari-logo.webp" alt="" className="relative h-10 w-[72px] object-contain drop-shadow-[0_1px_2px_rgba(11,31,75,0.65)] sm:h-12 sm:w-[86px]" />
            </span>
          </Link>

          <ul className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className="site-nav-link relative isolate rounded-full px-3 py-2 text-sm font-medium text-royal-deep transition-colors hover:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-deep"
                  end={item.to === '/'}
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="active-nav-indicator"
                          className="site-nav-active absolute inset-0 -z-10 rounded-full border border-royal-deep/20 bg-white/35"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative">{item.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link to="/explore" className="site-navbar-cta btn-maroon hidden !py-2.5 !px-5 text-sm xl:inline-flex">
              <Compass className="h-4 w-4" /> Explore Now
            </Link>
            <button
              type="button"
              onClick={toggle}
              className="site-theme-toggle inline-flex h-10 w-10 items-center justify-center rounded-full border border-royal-deep/30 bg-white/25 text-royal-deep transition hover:bg-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-deep"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              aria-pressed={theme === 'dark'}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="site-menu-toggle rounded-lg p-2 text-royal-deep xl:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-deep"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-royal-deep/70 backdrop-blur-sm xl:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="fixed right-0 top-0 z-50 flex h-full w-72 max-w-[80vw] flex-col border-l border-gold/30 bg-royal-deep shadow-royal xl:hidden"
            >
              <div className="flex items-center justify-between border-b border-gold/20 px-5 py-4">
                <span className="font-display text-xl font-bold text-gold">Menu</span>
                <button onClick={() => setOpen(false)} className="text-cream" aria-label="Close menu">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <ul className="flex flex-col gap-1 p-4">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `block rounded-xl px-4 py-3 font-medium transition-colors ${
                          isActive
                            ? 'bg-gold/15 text-gold border border-gold/30'
                            : 'text-cream/90 hover:bg-white/5 hover:text-gold'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto border-t border-gold/20 p-5">
                <Link to="/explore" className="btn-gold w-full">
                  <Compass className="h-4 w-4" /> Explore Jattari
                </Link>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-cream/60">
                  <MapPin className="h-3.5 w-3.5 text-gold" /> Aligarh, Uttar Pradesh
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
