import { useState } from "react";
import { Expand, Image as ImageIcon } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { SafeImage } from "@/components/ui/safe-image";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import { PUBLIC_GALLERY_MAX_PHOTOS, type GalleryImage } from "@/lib/gallery/gallery-schema";
import { getGalleryTileClass } from "@/lib/gallery/gallery-utils";

export type GalleryProps = {
  images?: GalleryImage[];
  isPreview?: boolean;
};

export function Gallery({ images = [], isPreview = false }: GalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const visibleImages = images.slice(0, PUBLIC_GALLERY_MAX_PHOTOS);

  return (
    <section id={isPreview ? undefined : "gallery"} className={isPreview ? "py-10" : "py-28"}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="section-label mb-6">Inside the Club</div>
            <h2 className="font-display text-5xl sm:text-6xl uppercase leading-[0.95]">
              Step <span className="text-metal">inside.</span>
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            A look at our equipment, training floors and member facilities.
          </p>
        </div>

        {visibleImages.length === 0 ? (
          <div className="glass rounded-xl p-12 text-center border border-border max-w-2xl mx-auto">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-border bg-background/70 text-silver">
              <ImageIcon className="h-6 w-6" />
            </div>
            <h3 className="mt-6 font-display text-2xl sm:text-3xl uppercase tracking-wider text-foreground">
              Gallery Photos Coming Soon
            </h3>
            <p className="mt-3 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              We are updating our club gallery. Drop by Muscle Flex in Dadar West for an in-person
              tour anytime.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[minmax(180px,auto)] gap-3">
            {visibleImages.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className={`relative overflow-hidden rounded-lg group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-silver ${getGalleryTileClass(
                  index,
                  visibleImages.length,
                )}`}
                aria-label={`View ${image.title}`}
              >
                <SafeImage
                  src={image.image_url}
                  alt={image.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-1200 ease-out group-hover:scale-110"
                  fallbackSrc={heroImg}
                />
                <div className="absolute inset-0 bg-linear-to-t from-background/75 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-background/70 border border-border text-silver">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="font-display text-xs tracking-[0.3em] uppercase text-silver">
                    {image.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <GalleryLightbox
        images={visibleImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
