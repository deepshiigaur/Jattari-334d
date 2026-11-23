import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: 'gold' | 'maroon' | 'outline' | 'ghost';
  className?: string;
  external?: boolean;
}

export function ButtonLink({ to, children, variant = 'gold', className = '', external }: ButtonLinkProps) {
  const cls =
    variant === 'gold'
      ? 'btn-gold'
      : variant === 'maroon'
      ? 'btn-maroon'
      : variant === 'outline'
      ? 'btn-outline'
      : 'btn-ghost';
  if (external) {
    return (
      <a href={to} className={`${cls} ${className}`} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={`${cls} ${className}`}>
      {children}
    </Link>
  );
}

export function ButtonAction({
  children,
  onClick,
  type = 'button',
  variant = 'gold',
  className = '',
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'gold' | 'maroon' | 'outline';
  className?: string;
}) {
  const cls = variant === 'gold' ? 'btn-gold' : variant === 'maroon' ? 'btn-maroon' : 'btn-outline';
  return (
    <button type={type} onClick={onClick} className={`${cls} ${className}`}>
      {children}
    </button>
  );
}

export function ArrowLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-1.5 font-semibold text-royal dark:text-gold hover:text-gold-dark dark:hover:text-gold-bright transition-colors"
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`mx-auto flex max-w-xs items-center justify-center gap-3 ${className}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/60" />
      <span className="h-2 w-2 rotate-45 bg-gold-gradient" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
  light = false,
  titleId,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  center?: boolean;
  light?: boolean;
  titleId?: string;
}) {
  return (
    <Reveal className={center ? 'text-center' : ''}>
      {eyebrow && (
        <span className={`section-eyebrow ${center ? 'mx-auto' : ''} ${light ? 'text-gold' : ''}`}>
          {eyebrow}
        </span>
      )}
      <h2
        id={titleId}
        className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight ${
          light ? 'text-cream' : 'text-royal-deep dark:text-cream'
        } leading-[1.2] text-balance`}
      >
        {title}
      </h2>
      <GoldDivider className={`mt-4 ${center ? '' : 'ml-0'} ${light ? 'opacity-80' : ''}`} />
      {subtitle && (
        <p
          className={`mt-5 max-w-2xl text-lg leading-[1.7] ${
            center ? 'mx-auto' : ''
          } ${light ? 'text-cream/80' : 'text-charcoal/70 dark:text-cream/70'}`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
