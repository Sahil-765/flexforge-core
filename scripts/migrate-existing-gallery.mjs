import fs from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const BUCKET = "muscle-flex-gallery";
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

const DEFAULT_ITEMS = [
  { fileName: "equipment.png", title: "Strength training equipment", mimeType: "image/png" },
  { fileName: "cardio-room.png", title: "Cardio training room", mimeType: "image/png" },
  { fileName: "gallery-barbell.jpg", title: "Chalked grip on barbell", mimeType: "image/jpeg" },
  { fileName: "gallery-dumbbells.jpg", title: "Dumbbell rack", mimeType: "image/jpeg" },
  { fileName: "gallery-ropes.jpg", title: "Battle rope training", mimeType: "image/jpeg" },
  { fileName: "changing-room.png", title: "Changing room area", mimeType: "image/png" },
  { fileName: "washroom.png", title: "SAUNA ROOM", mimeType: "image/png" },
];

async function run() {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.");
    process.exit(1);
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: bucket } = await supabase.storage.getBucket(BUCKET);
  if (!bucket) {
    const { error } = await supabase.storage.createBucket(BUCKET, {
      public: true,
      fileSizeLimit: MAX_SIZE_BYTES,
      allowedMimeTypes: ["image/jpeg", "image/png", "image/webp"],
    });
    if (error && !error.message.toLowerCase().includes("already exists")) {
      throw error;
    }
    console.log(`Created bucket "${BUCKET}".`);
  }

  const { data: existingRows, error: fetchError } = await supabase
    .from("gallery_images")
    .select("storage_path, display_order");

  if (fetchError) {
    console.error(
      "Failed reading public.gallery_images. Did you run the SQL migration?",
      fetchError,
    );
    process.exit(1);
  }

  const existingPaths = new Set((existingRows ?? []).map((row) => row.storage_path));
  let nextOrder =
    existingRows && existingRows.length > 0
      ? Math.max(...existingRows.map((row) => Number(row.display_order ?? 0))) + 1
      : 0;

  let uploaded = 0;

  for (const item of DEFAULT_ITEMS) {
    const storagePath = `defaults/${item.fileName}`;
    if (existingPaths.has(storagePath)) {
      console.log(`Skipping already migrated image: ${item.fileName}`);
      continue;
    }

    const filePath = path.resolve(process.cwd(), "src", "assets", item.fileName);
    const buffer = await fs.readFile(filePath);

    const { error: uploadError } = await supabase.storage.from(BUCKET).upload(storagePath, buffer, {
      contentType: item.mimeType,
      cacheControl: "3600",
      upsert: true,
    });

    if (uploadError) {
      throw uploadError;
    }

    const { data: publicUrlData } = supabase.storage.from(BUCKET).getPublicUrl(storagePath);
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
      throw insertError;
    }

    console.log(`Migrated [${nextOrder}]: ${item.title} (${item.fileName})`);
    nextOrder += 1;
    uploaded += 1;
  }

  console.log(`Migration complete. Newly migrated images: ${uploaded}.`);
}

run().catch((err) => {
  console.error("Gallery migration failed:", err);
  process.exit(1);
});
