import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";

import { CaseStudyDetail } from "@/components/site/CaseStudyDetail";
import { ContactPhones } from "@/components/site/ContactPhones";
import { Header } from "@/components/site/Header";
import { Logo } from "@/components/site/Logo";
import { RequestModal } from "@/components/site/RequestModal";
import { getCaseStudyById } from "@/lib/cases";
import { absoluteUrl } from "@/lib/seo";
import { SITE_LEGAL_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/cases/$caseId")({
  loader: ({ params }) => {
    const study = getCaseStudyById(params.caseId);
    if (!study) throw notFound();
    return study;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const title = `${loaderData.title} — кейс | ${SITE_NAME}`;
    const description = `${loaderData.task} ${loaderData.solution}`.slice(0, 160);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: absoluteUrl(loaderData.img) },
        { property: "og:url", content: `${SITE_URL}/cases/${loaderData.id}` },
      ],
      links: [{ rel: "canonical", href: `/cases/${loaderData.id}` }],
    };
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const study = Route.useLoaderData();
  const [modal, setModal] = useState(false);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header onRequest={() => setModal(true)} forceSolid />
      <CaseStudyDetail study={study} onRequest={() => setModal(true)} />

      <footer className="bg-graphite py-14 text-background/70">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap items-start justify-between gap-10">
            <div className="max-w-xs">
              <Logo invert />
              <p className="mt-5 text-sm leading-relaxed">
                {SITE_NAME} — металлообработка на ЧПУ в Смоленске. Поставки по России.
              </p>
            </div>

            <nav className="flex flex-col gap-3 text-sm uppercase tracking-wider">
              <Link to="/cases" className="text-brand">
                Кейсы
              </Link>
              <a href="/#products" className="transition-colors hover:text-brand">
                Продукция
              </a>
              <a href="/#production" className="transition-colors hover:text-brand">
                Производство
              </a>
              <a href="/#contacts" className="transition-colors hover:text-brand">
                Контакты
              </a>
            </nav>

            <div className="text-sm">
              <ContactPhones variant="footer" />
            </div>
          </div>

          <div className="mt-12 border-t border-background/15 pt-6 text-xs">
            © {new Date().getFullYear()} {SITE_LEGAL_NAME}. Все права защищены.
          </div>
        </div>
      </footer>

      <RequestModal open={modal} onClose={() => setModal(false)} />
    </div>
  );
}