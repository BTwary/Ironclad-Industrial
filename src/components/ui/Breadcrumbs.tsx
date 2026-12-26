import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface Crumb {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
  tone?: 'light' | 'dark';
}

export default function Breadcrumbs({
  items,
  tone = 'light',
}: BreadcrumbsProps) {
  const base = tone === 'dark' ? 'text-slate-400' : 'text-slate-500';
  const current = tone === 'dark' ? 'text-slate-100' : 'text-slate-700';

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${base}`}
      >
        {items.map((item, index) => (
          <li
            key={`${item.label}-${index}`}
            className="flex items-center gap-1.5"
          >
            {item.to ? (
              <Link to={item.to} className="hover:text-safety">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={current}>
                {item.label}
              </span>
            )}
            {index < items.length - 1 && (
              <ChevronRight size={13} aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}