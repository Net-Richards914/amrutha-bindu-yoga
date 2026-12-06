import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs tracking-wide text-[#856B52]">
        <li>
          <Link to="/" className="transition-colors hover:text-[#234B3A]">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-[#A7B99C]" aria-hidden="true" />
            {item.to && idx < items.length - 1 ? (
              <Link to={item.to} className="transition-colors hover:text-[#234B3A]">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-[#234B3A]" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
