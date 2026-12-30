import {
  GALLERY_ALLOWED_EXTENSIONS,
  GALLERY_ALLOWED_MIME_TYPES,
  GALLERY_MAX_FILE_SIZE_BYTES,
  type GalleryImage,
} from "./gallery-schema";

export function isAllowedGalleryMimeType(mimeType: string): boolean {
  const normalized = mimeType.trim().toLowerCase();
  return (GALLERY_ALLOWED_MIME_TYPES as readonly string[]).includes(normalized);
}

export function isAllowedGalleryFileName(fileName: string): boolean {
  const lower = fileName.trim().toLowerCase();
  return GALLERY_ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

export function validateGalleryFile(file: File): { valid: true } | { valid: false; error: string } {
  const mimeValid = file.type ? isAllowedGalleryMimeType(file.type) : false;
  const extValid = isAllowedGalleryFileName(file.name);

  if (!mimeValid && !extValid) {
    return {
      valid: false,
      error: "Unsupported file format. Please upload JPG, JPEG, PNG, or WebP images.",
    };
  }

  if (file.size <= 0) {
    return { valid: false, error: "Selected image file is empty." };
  }

  return { valid: true };
}

export function formatTitleFromFilename(fileName: string): string {
  const withoutExt = fileName.replace(/\.[^/.]+$/, "");
  const cleaned = withoutExt.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
  if (!cleaned) return "Club Gallery Photo";
  return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase()).slice(0, 120);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Compresses large or oversized (> 1.5 MB or > 5 MB) browser images via offscreen canvas
 * while preserving aspect ratio. Rejects files that still exceed the 5 MB limit.
 */
export async function prepareGalleryImageForUpload(
  file: File,
): Promise<{ ok: true; file: File; compressed: boolean } | { ok: false; error: string }> {
  const basicValidation = validateGalleryFile(file);
  if (!basicValidation.valid) {
    return { ok: false, error: basicValidation.error };
  }

  // If already reasonably sized (<= 1.5 MB), keep original quality untouched
  const COMPRESS_THRESHOLD_BYTES = 1.5 * 1024 * 1024;
  if (file.size <= COMPRESS_THRESHOLD_BYTES) {
    return { ok: true, file, compressed: false };
  }

  if (typeof window === "undefined" || typeof document === "undefined") {
    if (file.size > GALLERY_MAX_FILE_SIZE_BYTES) {
      return { ok: false, error: "Image exceeds the 5 MB maximum upload size." };
    }
    return { ok: true, file, compressed: false };
  }

  try {
    const imageUrl = URL.createObjectURL(file);
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not decode image."));
      el.src = imageUrl;
    }).finally(() => {
      URL.revokeObjectURL(imageUrl);
    });

    const maxDimension = 1920;
    let targetWidth = img.naturalWidth || img.width;
    let targetHeight = img.naturalHeight || img.height;

    if (targetWidth > maxDimension || targetHeight > maxDimension) {
      const scale = Math.min(maxDimension / targetWidth, maxDimension / targetHeight);
      targetWidth = Math.max(1, Math.round(targetWidth * scale));
      targetHeight = Math.max(1, Math.round(targetHeight * scale));
    }

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      if (file.size > GALLERY_MAX_FILE_SIZE_BYTES) {
        return { ok: false, error: "Image exceeds the 5 MB maximum upload size." };
      }
      return { ok: true, file, compressed: false };
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const preferWebP = file.type === "image/png" || file.type === "image/webp";
    const outputMime = preferWebP ? "image/webp" : "image/jpeg";
    const outputExt = preferWebP ? ".webp" : ".jpg";

    for (const quality of [0.85, 0.75, 0.62]) {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((result) => resolve(result), outputMime, quality),
      );
      if (blob && blob.size <= GALLERY_MAX_FILE_SIZE_BYTES) {
        if (file.size <= GALLERY_MAX_FILE_SIZE_BYTES && blob.size >= file.size) {
          return { ok: true, file, compressed: false };
        }
        const baseName = file.name.replace(/\.[^/.]+$/, "") || "gallery-image";
        const compressedFile = new File([blob], `${baseName}${outputExt}`, {
          type: outputMime,
          lastModified: Date.now(),
        });
        return { ok: true, file: compressedFile, compressed: true };
      }
    }

    if (file.size <= GALLERY_MAX_FILE_SIZE_BYTES) {
      return { ok: true, file, compressed: false };
    }

    return {
      ok: false,
      error: "Image exceeds 5 MB even after compression. Please choose a smaller file.",
    };
  } catch {
    if (file.size > GALLERY_MAX_FILE_SIZE_BYTES) {
      return { ok: false, error: "Image exceeds the 5 MB maximum upload size." };
    }
    return { ok: true, file, compressed: false };
  }
}

export function sortGalleryImages<T extends Pick<GalleryImage, "display_order" | "created_at">>(
  images: T[],
): T[] {
  return [...images].sort((a, b) => {
    if (a.display_order !== b.display_order) {
      return a.display_order - b.display_order;
    }
    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
  });
}

/**
 * Computes consistent bento grid classes matching Muscle Flex's established Gallery layout
 * regardless of image order or how many images are published.
 */
export function getGalleryTileClass(index: number, total: number): string {
  if (total <= 1) {
    return "col-span-2 md:col-span-4 aspect-[16/9] max-h-[540px]";
  }
  if (total === 2) {
    return "aspect-square md:col-span-2";
  }
  if (total === 3) {
    if (index === 0) return "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto";
    return "md:col-span-2 aspect-[2/1]";
  }

  // Established 4-column bento grid for 4+ images (matches original 7-tile layout)
  if (index === 0) {
    return "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto";
  }
  if (index === 3) {
    return "aspect-square md:col-span-2";
  }
  return "aspect-square";
}

/**
 * Moves selected items together up/down/top/bottom while preserving their relative order.
 */
export function reorderSelectedImages(
  images: GalleryImage[],
  selectedIds: Set<string>,
  direction: "top" | "up" | "down" | "bottom",
): GalleryImage[] {
  if (selectedIds.size === 0 || images.length <= 1) return images;

  if (direction === "top") {
    const selected = images.filter((img) => selectedIds.has(img.id));
    const unselected = images.filter((img) => !selectedIds.has(img.id));
    return [...selected, ...unselected];
  }

  if (direction === "bottom") {
    const selected = images.filter((img) => selectedIds.has(img.id));
    const unselected = images.filter((img) => !selectedIds.has(img.id));
    return [...unselected, ...selected];
  }

  const next = [...images];
  if (direction === "up") {
    for (let i = 1; i < next.length; i += 1) {
      if (selectedIds.has(next[i].id) && !selectedIds.has(next[i - 1].id)) {
        const temp = next[i - 1];
        next[i - 1] = next[i];
        next[i] = temp;
      }
    }
    return next;
  }

  for (let i = next.length - 2; i >= 0; i -= 1) {
    if (selectedIds.has(next[i].id) && !selectedIds.has(next[i + 1].id)) {
      const temp = next[i + 1];
      next[i + 1] = next[i];
      next[i] = temp;
    }
  }
  return next;
}
