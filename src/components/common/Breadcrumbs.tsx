import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  light?: boolean;
}

export default function Breadcrumbs({ items, light = true }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] ${
          light ? "text-cyan-200/90" : "text-slate-500"
        }`}
      >
        <li>
          <Link
            to="/"
            className={`transition-colors ${
              light ? "hover:text-white" : "hover:text-cyan-700"
            }`}
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            {item.path && idx < items.length - 1 ? (
              <Link
                to={item.path}
                className={`transition-colors ${
                  light ? "hover:text-white" : "hover:text-cyan-700"
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span className={light ? "text-cyan-300" : "text-cyan-800"}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
