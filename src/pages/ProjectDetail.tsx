import { useParams, Link, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Wallet,
  ArrowLeft,
  CheckCircle2,
  Circle,
  TrendingUp,
} from 'lucide-react';
import { Seo } from '@/components/Seo';
import { PageBanner } from '@/components/PageBanner';
import { LazyImage } from '@/components/LazyImage';
import { Lightbox } from '@/components/Lightbox';
import { ProjectCard } from '@/components/ProjectCard';
import { SectionHeading, GoldDivider } from '@/components/ui';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/Reveal';
import { getProject, projects } from '@/data/projects';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;
  const [lightbox, setLightbox] = useState<number | null>(null);

  if (!project) return <Navigate to="/projects" replace />;

  const gallery = [project.image, ...project.gallery];
  const related = projects.filter((p) => project.related.includes(p.slug));
  const fallback = projects.filter((p) => p.slug !== project.slug && p.category === project.category).slice(0, 3);
  const relatedProjects = related.length >= 3 ? related : [...related, ...fallback].slice(0, 3);

  return (
    <>
      <Seo
        title={project.title}
        description={project.short}
        path={`/projects/${project.slug}`}
        image={project.image}
      />
      <PageBanner
        title={project.title}
        subtitle={project.short}
        crumbs={[{ label: 'Projects', to: '/projects' }, { label: project.title }]}
        image={project.image}
      >
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <span className="editorial-kicker">{project.status}</span>
          <span className="editorial-kicker">{project.category}</span>
          <span className="flex items-center gap-1.5 text-sm text-cream/80">
            <Wallet className="h-4 w-4 text-gold" /> {project.budget}
          </span>
          <span className="flex items-center gap-1.5 text-sm text-cream/80">
            <Calendar className="h-4 w-4 text-gold" /> {project.startDate} – {project.endDate}
          </span>
        </div>
      </PageBanner>

      <section className="detail-split">
        <div className="detail-split-image">
          <LazyImage src={project.image} alt={project.title} aspect="aspect-[16/10]" className="h-full" />
        </div>
        <div className="detail-split-copy">
          <span className="detail-number">03</span>
          <span className="editorial-kicker">{project.category} · {project.status}</span>
          <h2 className="font-display text-3xl font-semibold text-royal-deep dark:text-cream sm:text-4xl">The project</h2>
          <GoldDivider className="my-4 ml-0" />
          <p className="leading-relaxed text-charcoal/80 dark:text-cream/80">{project.overview}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <Reveal delay={0.1}>
            <div className="mt-8 border-y border-gold/30 py-5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-semibold text-royal-deep dark:text-cream">Progress</span>
                <span className="font-display text-2xl font-bold gold-text">{project.progress}%</span>
              </div>
              <div className="mt-3 h-px bg-royal-deep/15 dark:bg-cream/20">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${project.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="h-full bg-gold"
                />
              </div>
            </div>
          </Reveal>

        </div>
      </section>

      <section className="pb-16">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Reveal delay={0.2}>
              <h3 className="mt-10 font-display text-2xl font-bold text-royal-deep dark:text-cream">Gallery</h3>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {gallery.map((g, i) => (
                  <button
                    key={i}
                    onClick={() => setLightbox(i)}
                    className={`group relative overflow-hidden ${i === 0 ? 'col-span-2 sm:col-span-2' : ''}`}
                  >
                    <LazyImage
                      src={g}
                      alt={`${project.title} photo ${i + 1}`}
                      aspect={i === 0 ? 'aspect-[16/10]' : 'aspect-square'}
                      imgClassName="group-hover:scale-110 transition duration-500"
                    />
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
          <aside>
            <Reveal delay={0.15}>
              <div className="detail-info">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-royal-deep dark:text-cream">
                  <TrendingUp className="h-5 w-5 text-gold" /> Key Numbers
                </h3>
                <dl className="mt-4 space-y-3">
                  {project.highlights.map((h) => (
                    <div key={h.label} className="flex items-center justify-between border-b border-gold/15 py-3 last:border-0">
                      <dt className="text-sm text-charcoal/70 dark:text-cream/70">{h.label}</dt>
                      <dd className="font-display text-lg font-bold gold-text">{h.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-x">
          <Reveal>
            <h3 className="font-display text-2xl font-bold text-royal-deep dark:text-cream">Timeline</h3>
            <ol className="mt-5 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {project.timeline.map((t, i) => {
                const isDone = project.progress === 100 || i < project.timeline.length - 1;
                return (
                  <li key={i} className="relative border-t border-gold/30 pt-5">
                    <span className="absolute -top-2.5 left-0 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold bg-cream dark:bg-royal-deep">
                      {isDone ? <CheckCircle2 className="h-3.5 w-3.5 text-gold" /> : <Circle className="h-3 w-3 text-gold/50" />}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-gold-dark dark:text-gold">{t.date}</span>
                    <p className="mt-1.5 text-sm text-charcoal/80 dark:text-cream/80">{t.event}</p>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="related-projects-section bg-cream/60 py-16 dark:bg-royal-deep/40">
          <div className="container-x">
            <SectionHeading eyebrow="More" title={<>Related <span className="gold-text">Projects</span></>} />
            <StaggerGroup className="mt-10">
              {relatedProjects.map((p) => (
                <StaggerItem key={p.slug}>
                  <ProjectCard project={p} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}

      <div className="container-x flex flex-wrap justify-start gap-4 py-10">
        <Link to="/projects" className="btn-outline">
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Link>
      </div>

      <Lightbox images={gallery} index={lightbox} onClose={() => setLightbox(null)} onNav={setLightbox} />
    </>
  );
}
