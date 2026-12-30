import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  Loader2,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";
import type { GalleryImage } from "@/lib/gallery/gallery-schema";
import {
  formatBytes,
  formatTitleFromFilename,
  prepareGalleryImageForUpload,
  validateGalleryFile,
} from "@/lib/gallery/gallery-utils";

type UploadStatus = "ready" | "compressing" | "uploading" | "uploaded" | "error";

type QueuedUpload = {
  localId: string;
  file: File;
  previewUrl: string;
  title: string;
  description: string;
  is_published: boolean;
  progress: number;
  status: UploadStatus;
  error?: string;
  compressedNote?: string;
};

export type GalleryUploadModalProps = {
  onClose: () => void;
  onUploaded: (newImages: GalleryImage[]) => void;
};

function uploadSingleFileWithProgress(
  formData: FormData,
  onProgress: (percent: number) => void,
): Promise<
  { ok: true; image: GalleryImage; autoHiddenDueToLimit?: boolean } | { ok: false; error: string }
> {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/gallery/upload", true);
    xhr.withCredentials = true;

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && event.total > 0) {
        onProgress(Math.min(99, Math.round((event.loaded / event.total) * 100)));
      }
    };

    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText || "{}") as {
          ok?: boolean;
          image?: GalleryImage;
          autoHiddenDueToLimit?: boolean;
          error?: string;
        };
        if (xhr.status >= 200 && xhr.status < 300 && data.ok && data.image) {
          onProgress(100);
          resolve({
            ok: true,
            image: data.image,
            autoHiddenDueToLimit: data.autoHiddenDueToLimit,
          });
        } else {
          resolve({ ok: false, error: data.error || `Upload failed (HTTP ${xhr.status})` });
        }
      } catch {
        resolve({ ok: false, error: `Invalid server response (HTTP ${xhr.status})` });
      }
    };

    xhr.onerror = () => {
      resolve({ ok: false, error: "Network error during image upload." });
    };

    xhr.send(formData);
  });
}

export function GalleryUploadModal({ onClose, onUploaded }: GalleryUploadModalProps) {
  const [queue, setQueue] = useState<QueuedUpload[]>([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const queueRef = useRef<QueuedUpload[]>([]);

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  useEffect(() => {
    return () => {
      for (const item of queueRef.current) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, []);

  const addFiles = (fileList: FileList | File[]) => {
    const incoming = Array.from(fileList);
    if (incoming.length === 0) return;

    const nextItems: QueuedUpload[] = [];
    for (const file of incoming) {
      const check = validateGalleryFile(file);
      const previewUrl = URL.createObjectURL(file);

      nextItems.push({
        localId: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        file,
        previewUrl,
        title: formatTitleFromFilename(file.name),
        description: "",
        is_published: false,
        progress: 0,
        status: check.valid ? "ready" : "error",
        error: check.valid ? undefined : check.error,
      });
    }

    setQueue((prev) => [...prev, ...nextItems]);
  };

  const removeItem = (localId: string) => {
    setQueue((prev) => {
      const target = prev.find((item) => item.localId === localId);
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((item) => item.localId !== localId);
    });
  };

  const updateItem = (localId: string, patch: Partial<QueuedUpload>) => {
    setQueue((prev) =>
      prev.map((item) => (item.localId === localId ? { ...item, ...patch } : item)),
    );
  };

  const runUploads = async (onlyIds?: Set<string>) => {
    const candidates = queueRef.current.filter((item) => {
      if (onlyIds && !onlyIds.has(item.localId)) return false;
      return item.status === "ready" || (onlyIds ? item.status === "error" : false);
    });

    if (candidates.length === 0) {
      toast.error("No valid images ready to upload.");
      return;
    }

    setIsUploading(true);
    const uploadedImages: GalleryImage[] = [];
    let autoHiddenCount = 0;
    let failedCount = 0;

    for (const candidate of candidates) {
      const liveItem = queueRef.current.find((q) => q.localId === candidate.localId);
      if (!liveItem) continue;

      updateItem(liveItem.localId, { status: "compressing", progress: 0, error: undefined });
      const prepared = await prepareGalleryImageForUpload(liveItem.file);

      if (!prepared.ok) {
        failedCount += 1;
        updateItem(liveItem.localId, {
          status: "error",
          progress: 0,
          error: prepared.error,
        });
        continue;
      }

      const compressedNote = prepared.compressed
        ? `Compressed from ${formatBytes(liveItem.file.size)} to ${formatBytes(prepared.file.size)}`
        : undefined;

      updateItem(liveItem.localId, {
        status: "uploading",
        progress: 5,
        compressedNote,
      });

      const formData = new FormData();
      formData.append("file", prepared.file);
      formData.append(
        "title",
        liveItem.title.trim() || formatTitleFromFilename(liveItem.file.name),
      );
      formData.append("description", liveItem.description.trim());
      formData.append("is_published", String(liveItem.is_published));

      const res = await uploadSingleFileWithProgress(formData, (percent) => {
        updateItem(liveItem.localId, { progress: percent });
      });

      if (res.ok) {
        uploadedImages.push(res.image);
        if (res.autoHiddenDueToLimit) {
          autoHiddenCount += 1;
        }
        updateItem(liveItem.localId, { status: "uploaded", progress: 100 });
      } else {
        failedCount += 1;
        updateItem(liveItem.localId, { status: "error", progress: 0, error: res.error });
      }
    }

    setIsUploading(false);

    if (uploadedImages.length > 0) {
      onUploaded(uploadedImages);
      toast.success(
        `Uploaded ${uploadedImages.length} image${uploadedImages.length === 1 ? "" : "s"} successfully.`,
      );
      if (autoHiddenCount > 0) {
        toast.info(
          `${autoHiddenCount} image${autoHiddenCount === 1 ? " was" : "s were"} saved to Hidden because the public gallery already has 8 published photos.`,
        );
      }
    }

    if (failedCount > 0) {
      toast.error(
        `${failedCount} image${failedCount === 1 ? "" : "s"} failed to upload. Check errors below.`,
      );
    } else if (uploadedImages.length > 0) {
      onClose();
    }
  };

  const readyCount = queue.filter((i) => i.status === "ready").length;
  const errorCount = queue.filter((i) => i.status === "error").length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 bg-background/85 backdrop-blur-sm"
      onClick={() => !isUploading && onClose()}
    >
      <div
        className="glass w-full max-w-4xl rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-border/80 px-6 py-4 flex items-center justify-between bg-secondary/15 shrink-0">
          <div>
            <h3 className="font-display text-lg tracking-wider uppercase text-foreground">
              Upload Gallery Photos
            </h3>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Supports JPG, JPEG, PNG, and WebP up to 5 MB per image (large photos are compressed
              automatically).
            </p>
          </div>
          <button
            type="button"
            disabled={isUploading}
            onClick={onClose}
            aria-label="Close upload dialog"
            className="p-1.5 text-muted-foreground hover:text-foreground border border-border/60 hover:bg-secondary/40 rounded-md transition-colors disabled:opacity-40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {/* Dropzone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDraggingOver(true);
            }}
            onDragLeave={() => setIsDraggingOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDraggingOver(false);
              if (!isUploading && e.dataTransfer.files?.length) {
                addFiles(e.dataTransfer.files);
              }
            }}
            onClick={() => !isUploading && fileInputRef.current?.click()}
            className={`cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-all ${
              isDraggingOver
                ? "border-silver bg-secondary/35"
                : "border-border hover:border-silver/60 bg-background/40"
            } ${isUploading ? "opacity-60 pointer-events-none" : ""}`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.length) {
                  addFiles(e.target.files);
                  e.target.value = "";
                }
              }}
            />
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-border bg-card text-silver">
              <ImagePlus className="h-5 w-5" />
            </div>
            <div className="mt-4 font-display text-base tracking-wider uppercase text-foreground">
              Drag & drop photos here, or click to select
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Select one or multiple images to preview and customize before uploading.
            </p>
          </div>

          {/* Queued Previews */}
          {queue.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-display tracking-[0.2em] uppercase text-silver">
                  Upload Queue ({queue.length})
                </span>
                {errorCount > 0 && (
                  <button
                    type="button"
                    disabled={isUploading}
                    onClick={() =>
                      runUploads(
                        new Set(queue.filter((q) => q.status === "error").map((q) => q.localId)),
                      )
                    }
                    className="inline-flex items-center gap-1 text-amber-300 hover:underline font-display tracking-wider uppercase"
                  >
                    <RotateCcw className="h-3 w-3" /> Retry Failed ({errorCount})
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {queue.map((item) => {
                  const locked =
                    item.status === "compressing" ||
                    item.status === "uploading" ||
                    item.status === "uploaded";

                  return (
                    <div
                      key={item.localId}
                      className="rounded-lg border border-border bg-background/50 p-4 flex flex-col sm:flex-row gap-4 items-start"
                    >
                      <img
                        src={item.previewUrl}
                        alt={item.title}
                        className="h-24 w-24 sm:h-28 sm:w-28 rounded-md object-cover border border-border shrink-0"
                      />

                      <div className="flex-1 min-w-0 w-full space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-[11px] text-muted-foreground truncate">
                            {item.file.name} · {formatBytes(item.file.size)}
                            {item.compressedNote ? ` (${item.compressedNote})` : ""}
                          </div>
                          {!isUploading && item.status !== "uploaded" && (
                            <button
                              type="button"
                              onClick={() => removeItem(item.localId)}
                              aria-label="Remove from queue"
                              className="p-1 text-muted-foreground hover:text-red-400 transition-colors"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>

                        <div className="grid sm:grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            disabled={locked}
                            value={item.title}
                            onChange={(e) => updateItem(item.localId, { title: e.target.value })}
                            placeholder="Image title"
                            className="w-full bg-background/70 border border-border rounded-md px-3 py-1.5 text-xs text-foreground focus:outline-none focus:border-silver disabled:opacity-60"
                          />
                          <input
                            type="text"
                            disabled={locked}
                            value={item.description}
                            onChange={(e) =>
                              updateItem(item.localId, { description: e.target.value })
                            }
                            placeholder="Optional description"
                            className="w-full bg-background/70 border border-border rounded-md px-3 py-1.5 text-xs text-foreground focus:outline-none focus:border-silver disabled:opacity-60"
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <label className="inline-flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
                            <input
                              type="checkbox"
                              disabled={locked}
                              checked={item.is_published}
                              onChange={(e) =>
                                updateItem(item.localId, { is_published: e.target.checked })
                              }
                              className="h-3.5 w-3.5 accent-foreground"
                            />
                            <span>
                              Publish immediately to public gallery (otherwise saved in Hidden)
                            </span>
                          </label>

                          <div className="text-xs">
                            {item.status === "compressing" && (
                              <span className="inline-flex items-center gap-1.5 text-sky-400">
                                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Optimizing...
                              </span>
                            )}
                            {item.status === "uploading" && (
                              <span className="inline-flex items-center gap-1.5 text-silver">
                                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Uploading{" "}
                                {item.progress}%
                              </span>
                            )}
                            {item.status === "uploaded" && (
                              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                                <CheckCircle2 className="h-3.5 w-3.5" /> Uploaded
                              </span>
                            )}
                            {item.status === "error" && (
                              <span className="inline-flex items-center gap-1.5 text-red-400">
                                <AlertCircle className="h-3.5 w-3.5" /> {item.error}
                              </span>
                            )}
                          </div>
                        </div>

                        {(item.status === "uploading" || item.status === "uploaded") && (
                          <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                            <div
                              className={`h-full transition-all duration-200 ${
                                item.status === "uploaded" ? "bg-emerald-400" : "bg-silver"
                              }`}
                              style={{ width: `${item.progress}%` }}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-border/80 px-6 py-4 flex items-center justify-between gap-3 bg-secondary/15 shrink-0">
          <div className="text-xs text-muted-foreground">
            {readyCount > 0 ? `${readyCount} ready to upload` : "Add images to start uploading"}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={isUploading}
              onClick={onClose}
              className="btn-outline py-2! px-4! text-xs! font-display tracking-widest"
            >
              Close
            </button>
            <button
              type="button"
              disabled={isUploading || readyCount === 0}
              onClick={() => runUploads()}
              className="btn-primary py-2! px-5! text-xs! font-semibold font-display tracking-widest inline-flex items-center gap-1.5 disabled:opacity-50"
            >
              {isUploading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Uploading...
                </>
              ) : (
                <>
                  <Upload className="h-3.5 w-3.5" /> Upload{" "}
                  {readyCount > 0 ? `(${readyCount})` : ""}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
