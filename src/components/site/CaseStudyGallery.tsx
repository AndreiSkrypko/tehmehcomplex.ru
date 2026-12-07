import { useState } from "react";

import { CaseGalleryModal } from "@/components/site/CaseGalleryModal";
import type { CaseGalleryImage } from "@/lib/case-galleries";

type Props = {
  images: CaseGalleryImage[];
  title: string;
};

export function CaseStudyGallery({ images, title }: Props) {
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (images.length === 0) return null;

  const current = images[active] ?? images[0];

  return (
    <div className="mt-10">
      <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-lime-deep">
        Фото проекта
      </p>
      <button
        type="button"
        onClick={() => setLightboxOpen(true)}
        className="mt-4 block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-secondary text-left"
      >
        <img
          src={current.src}
          alt={current.alt}
          width={1200}
          height={900}
          className="aspect-[4/3] w-full object-cover lg:aspect-[16/10]"
        />
      </button>
      <p className="mt-2 text-xs text-muted-foreground">Нажмите на фото, чтобы открыть на весь экран</p>

      {images.length > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => {
                  setActive(index);
                  setLightboxOpen(true);
                }}
                className={`block shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                  index === active ? "border-brand" : "border-border hover:border-ink/40"
                }`}
                aria-label={`${title}, миниатюра ${index + 1}`}
                aria-current={index === active ? "true" : undefined}
              >
                <img
                  src={image.src}
                  alt=""
                  width={120}
                  height={90}
                  className="h-16 w-24 object-cover lg:h-20 lg:w-28"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <CaseGalleryModal
        open={lightboxOpen}
        onOpenChange={setLightboxOpen}
        images={images}
        title={title}
        initialIndex={active}
        onIndexChange={setActive}
      />
    </div>
  );
}