import { GEO_CLUSTERS } from "./geo-clusters";
import type { GeoCityDef, GeoLanding } from "./geo-types";

export function buildGeoLanding(def: GeoCityDef): GeoLanding {
  const cluster = GEO_CLUSTERS[def.cluster];

  const region = def.regionLabel ?? cluster.defaultRegionLabel;

  const title = `Металлообработка на ЧПУ для ${def.cityNameIn} — ТехМехКомплекс`;

  const description = [
    "Контрактное производство в Смоленске: фрезерование, лазерная резка, гибка, токарные и сварочные работы.",
    `Доставка в ${def.cityNameTo}.`,
    "Расчёт по чертежу бесплатно.",
  ].join(" ");

  const h1 =
    def.slug === "moskva"
      ? "Металлообработка для заказчиков из Москвы"
      : `Металлообработка для ${def.cityNameIn}`;

  const leadBase = `Производство в Смоленске. Принимаем чертежи от компаний из ${def.cityNameIn}, изготавливаем на ЧПУ и организуем доставку в ${def.cityNameTo}.`;
  const lead = def.leadExtra ? `${leadBase} ${def.leadExtra}` : leadBase;

  return {
    slug: def.slug,
    cluster: def.cluster,
    cityName: def.cityName,
    cityNameIn: def.cityNameIn,
    cityNameTo: def.cityNameTo,
    cityNameLoc: def.cityNameLoc,
    region,
    title,
    description,
    h1,
    lead,
    deliveryLead: cluster.buildDeliveryLead(def),
    bullets: [...cluster.bullets],
    serviceLinks: [...cluster.serviceLinks],
    faq: cluster.buildFaq(def),
  };
}