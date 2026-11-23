import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  MapPin,
  Mail,
  ArrowUp,
  Link2,
} from 'lucide-react';
import { navItems, siteConfig } from '@/data/site';

export function Footer() {
  return (
    <footer className="relative mt-20 bg-royal-deep pb-4 text-cream">
      <div className="absolute inset-x-0 -top-px h-px bg-gold-gradient" />

      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <img
              src="/images/jattari-logo.webp"
              alt="Jattari, Aligarh, Uttar Pradesh"
              className="h-14 w-[98px] object-contain drop-shadow-[0_1px_2px_rgba(245,197,66,0.35)]"
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-cream/70">
            A living town in the doab plains of Uttar Pradesh — where centuries-old heritage,
            bustling markets and a community-driven revival meet. Discover the heart of Jattari 334.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
              { icon: Twitter, href: siteConfig.social.twitter, label: 'Twitter' },
              { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
              { icon: Youtube, href: siteConfig.social.youtube, label: 'YouTube' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-lg border border-gold/30 p-2 text-gold/80 transition hover:bg-gold hover:text-royal-deep hover:shadow-gold-glow"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-gold">Quick Links</h3>
          <ul className="mt-4 space-y-2.5">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-cream/70 transition hover:text-gold hover:translate-x-1 inline-block"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/sitemap" className="text-sm text-cream/70 transition hover:text-gold inline-block">
                Sitemap
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-gold">Explore</h3>
          <ul className="mt-4 space-y-2.5">
            {[
              { label: 'Jattari Fort Ruins', to: '/explore/jattari-fort-ruins' },
              { label: 'Chaat Galli Food Street', to: '/explore/chaat-galli' },
              { label: 'Jattari Lake & Wetland', to: '/explore/jattari-lake' },
              { label: 'Smart Road Project', to: '/projects/smart-road-jattari' },
              { label: 'Jattari Central Mall', to: '/markets-malls/jattari-central-mall' },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-sm text-cream/70 transition hover:text-gold hover:translate-x-1 inline-block"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-gold">Get in Touch</h3>
          <ul className="mt-4 space-y-3 text-sm text-cream/70">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {siteConfig.address}
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-gold">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/15">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-sm text-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Jattari Town & Community Portal. All rights reserved.</p>
          <Link to="/sitemap" className="flex items-center gap-1.5 hover:text-gold transition">
            <Link2 className="h-4 w-4" /> Sitemap
          </Link>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const updateVisibility = () => {
      const remainingScroll = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      setVisible(window.scrollY > 400 && remainingScroll > 72);
    };
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  return (
    <motion.button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      initial={false}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.85 }}
      className="back-to-top"
      disabled={!visible}
      aria-label="Back to top"
    >
      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="20" fill="none" stroke="rgba(11,31,75,0.2)" strokeWidth="2" />
        <motion.circle
          cx="22"
          cy="22"
          r="20"
          fill="none"
          stroke="#0B1F4B"
          strokeWidth="2"
          strokeDasharray="1"
          pathLength="1"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
      <ArrowUp className="relative h-5 w-5" />
    </motion.button>
  );
}
