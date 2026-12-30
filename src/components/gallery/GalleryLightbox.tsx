import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/lib/gallery/gallery-schema";
import { SafeImage } from "@/components/ui/safe-image";
import heroImg from "@/assets/hero.jpg";

export type GalleryLightboxProps = {
  images: GalleryImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
};

export function GalleryLightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;
  const currentImage = isOpen ? images[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && images.length > 1) {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      } else if (event.key === "ArrowRight" && images.length > 1) {
        onChangeIndex((activeIndex + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  if (!isOpen || !currentImage || activeIndex === null) {
    return null;
  }

  const goPrev = () => {
    onChangeIndex((activeIndex - 1 + images.length) % images.length);
  };

  const goNext = () => {
    onChangeIndex((activeIndex + 1) % images.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentImage.title}
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8 animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="w-full max-w-6xl flex items-center justify-between gap-4 mb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="font-display text-xs tracking-[0.25em] uppercase text-silver">
          {activeIndex + 1} / {images.length}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="grid h-10 w-10 place-items-center rounded-full border border-border bg-background/70 text-foreground hover:border-silver transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Image Viewport */}
      <div
        className="relative w-full max-w-6xl flex-1 flex items-center justify-center min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-1 sm:left-3 z-20 grid h-11 w-11 place-items-center rounded-full border border-border bg-background/80 text-foreground hover:border-silver hover:bg-background transition-all"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <SafeImage
          src={currentImage.image_url}
          fallbackSrc={heroImg}
          alt={currentImage.title}
          className="max-h-[75vh] max-w-full w-auto h-auto object-contain rounded-lg shadow-2xl select-none"
        />

        {images.length > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-1 sm:right-3 z-20 grid h-11 w-11 place-items-center rounded-full border border-border bg-background/80 text-foreground hover:border-silver hover:bg-background transition-all"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Caption */}
      <div
        className="w-full max-w-3xl text-center mt-4 space-y-1"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wider text-foreground">
          {currentImage.title}
        </h3>
        {currentImage.description ? (
          <p className="text-sm text-muted-foreground leading-relaxed">
            {currentImage.description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
