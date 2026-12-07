import { GEO_CITY_DEFS } from "./geo/geo-cities";

/** Список slug для prerender и sitemap — без сборки лендингов (совместимо с vite.config). */
export const GEO_SLUGS = GEO_CITY_DEFS.map((c) => c.slug);
