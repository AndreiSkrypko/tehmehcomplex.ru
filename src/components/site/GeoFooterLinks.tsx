import { Link } from "@tanstack/react-router";

import { GEO_FOOTER_LINKS } from "@/lib/geo/geo-footer";

type Props = {
  className?: string;
};

export function GeoFooterLinks({ className }: Props) {
  return (
    <nav className={className} aria-label="География поставок">
      <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-background/50">
        Регионы
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {GEO_FOOTER_LINKS.map((item) => (
          <li key={`${item.slug}-${item.kind === "hash" ? item.hash : "page"}`}>
            {item.kind === "route" ? (
              <Link
                to="/geo/$slug"
                params={{ slug: item.slug }}
                className="transition-colors hover:text-brand"
              >
                {item.label}
              </Link>
            ) : (
              <Link
                to="/geo/$slug"
                params={{ slug: item.slug }}
                hash={item.hash}
                className="transition-colors hover:text-brand"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}