import { Link } from "@tanstack/react-router";

import { CaseStudyGallery } from "@/components/site/CaseStudyGallery";
import type { CaseStudy } from "@/lib/cases";

type Props = {
  study: CaseStudy;
  onRequest: () => void;
};

export function CaseStudyDetail({ study, onRequest }: Props) {
  const gallery = study.gallery ?? [];

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-steel/70 via-graphite to-graphite pt-24 text-background lg:pt-28">
        <img
          src={study.img}
          alt=""
          width={1280}
          height={720}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite/95 via-graphite/85 to-graphite/55" />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 lg:px-8 lg:pb-16">
          <nav
            aria-label="Хлебные крошки"
            className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-background/50"
          >
            <Link to="/" className="transition-colors hover:text-brand">
              Главная
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/cases" className="transition-colors hover:text-brand">
              Кейсы
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-background/85">{study.title}</span>
          </nav>

          <p className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.28em] text-brand">
            {study.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold uppercase leading-[1.06] lg:text-5xl">
            {study.title}
          </h1>
          <p className="mt-4 text-sm uppercase tracking-wider text-background/70">
            {study.place} · {study.kind}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <dl className="space-y-6 text-sm lg:text-base">
              <div>
                <dt className="font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Задача
                </dt>
                <dd className="mt-2 leading-relaxed text-foreground">{study.task}</dd>
              </div>
              <div>
                <dt className="font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Решение
                </dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">{study.solution}</dd>
              </div>
              {study.result ? (
                <div>
                  <dt className="font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Результат
                  </dt>
                  <dd className="mt-2 leading-relaxed text-muted-foreground">{study.result}</dd>
                </div>
              ) : null}
            </dl>

            <button
              type="button"
              onClick={onRequest}
              className="mt-8 rounded-full bg-brand px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.14em] text-brand-foreground transition-transform hover:-translate-y-0.5"
            >
              Обсудить похожий заказ
            </button>
          </div>

          {gallery.length > 0 && <CaseStudyGallery images={gallery} title={study.title} />}
        </div>
      </section>
    </main>
  );
}