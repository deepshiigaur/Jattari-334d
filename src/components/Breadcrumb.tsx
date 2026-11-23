import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm">
      <Link to="/" className="flex items-center text-cream/70 hover:text-gold transition-colors">
        <Home className="h-4 w-4" />
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronRight className="h-4 w-4 text-gold/60" />
          {item.to ? (
            <Link to={item.to} className="text-cream/70 hover:text-gold transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-gold">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
