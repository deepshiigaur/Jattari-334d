import { Link } from 'react-router-dom';
import { Link2, Home, MapPin } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { PageBanner } from '@/components/PageBanner';
import { SectionHeading } from '@/components/ui';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/Reveal';
import { siteConfig } from '@/data/site';
import { places } from '@/data/places';
import { markets } from '@/data/markets';
import { projects } from '@/data/projects';
import { img } from '@/data/images';

export default function Sitemap() {
  const mainRoutes = [
    { label: 'Home', to: '/', desc: 'The heart of Jattari — overview, attractions and projects.' },
    { label: 'Jattari 334d (About)', to: '/jattari-334d', desc: 'History, mission, culture, key facts and community leaders.' },
    { label: 'Explore Jattari', to: '/explore', desc: 'Heritage, nature, food, religious and cultural attractions.' },
    { label: 'Markets & Malls', to: '/markets-malls', desc: 'Markets, malls and supermarkets near Jattari.' },
    { label: 'Featured Projects', to: '/projects', desc: 'Infrastructure, sustainability and community projects.' },
    { label: 'Contact', to: '/contact', desc: 'Get in touch, find our office and read the FAQ.' },
  ];

  return (
    <>
      <Seo
        title="Sitemap"
        description="A complete index of every page on the Jattari town & community portal."
        path="/sitemap"
      />
      <PageBanner
        title={<>Site<span className="shimmer-text">map</span></>}
        subtitle="Every page on the Jattari portal, in one place."
        crumbs={[{ label: 'Sitemap' }]}
        image={img('sitemap-banner', 1600, 900)}
      />

      <section className="py-16">
        <div className="container-x">
          <SectionHeading eyebrow="Main Pages" title={<>Primary <span className="gold-text">Pages</span></>} />
          <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mainRoutes.map((r) => (
              <StaggerItem key={r.to}>
                <Link to={r.to} className="card-royal group block h-full p-5">
                  <div className="flex items-center gap-2 text-gold">
                    <Link2 className="h-4 w-4" />
                    <span className="text-xs uppercase tracking-wider">Page</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-royal-deep dark:text-cream group-hover:text-gold-dark dark:group-hover:text-gold transition">
                    {r.label}
                  </h3>
                  <p className="mt-1 text-sm text-charcoal/70 dark:text-cream/70">{r.desc}</p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="mt-16 grid gap-10 lg:grid-cols-3">
            <SitemapColumn title="Explore Places" items={places.map((p) => ({ label: p.name, to: `/explore/${p.slug}` }))} />
            <SitemapColumn title="Markets & Malls" items={markets.map((m) => ({ label: m.name, to: `/markets-malls/${m.slug}` }))} />
            <SitemapColumn title="Projects" items={projects.map((p) => ({ label: p.title, to: `/projects/${p.slug}` }))} />
          </div>

          <Reveal className="mt-16 text-center">
            <Link to="/" className="btn-gold">
              <Home className="h-4 w-4" /> Back to Home
            </Link>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-sm text-charcoal/60 dark:text-cream/60">
              <MapPin className="h-4 w-4 text-gold" /> {siteConfig.address}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function SitemapColumn({ title, items }: { title: string; items: { label: string; to: string }[] }) {
  return (
    <Reveal>
      <div className="card-royal p-6">
        <h3 className="font-display text-xl font-bold text-royal-deep dark:text-cream">{title}</h3>
        <ul className="mt-4 space-y-2.5">
          {items.map((it) => (
            <li key={it.to}>
              <Link
                to={it.to}
                className="flex items-start gap-2 text-sm text-charcoal/70 dark:text-cream/70 hover:text-gold transition"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                {it.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
