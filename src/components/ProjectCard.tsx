import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import type { Project } from '@/data/projects';
import { LazyImage } from './LazyImage';

export function ProjectCard({
  project,
  compact = false,
  decorative = false,
}: {
  project: Project;
  compact?: boolean;
  decorative?: boolean;
}) {
  const linkTabIndex = decorative ? -1 : undefined;

  return (
    <article
      aria-hidden={decorative || undefined}
      className={`editorial-listing group ${compact ? 'project-carousel-card' : ''}`}
    >
      <div className="editorial-listing-link">
        <Link
          to={`/projects/${project.slug}`}
          className="editorial-listing-image-link"
          tabIndex={linkTabIndex}
        >
          <LazyImage
            src={project.image}
            alt={project.title}
            aspect="aspect-[4/3]"
            className="editorial-listing-image"
            imgClassName="group-hover:scale-105"
          />
        </Link>
        <div className="editorial-listing-copy">
          <span className="editorial-kicker">{project.category} <span className="mx-1 text-gold">·</span> {project.status}</span>
          <Link to={`/projects/${project.slug}`} tabIndex={linkTabIndex}>
            <h3 className="font-display text-2xl font-semibold text-royal-deep transition-colors hover:text-gold-dark dark:text-cream dark:hover:text-gold sm:text-3xl">
              {project.title}
            </h3>
          </Link>
          <p className="project-carousel-summary mt-2 max-w-2xl text-sm text-charcoal/70 dark:text-cream/70">{project.short}</p>

          <div className="project-carousel-progress mt-4 max-w-xl">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide">
              <span className="text-charcoal/70 dark:text-cream/70">Progress</span>
              <span className="text-gold-dark dark:text-gold">{project.progress}%</span>
            </div>
            <div className="mt-2 h-px bg-royal-deep/15 dark:bg-cream/20">
              <div className="h-full bg-gold" style={{ width: `${project.progress}%` }} />
            </div>
          </div>

          <div className="project-carousel-meta mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-charcoal/70 dark:text-cream/70">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-gold" /> {project.startDate} – {project.endDate}
            </span>
            <span className="font-semibold text-royal dark:text-gold">{project.budget}</span>
          </div>

          <Link to={`/projects/${project.slug}`} className="editorial-link mt-4" tabIndex={linkTabIndex}>
            View Details <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
