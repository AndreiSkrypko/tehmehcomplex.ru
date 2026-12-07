import { buildGeoLanding } from "./geo/geo-build";
import { GEO_CITY_DEFS } from "./geo/geo-cities";
import type { GeoClusterId } from "./geo/geo-types";

export type { GeoCityDef, GeoClusterId, GeoFaq, GeoLanding } from "./geo/geo-types";

export const GEO_LANDINGS = GEO_CITY_DEFS.map(buildGeoLanding);

export function getGeoBySlug(slug: string) {
  return GEO_LANDINGS.find((g) => g.slug === slug);
}

export const GEO_SLUGS = GEO_LANDINGS.map((g) => g.slug);

export function getGeoLandingsByCluster(cluster: GeoClusterId) {
  return GEO_LANDINGS.filter((g) => g.cluster === cluster);
}

export function getGeoSiblingCities(slug: string) {
  const current = getGeoBySlug(slug);
  if (!current) return [];
  return GEO_LANDINGS.filter((g) => g.cluster === current.cluster && g.slug !== slug);
}