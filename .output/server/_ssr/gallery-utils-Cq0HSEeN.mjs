import { l as stringType, n as booleanType, s as objectType, t as arrayType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-utils-Cq0HSEeN.js
var GALLERY_BUCKET_NAME = "muscle-flex-gallery";
var GALLERY_MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
var GALLERY_ALLOWED_MIME_TYPES = [
	"image/jpeg",
	"image/jpg",
	"image/png",
	"image/webp"
];
var GALLERY_ALLOWED_EXTENSIONS = [
	".jpg",
	".jpeg",
	".png",
	".webp"
];
var galleryImageUpdateSchema = objectType({
	id: stringType().uuid("Invalid gallery image ID."),
	title: stringType().trim().min(2, "Image title must be at least 2 characters.").max(120, "Image title must be 120 characters or fewer."),
	description: stringType().trim().max(500, "Description must be 500 characters or fewer.").optional().nullable().transform((val) => val && val.length > 0 ? val : null),
	is_published: booleanType()
});
var galleryImageIdSchema = objectType({ id: stringType().uuid("Invalid gallery image ID.") });
var galleryToggleVisibilitySchema = objectType({
	id: stringType().uuid("Invalid gallery image ID."),
	is_published: booleanType()
});
var galleryReorderSchema = objectType({ orderedIds: arrayType(stringType().uuid("Invalid gallery image ID.")).min(1) });
var galleryBulkVisibilitySchema = objectType({
	ids: arrayType(stringType().uuid("Invalid gallery image ID.")).min(1, "Select at least one image."),
	is_published: booleanType()
});
var galleryBulkDeleteSchema = objectType({ ids: arrayType(stringType().uuid("Invalid gallery image ID.")).min(1, "Select at least one image.") });
function isAllowedGalleryMimeType(mimeType) {
	const normalized = mimeType.trim().toLowerCase();
	return GALLERY_ALLOWED_MIME_TYPES.includes(normalized);
}
function isAllowedGalleryFileName(fileName) {
	const lower = fileName.trim().toLowerCase();
	return GALLERY_ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
}
function validateGalleryFile(file) {
	const mimeValid = file.type ? isAllowedGalleryMimeType(file.type) : false;
	const extValid = isAllowedGalleryFileName(file.name);
	if (!mimeValid && !extValid) return {
		valid: false,
		error: "Unsupported file format. Please upload JPG, JPEG, PNG, or WebP images."
	};
	if (file.size <= 0) return {
		valid: false,
		error: "Selected image file is empty."
	};
	return { valid: true };
}
function formatTitleFromFilename(fileName) {
	const cleaned = fileName.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
	if (!cleaned) return "Club Gallery Photo";
	return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase()).slice(0, 120);
}
function formatBytes(bytes) {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
/**
* Compresses large or oversized (> 1.5 MB or > 5 MB) browser images via offscreen canvas
* while preserving aspect ratio. Rejects files that still exceed the 5 MB limit.
*/
async function prepareGalleryImageForUpload(file) {
	const basicValidation = validateGalleryFile(file);
	if (!basicValidation.valid) return {
		ok: false,
		error: basicValidation.error
	};
	if (file.size <= 1.5 * 1024 * 1024) return {
		ok: true,
		file,
		compressed: false
	};
	if (typeof window === "undefined" || typeof document === "undefined") {
		if (file.size > 5242880) return {
			ok: false,
			error: "Image exceeds the 5 MB maximum upload size."
		};
		return {
			ok: true,
			file,
			compressed: false
		};
	}
	try {
		const imageUrl = URL.createObjectURL(file);
		const img = await new Promise((resolve, reject) => {
			const el = new Image();
			el.onload = () => resolve(el);
			el.onerror = () => reject(/* @__PURE__ */ new Error("Could not decode image."));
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
			if (file.size > 5242880) return {
				ok: false,
				error: "Image exceeds the 5 MB maximum upload size."
			};
			return {
				ok: true,
				file,
				compressed: false
			};
		}
		ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
		const preferWebP = file.type === "image/png" || file.type === "image/webp";
		const outputMime = preferWebP ? "image/webp" : "image/jpeg";
		const outputExt = preferWebP ? ".webp" : ".jpg";
		for (const quality of [
			.85,
			.75,
			.62
		]) {
			const blob = await new Promise((resolve) => canvas.toBlob((result) => resolve(result), outputMime, quality));
			if (blob && blob.size <= 5242880) {
				if (file.size <= 5242880 && blob.size >= file.size) return {
					ok: true,
					file,
					compressed: false
				};
				const baseName = file.name.replace(/\.[^/.]+$/, "") || "gallery-image";
				return {
					ok: true,
					file: new File([blob], `${baseName}${outputExt}`, {
						type: outputMime,
						lastModified: Date.now()
					}),
					compressed: true
				};
			}
		}
		if (file.size <= 5242880) return {
			ok: true,
			file,
			compressed: false
		};
		return {
			ok: false,
			error: "Image exceeds 5 MB even after compression. Please choose a smaller file."
		};
	} catch {
		if (file.size > 5242880) return {
			ok: false,
			error: "Image exceeds the 5 MB maximum upload size."
		};
		return {
			ok: true,
			file,
			compressed: false
		};
	}
}
function sortGalleryImages(images) {
	return [...images].sort((a, b) => {
		if (a.display_order !== b.display_order) return a.display_order - b.display_order;
		return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
	});
}
/**
* Computes consistent bento grid classes matching Muscle Flex's established Gallery layout
* regardless of image order or how many images are published.
*/
function getGalleryTileClass(index, total) {
	if (total <= 1) return "col-span-2 md:col-span-4 aspect-[16/9] max-h-[540px]";
	if (total === 2) return "aspect-square md:col-span-2";
	if (total === 3) {
		if (index === 0) return "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto";
		return "md:col-span-2 aspect-[2/1]";
	}
	if (index === 0) return "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto";
	if (index === 3) return "aspect-square md:col-span-2";
	return "aspect-square";
}
/**
* Moves selected items together up/down/top/bottom while preserving their relative order.
*/
function reorderSelectedImages(images, selectedIds, direction) {
	if (selectedIds.size === 0 || images.length <= 1) return images;
	if (direction === "top") {
		const selected = images.filter((img) => selectedIds.has(img.id));
		const unselected = images.filter((img) => !selectedIds.has(img.id));
		return [...selected, ...unselected];
	}
	if (direction === "bottom") {
		const selected = images.filter((img) => selectedIds.has(img.id));
		return [...images.filter((img) => !selectedIds.has(img.id)), ...selected];
	}
	const next = [...images];
	if (direction === "up") {
		for (let i = 1; i < next.length; i += 1) if (selectedIds.has(next[i].id) && !selectedIds.has(next[i - 1].id)) {
			const temp = next[i - 1];
			next[i - 1] = next[i];
			next[i] = temp;
		}
		return next;
	}
	for (let i = next.length - 2; i >= 0; i -= 1) if (selectedIds.has(next[i].id) && !selectedIds.has(next[i + 1].id)) {
		const temp = next[i + 1];
		next[i + 1] = next[i];
		next[i] = temp;
	}
	return next;
}
//#endregion
export { validateGalleryFile as _, galleryBulkDeleteSchema as a, galleryImageUpdateSchema as c, getGalleryTileClass as d, isAllowedGalleryFileName as f, sortGalleryImages as g, reorderSelectedImages as h, formatTitleFromFilename as i, galleryReorderSchema as l, prepareGalleryImageForUpload as m, GALLERY_MAX_FILE_SIZE_BYTES as n, galleryBulkVisibilitySchema as o, isAllowedGalleryMimeType as p, formatBytes as r, galleryImageIdSchema as s, GALLERY_BUCKET_NAME as t, galleryToggleVisibilitySchema as u };
