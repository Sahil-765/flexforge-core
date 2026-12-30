import crypto from "crypto";
import path from "path";
import type { SupabaseClient } from "@supabase/supabase-js";
import { verifyAdminSession } from "../admin-auth";
import { getSupabaseServiceClient } from "../supabase-server";
import {
  GALLERY_BUCKET_NAME,
  GALLERY_MAX_FILE_SIZE_BYTES,
  PUBLIC_GALLERY_MAX_PHOTOS,
  galleryBulkDeleteSchema,
  galleryBulkVisibilitySchema,
  galleryImageIdSchema,
  galleryImageUpdateSchema,
  galleryReorderSchema,
  galleryToggleVisibilitySchema,
  type GalleryImage,
} from "./gallery-schema";
import {
  formatTitleFromFilename,
  isAllowedGalleryFileName,
  isAllowedGalleryMimeType,
  sortGalleryImages,
} from "./gallery-utils";

export const DEFAULT_CLUB_GALLERY_ITEMS = [
  { fileName: "equipment.png", title: "Strength training equipment", mimeType: "image/png" },
  { fileName: "cardio-room.png", title: "Cardio training room", mimeType: "image/png" },
  { fileName: "gallery-barbell.jpg", title: "Chalked grip on barbell", mimeType: "image/jpeg" },
  { fileName: "gallery-dumbbells.jpg", title: "Dumbbell rack", mimeType: "image/jpeg" },
  { fileName: "gallery-ropes.jpg", title: "Battle rope training", mimeType: "image/jpeg" },
  { fileName: "changing-room.png", title: "Changing room area", mimeType: "image/png" },
  { fileName: "washroom.png", title: "SAUNA ROOM", mimeType: "image/png" },
] as const;

function normalizeGalleryRow(row: Record<string, unknown>): GalleryImage {
  return {
    id: String(row.id),
    title: String(row.title),
    description:
      typeof row.description === "string" && row.description.trim().length > 0
        ? row.description
        : null,
    image_url: String(row.image_url),
    storage_path: String(row.storage_path),
    is_published: Boolean(row.is_published),
    display_order: Number(row.display_order ?? 0),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

function isMissingGalleryTableError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  return (
    error.code === "42P01" ||
    error.code === "PGRST205" ||
    (error.message?.includes("public.gallery_images") ?? false)
  );
}

export async function ensureGalleryBucketExists(supabase: SupabaseClient): Promise<void> {
  const { data: existing, error: getError } = await supabase.storage.getBucket(GALLERY_BUCKET_NAME);
  if (existing && !getError) return;

  const { error: createError } = await supabase.storage.createBucket(GALLERY_BUCKET_NAME, {
    public: true,
    fileSizeLimit: GALLERY_MAX_FILE_SIZE_BYTES,
    allowedMimeTypes: ["image/jpeg", "image/png", "image/webp"],
  });

  if (createError && !createError.message.toLowerCase().includes("already exists")) {
    throw new Error(`Failed to initialize storage bucket: ${createError.message}`);
  }
}

function resolveMimeAndExt(file: File): { mimeType: string; ext: string } | null {
  const lowerName = file.name.trim().toLowerCase();
  const mime = file.type.trim().toLowerCase();

  if (mime === "image/png" || lowerName.endsWith(".png")) {
    return { mimeType: "image/png", ext: ".png" };
  }
  if (mime === "image/webp" || lowerName.endsWith(".webp")) {
    return { mimeType: "image/webp", ext: ".webp" };
  }
  if (
    mime === "image/jpeg" ||
    mime === "image/jpg" ||
    lowerName.endsWith(".jpg") ||
    lowerName.endsWith(".jpeg")
  ) {
    return { mimeType: "image/jpeg", ext: ".jpg" };
  }
  return null;
}

export async function queryPublishedGalleryImages(): Promise<GalleryImage[]> {
  try {
    const supabase = getSupabaseServiceClient();
    const { data, error } = await supabase
      .from("gallery_images")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: true })
      .limit(PUBLIC_GALLERY_MAX_PHOTOS);

    if (error) {
      if (isMissingGalleryTableError(error)) {
        console.warn("gallery_images table not created yet; returning empty gallery.");
        return [];
      }
      console.error("Failed to fetch published gallery images", error);
      return [];
    }

    return sortGalleryImages(
      (data ?? []).map((row) => normalizeGalleryRow(row as Record<string, unknown>)),
    ).slice(0, PUBLIC_GALLERY_MAX_PHOTOS);
  } catch (error) {
    console.error("Unexpected error fetching published gallery images", error);
    return [];
  }
}

export async function queryAllGalleryImagesAdmin(
  request: Request,
): Promise<{ ok: true; images: GalleryImage[] } | { ok: false; status: number; error: string }> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  try {
    const supabase = getSupabaseServiceClient();
    const { data, error } = await supabase
      .from("gallery_images")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Failed to fetch admin gallery images", error);
      return { ok: false, status: 500, error: "Failed to load gallery images from database." };
    }

    return {
      ok: true,
      images: sortGalleryImages(
        (data ?? []).map((row) => normalizeGalleryRow(row as Record<string, unknown>)),
      ),
    };
  } catch (error) {
    console.error("Unexpected error loading admin gallery images", error);
    return { ok: false, status: 500, error: "Unexpected error loading gallery images." };
  }
}

export async function uploadGalleryImageAdmin(
  request: Request,
  formData: FormData,
): Promise<
  | { ok: true; image: GalleryImage; autoHiddenDueToLimit?: boolean }
  | { ok: false; status: number; error: string }
> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return { ok: false, status: 400, error: "No image file provided." };
  }

  if (file.size <= 0) {
    return { ok: false, status: 400, error: "Uploaded file is empty." };
  }

  if (file.size > GALLERY_MAX_FILE_SIZE_BYTES) {
    return { ok: false, status: 400, error: "Image exceeds the 5 MB maximum upload limit." };
  }

  const mimeOk = file.type ? isAllowedGalleryMimeType(file.type) : false;
  const extOk = isAllowedGalleryFileName(file.name);
  const resolved = resolveMimeAndExt(file);
  if ((!mimeOk && !extOk) || !resolved) {
    return {
      ok: false,
      status: 400,
      error: "Unsupported image format. Allowed formats: JPG, JPEG, PNG, WebP.",
    };
  }

  const rawTitle = formData.get("title");
  const title =
    typeof rawTitle === "string" && rawTitle.trim().length >= 2
      ? rawTitle.trim().slice(0, 120)
      : formatTitleFromFilename(file.name);

  const rawDescription = formData.get("description");
  const description =
    typeof rawDescription === "string" && rawDescription.trim().length > 0
      ? rawDescription.trim().slice(0, 500)
      : null;

  const rawPublished = formData.get("is_published");
  const requestedPublished = rawPublished === null ? false : String(rawPublished) === "true";

  const supabase = getSupabaseServiceClient();
  let uploadedStoragePath: string | null = null;

  try {
    await ensureGalleryBucketExists(supabase);

    let effectivePublished = requestedPublished;
    let autoHiddenDueToLimit = false;
    if (requestedPublished) {
      const { count: publishedCount, error: countError } = await supabase
        .from("gallery_images")
        .select("id", { count: "exact", head: true })
        .eq("is_published", true);

      if (!countError && (publishedCount ?? 0) >= PUBLIC_GALLERY_MAX_PHOTOS) {
        effectivePublished = false;
        autoHiddenDueToLimit = true;
      }
    }

    const storagePath = `gallery/${Date.now()}-${crypto.randomUUID()}${resolved.ext}`;
    const fileBuffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from(GALLERY_BUCKET_NAME)
      .upload(storagePath, fileBuffer, {
        contentType: resolved.mimeType,
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      console.error("Storage upload failed", uploadError);
      return { ok: false, status: 500, error: `Upload failed: ${uploadError.message}` };
    }

    uploadedStoragePath = storagePath;

    const { data: publicUrlData } = supabase.storage
      .from(GALLERY_BUCKET_NAME)
      .getPublicUrl(storagePath);

    const { data: maxRows, error: maxError } = await supabase
      .from("gallery_images")
      .select("display_order")
      .order("display_order", { ascending: false })
      .limit(1);

    if (maxError) {
      throw new Error(maxError.message);
    }

    const nextDisplayOrder =
      maxRows && maxRows.length > 0 ? Number(maxRows[0].display_order ?? 0) + 1 : 0;

    const nowIso = new Date().toISOString();
    const { data: inserted, error: insertError } = await supabase
      .from("gallery_images")
      .insert({
        title,
        description,
        image_url: publicUrlData.publicUrl,
        storage_path: storagePath,
        is_published: effectivePublished,
        display_order: nextDisplayOrder,
        created_at: nowIso,
        updated_at: nowIso,
      })
      .select("*")
      .single();

    if (insertError || !inserted) {
      throw new Error(insertError?.message || "Failed to save image metadata.");
    }

    return {
      ok: true,
      image: normalizeGalleryRow(inserted as Record<string, unknown>),
      autoHiddenDueToLimit,
    };
  } catch (error) {
    if (uploadedStoragePath) {
      await supabase.storage
        .from(GALLERY_BUCKET_NAME)
        .remove([uploadedStoragePath])
        .catch((cleanupErr) =>
          console.error("Failed to cleanup orphaned storage object", cleanupErr),
        );
    }

    console.error("Gallery upload error", error);
    return {
      ok: false,
      status: 500,
      error: error instanceof Error ? error.message : "Failed to upload gallery image.",
    };
  }
}

export async function replaceGalleryImageAdmin(
  request: Request,
  formData: FormData,
): Promise<{ ok: true; image: GalleryImage } | { ok: false; status: number; error: string }> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  const rawId = formData.get("id");
  const parsedId = galleryImageIdSchema.safeParse({ id: rawId });
  if (!parsedId.success) {
    return { ok: false, status: 400, error: "Invalid gallery image ID." };
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return { ok: false, status: 400, error: "No replacement image file provided." };
  }

  if (file.size <= 0) {
    return { ok: false, status: 400, error: "Replacement file is empty." };
  }

  if (file.size > GALLERY_MAX_FILE_SIZE_BYTES) {
    return { ok: false, status: 400, error: "Image exceeds the 5 MB maximum upload limit." };
  }

  const resolved = resolveMimeAndExt(file);
  if (!resolved) {
    return {
      ok: false,
      status: 400,
      error: "Unsupported image format. Allowed formats: JPG, JPEG, PNG, WebP.",
    };
  }

  const supabase = getSupabaseServiceClient();
  let newStoragePath: string | null = null;

  try {
    const { data: existing, error: fetchError } = await supabase
      .from("gallery_images")
      .select("*")
      .eq("id", parsedId.data.id)
      .maybeSingle();

    if (fetchError) {
      return { ok: false, status: 500, error: "Failed to look up existing gallery image." };
    }
    if (!existing) {
      return { ok: false, status: 404, error: "Gallery image not found." };
    }

    await ensureGalleryBucketExists(supabase);

    newStoragePath = `gallery/${Date.now()}-${crypto.randomUUID()}${resolved.ext}`;
    const fileBuffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from(GALLERY_BUCKET_NAME)
      .upload(newStoragePath, fileBuffer, {
        contentType: resolved.mimeType,
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      return { ok: false, status: 500, error: `Replacement upload failed: ${uploadError.message}` };
    }

    const { data: publicUrlData } = supabase.storage
      .from(GALLERY_BUCKET_NAME)
      .getPublicUrl(newStoragePath);

    const rawTitle = formData.get("title");
    const nextTitle =
      typeof rawTitle === "string" && rawTitle.trim().length >= 2
        ? rawTitle.trim().slice(0, 120)
        : String(existing.title);

    const { data: updated, error: updateError } = await supabase
      .from("gallery_images")
      .update({
        title: nextTitle,
        image_url: publicUrlData.publicUrl,
        storage_path: newStoragePath,
        updated_at: new Date().toISOString(),
      })
      .eq("id", parsedId.data.id)
      .select("*")
      .single();

    if (updateError || !updated) {
      throw new Error(updateError?.message || "Failed to update gallery image record.");
    }

    const oldStoragePath = typeof existing.storage_path === "string" ? existing.storage_path : "";
    if (oldStoragePath && oldStoragePath !== newStoragePath) {
      await supabase.storage
        .from(GALLERY_BUCKET_NAME)
        .remove([oldStoragePath])
        .catch((err) => console.warn("Non-fatal: failed removing old storage object", err));
    }

    return { ok: true, image: normalizeGalleryRow(updated as Record<string, unknown>) };
  } catch (error) {
    if (newStoragePath) {
      await supabase.storage
        .from(GALLERY_BUCKET_NAME)
        .remove([newStoragePath])
        .catch((cleanupErr) =>
          console.error("Failed to cleanup replacement storage object", cleanupErr),
        );
    }

    console.error("Gallery replace error", error);
    return {
      ok: false,
      status: 500,
      error: error instanceof Error ? error.message : "Failed to replace gallery image.",
    };
  }
}

async function ensurePublishSlotAvailable(
  supabase: SupabaseClient,
  imageId: string,
): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
  const { data: existing, error: existingErr } = await supabase
    .from("gallery_images")
    .select("is_published")
    .eq("id", imageId)
    .maybeSingle();

  if (existingErr) {
    return { ok: false, status: 500, error: "Failed to verify image status." };
  }
  if (!existing) {
    return { ok: false, status: 404, error: "Gallery image not found." };
  }

  if (!existing.is_published) {
    const { count: publishedCount, error: countErr } = await supabase
      .from("gallery_images")
      .select("id", { count: "exact", head: true })
      .eq("is_published", true);

    if (!countErr && (publishedCount ?? 0) >= PUBLIC_GALLERY_MAX_PHOTOS) {
      return {
        ok: false,
        status: 400,
        error: `Public gallery can have at most ${PUBLIC_GALLERY_MAX_PHOTOS} published photos. Hide an existing photo first.`,
      };
    }
  }

  return { ok: true };
}

export async function updateGalleryImageAdmin(
  request: Request,
  payload: unknown,
): Promise<
  | { ok: true; image: GalleryImage }
  | { ok: false; status: number; error: string; fieldErrors?: Record<string, string[] | undefined> }
> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  const parsed = galleryImageUpdateSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      status: 400,
      error: "Please correct the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const supabase = getSupabaseServiceClient();

    if (parsed.data.is_published) {
      const slotCheck = await ensurePublishSlotAvailable(supabase, parsed.data.id);
      if (!slotCheck.ok) {
        return slotCheck;
      }
    }

    const { data, error } = await supabase
      .from("gallery_images")
      .update({
        title: parsed.data.title,
        description: parsed.data.description,
        is_published: parsed.data.is_published,
        updated_at: new Date().toISOString(),
      })
      .eq("id", parsed.data.id)
      .select("*")
      .maybeSingle();

    if (error) {
      console.error("Failed to update gallery image", error);
      return { ok: false, status: 500, error: "Failed to update gallery image." };
    }
    if (!data) {
      return { ok: false, status: 404, error: "Gallery image not found." };
    }

    return { ok: true, image: normalizeGalleryRow(data as Record<string, unknown>) };
  } catch (error) {
    console.error("Unexpected error updating gallery image", error);
    return { ok: false, status: 500, error: "Unexpected error updating gallery image." };
  }
}

export async function toggleGalleryVisibilityAdmin(
  request: Request,
  payload: unknown,
): Promise<{ ok: true; image: GalleryImage } | { ok: false; status: number; error: string }> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  const parsed = galleryToggleVisibilitySchema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, status: 400, error: "Invalid visibility payload." };
  }

  try {
    const supabase = getSupabaseServiceClient();

    if (parsed.data.is_published) {
      const slotCheck = await ensurePublishSlotAvailable(supabase, parsed.data.id);
      if (!slotCheck.ok) {
        return slotCheck;
      }
    }

    const { data, error } = await supabase
      .from("gallery_images")
      .update({
        is_published: parsed.data.is_published,
        updated_at: new Date().toISOString(),
      })
      .eq("id", parsed.data.id)
      .select("*")
      .maybeSingle();

    if (error) {
      console.error("Failed to toggle gallery visibility", error);
      return { ok: false, status: 500, error: "Failed to update image visibility." };
    }
    if (!data) {
      return { ok: false, status: 404, error: "Gallery image not found." };
    }

    return { ok: true, image: normalizeGalleryRow(data as Record<string, unknown>) };
  } catch (error) {
    console.error("Unexpected error toggling visibility", error);
    return { ok: false, status: 500, error: "Unexpected error updating image visibility." };
  }
}

export async function reorderGalleryImagesAdmin(
  request: Request,
  payload: unknown,
): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  const parsed = galleryReorderSchema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, status: 400, error: "Invalid reorder payload." };
  }

  try {
    const supabase = getSupabaseServiceClient();
    const nowIso = new Date().toISOString();

    const results = await Promise.all(
      parsed.data.orderedIds.map((id, index) =>
        supabase
          .from("gallery_images")
          .update({ display_order: index, updated_at: nowIso })
          .eq("id", id),
      ),
    );

    const failed = results.filter((res) => res.error != null);
    if (failed.length > 0) {
      console.error("Some gallery reorder updates failed", failed[0].error);
      return {
        ok: false,
        status: 500,
        error: "Failed to persist the full gallery order. Please try again.",
      };
    }

    return { ok: true };
  } catch (error) {
    console.error("Unexpected error reordering gallery images", error);
    return { ok: false, status: 500, error: "Unexpected error saving gallery order." };
  }
}

export async function bulkUpdateGalleryVisibilityAdmin(
  request: Request,
  payload: unknown,
): Promise<
  | { ok: true; succeededIds: string[]; failedIds: string[] }
  | { ok: false; status: number; error: string }
> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  const parsed = galleryBulkVisibilitySchema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, status: 400, error: "Please select at least one valid image." };
  }

  try {
    const supabase = getSupabaseServiceClient();
    const nowIso = new Date().toISOString();
    const uniqueIds = Array.from(new Set(parsed.data.ids));

    if (parsed.data.is_published) {
      const { data: allRows, error: rowsErr } = await supabase
        .from("gallery_images")
        .select("id, is_published");

      if (rowsErr) {
        return { ok: false, status: 500, error: "Failed to verify published gallery slots." };
      }

      const publishedSet = new Set(
        (allRows ?? []).filter((r) => Boolean(r.is_published)).map((r) => String(r.id)),
      );
      const newlyPublishing = uniqueIds.filter((id) => !publishedSet.has(id));

      if (publishedSet.size + newlyPublishing.length > PUBLIC_GALLERY_MAX_PHOTOS) {
        const remainingSlots = Math.max(0, PUBLIC_GALLERY_MAX_PHOTOS - publishedSet.size);
        return {
          ok: false,
          status: 400,
          error: `Public gallery supports at most ${PUBLIC_GALLERY_MAX_PHOTOS} published photos (${remainingSlots} slot${remainingSlots === 1 ? "" : "s"} remaining).`,
        };
      }
    }

    const results = await Promise.all(
      uniqueIds.map(async (id) => {
        const { data, error } = await supabase
          .from("gallery_images")
          .update({ is_published: parsed.data.is_published, updated_at: nowIso })
          .eq("id", id)
          .select("id")
          .maybeSingle();

        return { id, ok: !error && Boolean(data) };
      }),
    );

    const succeededIds = results.filter((r) => r.ok).map((r) => r.id);
    const failedIds = results.filter((r) => !r.ok).map((r) => r.id);

    if (succeededIds.length === 0) {
      return { ok: false, status: 500, error: "Failed to update selected images." };
    }

    return { ok: true, succeededIds, failedIds };
  } catch (error) {
    console.error("Unexpected error in bulk visibility update", error);
    return { ok: false, status: 500, error: "Unexpected error updating selected images." };
  }
}

async function deleteSingleRecordSafely(
  supabase: SupabaseClient,
  row: { id: string; storage_path: string },
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (row.storage_path) {
    const { error: storageError } = await supabase.storage
      .from(GALLERY_BUCKET_NAME)
      .remove([row.storage_path]);

    if (storageError) {
      return { ok: false, error: storageError.message };
    }
  }

  const { error: dbError } = await supabase.from("gallery_images").delete().eq("id", row.id);
  if (dbError) {
    return { ok: false, error: dbError.message };
  }

  return { ok: true };
}

export async function deleteGalleryImageAdmin(
  request: Request,
  payload: unknown,
): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  const parsed = galleryImageIdSchema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, status: 400, error: "Invalid gallery image ID." };
  }

  try {
    const supabase = getSupabaseServiceClient();
    const { data: row, error: fetchError } = await supabase
      .from("gallery_images")
      .select("id, storage_path")
      .eq("id", parsed.data.id)
      .maybeSingle();

    if (fetchError) {
      return { ok: false, status: 500, error: "Failed to locate gallery image." };
    }
    if (!row) {
      return { ok: false, status: 404, error: "Gallery image not found." };
    }

    const result = await deleteSingleRecordSafely(supabase, {
      id: String(row.id),
      storage_path: String(row.storage_path ?? ""),
    });

    if (!result.ok) {
      return { ok: false, status: 500, error: `Failed to delete image: ${result.error}` };
    }

    return { ok: true };
  } catch (error) {
    console.error("Unexpected error deleting gallery image", error);
    return { ok: false, status: 500, error: "Unexpected error deleting gallery image." };
  }
}

export async function bulkDeleteGalleryImagesAdmin(
  request: Request,
  payload: unknown,
): Promise<
  | { ok: true; deletedIds: string[]; failed: Array<{ id: string; error: string }> }
  | { ok: false; status: number; error: string }
> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  const parsed = galleryBulkDeleteSchema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, status: 400, error: "Please select at least one valid image." };
  }

  try {
    const supabase = getSupabaseServiceClient();
    const uniqueIds = Array.from(new Set(parsed.data.ids));

    const { data: rows, error: fetchError } = await supabase
      .from("gallery_images")
      .select("id, storage_path")
      .in("id", uniqueIds);

    if (fetchError) {
      return { ok: false, status: 500, error: "Failed to fetch selected images for deletion." };
    }

    const rowMap = new Map(
      (rows ?? []).map((r) => [
        String(r.id),
        { id: String(r.id), storage_path: String(r.storage_path ?? "") },
      ]),
    );

    const deletedIds: string[] = [];
    const failed: Array<{ id: string; error: string }> = [];

    for (const id of uniqueIds) {
      const row = rowMap.get(id);
      if (!row) {
        failed.push({ id, error: "Image record not found." });
        continue;
      }

      const res = await deleteSingleRecordSafely(supabase, row);
      if (res.ok) {
        deletedIds.push(id);
      } else {
        failed.push({ id, error: res.error });
      }
    }

    if (deletedIds.length === 0) {
      return {
        ok: false,
        status: 500,
        error: failed[0]?.error || "Failed to delete selected images.",
      };
    }

    return { ok: true, deletedIds, failed };
  } catch (error) {
    console.error("Unexpected error in bulk gallery deletion", error);
    return { ok: false, status: 500, error: "Unexpected error deleting selected images." };
  }
}

export async function seedDefaultGalleryImagesAdmin(
  request: Request,
): Promise<
  | { ok: true; insertedCount: number; images: GalleryImage[] }
  | { ok: false; status: number; error: string }
> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  try {
    const fs = await import("fs/promises");
    const supabase = getSupabaseServiceClient();
    await ensureGalleryBucketExists(supabase);

    const { data: existingRows, error: existingErr } = await supabase
      .from("gallery_images")
      .select("storage_path, display_order");

    if (existingErr) {
      return { ok: false, status: 500, error: "Failed to check existing gallery images." };
    }

    const existingPaths = new Set((existingRows ?? []).map((r) => String(r.storage_path ?? "")));
    let nextOrder =
      existingRows && existingRows.length > 0
        ? Math.max(...existingRows.map((r) => Number(r.display_order ?? 0))) + 1
        : 0;

    let insertedCount = 0;

    for (const item of DEFAULT_CLUB_GALLERY_ITEMS) {
      const storagePath = `defaults/${item.fileName}`;
      if (existingPaths.has(storagePath)) {
        continue;
      }

      const filePath = path.resolve(process.cwd(), "src", "assets", item.fileName);
      const buffer = await fs.readFile(filePath);

      const { error: uploadError } = await supabase.storage
        .from(GALLERY_BUCKET_NAME)
        .upload(storagePath, buffer, {
          contentType: item.mimeType,
          cacheControl: "3600",
          upsert: true,
        });

      if (uploadError) {
        throw new Error(`Storage upload failed for ${item.fileName}: ${uploadError.message}`);
      }

      const { data: publicUrlData } = supabase.storage
        .from(GALLERY_BUCKET_NAME)
        .getPublicUrl(storagePath);

      const nowIso = new Date().toISOString();
      const { error: insertError } = await supabase.from("gallery_images").insert({
        title: item.title,
        description: null,
        image_url: publicUrlData.publicUrl,
        storage_path: storagePath,
        is_published: true,
        display_order: nextOrder,
        created_at: nowIso,
        updated_at: nowIso,
      });

      if (insertError) {
        throw new Error(`Database insert failed for ${item.fileName}: ${insertError.message}`);
      }

      nextOrder += 1;
      insertedCount += 1;
    }

    const allRes = await queryAllGalleryImagesAdmin(request);
    if (!allRes.ok) {
      return allRes;
    }

    return { ok: true, insertedCount, images: allRes.images };
  } catch (error) {
    console.error("Failed importing default club gallery photos", error);
    return {
      ok: false,
      status: 500,
      error:
        error instanceof Error
          ? error.message
          : "Unable to import default photos in this environment. Use the Upload button or run the migration script.",
    };
  }
}
