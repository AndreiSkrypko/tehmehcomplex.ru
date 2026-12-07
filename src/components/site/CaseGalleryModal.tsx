import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { CaseGalleryImage } from "@/lib/case-galleries";
import { cn } from "@/lib/utils";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  images: CaseGalleryImage[];
  title: string;
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
};

export function CaseGalleryModal({
  open,
  onOpenChange,
  images,
  title,
  initialIndex = 0,
  onIndexChange,
}: Props) {
  const [index, setIndex] = useState(initialIndex);

  const setSlide = (next: number | ((prev: number) => number)) => {
    setIndex((prev) => {
      const value = typeof next === "function" ? next(prev) : next;
      onIndexChange?.(value);
      return value;
    });
  };
  const count = images.length;

  useEffect(() => {
    if (!open) return;
    setIndex(initialIndex);
    onIndexChange?.(initialIndex);
  }, [open, initialIndex, onIndexChange]);

  useEffect(() => {
    if (!open || count <= 1) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSlide((i) => (i - 1 + count) % count);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSlide((i) => (i + 1) % count);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, count]);

  if (count === 0) return null;

  const current = images[index] ?? images[0];

  const goPrev = () => setSlide((i) => (i - 1 + count) % count);
  const goNext = () => setSlide((i) => (i + 1) % count);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "max-h-[min(94vh,900px)] w-[min(96vw,1100px)] max-w-none gap-0 overflow-hidden border-0 bg-graphite p-0 text-background",
          "sm:rounded-2xl [&>button]:text-background [&>button]:opacity-80 [&>button]:hover:opacity-100",
        )}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">
          Галерея проекта, {index + 1} из {count}
        </DialogDescription>

        <div className="relative flex min-h-[min(70vh,640px)] items-center justify-center bg-black/40 px-14 py-12">
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[min(78vh,720px)] w-auto max-w-full object-contain"
            draggable={false}
          />

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-background/20 bg-background/10 text-background transition-colors hover:bg-background/20"
                aria-label="Предыдущее фото"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-background/20 bg-background/10 text-background transition-colors hover:bg-background/20"
                aria-label="Следующее фото"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-background/10 px-5 py-4">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            {title}
          </p>
          {count > 1 && (
            <p className="text-xs tabular-nums text-background/60">
              {index + 1} / {count}
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}