/** Короткий список ссылок в футере — без перечисления всех городов МО. */
export type GeoFooterLink =
  | { kind: "route"; slug: string; label: string }
  | { kind: "hash"; slug: string; hash: string; label: string };

export const GEO_FOOTER_LINKS: GeoFooterLink[] = [
  { kind: "route", slug: "moskva", label: "Москва" },
  { kind: "hash", slug: "moskva", hash: "podmoskovye", label: "Подмосковье" },
  { kind: "route", slug: "sankt-peterburg", label: "Санкт-Петербург" },
  { kind: "route", slug: "tula", label: "Тула" },
  { kind: "route", slug: "kaluga", label: "Калуга" },
  { kind: "route", slug: "bryansk", label: "Брянск" },
];