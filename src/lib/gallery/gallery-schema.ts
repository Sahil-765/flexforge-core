import { z } from "zod";

export const GALLERY_BUCKET_NAME = "muscle-flex-gallery";
export const PUBLIC_GALLERY_MAX_PHOTOS = 8;
export const GALLERY_MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const GALLERY_ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
] as const;

export const GALLERY_ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"] as const;

export type GalleryImage = {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  storage_path: string;
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
};

export const galleryImageUpdateSchema = z.object({
  id: z.string().uuid("Invalid gallery image ID."),
  title: z
    .string()
    .trim()
    .min(2, "Image title must be at least 2 characters.")
    .max(120, "Image title must be 120 characters or fewer."),
  description: z
    .string()
    .trim()
    .max(500, "Description must be 500 characters or fewer.")
    .optional()
    .nullable()
    .transform((val) => (val && val.length > 0 ? val : null)),
  is_published: z.boolean(),
});

export const galleryImageIdSchema = z.object({
  id: z.string().uuid("Invalid gallery image ID."),
});

export const galleryToggleVisibilitySchema = z.object({
  id: z.string().uuid("Invalid gallery image ID."),
  is_published: z.boolean(),
});

export const galleryReorderSchema = z.object({
  orderedIds: z.array(z.string().uuid("Invalid gallery image ID.")).min(1),
});

export const galleryBulkVisibilitySchema = z.object({
  ids: z.array(z.string().uuid("Invalid gallery image ID.")).min(1, "Select at least one image."),
  is_published: z.boolean(),
});

export const galleryBulkDeleteSchema = z.object({
  ids: z.array(z.string().uuid("Invalid gallery image ID.")).min(1, "Select at least one image."),
});
