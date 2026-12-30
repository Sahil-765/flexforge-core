import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowUp,
  CheckSquare,
  Download,
  Eye,
  EyeOff,
  GripVertical,
  Image as ImageIcon,
  ImagePlus,
  Loader2,
  Pencil,
  RefreshCw,
  Search,
  Square,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { PUBLIC_GALLERY_MAX_PHOTOS, type GalleryImage } from "@/lib/gallery/gallery-schema";
import {
  prepareGalleryImageForUpload,
  reorderSelectedImages,
  sortGalleryImages,
} from "@/lib/gallery/gallery-utils";
import {
  bulkDeleteGalleryImages,
  bulkUpdateGalleryVisibility,
  deleteGalleryImage,
  getAllGalleryImages,
  reorderGalleryImages,
  seedDefaultGalleryImages,
  toggleGalleryVisibility,
  updateGalleryImage,
} from "@/lib/gallery/gallery-server";
import { Gallery } from "@/components/sections/Gallery";
import { GalleryUploadModal } from "./GalleryUploadModal";
import { SafeImage } from "@/components/ui/safe-image";
import heroImg from "@/assets/hero.jpg";

export type AdminGalleryManagerProps = {
  refreshSignal?: number;
};

export function AdminGalleryManager({ refreshSignal = 0 }: AdminGalleryManagerProps) {
  const queryClient = useQueryClient();

  const [images, setImages] = useState<GalleryImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibilityFilter, setVisibilityFilter] = useState<"all" | "published" | "hidden">("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Modals & busy states
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<GalleryImage | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPublished, setEditPublished] = useState(true);
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const [confirmDeleteTarget, setConfirmDeleteTarget] = useState<
    { mode: "single"; image: GalleryImage } | { mode: "bulk"; ids: string[] } | null
  >(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isBulkWorking, setIsBulkWorking] = useState(false);
  const [isSavingOrder, setIsSavingOrder] = useState(false);
  const [isSeedingDefaults, setIsSeedingDefaults] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [replacingId, setReplacingId] = useState<string | null>(null);

  // Drag-and-drop state
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const replaceInputRef = useRef<HTMLInputElement | null>(null);
  const replaceTargetIdRef = useRef<string | null>(null);

  const invalidatePublicGallery = () => {
    queryClient.invalidateQueries({ queryKey: ["gallery-images"] });
  };

  const loadImages = async () => {
    setIsLoading(true);
    try {
      const result = await getAllGalleryImages();
      if (result.ok) {
        setImages(sortGalleryImages(result.images));
      } else {
        toast.error(result.error || "Failed to load gallery images.");
      }
    } catch {
      toast.error("Failed to fetch gallery images.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadImages();
  }, [refreshSignal]);

  const stats = useMemo(() => {
    const published = images.filter((img) => img.is_published).length;
    const hidden = images.length - published;
    return {
      total: images.length,
      published,
      hidden,
      selected: selectedIds.size,
    };
  }, [images, selectedIds.size]);

  const filteredImages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return images.filter((img) => {
      if (visibilityFilter === "published" && !img.is_published) return false;
      if (visibilityFilter === "hidden" && img.is_published) return false;
      if (!q) return true;
      return (
        img.title.toLowerCase().includes(q) || (img.description ?? "").toLowerCase().includes(q)
      );
    });
  }, [images, searchQuery, visibilityFilter]);

  const publishedImages = useMemo(
    () => sortGalleryImages(images.filter((img) => img.is_published)),
    [images],
  );

  const visiblePublicImages = useMemo(
    () => publishedImages.slice(0, PUBLIC_GALLERY_MAX_PHOTOS),
    [publishedImages],
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAllVisible = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      for (const img of filteredImages) {
        next.add(img.id);
      }
      return next;
    });
  };

  const deselectAll = () => {
    setSelectedIds(new Set());
  };

  const persistOrder = async (nextOrderedImages: GalleryImage[]) => {
    const normalized = nextOrderedImages.map((img, index) => ({
      ...img,
      display_order: index,
    }));
    const previous = images;
    setImages(normalized);
    setIsSavingOrder(true);

    try {
      const res = await reorderGalleryImages({
        data: { orderedIds: normalized.map((img) => img.id) },
      });
      if (!res.ok) {
        setImages(previous);
        toast.error(res.error || "Failed to save image order.");
        return;
      }
      invalidatePublicGallery();
      toast.success("Gallery order saved.");
    } catch {
      setImages(previous);
      toast.error("Network error saving gallery order.");
    } finally {
      setIsSavingOrder(false);
    }
  };

  const handleDropOnImage = async (targetId: string) => {
    if (!draggedId || draggedId === targetId) {
      setDraggedId(null);
      setDragOverId(null);
      return;
    }

    const fromIndex = images.findIndex((img) => img.id === draggedId);
    const toIndex = images.findIndex((img) => img.id === targetId);
    setDraggedId(null);
    setDragOverId(null);

    if (fromIndex === -1 || toIndex === -1) return;

    const next = [...images];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    await persistOrder(next);
  };

  const handleMoveSingle = async (id: string, delta: -1 | 1) => {
    const idx = images.findIndex((img) => img.id === id);
    const nextIdx = idx + delta;
    if (idx === -1 || nextIdx < 0 || nextIdx >= images.length) return;

    const next = [...images];
    const [moved] = next.splice(idx, 1);
    next.splice(nextIdx, 0, moved);
    await persistOrder(next);
  };

  const handleBulkReorder = async (direction: "top" | "up" | "down" | "bottom") => {
    if (selectedIds.size === 0) return;
    const next = reorderSelectedImages(images, selectedIds, direction);
    await persistOrder(next);
  };

  const handleToggleVisibility = async (image: GalleryImage) => {
    setTogglingId(image.id);
    try {
      const result = await toggleGalleryVisibility({
        data: { id: image.id, is_published: !image.is_published },
      });
      if (result.ok && result.image) {
        setImages((prev) =>
          sortGalleryImages(prev.map((item) => (item.id === image.id ? result.image! : item))),
        );
        invalidatePublicGallery();
        toast.success(
          result.image.is_published ? `"${image.title}" published.` : `"${image.title}" hidden.`,
        );
      } else {
        toast.error(result.ok ? "Failed to update visibility." : result.error);
      }
    } catch {
      toast.error("Network error updating visibility.");
    } finally {
      setTogglingId(null);
    }
  };

  const handleBulkVisibility = async (publish: boolean) => {
    const ids = Array.from(selectedIds);
    if (ids.length === 0) return;

    setIsBulkWorking(true);
    try {
      const result = await bulkUpdateGalleryVisibility({
        data: { ids, is_published: publish },
      });
      if (!result.ok) {
        toast.error(result.error || "Bulk visibility update failed.");
        return;
      }

      const succeededSet = new Set(result.succeededIds);
      setImages((prev) =>
        prev.map((item) => (succeededSet.has(item.id) ? { ...item, is_published: publish } : item)),
      );
      invalidatePublicGallery();

      if (result.failedIds.length > 0) {
        setSelectedIds(new Set(result.failedIds));
        toast.error(
          `${publish ? "Published" : "Hid"} ${result.succeededIds.length} images; ${result.failedIds.length} failed and remain selected.`,
        );
      } else {
        toast.success(
          `${publish ? "Published" : "Hid"} ${result.succeededIds.length} selected image${
            result.succeededIds.length === 1 ? "" : "s"
          }.`,
        );
      }
    } catch {
      toast.error("Network error performing bulk visibility update.");
    } finally {
      setIsBulkWorking(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDeleteTarget) return;
    setIsDeleting(true);

    try {
      if (confirmDeleteTarget.mode === "single") {
        const target = confirmDeleteTarget.image;
        const result = await deleteGalleryImage({ data: { id: target.id } });
        if (!result.ok) {
          toast.error(result.error || "Failed to delete image.");
          return;
        }

        setImages((prev) => prev.filter((img) => img.id !== target.id));
        setSelectedIds((prev) => {
          const next = new Set(prev);
          next.delete(target.id);
          return next;
        });
        invalidatePublicGallery();
        toast.success(`Deleted "${target.title}".`);
        setConfirmDeleteTarget(null);
      } else {
        const result = await bulkDeleteGalleryImages({ data: { ids: confirmDeleteTarget.ids } });
        if (!result.ok) {
          toast.error(result.error || "Failed to delete selected images.");
          return;
        }

        const deletedSet = new Set(result.deletedIds);
        setImages((prev) => prev.filter((img) => !deletedSet.has(img.id)));
        setSelectedIds((prev) => {
          const next = new Set(prev);
          for (const id of deletedSet) {
            next.delete(id);
          }
          return next;
        });
        invalidatePublicGallery();

        if (result.failed.length > 0) {
          toast.error(
            `Deleted ${result.deletedIds.length} images; ${result.failed.length} failed (${result.failed[0].error}).`,
          );
        } else {
          toast.success(`Deleted ${result.deletedIds.length} selected images.`);
        }
        setConfirmDeleteTarget(null);
      }
    } catch {
      toast.error("Network error during deletion.");
    } finally {
      setIsDeleting(false);
    }
  };

  const openEditModal = (image: GalleryImage) => {
    setEditingImage(image);
    setEditTitle(image.title);
    setEditDescription(image.description ?? "");
    setEditPublished(image.is_published);
  };

  const handleSaveEdit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingImage) return;

    setIsSavingEdit(true);
    try {
      const result = await updateGalleryImage({
        data: {
          id: editingImage.id,
          title: editTitle,
          description: editDescription,
          is_published: editPublished,
        },
      });
      if (!result.ok) {
        toast.error(result.error || "Failed to update image details.");
        return;
      }

      if (result.image) {
        setImages((prev) =>
          sortGalleryImages(
            prev.map((item) => (item.id === editingImage.id ? result.image! : item)),
          ),
        );
      }
      invalidatePublicGallery();
      toast.success("Image details updated.");
      setEditingImage(null);
    } catch {
      toast.error("Network error updating image details.");
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleTriggerReplace = (imageId: string) => {
    replaceTargetIdRef.current = imageId;
    replaceInputRef.current?.click();
  };

  const handleReplaceFileSelected = async (file: File) => {
    const targetId = replaceTargetIdRef.current;
    replaceTargetIdRef.current = null;
    if (!targetId) return;

    setReplacingId(targetId);
    try {
      const prepared = await prepareGalleryImageForUpload(file);
      if (!prepared.ok) {
        toast.error(prepared.error);
        return;
      }

      const formData = new FormData();
      formData.append("id", targetId);
      formData.append("file", prepared.file);

      const response = await fetch("/api/admin/gallery/replace", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        image?: GalleryImage;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.image) {
        toast.error(data.error || "Failed to replace image.");
        return;
      }

      setImages((prev) =>
        sortGalleryImages(prev.map((item) => (item.id === targetId ? data.image! : item))),
      );
      invalidatePublicGallery();
      toast.success("Image replaced while preserving gallery position.");
    } catch {
      toast.error("Network error replacing image.");
    } finally {
      setReplacingId(null);
    }
  };

  const handleImportDefaults = async () => {
    setIsSeedingDefaults(true);
    try {
      const result = await seedDefaultGalleryImages();
      if (!result.ok) {
        toast.error(result.error || "Failed to import default club photos.");
        return;
      }

      setImages(sortGalleryImages(result.images));
      invalidatePublicGallery();
      toast.success(
        result.insertedCount > 0
          ? `Imported ${result.insertedCount} default club photos into Supabase.`
          : "All default club photos are already in the gallery.",
      );
    } catch {
      toast.error("Failed to import default club photos.");
    } finally {
      setIsSeedingDefaults(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <input
        ref={replaceInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) {
            handleReplaceFileSelected(file);
          }
        }}
      />

      {/* Analytics Summary */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "All Uploaded", value: stats.total, icon: ImageIcon, color: "text-blue-400" },
          {
            label: `Public Gallery (Max ${PUBLIC_GALLERY_MAX_PHOTOS})`,
            value: `${Math.min(stats.published, PUBLIC_GALLERY_MAX_PHOTOS)}/${PUBLIC_GALLERY_MAX_PHOTOS}`,
            icon: Eye,
            color: "text-emerald-400",
          },
          {
            label: "Hidden (Not Public)",
            value: stats.hidden,
            icon: EyeOff,
            color: "text-amber-400",
          },
          {
            label: "Selected",
            value: stats.selected,
            icon: CheckSquare,
            color: "text-indigo-400",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="glass rounded-xl p-5 border border-border flex items-center justify-between"
          >
            <div>
              <div className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                {card.label}
              </div>
              <div className="font-display text-3xl sm:text-4xl mt-1.5 text-foreground">
                {card.value}
              </div>
            </div>
            <div className="h-10 w-10 rounded-lg bg-background/80 border border-border flex items-center justify-center">
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </div>
          </div>
        ))}
      </section>

      {/* Main Toolbar */}
      <section className="glass rounded-xl p-4 border border-border flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search photos by title or description..."
              className="w-full bg-background/50 border border-border rounded-md pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-silver transition-colors placeholder:text-muted-foreground/40"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-background/60 p-1 border border-border rounded-lg font-display self-start sm:self-auto">
            {(
              [
                { id: "all", label: `All Uploaded (${stats.total})` },
                {
                  id: "published",
                  label: `Public Gallery (${Math.min(stats.published, PUBLIC_GALLERY_MAX_PHOTOS)}/${PUBLIC_GALLERY_MAX_PHOTOS})`,
                },
                { id: "hidden", label: `Hidden (${stats.hidden})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setVisibilityFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-[10px] tracking-wider uppercase font-medium transition-all ${
                  visibilityFilter === tab.id
                    ? "bg-foreground text-background font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {filteredImages.length > 0 && (
            <button
              type="button"
              onClick={
                filteredImages.every((img) => selectedIds.has(img.id))
                  ? deselectAll
                  : selectAllVisible
              }
              className="btn-outline py-2! px-3.5! text-[11px]! inline-flex items-center gap-1.5"
            >
              {filteredImages.every((img) => selectedIds.has(img.id)) ? (
                <>
                  <Square className="h-3.5 w-3.5" /> Deselect All
                </>
              ) : (
                <>
                  <CheckSquare className="h-3.5 w-3.5" /> Select All
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsPreviewOpen(true)}
            className="btn-outline py-2! px-4! text-[11px]! inline-flex items-center gap-1.5"
          >
            <Eye className="h-3.5 w-3.5" /> Preview Public Gallery
          </button>

          <button
            type="button"
            onClick={() => setIsUploadOpen(true)}
            className="btn-primary py-2.5! px-5! text-xs! font-semibold inline-flex items-center gap-1.5 font-display tracking-widest"
          >
            <Upload className="h-4 w-4" /> Upload Photos
          </button>
        </div>
      </section>

      {/* Bulk Action Toolbar */}
      {selectedIds.size > 0 && (
        <section className="glass rounded-xl p-4 border border-silver/40 bg-secondary/35 flex flex-col lg:flex-row lg:items-center justify-between gap-3 animate-in fade-in duration-200">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-foreground text-background font-display text-xs tracking-wider uppercase font-semibold">
              {selectedIds.size} Selected
            </span>
            <button
              type="button"
              onClick={deselectAll}
              className="text-xs text-muted-foreground hover:text-foreground underline"
            >
              Deselect All
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isBulkWorking}
              onClick={() => handleBulkVisibility(true)}
              className="btn-outline py-1.5! px-3! text-[11px]! inline-flex items-center gap-1.5 border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/10"
            >
              <Eye className="h-3.5 w-3.5" /> Bulk Publish
            </button>
            <button
              type="button"
              disabled={isBulkWorking}
              onClick={() => handleBulkVisibility(false)}
              className="btn-outline py-1.5! px-3! text-[11px]! inline-flex items-center gap-1.5 border-amber-500/35 text-amber-300 hover:bg-amber-500/10"
            >
              <EyeOff className="h-3.5 w-3.5" /> Bulk Hide
            </button>

            <div className="h-5 w-px bg-border mx-1 hidden sm:block" />

            <button
              type="button"
              disabled={isSavingOrder}
              onClick={() => handleBulkReorder("top")}
              className="btn-outline py-1.5! px-2.5! text-[11px]!"
              title="Move selected to top"
            >
              Top
            </button>
            <button
              type="button"
              disabled={isSavingOrder}
              onClick={() => handleBulkReorder("up")}
              className="btn-outline py-1.5! px-2.5! text-[11px]! inline-flex items-center gap-1"
              title="Move selected up"
            >
              <ArrowUp className="h-3.5 w-3.5" /> Up
            </button>
            <button
              type="button"
              disabled={isSavingOrder}
              onClick={() => handleBulkReorder("down")}
              className="btn-outline py-1.5! px-2.5! text-[11px]! inline-flex items-center gap-1"
              title="Move selected down"
            >
              <ArrowDown className="h-3.5 w-3.5" /> Down
            </button>
            <button
              type="button"
              disabled={isSavingOrder}
              onClick={() => handleBulkReorder("bottom")}
              className="btn-outline py-1.5! px-2.5! text-[11px]!"
              title="Move selected to bottom"
            >
              Bottom
            </button>

            <div className="h-5 w-px bg-border mx-1 hidden sm:block" />

            <button
              type="button"
              disabled={isBulkWorking}
              onClick={() => setConfirmDeleteTarget({ mode: "bulk", ids: Array.from(selectedIds) })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-red-500/15 border border-red-500/35 text-red-300 hover:bg-red-500/25 font-display text-[11px] tracking-widest uppercase transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" /> Bulk Delete
            </button>
          </div>
        </section>
      )}

      {/* Gallery Items Grid */}
      <section className="glass rounded-xl border border-border p-5 sm:p-6 shadow-lg">
        {stats.published > PUBLIC_GALLERY_MAX_PHOTOS && (
          <div className="mb-4 rounded-lg border border-amber-400/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
            You have {stats.published} published photos, but the public gallery displays a maximum
            of {PUBLIC_GALLERY_MAX_PHOTOS} photos (Public #1–#{PUBLIC_GALLERY_MAX_PHOTOS}). Hide or
            reorder photos to control which {PUBLIC_GALLERY_MAX_PHOTOS} appear publicly.
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div className="text-xs text-muted-foreground">
            {visibilityFilter === "all" &&
              `Showing all photos uploaded by admin (published + hidden). Up to ${PUBLIC_GALLERY_MAX_PHOTOS} published photos appear publicly.`}
            {visibilityFilter === "published" &&
              `Showing published photos. Only the top ${PUBLIC_GALLERY_MAX_PHOTOS} in display order are shown on the public gallery.`}
            {visibilityFilter === "hidden" &&
              "Hidden photos stay safely saved in Supabase Storage & database without appearing on the public website."}
            {isSavingOrder && (
              <span className="inline-flex items-center gap-1 text-silver ml-2">
                <Loader2 className="h-3 w-3 animate-spin" /> Saving order...
              </span>
            )}
          </div>
          {images.length === 0 && !isLoading && (
            <button
              type="button"
              disabled={isSeedingDefaults}
              onClick={handleImportDefaults}
              className="btn-outline py-1.5! px-3.5! text-[11px]! inline-flex items-center gap-1.5"
            >
              {isSeedingDefaults ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              Import Default Club Photos
            </button>
          )}
        </div>

        {isLoading && images.length === 0 ? (
          <div className="py-24 text-center flex flex-col items-center justify-center gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-silver" />
            <p className="text-sm text-muted-foreground font-display tracking-widest uppercase">
              Loading Gallery Photos...
            </p>
          </div>
        ) : filteredImages.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center justify-center gap-3">
            <ImagePlus className="h-10 w-10 text-muted-foreground/60" />
            <h3 className="font-display text-lg tracking-wider uppercase text-silver">
              No Photos Found
            </h3>
            <p className="text-xs text-muted-foreground max-w-sm">
              {searchQuery || visibilityFilter !== "all"
                ? "Try clearing your search or visibility filter."
                : "Upload new photos or import the existing club photos to get started."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredImages.map((image) => {
              const globalIndex = images.findIndex((i) => i.id === image.id);
              const publicIndex = image.is_published
                ? publishedImages.findIndex((i) => i.id === image.id)
                : -1;
              const isSelected = selectedIds.has(image.id);
              const isDragging = draggedId === image.id;
              const isDropTarget = dragOverId === image.id && draggedId !== image.id;

              return (
                <div
                  key={image.id}
                  draggable
                  onDragStart={() => setDraggedId(image.id)}
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (dragOverId !== image.id) {
                      setDragOverId(image.id);
                    }
                  }}
                  onDragLeave={() => {
                    if (dragOverId === image.id) {
                      setDragOverId(null);
                    }
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleDropOnImage(image.id);
                  }}
                  onDragEnd={() => {
                    setDraggedId(null);
                    setDragOverId(null);
                  }}
                  className={`rounded-xl border bg-background/50 overflow-hidden flex flex-col transition-all duration-200 ${
                    isDragging
                      ? "opacity-45 scale-[0.98] border-silver"
                      : isDropTarget
                        ? "ring-2 ring-silver border-silver scale-[1.01]"
                        : isSelected
                          ? "border-silver/80 ring-1 ring-silver/50"
                          : "border-border hover:border-silver/40"
                  }`}
                >
                  {/* Image Preview Header */}
                  <div className="relative aspect-4/3 bg-black overflow-hidden group">
                    <SafeImage
                      src={image.image_url}
                      fallbackSrc={heroImg}
                      alt={image.title}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-all ${
                        image.is_published ? "" : "opacity-65 grayscale-[25%]"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/45" />

                    {/* Top Controls: Checkbox & Drag Handle */}
                    <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-2">
                      <label
                        className="inline-flex items-center gap-1.5 rounded-md bg-black/70 backdrop-blur-sm px-2 py-1 border border-white/15 cursor-pointer"
                        title="Select image for bulk actions"
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelect(image.id)}
                          className="h-3.5 w-3.5 accent-white cursor-pointer"
                        />
                        <span className="font-display text-[10px] tracking-widest text-white">
                          #{globalIndex + 1}
                        </span>
                      </label>

                      <div
                        className="inline-flex items-center gap-1 rounded-md bg-black/70 backdrop-blur-sm px-2 py-1 border border-white/15 text-silver cursor-grab active:cursor-grabbing"
                        title="Drag to reorder"
                      >
                        <GripVertical className="h-3.5 w-3.5" />
                      </div>
                    </div>

                    {/* Visibility Pill & Public Position */}
                    <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-display uppercase tracking-wider border backdrop-blur-sm ${
                          image.is_published && publicIndex < PUBLIC_GALLERY_MAX_PHOTOS
                            ? "bg-emerald-500/25 text-emerald-200 border-emerald-400/45"
                            : "bg-amber-500/20 text-amber-200 border-amber-400/40"
                        }`}
                      >
                        {!image.is_published
                          ? "Hidden · Admin Only"
                          : publicIndex < PUBLIC_GALLERY_MAX_PHOTOS
                            ? "Public · Live"
                            : `Over ${PUBLIC_GALLERY_MAX_PHOTOS} Limit`}
                      </span>
                      {publicIndex >= 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-black/70 border border-white/15 text-[10px] font-display tracking-wider text-silver">
                          {publicIndex < PUBLIC_GALLERY_MAX_PHOTOS
                            ? `Public #${publicIndex + 1}`
                            : "Queued"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <h4 className="font-semibold text-sm text-foreground line-clamp-1">
                        {image.title}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2 min-h-[2rem]">
                        {image.description || "No description"}
                      </p>
                    </div>

                    {/* Row Actions */}
                    <div className="pt-3 border-t border-border/60 flex items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={isSavingOrder || globalIndex === 0}
                          onClick={() => handleMoveSingle(image.id, -1)}
                          className="p-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40 disabled:opacity-35"
                          title="Move earlier"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={isSavingOrder || globalIndex === images.length - 1}
                          onClick={() => handleMoveSingle(image.id, 1)}
                          className="p-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40 disabled:opacity-35"
                          title="Move later"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={togglingId === image.id}
                          onClick={() => handleToggleVisibility(image)}
                          className={`p-1.5 rounded-md border transition-colors ${
                            image.is_published
                              ? "border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
                              : "border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                          }`}
                          title={
                            image.is_published ? "Hide from public gallery" : "Publish to site"
                          }
                        >
                          {togglingId === image.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : image.is_published ? (
                            <Eye className="h-3.5 w-3.5" />
                          ) : (
                            <EyeOff className="h-3.5 w-3.5" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => openEditModal(image)}
                          className="p-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors"
                          title="Edit title & description"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>

                        <button
                          type="button"
                          disabled={replacingId === image.id}
                          onClick={() => handleTriggerReplace(image.id)}
                          className="p-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors"
                          title="Replace image file (keeps position)"
                        >
                          {replacingId === image.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <RefreshCw className="h-3.5 w-3.5" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setConfirmDeleteTarget({ mode: "single", image })}
                          className="p-1.5 rounded-md border border-border text-muted-foreground hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/25 transition-colors"
                          title="Delete image permanently"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Multi-Upload Modal */}
      {isUploadOpen && (
        <GalleryUploadModal
          onClose={() => setIsUploadOpen(false)}
          onUploaded={(newImages) => {
            setImages((prev) => sortGalleryImages([...prev, ...newImages]));
            invalidatePublicGallery();
          }}
        />
      )}

      {/* Edit Metadata Modal */}
      {editingImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-background/85 backdrop-blur-sm"
          onClick={() => !isSavingEdit && setEditingImage(null)}
        >
          <div
            className="glass w-full max-w-md rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b border-border/80 px-6 py-4 flex items-center justify-between bg-secondary/15">
              <h3 className="font-display text-lg tracking-wider uppercase text-foreground">
                Edit Photo Details
              </h3>
              <button
                type="button"
                disabled={isSavingEdit}
                onClick={() => setEditingImage(null)}
                className="p-1.5 text-muted-foreground hover:text-foreground border border-border/60 rounded-md"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
              <div>
                <label className="font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2">
                  Image Title *
                </label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-silver"
                />
              </div>
              <div>
                <label className="font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2">
                  Description (Optional)
                </label>
                <textarea
                  rows={3}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-silver resize-none"
                />
              </div>
              <label className="flex items-center justify-between rounded-lg border border-border bg-background/40 px-4 py-3 cursor-pointer">
                <span className="font-display text-xs tracking-[0.2em] uppercase text-foreground">
                  Published on Public Website
                </span>
                <input
                  type="checkbox"
                  checked={editPublished}
                  onChange={(e) => setEditPublished(e.target.checked)}
                  className="h-4 w-4 accent-foreground"
                />
              </label>
              <div className="pt-3 flex items-center justify-end gap-3 border-t border-border/60">
                <button
                  type="button"
                  disabled={isSavingEdit}
                  onClick={() => setEditingImage(null)}
                  className="btn-outline py-2! px-4! text-xs!"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingEdit}
                  className="btn-primary py-2! px-5! text-xs! font-semibold inline-flex items-center gap-1.5"
                >
                  {isSavingEdit ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Public Gallery Live Preview Modal */}
      {isPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-background/90 backdrop-blur-md"
          onClick={() => setIsPreviewOpen(false)}
        >
          <div
            className="glass w-full max-w-6xl max-h-[90vh] rounded-xl border border-border shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b border-border/80 px-6 py-4 flex items-center justify-between bg-secondary/15 shrink-0">
              <div>
                <h3 className="font-display text-lg tracking-wider uppercase text-foreground">
                  Public Gallery Preview
                </h3>
                <p className="text-xs text-muted-foreground">
                  Showing {visiblePublicImages.length} of {PUBLIC_GALLERY_MAX_PHOTOS} max published
                  photo{visiblePublicImages.length === 1 ? "" : "s"} in current display order.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                className="p-1.5 text-muted-foreground hover:text-foreground border border-border/60 rounded-md"
                aria-label="Close public gallery preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-y-auto bg-background">
              <Gallery images={visiblePublicImages} isPreview />
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDeleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-background/85 backdrop-blur-sm"
          onClick={() => !isDeleting && setConfirmDeleteTarget(null)}
        >
          <div
            className="glass w-full max-w-md rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b border-border/80 px-6 py-4 bg-secondary/15">
              <h3 className="font-display text-lg tracking-wider uppercase text-foreground">
                {confirmDeleteTarget.mode === "bulk" ? "Delete Selected Photos" : "Delete Photo"}
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {confirmDeleteTarget.mode === "bulk" ? (
                  <>
                    Are you sure you want to permanently delete{" "}
                    <span className="text-foreground font-semibold">
                      {confirmDeleteTarget.ids.length} selected photos
                    </span>
                    ? Both the database records and Storage files will be removed permanently.
                  </>
                ) : (
                  <>
                    Are you sure you want to permanently delete{" "}
                    <span className="text-foreground font-semibold">
                      "{confirmDeleteTarget.image.title}"
                    </span>
                    ? Both the database record and Storage file will be removed permanently.
                  </>
                )}
              </p>
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => setConfirmDeleteTarget(null)}
                  className="btn-outline py-2! px-4! text-xs! font-display tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={handleConfirmDelete}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 text-xs font-display tracking-widest uppercase transition-colors disabled:opacity-60"
                >
                  {isDeleting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 className="h-3.5 w-3.5" /> Delete Permanently
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
