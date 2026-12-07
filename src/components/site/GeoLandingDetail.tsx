import { Link } from "@tanstack/react-router";

import { getGeoSiblingCities, type GeoLanding } from "@/lib/geo-landings";

type Props = {
  geo: GeoLanding;
  onRequest: () => void;
};

export function GeoLandingDetail({ geo, onRequest }: Props) {
  const siblings = getGeoSiblingCities(geo.slug);
  const isMoscowMo = geo.cluster === "moscow-mo";
  const isMoscowHub = geo.slug === "moskva";
  const moSuburbs = isMoscowHub
    ? [...siblings].sort((a, b) => a.cityName.localeCompare(b.cityName, "ru"))
    : [];
  const showCompactSiblings = siblings.length > 0 && !isMoscowMo;

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-steel/70 via-graphite to-graphite pt-24 pb-14 text-background lg:pt-28 lg:pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(236,233,44,0.12),transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <nav
            aria-label="Хлебные крошки"
            className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-background/50"
          >
            <Link to="/" className="transition-colors hover:text-brand">
              Главная
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-background/80">{geo.cityName}</span>
          </nav>

          <div className="mt-8 max-w-3xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-brand">
              География поставок
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold uppercase leading-[1.05] lg:text-5xl">
              {geo.h1}
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-background/80 lg:text-base">{geo.lead}</p>
            <p className="mt-4 text-sm text-background/65">{geo.deliveryLead}</p>
            <button
              type="button"
              onClick={onRequest}
              className="mt-8 rounded-full bg-brand px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.14em] text-brand-foreground transition-transform hover:-translate-y-0.5"
            >
              Запросить расчёт
            </button>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-foreground">
                Что получают заказчики из {geo.cityNameIn}
              </h2>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {geo.bullets.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              {geo.region ? (
                <p className="mt-6 text-sm text-muted-foreground">
                  Регион обслуживания: <span className="text-foreground">{geo.region}</span>
                </p>
              ) : null}
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-foreground">
                Услуги на площадке
              </h2>
              <ul className="mt-6 flex flex-col gap-3">
                {geo.serviceLinks.map((link) => (
                  <li key={link.slug}>
                    <Link
                      to="/production/$slug"
                      params={{ slug: link.slug }}
                      className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-brand"
                    >
                      {link.label}
                      <span aria-hidden className="text-brand">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
                Производство расположено в Смоленске — мы не выдаём себя за локальный цех в{" "}
                {geo.cityNameLoc}. Зато даём предсказуемое качество ЧПУ и прозрачные сроки с логистикой.
              </p>
              {isMoscowMo && !isMoscowHub ? (
                <p className="mt-6 text-sm">
                  <Link
                    to="/geo/$slug"
                    params={{ slug: "moskva" }}
                    hash="podmoskovye"
                    className="font-medium text-foreground underline-offset-4 hover:text-brand hover:underline"
                  >
                    Все города Подмосковья
                  </Link>
                </p>
              ) : null}
              {showCompactSiblings ? (
                <div className="mt-8 border-t border-border pt-6">
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Другие города в зоне поставок
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {siblings.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to="/geo/$slug"
                          params={{ slug: item.slug }}
                          className="text-foreground transition-colors hover:text-brand"
                        >
                          {item.cityName}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {moSuburbs.length > 0 ? (
        <section id="podmoskovye" className="scroll-mt-24 border-t border-border bg-secondary/30 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-foreground">
              Города Московской области
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Отдельные страницы с тем же производством в Смоленске и доставкой в ваш город — для SEO и
              удобства логистики.
            </p>
            <ul className="mt-8 grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {moSuburbs.map((item) => (
                <li key={item.slug}>
                  <Link
                    to="/geo/$slug"
                    params={{ slug: item.slug }}
                    className="block rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground transition-colors hover:border-brand hover:text-brand"
                  >
                    {item.cityName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {geo.faq.length > 0 ? (
        <section className="border-t border-border bg-secondary/40 py-16">
          <div className="mx-auto max-w-3xl px-5 lg:px-8">
            <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-foreground">
              Вопросы по заказам из {geo.cityNameIn}
            </h2>
            <dl className="mt-8 space-y-8">
              {geo.faq.map((item) => (
                <div key={item.question}>
                  <dt className="font-medium text-foreground">{item.question}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}
    </main>
  );
}