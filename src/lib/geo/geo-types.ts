export type GeoFaq = { question: string; answer: string };

export type GeoClusterId = "moscow-mo" | "northwest" | "central";

/** Минимум полей на город — остальное собирает buildGeoLanding. */
export type GeoCityDef = {
  slug: string;
  cityName: string;
  /** Родительный: «из Москвы», «для Подольска». */
  cityNameIn: string;
  /** Винительный: «доставка в Москву», «в Подольск». */
  cityNameTo: string;
  /** Предложный: «цех в Москве», «в Подольске». */
  cityNameLoc: string;
  cluster: GeoClusterId;
  /** Переопределение региона в блоке «Регион обслуживания». */
  regionLabel?: string;
  /** Доп. предложение в lead для уникальности SEO (1 фраза). */
  leadExtra?: string;
};

export type GeoLanding = {
  slug: string;
  cluster: GeoClusterId;
  cityName: string;
  cityNameIn: string;
  cityNameTo: string;
  cityNameLoc: string;
  region?: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  deliveryLead: string;
  bullets: string[];
  serviceLinks: { slug: string; label: string }[];
  faq: GeoFaq[];
};