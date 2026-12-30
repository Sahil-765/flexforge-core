import { n as __toESM } from "../_runtime.mjs";
import { t as emailSchema } from "./lead-schema-7AzSqu5d.mjs";
import { c as utcToIstInputValue, i as getOfferStatus, n as formatOfferRewardLabel, o as istInputValueToUtcIso, r as getDefaultIstDateTimeRange, s as sortOffersByPriorityAndExpiry, t as formatIstDateTime } from "./offer-utils-YSBODAAC.mjs";
import { _ as validateGalleryFile, g as sortGalleryImages, h as reorderSelectedImages, i as formatTitleFromFilename, m as prepareGalleryImageForUpload, r as formatBytes } from "./gallery-utils-Cq0HSEeN.mjs";
import { n as offerInputSchema, r as offerUpdateSchema } from "./offer-schema-BmE_RjvV.mjs";
import { _ as toggleOfferStatus, a as deleteOffer, c as getAllGalleryImages, f as hero_default, g as toggleGalleryVisibility, i as deleteGalleryImage, l as getAllOffers, m as seedDefaultGalleryImages, n as bulkUpdateGalleryVisibility, p as reorderGalleryImages, r as createOffer, t as bulkDeleteGalleryImages, v as updateGalleryImage, y as updateOffer } from "./gallery-server-DkzdfpU3.mjs";
import { a as require_react, i as require_jsx_runtime, r as useQueryClient } from "../_libs/react+tanstack__react-query.mjs";
import { E as MessageSquare, F as Image, H as EyeOff, I as ImagePlus, J as CircleCheck, K as Download, M as Lock, N as LoaderCircle, R as GripVertical, S as Pencil, U as ExternalLink, V as Eye, Y as CircleAlert, Z as ChevronRight, _ as RotateCcw, a as UserCheck, b as Plus, c as Trash2, f as Square, g as Search, h as ShieldAlert, j as LogOut, l as Tag, m as Sparkles, n as X, o as Upload, ot as ArrowDown, p as SquareCheckBig, q as Clock, r as Users, rt as ArrowUp, st as Archive, tt as Calendar, v as RefreshCw, y as Power } from "../_libs/lucide-react.mjs";
import { a as SafeImage, i as OfferCard, r as Gallery, s as useReveal } from "./Gallery-D5oJf0TG.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-Dm9nRRgV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function getInitialFormState(offer) {
	if (offer) return {
		title: offer.title,
		description: offer.description,
		category: offer.category,
		discount_type: offer.discount_type,
		discount_value: offer.discount_value != null ? String(offer.discount_value) : "",
		benefit_description: offer.benefit_description ?? "",
		start_at: utcToIstInputValue(offer.start_at),
		expires_at: utcToIstInputValue(offer.expires_at),
		priority: String(offer.priority),
		is_enabled: offer.is_enabled
	};
	const defaults = getDefaultIstDateTimeRange();
	return {
		title: "",
		description: "",
		category: "regular",
		discount_type: "percentage",
		discount_value: "",
		benefit_description: "",
		start_at: defaults.startAt,
		expires_at: defaults.expiresAt,
		priority: "10",
		is_enabled: true
	};
}
function OfferForm({ offer, onClose, onSaved }) {
	const isEditing = Boolean(offer);
	const [formState, setFormState] = (0, import_react.useState)(() => getInitialFormState(offer));
	const [fieldErrors, setFieldErrors] = (0, import_react.useState)({});
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const [showPreview, setShowPreview] = (0, import_react.useState)(false);
	const previewOffer = {
		id: offer?.id ?? "preview-offer",
		title: formState.title.trim() || "Sample Offer Title",
		description: formState.description.trim() || "Describe the promotional offer, eligibility, or training perk here.",
		category: formState.category,
		discount_type: formState.discount_type,
		discount_value: formState.discount_type === "benefit" || !formState.discount_value.trim() ? null : Number(formState.discount_value) || 0,
		benefit_description: formState.benefit_description.trim() || null,
		start_at: istInputValueToUtcIso(formState.start_at) ?? (/* @__PURE__ */ new Date()).toISOString(),
		expires_at: istInputValueToUtcIso(formState.expires_at) ?? new Date(Date.now() + 7 * 864e5).toISOString(),
		priority: Number.parseInt(formState.priority, 10) || 0,
		is_enabled: formState.is_enabled,
		created_at: offer?.created_at ?? (/* @__PURE__ */ new Date()).toISOString(),
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	};
	const clearError = (field) => {
		if (fieldErrors[field]) setFieldErrors((prev) => ({
			...prev,
			[field]: void 0
		}));
	};
	const handleSubmit = async (event) => {
		event.preventDefault();
		setFieldErrors({});
		const rawPayload = {
			...isEditing && offer ? { id: offer.id } : {},
			title: formState.title,
			description: formState.description,
			category: formState.category,
			discount_type: formState.discount_type,
			discount_value: formState.discount_type === "benefit" ? null : formState.discount_value,
			benefit_description: formState.benefit_description,
			start_at: formState.start_at,
			expires_at: formState.expires_at,
			priority: formState.priority,
			is_enabled: formState.is_enabled
		};
		const parsed = (isEditing ? offerUpdateSchema : offerInputSchema).safeParse(rawPayload);
		if (!parsed.success) {
			const nextErrors = {};
			for (const issue of parsed.error.issues) {
				const key = issue.path[0];
				if (typeof key === "string" && !nextErrors[key]) nextErrors[key] = issue.message;
			}
			setFieldErrors(nextErrors);
			toast.error("Please fix the highlighted offer fields.");
			return;
		}
		setIsSubmitting(true);
		try {
			const result = isEditing ? await updateOffer({ data: rawPayload }) : await createOffer({ data: rawPayload });
			if (!result.ok) {
				if (result.fieldErrors) {
					const serverErrors = {};
					for (const [key, msgs] of Object.entries(result.fieldErrors)) if (msgs?.[0]) serverErrors[key] = msgs[0];
					setFieldErrors(serverErrors);
				}
				toast.error(result.error || "Unable to save offer.");
				return;
			}
			if (!result.offer) {
				toast.error("Unable to save offer.");
				return;
			}
			toast.success(isEditing ? "Offer updated successfully." : "Offer created successfully.");
			onSaved(result.offer, isEditing);
		} catch (error) {
			console.error("Failed to save offer", error);
			toast.error(error instanceof Error ? error.message : "Failed to save offer.");
		} finally {
			setIsSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center px-4 py-6 bg-background/85 backdrop-blur-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass w-full max-w-4xl rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[92vh]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-b border-border/80 px-6 py-4 flex items-center justify-between bg-secondary/15 shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg tracking-wider uppercase text-foreground",
					children: isEditing ? "Edit Offer" : "Create New Offer"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-muted-foreground mt-0.5",
					children: "All schedule inputs use Asia/Kolkata (IST) business time and are stored in UTC."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowPreview((prev) => !prev),
						className: "btn-outline py-1.5! px-3! text-[11px]! inline-flex items-center gap-1.5",
						children: [showPreview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), showPreview ? "Hide Preview" : "Live Preview"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "p-1.5 text-muted-foreground hover:text-foreground border border-border/60 hover:bg-secondary/40 rounded-md transition-colors",
						"aria-label": "Close offer form",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-y-auto p-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `grid gap-8 ${showPreview ? "lg:grid-cols-5" : "grid-cols-1"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmit,
						noValidate: true,
						className: `space-y-5 ${showPreview ? "lg:col-span-3" : ""}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "offer_title",
									className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2",
									children: "Offer Title *"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "offer_title",
									type: "text",
									value: formState.title,
									onChange: (e) => {
										clearError("title");
										setFormState((prev) => ({
											...prev,
											title: e.target.value
										}));
									},
									placeholder: "e.g. Diwali Transformation Pass",
									className: "w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-silver transition-colors"
								}),
								fieldErrors.title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-xs text-red-400",
									children: fieldErrors.title
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "offer_description",
									className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2",
									children: "Description *"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									id: "offer_description",
									rows: 3,
									value: formState.description,
									onChange: (e) => {
										clearError("description");
										setFormState((prev) => ({
											...prev,
											description: e.target.value
										}));
									},
									placeholder: "Explain what members get with this offer...",
									className: "w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-silver transition-colors resize-none"
								}),
								fieldErrors.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-xs text-red-400",
									children: fieldErrors.description
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid sm:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "offer_category",
									className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2",
									children: "Category *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "offer_category",
									value: formState.category,
									onChange: (e) => setFormState((prev) => ({
										...prev,
										category: e.target.value
									})),
									className: "w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-silver transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "regular",
										className: "bg-card text-foreground",
										children: "Regular"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "festival",
										className: "bg-card text-foreground",
										children: "Festival"
									})]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "offer_discount_type",
									className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2",
									children: "Discount Type *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "offer_discount_type",
									value: formState.discount_type,
									onChange: (e) => {
										const nextType = e.target.value;
										clearError("discount_value");
										clearError("benefit_description");
										setFormState((prev) => ({
											...prev,
											discount_type: nextType,
											discount_value: nextType === "benefit" ? "" : prev.discount_value
										}));
									},
									className: "w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-silver transition-colors",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "percentage",
											className: "bg-card text-foreground",
											children: "Percentage (%)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "fixed",
											className: "bg-card text-foreground",
											children: "Fixed Amount (₹)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "benefit",
											className: "bg-card text-foreground",
											children: "Custom Benefit"
										})
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid sm:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										htmlFor: "offer_discount_value",
										className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2",
										children: [
											"Discount Value",
											" ",
											formState.discount_type === "benefit" ? "(Optional / Not Used)" : formState.discount_type === "percentage" ? "(%)" : "(₹)"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "offer_discount_value",
										type: "number",
										min: "0",
										max: formState.discount_type === "percentage" ? "100" : void 0,
										step: "any",
										disabled: formState.discount_type === "benefit",
										value: formState.discount_value,
										onChange: (e) => {
											clearError("discount_value");
											setFormState((prev) => ({
												...prev,
												discount_value: e.target.value
											}));
										},
										placeholder: formState.discount_type === "benefit" ? "Not needed for Custom Benefit" : formState.discount_type === "percentage" ? "e.g. 20" : "e.g. 1500",
										className: "w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-silver transition-colors disabled:opacity-45"
									}),
									fieldErrors.discount_value && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 text-xs text-red-400",
										children: fieldErrors.discount_value
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										htmlFor: "offer_benefit_description",
										className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2",
										children: [
											"Custom Benefit Description",
											" ",
											formState.discount_type === "benefit" ? "*" : "(Optional bonus)"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "offer_benefit_description",
										type: "text",
										value: formState.benefit_description,
										onChange: (e) => {
											clearError("benefit_description");
											setFormState((prev) => ({
												...prev,
												benefit_description: e.target.value
											}));
										},
										placeholder: "e.g. 2 Free Personal Training Sessions",
										className: "w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-silver transition-colors"
									}),
									fieldErrors.benefit_description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 text-xs text-red-400",
										children: fieldErrors.benefit_description
									})
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid sm:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "offer_start_at",
										className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2",
										children: "Start Date & Time (IST) *"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "offer_start_at",
										type: "datetime-local",
										value: formState.start_at,
										onChange: (e) => {
											clearError("start_at");
											setFormState((prev) => ({
												...prev,
												start_at: e.target.value
											}));
										},
										className: "w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-silver transition-colors"
									}),
									fieldErrors.start_at && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 text-xs text-red-400",
										children: fieldErrors.start_at
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "offer_expires_at",
										className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2",
										children: "Expiry Date & Time (IST) *"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "offer_expires_at",
										type: "datetime-local",
										value: formState.expires_at,
										onChange: (e) => {
											clearError("expires_at");
											setFormState((prev) => ({
												...prev,
												expires_at: e.target.value
											}));
										},
										className: "w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-silver transition-colors"
									}),
									fieldErrors.expires_at && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 text-xs text-red-400",
										children: fieldErrors.expires_at
									})
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid sm:grid-cols-2 gap-4 items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "offer_priority",
										className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2",
										children: "Display Priority *"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "offer_priority",
										type: "number",
										step: "1",
										value: formState.priority,
										onChange: (e) => {
											clearError("priority");
											setFormState((prev) => ({
												...prev,
												priority: e.target.value
											}));
										},
										className: "w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-silver transition-colors"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] text-muted-foreground",
										children: "Higher number appears first. Ties break by earliest expiry."
									}),
									fieldErrors.priority && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-red-400",
										children: fieldErrors.priority
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center justify-between gap-3 rounded-lg border border-border bg-background/40 px-4 py-3 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-display text-xs tracking-[0.2em] uppercase text-foreground",
											children: "Offer Enabled"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] text-muted-foreground",
											children: formState.is_enabled ? "Active within scheduled window" : "Hidden from public website"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: formState.is_enabled,
											onChange: (e) => setFormState((prev) => ({
												...prev,
												is_enabled: e.target.checked
											})),
											className: "h-4 w-4 accent-foreground"
										})]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-4 flex items-center justify-end gap-3 border-t border-border/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onClose,
									className: "btn-outline py-2! px-4! text-xs! font-display tracking-widest",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isSubmitting,
									className: "btn-primary py-2! px-5! text-xs! font-semibold font-display tracking-widest disabled:opacity-60",
									children: isSubmitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), " Saving..."]
									}) : isEditing ? "Save Changes" : "Create Offer"
								})]
							})
						]
					}), showPreview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-2 space-y-3 border-t lg:border-t-0 lg:border-l border-border/60 pt-6 lg:pt-0 lg:pl-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-xs tracking-[0.25em] uppercase text-silver",
							children: "Public Card Preview"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfferCard, {
							offer: previewOffer,
							isPreview: true
						})]
					})]
				})
			})]
		})
	});
}
var STATUS_BADGE_MAP = {
	active: {
		label: "Active",
		className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25"
	},
	upcoming: {
		label: "Upcoming",
		className: "bg-sky-500/10 text-sky-400 border-sky-500/25"
	},
	expired: {
		label: "Expired",
		className: "bg-rose-500/10 text-rose-400 border-rose-500/25"
	},
	disabled: {
		label: "Disabled",
		className: "bg-amber-500/10 text-amber-400 border-amber-500/25"
	}
};
function AdminOffersManager({ refreshSignal = 0 }) {
	const queryClient = useQueryClient();
	const [offers, setOffers] = (0, import_react.useState)([]);
	const [isLoading, setIsLoading] = (0, import_react.useState)(true);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [isFormOpen, setIsFormOpen] = (0, import_react.useState)(false);
	const [editingOffer, setEditingOffer] = (0, import_react.useState)(null);
	const [previewOffer, setPreviewOffer] = (0, import_react.useState)(null);
	const [confirmDeleteOffer, setConfirmDeleteOffer] = (0, import_react.useState)(null);
	const [togglingId, setTogglingId] = (0, import_react.useState)(null);
	const [updatingPriorityId, setUpdatingPriorityId] = (0, import_react.useState)(null);
	const [isDeleting, setIsDeleting] = (0, import_react.useState)(false);
	const loadOffers = async () => {
		setIsLoading(true);
		try {
			const result = await getAllOffers();
			if (result.ok) setOffers(sortOffersByPriorityAndExpiry(result.offers));
			else toast.error(result.error || "Failed to load offers.");
		} catch (error) {
			console.error("Failed to fetch admin offers", error);
			toast.error("Failed to fetch offers from server.");
		} finally {
			setIsLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadOffers();
	}, [refreshSignal]);
	const stats = (0, import_react.useMemo)(() => {
		const now = /* @__PURE__ */ new Date();
		let active = 0;
		let upcoming = 0;
		let expired = 0;
		let disabled = 0;
		for (const offer of offers) {
			const status = getOfferStatus(offer, now);
			if (status === "active") active += 1;
			else if (status === "upcoming") upcoming += 1;
			else if (status === "expired") expired += 1;
			else disabled += 1;
		}
		return {
			total: offers.length,
			active,
			upcoming,
			expired,
			disabled
		};
	}, [offers]);
	const filteredOffers = (0, import_react.useMemo)(() => {
		const query = searchQuery.trim().toLowerCase();
		const now = /* @__PURE__ */ new Date();
		return offers.filter((offer) => {
			const status = getOfferStatus(offer, now);
			if (!(statusFilter === "all" || status === statusFilter)) return false;
			if (!query) return true;
			return offer.title.toLowerCase().includes(query) || offer.description.toLowerCase().includes(query) || offer.category.toLowerCase().includes(query) || (offer.benefit_description ?? "").toLowerCase().includes(query);
		});
	}, [
		offers,
		searchQuery,
		statusFilter
	]);
	const handleToggleEnabled = async (offer) => {
		setTogglingId(offer.id);
		try {
			const result = await toggleOfferStatus({ data: {
				id: offer.id,
				is_enabled: !offer.is_enabled
			} });
			if (result.ok && result.offer) {
				setOffers((prev) => sortOffersByPriorityAndExpiry(prev.map((item) => item.id === offer.id ? result.offer : item)));
				queryClient.invalidateQueries({ queryKey: ["active-offers"] });
				toast.success(result.offer.is_enabled ? "Offer activated." : "Offer deactivated.");
			} else toast.error(result.ok ? "Failed to update status." : result.error);
		} catch {
			toast.error("Network error updating offer status.");
		} finally {
			setTogglingId(null);
		}
	};
	const handleChangePriority = async (offer, delta) => {
		const nextPriority = Math.max(-9999, Math.min(9999, offer.priority + delta));
		if (nextPriority === offer.priority) return;
		setUpdatingPriorityId(offer.id);
		try {
			const result = await updateOffer({ data: {
				id: offer.id,
				title: offer.title,
				description: offer.description,
				category: offer.category,
				discount_type: offer.discount_type,
				discount_value: offer.discount_type === "benefit" ? null : offer.discount_value,
				benefit_description: offer.benefit_description,
				start_at: utcToIstInputValue(offer.start_at),
				expires_at: utcToIstInputValue(offer.expires_at),
				priority: nextPriority,
				is_enabled: offer.is_enabled
			} });
			if (result.ok && result.offer) {
				setOffers((prev) => sortOffersByPriorityAndExpiry(prev.map((item) => item.id === offer.id ? result.offer : item)));
				queryClient.invalidateQueries({ queryKey: ["active-offers"] });
				toast.success(`Priority updated to ${nextPriority}.`);
			} else toast.error(result.ok ? "Failed to update priority." : result.error);
		} catch {
			toast.error("Failed to update offer priority.");
		} finally {
			setUpdatingPriorityId(null);
		}
	};
	const handleConfirmDelete = async () => {
		if (!confirmDeleteOffer) return;
		setIsDeleting(true);
		try {
			const result = await deleteOffer({ data: { id: confirmDeleteOffer.id } });
			if (result.ok) {
				setOffers((prev) => prev.filter((item) => item.id !== confirmDeleteOffer.id));
				queryClient.invalidateQueries({ queryKey: ["active-offers"] });
				toast.success(`Deleted offer "${confirmDeleteOffer.title}".`);
				setConfirmDeleteOffer(null);
			} else toast.error(result.error || "Failed to delete offer.");
		} catch {
			toast.error("Network error deleting offer.");
		} finally {
			setIsDeleting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-in fade-in duration-300",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
				children: [
					{
						label: "Total Offers",
						value: stats.total,
						icon: Tag,
						color: "text-blue-400"
					},
					{
						label: "Currently Active",
						value: stats.active,
						icon: Sparkles,
						color: "text-emerald-400"
					},
					{
						label: "Upcoming Scheduled",
						value: stats.upcoming,
						icon: Clock,
						color: "text-sky-400"
					},
					{
						label: "Expired / Disabled",
						value: stats.expired + stats.disabled,
						icon: Calendar,
						color: "text-amber-400"
					}
				].map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass rounded-xl p-5 border border-border flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground",
						children: card.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-3xl sm:text-4xl mt-1.5 text-foreground",
						children: card.value
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-10 w-10 rounded-lg bg-background/80 border border-border flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(card.icon, { className: `h-5 w-5 ${card.color}` })
					})]
				}, card.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass rounded-xl p-4 border border-border flex flex-col lg:flex-row lg:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center gap-3 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1 max-w-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							placeholder: "Search offers by title, category, or benefit...",
							className: "w-full bg-background/50 border border-border rounded-md pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-silver transition-colors placeholder:text-muted-foreground/40"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-1.5 bg-background/60 p-1 border border-border rounded-lg font-display self-start sm:self-auto",
						children: [
							{
								id: "all",
								label: "All"
							},
							{
								id: "active",
								label: "Active"
							},
							{
								id: "upcoming",
								label: "Upcoming"
							},
							{
								id: "expired",
								label: "Expired"
							},
							{
								id: "disabled",
								label: "Disabled"
							}
						].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStatusFilter(tab.id),
							className: `px-3 py-1.5 rounded-md text-[10px] tracking-wider uppercase font-medium transition-all ${statusFilter === tab.id ? "bg-foreground text-background font-semibold" : "text-muted-foreground hover:text-foreground"}`,
							children: tab.label
						}, tab.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setEditingOffer(null);
						setIsFormOpen(true);
					},
					className: "btn-primary py-2.5! px-5! text-xs! font-semibold inline-flex items-center gap-1.5 self-start lg:self-auto font-display tracking-widest",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Create Offer"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "glass rounded-xl border border-border overflow-hidden shadow-lg",
				children: isLoading && offers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-24 text-center flex flex-col items-center justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-silver" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground font-display tracking-widest uppercase",
						children: "Loading Offers..."
					})]
				}) : filteredOffers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-20 text-center flex flex-col items-center justify-center gap-3 px-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-10 w-10 text-muted-foreground/60" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg tracking-wider uppercase text-silver",
							children: "No Offers Found"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground max-w-sm",
							children: searchQuery || statusFilter !== "all" ? "Try clearing your search or status filter." : "Create your first regular or festival promotion to showcase on the website."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left border-collapse text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border bg-secondary/15",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground",
									children: "Offer"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground",
									children: "Discount / Benefit"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground",
									children: "Schedule (IST)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground",
									children: "Priority"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground",
									children: "Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground text-right",
									children: "Actions"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-border/60",
							children: filteredOffers.map((offer) => {
								const statusMeta = STATUS_BADGE_MAP[getOfferStatus(offer)];
								const isFestival = offer.category === "festival";
								const rewardLabel = formatOfferRewardLabel(offer);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "hover:bg-secondary/15 transition-colors",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-6 py-4 max-w-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-foreground",
													children: offer.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `px-2 py-0.5 rounded-full text-[10px] font-display uppercase tracking-wider border ${isFestival ? "bg-amber-500/15 text-amber-300 border-amber-400/35" : "bg-secondary text-silver border-border"}`,
													children: isFestival ? "Festival" : "Regular"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground mt-1 line-clamp-2",
												children: offer.description
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-6 py-4 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-display text-lg text-foreground",
												children: rewardLabel
											}), offer.discount_type !== "benefit" && offer.benefit_description ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[11px] text-muted-foreground max-w-[200px] truncate",
												children: ["+ ", offer.benefit_description]
											}) : null]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-6 py-4 whitespace-nowrap text-xs text-muted-foreground space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground/80 font-medium",
													children: "Start:"
												}),
												" ",
												formatIstDateTime(offer.start_at)
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground/80 font-medium",
													children: "Expiry:"
												}),
												" ",
												formatIstDateTime(offer.expires_at)
											] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-6 py-4 whitespace-nowrap",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "inline-flex items-center gap-1.5 rounded-md border border-border bg-background/50 px-2 py-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: updatingPriorityId === offer.id,
														onClick: () => handleChangePriority(offer, -1),
														className: "p-1 text-muted-foreground hover:text-foreground disabled:opacity-40",
														title: "Decrease priority",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "h-3.5 w-3.5" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "min-w-[2ch] text-center font-display text-sm text-foreground tabular-nums",
														children: offer.priority
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: updatingPriorityId === offer.id,
														onClick: () => handleChangePriority(offer, 1),
														className: "p-1 text-muted-foreground hover:text-foreground disabled:opacity-40",
														title: "Increase priority",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "h-3.5 w-3.5" })
													})
												]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-6 py-4 whitespace-nowrap",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-display font-semibold uppercase tracking-wider border ${statusMeta.className}`,
												children: statusMeta.label
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-6 py-4 whitespace-nowrap text-right",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-end gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => handleToggleEnabled(offer),
														disabled: togglingId === offer.id,
														className: `p-2 rounded-md border transition-all ${offer.is_enabled ? "border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10" : "border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40"}`,
														title: offer.is_enabled ? "Deactivate offer" : "Activate offer",
														children: togglingId === offer.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { className: "h-4 w-4" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setPreviewOffer(offer),
														className: "p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/40 rounded-md border border-border transition-all",
														title: "Preview public card",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															setEditingOffer(offer);
															setIsFormOpen(true);
														},
														className: "p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/40 rounded-md border border-border transition-all",
														title: "Edit offer",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setConfirmDeleteOffer(offer),
														className: "p-2 text-muted-foreground hover:text-red-400 hover:bg-red-500/10 rounded-md border border-border hover:border-red-500/20 transition-all",
														title: "Delete offer",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
													})
												]
											})
										})
									]
								}, offer.id);
							})
						})]
					})
				})
			}),
			isFormOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfferForm, {
				offer: editingOffer,
				onClose: () => {
					setIsFormOpen(false);
					setEditingOffer(null);
				},
				onSaved: (savedOffer, isEdit) => {
					setOffers((prev) => sortOffersByPriorityAndExpiry(isEdit ? prev.map((item) => item.id === savedOffer.id ? savedOffer : item) : [savedOffer, ...prev]));
					queryClient.invalidateQueries({ queryKey: ["active-offers"] });
					setIsFormOpen(false);
					setEditingOffer(null);
				}
			}),
			previewOffer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center px-4 py-6 bg-background/85 backdrop-blur-sm",
				onClick: () => setPreviewOffer(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass w-full max-w-lg rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-b border-border/80 px-6 py-4 flex items-center justify-between bg-secondary/15",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base tracking-wider uppercase text-foreground",
							children: "Website Offer Preview"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-muted-foreground",
							children: [
								"Status: ",
								STATUS_BADGE_MAP[getOfferStatus(previewOffer)].label,
								" · Priority",
								" ",
								previewOffer.priority
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPreviewOffer(null),
							className: "p-1.5 text-muted-foreground hover:text-foreground border border-border/60 hover:bg-secondary/40 rounded-md transition-colors",
							"aria-label": "Close preview",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfferCard, {
							offer: previewOffer,
							isPreview: true
						})
					})]
				})
			}),
			confirmDeleteOffer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center px-4 bg-background/85 backdrop-blur-sm",
				onClick: () => !isDeleting && setConfirmDeleteOffer(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass w-full max-w-md rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b border-border/80 px-6 py-4 bg-secondary/15",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg tracking-wider uppercase text-foreground",
							children: "Delete Offer"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground leading-relaxed",
							children: [
								"Are you sure you want to permanently delete",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-foreground font-semibold",
									children: [
										"\"",
										confirmDeleteOffer.title,
										"\""
									]
								}),
								"? Existing customer enquiries will be preserved with their offer reference cleared."
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 flex items-center justify-end gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isDeleting,
								onClick: () => setConfirmDeleteOffer(null),
								className: "btn-outline py-2! px-4! text-xs! font-display tracking-widest",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isDeleting,
								onClick: handleConfirmDelete,
								className: "inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 text-xs font-display tracking-widest uppercase transition-colors disabled:opacity-60",
								children: isDeleting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), " Deleting..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), " Delete Offer"] })
							})]
						})]
					})]
				})
			})
		]
	});
}
function uploadSingleFileWithProgress(formData, onProgress) {
	return new Promise((resolve) => {
		const xhr = new XMLHttpRequest();
		xhr.open("POST", "/api/admin/gallery/upload", true);
		xhr.withCredentials = true;
		xhr.upload.onprogress = (event) => {
			if (event.lengthComputable && event.total > 0) onProgress(Math.min(99, Math.round(event.loaded / event.total * 100)));
		};
		xhr.onload = () => {
			try {
				const data = JSON.parse(xhr.responseText || "{}");
				if (xhr.status >= 200 && xhr.status < 300 && data.ok && data.image) {
					onProgress(100);
					resolve({
						ok: true,
						image: data.image,
						autoHiddenDueToLimit: data.autoHiddenDueToLimit
					});
				} else resolve({
					ok: false,
					error: data.error || `Upload failed (HTTP ${xhr.status})`
				});
			} catch {
				resolve({
					ok: false,
					error: `Invalid server response (HTTP ${xhr.status})`
				});
			}
		};
		xhr.onerror = () => {
			resolve({
				ok: false,
				error: "Network error during image upload."
			});
		};
		xhr.send(formData);
	});
}
function GalleryUploadModal({ onClose, onUploaded }) {
	const [queue, setQueue] = (0, import_react.useState)([]);
	const [isDraggingOver, setIsDraggingOver] = (0, import_react.useState)(false);
	const [isUploading, setIsUploading] = (0, import_react.useState)(false);
	const fileInputRef = (0, import_react.useRef)(null);
	const queueRef = (0, import_react.useRef)([]);
	(0, import_react.useEffect)(() => {
		queueRef.current = queue;
	}, [queue]);
	(0, import_react.useEffect)(() => {
		return () => {
			for (const item of queueRef.current) URL.revokeObjectURL(item.previewUrl);
		};
	}, []);
	const addFiles = (fileList) => {
		const incoming = Array.from(fileList);
		if (incoming.length === 0) return;
		const nextItems = [];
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
				error: check.valid ? void 0 : check.error
			});
		}
		setQueue((prev) => [...prev, ...nextItems]);
	};
	const removeItem = (localId) => {
		setQueue((prev) => {
			const target = prev.find((item) => item.localId === localId);
			if (target) URL.revokeObjectURL(target.previewUrl);
			return prev.filter((item) => item.localId !== localId);
		});
	};
	const updateItem = (localId, patch) => {
		setQueue((prev) => prev.map((item) => item.localId === localId ? {
			...item,
			...patch
		} : item));
	};
	const runUploads = async (onlyIds) => {
		const candidates = queueRef.current.filter((item) => {
			if (onlyIds && !onlyIds.has(item.localId)) return false;
			return item.status === "ready" || (onlyIds ? item.status === "error" : false);
		});
		if (candidates.length === 0) {
			toast.error("No valid images ready to upload.");
			return;
		}
		setIsUploading(true);
		const uploadedImages = [];
		let autoHiddenCount = 0;
		let failedCount = 0;
		for (const candidate of candidates) {
			const liveItem = queueRef.current.find((q) => q.localId === candidate.localId);
			if (!liveItem) continue;
			updateItem(liveItem.localId, {
				status: "compressing",
				progress: 0,
				error: void 0
			});
			const prepared = await prepareGalleryImageForUpload(liveItem.file);
			if (!prepared.ok) {
				failedCount += 1;
				updateItem(liveItem.localId, {
					status: "error",
					progress: 0,
					error: prepared.error
				});
				continue;
			}
			const compressedNote = prepared.compressed ? `Compressed from ${formatBytes(liveItem.file.size)} to ${formatBytes(prepared.file.size)}` : void 0;
			updateItem(liveItem.localId, {
				status: "uploading",
				progress: 5,
				compressedNote
			});
			const formData = new FormData();
			formData.append("file", prepared.file);
			formData.append("title", liveItem.title.trim() || formatTitleFromFilename(liveItem.file.name));
			formData.append("description", liveItem.description.trim());
			formData.append("is_published", String(liveItem.is_published));
			const res = await uploadSingleFileWithProgress(formData, (percent) => {
				updateItem(liveItem.localId, { progress: percent });
			});
			if (res.ok) {
				uploadedImages.push(res.image);
				if (res.autoHiddenDueToLimit) autoHiddenCount += 1;
				updateItem(liveItem.localId, {
					status: "uploaded",
					progress: 100
				});
			} else {
				failedCount += 1;
				updateItem(liveItem.localId, {
					status: "error",
					progress: 0,
					error: res.error
				});
			}
		}
		setIsUploading(false);
		if (uploadedImages.length > 0) {
			onUploaded(uploadedImages);
			toast.success(`Uploaded ${uploadedImages.length} image${uploadedImages.length === 1 ? "" : "s"} successfully.`);
			if (autoHiddenCount > 0) toast.info(`${autoHiddenCount} image${autoHiddenCount === 1 ? " was" : "s were"} saved to Hidden because the public gallery already has 8 published photos.`);
		}
		if (failedCount > 0) toast.error(`${failedCount} image${failedCount === 1 ? "" : "s"} failed to upload. Check errors below.`);
		else if (uploadedImages.length > 0) onClose();
	};
	const readyCount = queue.filter((i) => i.status === "ready").length;
	const errorCount = queue.filter((i) => i.status === "error").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center px-4 py-6 bg-background/85 backdrop-blur-sm",
		onClick: () => !isUploading && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass w-full max-w-4xl rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b border-border/80 px-6 py-4 flex items-center justify-between bg-secondary/15 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg tracking-wider uppercase text-foreground",
						children: "Upload Gallery Photos"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-muted-foreground mt-0.5",
						children: "Supports JPG, JPEG, PNG, and WebP up to 5 MB per image (large photos are compressed automatically)."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: isUploading,
						onClick: onClose,
						"aria-label": "Close upload dialog",
						className: "p-1.5 text-muted-foreground hover:text-foreground border border-border/60 hover:bg-secondary/40 rounded-md transition-colors disabled:opacity-40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 overflow-y-auto space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onDragOver: (e) => {
							e.preventDefault();
							setIsDraggingOver(true);
						},
						onDragLeave: () => setIsDraggingOver(false),
						onDrop: (e) => {
							e.preventDefault();
							setIsDraggingOver(false);
							if (!isUploading && e.dataTransfer.files?.length) addFiles(e.dataTransfer.files);
						},
						onClick: () => !isUploading && fileInputRef.current?.click(),
						className: `cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-all ${isDraggingOver ? "border-silver bg-secondary/35" : "border-border hover:border-silver/60 bg-background/40"} ${isUploading ? "opacity-60 pointer-events-none" : ""}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileInputRef,
								type: "file",
								accept: ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp",
								multiple: true,
								className: "hidden",
								onChange: (e) => {
									if (e.target.files?.length) {
										addFiles(e.target.files);
										e.target.value = "";
									}
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto grid h-12 w-12 place-items-center rounded-full border border-border bg-card text-silver",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 font-display text-base tracking-wider uppercase text-foreground",
								children: "Drag & drop photos here, or click to select"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "Select one or multiple images to preview and customize before uploading."
							})
						]
					}), queue.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-display tracking-[0.2em] uppercase text-silver",
								children: [
									"Upload Queue (",
									queue.length,
									")"
								]
							}), errorCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isUploading,
								onClick: () => runUploads(new Set(queue.filter((q) => q.status === "error").map((q) => q.localId))),
								className: "inline-flex items-center gap-1 text-amber-300 hover:underline font-display tracking-wider uppercase",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3 w-3" }),
									" Retry Failed (",
									errorCount,
									")"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: queue.map((item) => {
								const locked = item.status === "compressing" || item.status === "uploading" || item.status === "uploaded";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-border bg-background/50 p-4 flex flex-col sm:flex-row gap-4 items-start",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: item.previewUrl,
										alt: item.title,
										className: "h-24 w-24 sm:h-28 sm:w-28 rounded-md object-cover border border-border shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1 min-w-0 w-full space-y-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] text-muted-foreground truncate",
													children: [
														item.file.name,
														" · ",
														formatBytes(item.file.size),
														item.compressedNote ? ` (${item.compressedNote})` : ""
													]
												}), !isUploading && item.status !== "uploaded" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => removeItem(item.localId),
													"aria-label": "Remove from queue",
													className: "p-1 text-muted-foreground hover:text-red-400 transition-colors",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid sm:grid-cols-2 gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													disabled: locked,
													value: item.title,
													onChange: (e) => updateItem(item.localId, { title: e.target.value }),
													placeholder: "Image title",
													className: "w-full bg-background/70 border border-border rounded-md px-3 py-1.5 text-xs text-foreground focus:outline-none focus:border-silver disabled:opacity-60"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													disabled: locked,
													value: item.description,
													onChange: (e) => updateItem(item.localId, { description: e.target.value }),
													placeholder: "Optional description",
													className: "w-full bg-background/70 border border-border rounded-md px-3 py-1.5 text-xs text-foreground focus:outline-none focus:border-silver disabled:opacity-60"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-3 pt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "inline-flex items-center gap-2 text-xs text-muted-foreground cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "checkbox",
														disabled: locked,
														checked: item.is_published,
														onChange: (e) => updateItem(item.localId, { is_published: e.target.checked }),
														className: "h-3.5 w-3.5 accent-foreground"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Publish immediately to public gallery (otherwise saved in Hidden)" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs",
													children: [
														item.status === "compressing" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center gap-1.5 text-sky-400",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), " Optimizing..."]
														}),
														item.status === "uploading" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center gap-1.5 text-silver",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }),
																" Uploading",
																" ",
																item.progress,
																"%"
															]
														}),
														item.status === "uploaded" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center gap-1.5 text-emerald-400",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), " Uploaded"]
														}),
														item.status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center gap-1.5 text-red-400",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-3.5 w-3.5" }),
																" ",
																item.error
															]
														})
													]
												})]
											}),
											(item.status === "uploading" || item.status === "uploaded") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-1.5 w-full rounded-full bg-secondary overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `h-full transition-all duration-200 ${item.status === "uploaded" ? "bg-emerald-400" : "bg-silver"}`,
													style: { width: `${item.progress}%` }
												})
											})
										]
									})]
								}, item.localId);
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-border/80 px-6 py-4 flex items-center justify-between gap-3 bg-secondary/15 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-muted-foreground",
						children: readyCount > 0 ? `${readyCount} ready to upload` : "Add images to start uploading"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: isUploading,
							onClick: onClose,
							className: "btn-outline py-2! px-4! text-xs! font-display tracking-widest",
							children: "Close"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: isUploading || readyCount === 0,
							onClick: () => runUploads(),
							className: "btn-primary py-2! px-5! text-xs! font-semibold font-display tracking-widest inline-flex items-center gap-1.5 disabled:opacity-50",
							children: isUploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), " Uploading..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5" }),
								" Upload",
								" ",
								readyCount > 0 ? `(${readyCount})` : ""
							] })
						})]
					})]
				})
			]
		})
	});
}
function AdminGalleryManager({ refreshSignal = 0 }) {
	const queryClient = useQueryClient();
	const [images, setImages] = (0, import_react.useState)([]);
	const [isLoading, setIsLoading] = (0, import_react.useState)(true);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [visibilityFilter, setVisibilityFilter] = (0, import_react.useState)("all");
	const [selectedIds, setSelectedIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [isUploadOpen, setIsUploadOpen] = (0, import_react.useState)(false);
	const [isPreviewOpen, setIsPreviewOpen] = (0, import_react.useState)(false);
	const [editingImage, setEditingImage] = (0, import_react.useState)(null);
	const [editTitle, setEditTitle] = (0, import_react.useState)("");
	const [editDescription, setEditDescription] = (0, import_react.useState)("");
	const [editPublished, setEditPublished] = (0, import_react.useState)(true);
	const [isSavingEdit, setIsSavingEdit] = (0, import_react.useState)(false);
	const [confirmDeleteTarget, setConfirmDeleteTarget] = (0, import_react.useState)(null);
	const [isDeleting, setIsDeleting] = (0, import_react.useState)(false);
	const [isBulkWorking, setIsBulkWorking] = (0, import_react.useState)(false);
	const [isSavingOrder, setIsSavingOrder] = (0, import_react.useState)(false);
	const [isSeedingDefaults, setIsSeedingDefaults] = (0, import_react.useState)(false);
	const [togglingId, setTogglingId] = (0, import_react.useState)(null);
	const [replacingId, setReplacingId] = (0, import_react.useState)(null);
	const [draggedId, setDraggedId] = (0, import_react.useState)(null);
	const [dragOverId, setDragOverId] = (0, import_react.useState)(null);
	const replaceInputRef = (0, import_react.useRef)(null);
	const replaceTargetIdRef = (0, import_react.useRef)(null);
	const invalidatePublicGallery = () => {
		queryClient.invalidateQueries({ queryKey: ["gallery-images"] });
	};
	const loadImages = async () => {
		setIsLoading(true);
		try {
			const result = await getAllGalleryImages();
			if (result.ok) setImages(sortGalleryImages(result.images));
			else toast.error(result.error || "Failed to load gallery images.");
		} catch {
			toast.error("Failed to fetch gallery images.");
		} finally {
			setIsLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadImages();
	}, [refreshSignal]);
	const stats = (0, import_react.useMemo)(() => {
		const published = images.filter((img) => img.is_published).length;
		const hidden = images.length - published;
		return {
			total: images.length,
			published,
			hidden,
			selected: selectedIds.size
		};
	}, [images, selectedIds.size]);
	const filteredImages = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return images.filter((img) => {
			if (visibilityFilter === "published" && !img.is_published) return false;
			if (visibilityFilter === "hidden" && img.is_published) return false;
			if (!q) return true;
			return img.title.toLowerCase().includes(q) || (img.description ?? "").toLowerCase().includes(q);
		});
	}, [
		images,
		searchQuery,
		visibilityFilter
	]);
	const publishedImages = (0, import_react.useMemo)(() => sortGalleryImages(images.filter((img) => img.is_published)), [images]);
	const visiblePublicImages = (0, import_react.useMemo)(() => publishedImages.slice(0, 8), [publishedImages]);
	const toggleSelect = (id) => {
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
			for (const img of filteredImages) next.add(img.id);
			return next;
		});
	};
	const deselectAll = () => {
		setSelectedIds(/* @__PURE__ */ new Set());
	};
	const persistOrder = async (nextOrderedImages) => {
		const normalized = nextOrderedImages.map((img, index) => ({
			...img,
			display_order: index
		}));
		const previous = images;
		setImages(normalized);
		setIsSavingOrder(true);
		try {
			const res = await reorderGalleryImages({ data: { orderedIds: normalized.map((img) => img.id) } });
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
	const handleDropOnImage = async (targetId) => {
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
	const handleMoveSingle = async (id, delta) => {
		const idx = images.findIndex((img) => img.id === id);
		const nextIdx = idx + delta;
		if (idx === -1 || nextIdx < 0 || nextIdx >= images.length) return;
		const next = [...images];
		const [moved] = next.splice(idx, 1);
		next.splice(nextIdx, 0, moved);
		await persistOrder(next);
	};
	const handleBulkReorder = async (direction) => {
		if (selectedIds.size === 0) return;
		await persistOrder(reorderSelectedImages(images, selectedIds, direction));
	};
	const handleToggleVisibility = async (image) => {
		setTogglingId(image.id);
		try {
			const result = await toggleGalleryVisibility({ data: {
				id: image.id,
				is_published: !image.is_published
			} });
			if (result.ok && result.image) {
				setImages((prev) => sortGalleryImages(prev.map((item) => item.id === image.id ? result.image : item)));
				invalidatePublicGallery();
				toast.success(result.image.is_published ? `"${image.title}" published.` : `"${image.title}" hidden.`);
			} else toast.error(result.ok ? "Failed to update visibility." : result.error);
		} catch {
			toast.error("Network error updating visibility.");
		} finally {
			setTogglingId(null);
		}
	};
	const handleBulkVisibility = async (publish) => {
		const ids = Array.from(selectedIds);
		if (ids.length === 0) return;
		setIsBulkWorking(true);
		try {
			const result = await bulkUpdateGalleryVisibility({ data: {
				ids,
				is_published: publish
			} });
			if (!result.ok) {
				toast.error(result.error || "Bulk visibility update failed.");
				return;
			}
			const succeededSet = new Set(result.succeededIds);
			setImages((prev) => prev.map((item) => succeededSet.has(item.id) ? {
				...item,
				is_published: publish
			} : item));
			invalidatePublicGallery();
			if (result.failedIds.length > 0) {
				setSelectedIds(new Set(result.failedIds));
				toast.error(`${publish ? "Published" : "Hid"} ${result.succeededIds.length} images; ${result.failedIds.length} failed and remain selected.`);
			} else toast.success(`${publish ? "Published" : "Hid"} ${result.succeededIds.length} selected image${result.succeededIds.length === 1 ? "" : "s"}.`);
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
					for (const id of deletedSet) next.delete(id);
					return next;
				});
				invalidatePublicGallery();
				if (result.failed.length > 0) toast.error(`Deleted ${result.deletedIds.length} images; ${result.failed.length} failed (${result.failed[0].error}).`);
				else toast.success(`Deleted ${result.deletedIds.length} selected images.`);
				setConfirmDeleteTarget(null);
			}
		} catch {
			toast.error("Network error during deletion.");
		} finally {
			setIsDeleting(false);
		}
	};
	const openEditModal = (image) => {
		setEditingImage(image);
		setEditTitle(image.title);
		setEditDescription(image.description ?? "");
		setEditPublished(image.is_published);
	};
	const handleSaveEdit = async (e) => {
		e.preventDefault();
		if (!editingImage) return;
		setIsSavingEdit(true);
		try {
			const result = await updateGalleryImage({ data: {
				id: editingImage.id,
				title: editTitle,
				description: editDescription,
				is_published: editPublished
			} });
			if (!result.ok) {
				toast.error(result.error || "Failed to update image details.");
				return;
			}
			if (result.image) setImages((prev) => sortGalleryImages(prev.map((item) => item.id === editingImage.id ? result.image : item)));
			invalidatePublicGallery();
			toast.success("Image details updated.");
			setEditingImage(null);
		} catch {
			toast.error("Network error updating image details.");
		} finally {
			setIsSavingEdit(false);
		}
	};
	const handleTriggerReplace = (imageId) => {
		replaceTargetIdRef.current = imageId;
		replaceInputRef.current?.click();
	};
	const handleReplaceFileSelected = async (file) => {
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
				credentials: "include"
			});
			const data = await response.json().catch(() => ({}));
			if (!response.ok || !data.ok || !data.image) {
				toast.error(data.error || "Failed to replace image.");
				return;
			}
			setImages((prev) => sortGalleryImages(prev.map((item) => item.id === targetId ? data.image : item)));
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
			toast.success(result.insertedCount > 0 ? `Imported ${result.insertedCount} default club photos into Supabase.` : "All default club photos are already in the gallery.");
		} catch {
			toast.error("Failed to import default club photos.");
		} finally {
			setIsSeedingDefaults(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-in fade-in duration-300",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: replaceInputRef,
				type: "file",
				accept: ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp",
				className: "hidden",
				onChange: (e) => {
					const file = e.target.files?.[0];
					e.target.value = "";
					if (file) handleReplaceFileSelected(file);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
				children: [
					{
						label: "All Uploaded",
						value: stats.total,
						icon: Image,
						color: "text-blue-400"
					},
					{
						label: `Public Gallery (Max 8)`,
						value: `${Math.min(stats.published, 8)}/8`,
						icon: Eye,
						color: "text-emerald-400"
					},
					{
						label: "Hidden (Not Public)",
						value: stats.hidden,
						icon: EyeOff,
						color: "text-amber-400"
					},
					{
						label: "Selected",
						value: stats.selected,
						icon: SquareCheckBig,
						color: "text-indigo-400"
					}
				].map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass rounded-xl p-5 border border-border flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground",
						children: card.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-3xl sm:text-4xl mt-1.5 text-foreground",
						children: card.value
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-10 w-10 rounded-lg bg-background/80 border border-border flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(card.icon, { className: `h-5 w-5 ${card.color}` })
					})]
				}, card.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass rounded-xl p-4 border border-border flex flex-col xl:flex-row xl:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center gap-3 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1 max-w-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							placeholder: "Search photos by title or description...",
							className: "w-full bg-background/50 border border-border rounded-md pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-silver transition-colors placeholder:text-muted-foreground/40"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-1.5 bg-background/60 p-1 border border-border rounded-lg font-display self-start sm:self-auto",
						children: [
							{
								id: "all",
								label: `All Uploaded (${stats.total})`
							},
							{
								id: "published",
								label: `Public Gallery (${Math.min(stats.published, 8)}/8)`
							},
							{
								id: "hidden",
								label: `Hidden (${stats.hidden})`
							}
						].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setVisibilityFilter(tab.id),
							className: `px-3 py-1.5 rounded-md text-[10px] tracking-wider uppercase font-medium transition-all ${visibilityFilter === tab.id ? "bg-foreground text-background font-semibold" : "text-muted-foreground hover:text-foreground"}`,
							children: tab.label
						}, tab.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2.5",
					children: [
						filteredImages.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: filteredImages.every((img) => selectedIds.has(img.id)) ? deselectAll : selectAllVisible,
							className: "btn-outline py-2! px-3.5! text-[11px]! inline-flex items-center gap-1.5",
							children: filteredImages.every((img) => selectedIds.has(img.id)) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3.5 w-3.5" }), " Deselect All"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "h-3.5 w-3.5" }), " Select All"] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setIsPreviewOpen(true),
							className: "btn-outline py-2! px-4! text-[11px]! inline-flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), " Preview Public Gallery"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setIsUploadOpen(true),
							className: "btn-primary py-2.5! px-5! text-xs! font-semibold inline-flex items-center gap-1.5 font-display tracking-widest",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-4 w-4" }), " Upload Photos"]
						})
					]
				})]
			}),
			selectedIds.size > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass rounded-xl p-4 border border-silver/40 bg-secondary/35 flex flex-col lg:flex-row lg:items-center justify-between gap-3 animate-in fade-in duration-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "px-3 py-1 rounded-full bg-foreground text-background font-display text-xs tracking-wider uppercase font-semibold",
						children: [selectedIds.size, " Selected"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: deselectAll,
						className: "text-xs text-muted-foreground hover:text-foreground underline",
						children: "Deselect All"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: isBulkWorking,
							onClick: () => handleBulkVisibility(true),
							className: "btn-outline py-1.5! px-3! text-[11px]! inline-flex items-center gap-1.5 border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), " Bulk Publish"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: isBulkWorking,
							onClick: () => handleBulkVisibility(false),
							className: "btn-outline py-1.5! px-3! text-[11px]! inline-flex items-center gap-1.5 border-amber-500/35 text-amber-300 hover:bg-amber-500/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3.5 w-3.5" }), " Bulk Hide"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-px bg-border mx-1 hidden sm:block" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: isSavingOrder,
							onClick: () => handleBulkReorder("top"),
							className: "btn-outline py-1.5! px-2.5! text-[11px]!",
							title: "Move selected to top",
							children: "Top"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: isSavingOrder,
							onClick: () => handleBulkReorder("up"),
							className: "btn-outline py-1.5! px-2.5! text-[11px]! inline-flex items-center gap-1",
							title: "Move selected up",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "h-3.5 w-3.5" }), " Up"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: isSavingOrder,
							onClick: () => handleBulkReorder("down"),
							className: "btn-outline py-1.5! px-2.5! text-[11px]! inline-flex items-center gap-1",
							title: "Move selected down",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "h-3.5 w-3.5" }), " Down"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: isSavingOrder,
							onClick: () => handleBulkReorder("bottom"),
							className: "btn-outline py-1.5! px-2.5! text-[11px]!",
							title: "Move selected to bottom",
							children: "Bottom"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-px bg-border mx-1 hidden sm:block" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: isBulkWorking,
							onClick: () => setConfirmDeleteTarget({
								mode: "bulk",
								ids: Array.from(selectedIds)
							}),
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-red-500/15 border border-red-500/35 text-red-300 hover:bg-red-500/25 font-display text-[11px] tracking-widest uppercase transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), " Bulk Delete"]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass rounded-xl border border-border p-5 sm:p-6 shadow-lg",
				children: [
					stats.published > 8 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 rounded-lg border border-amber-400/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200",
						children: [
							"You have ",
							stats.published,
							" published photos, but the public gallery displays a maximum of ",
							8,
							" photos (Public #1–#",
							8,
							"). Hide or reorder photos to control which ",
							8,
							" appear publicly."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 mb-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-muted-foreground",
							children: [
								visibilityFilter === "all" && `Showing all photos uploaded by admin (published + hidden). Up to 8 published photos appear publicly.`,
								visibilityFilter === "published" && `Showing published photos. Only the top 8 in display order are shown on the public gallery.`,
								visibilityFilter === "hidden" && "Hidden photos stay safely saved in Supabase Storage & database without appearing on the public website.",
								isSavingOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 text-silver ml-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3 w-3 animate-spin" }), " Saving order..."]
								})
							]
						}), images.length === 0 && !isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: isSeedingDefaults,
							onClick: handleImportDefaults,
							className: "btn-outline py-1.5! px-3.5! text-[11px]! inline-flex items-center gap-1.5",
							children: [isSeedingDefaults ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), "Import Default Club Photos"]
						})]
					}),
					isLoading && images.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-24 text-center flex flex-col items-center justify-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-silver" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground font-display tracking-widest uppercase",
							children: "Loading Gallery Photos..."
						})]
					}) : filteredImages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-20 text-center flex flex-col items-center justify-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-10 w-10 text-muted-foreground/60" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg tracking-wider uppercase text-silver",
								children: "No Photos Found"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground max-w-sm",
								children: searchQuery || visibilityFilter !== "all" ? "Try clearing your search or visibility filter." : "Upload new photos or import the existing club photos to get started."
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",
						children: filteredImages.map((image) => {
							const globalIndex = images.findIndex((i) => i.id === image.id);
							const publicIndex = image.is_published ? publishedImages.findIndex((i) => i.id === image.id) : -1;
							const isSelected = selectedIds.has(image.id);
							const isDragging = draggedId === image.id;
							const isDropTarget = dragOverId === image.id && draggedId !== image.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								draggable: true,
								onDragStart: () => setDraggedId(image.id),
								onDragOver: (e) => {
									e.preventDefault();
									if (dragOverId !== image.id) setDragOverId(image.id);
								},
								onDragLeave: () => {
									if (dragOverId === image.id) setDragOverId(null);
								},
								onDrop: (e) => {
									e.preventDefault();
									handleDropOnImage(image.id);
								},
								onDragEnd: () => {
									setDraggedId(null);
									setDragOverId(null);
								},
								className: `rounded-xl border bg-background/50 overflow-hidden flex flex-col transition-all duration-200 ${isDragging ? "opacity-45 scale-[0.98] border-silver" : isDropTarget ? "ring-2 ring-silver border-silver scale-[1.01]" : isSelected ? "border-silver/80 ring-1 ring-silver/50" : "border-border hover:border-silver/40"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative aspect-4/3 bg-black overflow-hidden group",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SafeImage, {
											src: image.image_url,
											fallbackSrc: hero_default,
											alt: image.title,
											loading: "lazy",
											className: `h-full w-full object-cover transition-all ${image.is_published ? "" : "opacity-65 grayscale-[25%]"}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/45" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "inline-flex items-center gap-1.5 rounded-md bg-black/70 backdrop-blur-sm px-2 py-1 border border-white/15 cursor-pointer",
												title: "Select image for bulk actions",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: isSelected,
													onChange: () => toggleSelect(image.id),
													className: "h-3.5 w-3.5 accent-white cursor-pointer"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-display text-[10px] tracking-widest text-white",
													children: ["#", globalIndex + 1]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "inline-flex items-center gap-1 rounded-md bg-black/70 backdrop-blur-sm px-2 py-1 border border-white/15 text-silver cursor-grab active:cursor-grabbing",
												title: "Drag to reorder",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripVertical, { className: "h-3.5 w-3.5" })
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute bottom-2.5 inset-x-2.5 flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-display uppercase tracking-wider border backdrop-blur-sm ${image.is_published && publicIndex < 8 ? "bg-emerald-500/25 text-emerald-200 border-emerald-400/45" : "bg-amber-500/20 text-amber-200 border-amber-400/40"}`,
												children: !image.is_published ? "Hidden · Admin Only" : publicIndex < 8 ? "Public · Live" : `Over 8 Limit`
											}), publicIndex >= 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-md bg-black/70 border border-white/15 text-[10px] font-display tracking-wider text-silver",
												children: publicIndex < 8 ? `Public #${publicIndex + 1}` : "Queued"
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 flex-1 flex flex-col justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold text-sm text-foreground line-clamp-1",
										children: image.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground mt-1 line-clamp-2 min-h-[2rem]",
										children: image.description || "No description"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-3 border-t border-border/60 flex items-center justify-between gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isSavingOrder || globalIndex === 0,
												onClick: () => handleMoveSingle(image.id, -1),
												className: "p-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40 disabled:opacity-35",
												title: "Move earlier",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "h-3.5 w-3.5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isSavingOrder || globalIndex === images.length - 1,
												onClick: () => handleMoveSingle(image.id, 1),
												className: "p-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40 disabled:opacity-35",
												title: "Move later",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "h-3.5 w-3.5" })
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: togglingId === image.id,
													onClick: () => handleToggleVisibility(image),
													className: `p-1.5 rounded-md border transition-colors ${image.is_published ? "border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10" : "border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40"}`,
													title: image.is_published ? "Hide from public gallery" : "Publish to site",
													children: togglingId === image.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : image.is_published ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3.5 w-3.5" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => openEditModal(image),
													className: "p-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors",
													title: "Edit title & description",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: replacingId === image.id,
													onClick: () => handleTriggerReplace(image.id),
													className: "p-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors",
													title: "Replace image file (keeps position)",
													children: replacingId === image.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setConfirmDeleteTarget({
														mode: "single",
														image
													}),
													className: "p-1.5 rounded-md border border-border text-muted-foreground hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/25 transition-colors",
													title: "Delete image permanently",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
												})
											]
										})]
									})]
								})]
							}, image.id);
						})
					})
				]
			}),
			isUploadOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GalleryUploadModal, {
				onClose: () => setIsUploadOpen(false),
				onUploaded: (newImages) => {
					setImages((prev) => sortGalleryImages([...prev, ...newImages]));
					invalidatePublicGallery();
				}
			}),
			editingImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center px-4 bg-background/85 backdrop-blur-sm",
				onClick: () => !isSavingEdit && setEditingImage(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass w-full max-w-md rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-b border-border/80 px-6 py-4 flex items-center justify-between bg-secondary/15",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg tracking-wider uppercase text-foreground",
							children: "Edit Photo Details"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: isSavingEdit,
							onClick: () => setEditingImage(null),
							className: "p-1.5 text-muted-foreground hover:text-foreground border border-border/60 rounded-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSaveEdit,
						className: "p-6 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2",
								children: "Image Title *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: editTitle,
								onChange: (e) => setEditTitle(e.target.value),
								className: "w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-silver"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2",
								children: "Description (Optional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 3,
								value: editDescription,
								onChange: (e) => setEditDescription(e.target.value),
								className: "w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-silver resize-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center justify-between rounded-lg border border-border bg-background/40 px-4 py-3 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-xs tracking-[0.2em] uppercase text-foreground",
									children: "Published on Public Website"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: editPublished,
									onChange: (e) => setEditPublished(e.target.checked),
									className: "h-4 w-4 accent-foreground"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-3 flex items-center justify-end gap-3 border-t border-border/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isSavingEdit,
									onClick: () => setEditingImage(null),
									className: "btn-outline py-2! px-4! text-xs!",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isSavingEdit,
									className: "btn-primary py-2! px-5! text-xs! font-semibold inline-flex items-center gap-1.5",
									children: isSavingEdit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), " Saving..."] }) : "Save Changes"
								})]
							})
						]
					})]
				})
			}),
			isPreviewOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-background/90 backdrop-blur-md",
				onClick: () => setIsPreviewOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass w-full max-w-6xl max-h-[90vh] rounded-xl border border-border shadow-2xl overflow-hidden flex flex-col",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-b border-border/80 px-6 py-4 flex items-center justify-between bg-secondary/15 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg tracking-wider uppercase text-foreground",
							children: "Public Gallery Preview"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								"Showing ",
								visiblePublicImages.length,
								" of ",
								8,
								" max published photo",
								visiblePublicImages.length === 1 ? "" : "s",
								" in current display order."
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setIsPreviewOpen(false),
							className: "p-1.5 text-muted-foreground hover:text-foreground border border-border/60 rounded-md",
							"aria-label": "Close public gallery preview",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-y-auto bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gallery, {
							images: visiblePublicImages,
							isPreview: true
						})
					})]
				})
			}),
			confirmDeleteTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center px-4 bg-background/85 backdrop-blur-sm",
				onClick: () => !isDeleting && setConfirmDeleteTarget(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass w-full max-w-md rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b border-border/80 px-6 py-4 bg-secondary/15",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg tracking-wider uppercase text-foreground",
							children: confirmDeleteTarget.mode === "bulk" ? "Delete Selected Photos" : "Delete Photo"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground leading-relaxed",
							children: confirmDeleteTarget.mode === "bulk" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								"Are you sure you want to permanently delete",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-foreground font-semibold",
									children: [confirmDeleteTarget.ids.length, " selected photos"]
								}),
								"? Both the database records and Storage files will be removed permanently."
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								"Are you sure you want to permanently delete",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-foreground font-semibold",
									children: [
										"\"",
										confirmDeleteTarget.image.title,
										"\""
									]
								}),
								"? Both the database record and Storage file will be removed permanently."
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 flex items-center justify-end gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isDeleting,
								onClick: () => setConfirmDeleteTarget(null),
								className: "btn-outline py-2! px-4! text-xs! font-display tracking-widest",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isDeleting,
								onClick: handleConfirmDelete,
								className: "inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 text-xs font-display tracking-widest uppercase transition-colors disabled:opacity-60",
								children: isDeleting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), " Deleting..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), " Delete Permanently"] })
							})]
						})]
					})]
				})
			})
		]
	});
}
function AdminPage() {
	useReveal();
	const [isAuthenticated, setIsAuthenticated] = (0, import_react.useState)(null);
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [isLoggingIn, setIsLoggingIn] = (0, import_react.useState)(false);
	const [activeTab, setActiveTab] = (0, import_react.useState)("leads");
	const [offersRefreshSignal, setOffersRefreshSignal] = (0, import_react.useState)(0);
	const [galleryRefreshSignal, setGalleryRefreshSignal] = (0, import_react.useState)(0);
	const [leads, setLeads] = (0, import_react.useState)([]);
	const [isLoadingLeads, setIsLoadingLeads] = (0, import_react.useState)(false);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [selectedLead, setSelectedLead] = (0, import_react.useState)(null);
	const [isUpdatingId, setIsUpdatingId] = (0, import_react.useState)(null);
	const [isDeletingId, setIsDeletingId] = (0, import_react.useState)(null);
	const [admins, setAdmins] = (0, import_react.useState)([]);
	const [currentAdminEmail, setCurrentAdminEmail] = (0, import_react.useState)(null);
	const [isLoadingAdmins, setIsLoadingAdmins] = (0, import_react.useState)(false);
	const [deletingAdminId, setDeletingAdminId] = (0, import_react.useState)(null);
	const [isAddAdminOpen, setIsAddAdminOpen] = (0, import_react.useState)(false);
	const [newAdminEmail, setNewAdminEmail] = (0, import_react.useState)("");
	const [newAdminPassword, setNewAdminPassword] = (0, import_react.useState)("");
	const [newAdminConfirmPassword, setNewAdminConfirmPassword] = (0, import_react.useState)("");
	const [isCreatingAdmin, setIsCreatingAdmin] = (0, import_react.useState)(false);
	const checkSession = async () => {
		setIsLoadingLeads(true);
		try {
			const res = await fetch("/api/admin/leads");
			if (res.ok) {
				setLeads((await res.json()).leads || []);
				setIsAuthenticated(true);
				fetchAdminsList();
			} else setIsAuthenticated(false);
		} catch {
			setIsAuthenticated(false);
		} finally {
			setIsLoadingLeads(false);
		}
	};
	const fetchAdminsList = async () => {
		setIsLoadingAdmins(true);
		try {
			const res = await fetch("/api/admin/list-admins");
			if (res.ok) {
				const data = await res.json();
				setAdmins(data.admins || []);
				setCurrentAdminEmail(data.currentAdminEmail ?? null);
			}
		} catch (err) {
			console.error("Failed to load admins list", err);
		} finally {
			setIsLoadingAdmins(false);
		}
	};
	(0, import_react.useEffect)(() => {
		checkSession();
	}, []);
	(0, import_react.useEffect)(() => {
		if (isAuthenticated && activeTab === "admins") fetchAdminsList();
	}, [activeTab, isAuthenticated]);
	const handleLogin = async (e) => {
		e.preventDefault();
		if (!email.trim() || !password.trim()) {
			toast.error("Please enter both email and password.");
			return;
		}
		const parsedEmail = emailSchema.safeParse(email);
		if (!parsedEmail.success) {
			toast.error(parsedEmail.error.issues[0]?.message ?? "Please enter a valid email address.");
			return;
		}
		setIsLoggingIn(true);
		try {
			const res = await fetch("/api/admin/login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					email,
					password
				})
			});
			const data = await res.json().catch(() => ({}));
			if (res.ok) {
				toast.success("Successfully logged in.");
				setEmail("");
				setPassword("");
				setCurrentAdminEmail(data.email ?? null);
				setIsAuthenticated(true);
				checkSession();
			} else toast.error(data.error || "Invalid email or password. Please try again.");
		} catch {
			toast.error("Failed to connect to the server.");
		} finally {
			setIsLoggingIn(false);
		}
	};
	const handleLogout = async () => {
		try {
			await fetch("/api/admin/logout", { method: "POST" });
			setIsAuthenticated(false);
			setLeads([]);
			setAdmins([]);
			setCurrentAdminEmail(null);
			toast.success("Logged out successfully.");
		} catch {
			toast.error("Failed to sign out cleanly.");
		}
	};
	const handleUpdateStatus = async (id, newStatus) => {
		setIsUpdatingId(id);
		try {
			const res = await fetch("/api/admin/leads/status", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					id,
					status: newStatus
				})
			});
			if (res.ok) {
				setLeads((prev) => prev.map((lead) => lead.id === id ? {
					...lead,
					status: newStatus
				} : lead));
				if (selectedLead?.id === id) setSelectedLead((prev) => prev ? {
					...prev,
					status: newStatus
				} : null);
				toast.success(`Status updated to ${newStatus}.`);
			} else {
				const data = await res.json().catch(() => ({}));
				toast.error(data.error || "Failed to update status.");
			}
		} catch {
			toast.error("Failed to communicate with server.");
		} finally {
			setIsUpdatingId(null);
		}
	};
	const handleDeleteLead = async (id) => {
		if (!window.confirm("Are you sure you want to permanently delete this lead?")) return;
		setIsDeletingId(id);
		try {
			const res = await fetch("/api/admin/leads", {
				method: "DELETE",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ id })
			});
			if (res.ok) {
				setLeads((prev) => prev.filter((lead) => lead.id !== id));
				if (selectedLead?.id === id) setSelectedLead(null);
				toast.success("Lead successfully deleted.");
			} else {
				const data = await res.json().catch(() => ({}));
				toast.error(data.error || "Failed to delete lead.");
			}
		} catch {
			toast.error("Network error. Unable to delete lead.");
		} finally {
			setIsDeletingId(null);
		}
	};
	const handleCreateAdmin = async (e) => {
		e.preventDefault();
		if (!newAdminEmail.trim() || !newAdminPassword.trim()) {
			toast.error("Please enter email and password.");
			return;
		}
		const parsedEmail = emailSchema.safeParse(newAdminEmail);
		if (!parsedEmail.success) {
			toast.error(parsedEmail.error.issues[0]?.message ?? "Please enter a valid email address.");
			return;
		}
		if (newAdminPassword !== newAdminConfirmPassword) {
			toast.error("Passwords do not match.");
			return;
		}
		if (newAdminPassword.length < 6) {
			toast.error("Password must be at least 6 characters long.");
			return;
		}
		setIsCreatingAdmin(true);
		try {
			const res = await fetch("/api/admin/create-admin", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					email: newAdminEmail,
					password: newAdminPassword
				})
			});
			const data = await res.json().catch(() => ({}));
			if (res.ok) {
				toast.success(`Admin account created for ${newAdminEmail}.`);
				setNewAdminEmail("");
				setNewAdminPassword("");
				setNewAdminConfirmPassword("");
				setIsAddAdminOpen(false);
				fetchAdminsList();
			} else toast.error(data.error || "Failed to create admin.");
		} catch {
			toast.error("Communication error creating admin account.");
		} finally {
			setIsCreatingAdmin(false);
		}
	};
	const handleDeleteAdmin = async (adminUser) => {
		if (currentAdminEmail && adminUser.email.toLowerCase() === currentAdminEmail.toLowerCase()) {
			toast.error("You cannot remove your own active admin account.");
			return;
		}
		if (admins.length <= 1) {
			toast.error("Cannot remove the last remaining administrator.");
			return;
		}
		if (!window.confirm(`Are you sure you want to remove administrator "${adminUser.email}"?`)) return;
		setDeletingAdminId(adminUser.id);
		try {
			const res = await fetch("/api/admin/delete-admin", {
				method: "DELETE",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					id: adminUser.id,
					email: adminUser.email
				})
			});
			const data = await res.json().catch(() => ({}));
			if (res.ok) {
				setAdmins((prev) => prev.filter((item) => item.id !== adminUser.id));
				toast.success(`Removed administrator ${adminUser.email}.`);
			} else toast.error(data.error || "Failed to remove administrator.");
		} catch {
			toast.error("Network error. Unable to remove administrator.");
		} finally {
			setDeletingAdminId(null);
		}
	};
	const stats = (0, import_react.useMemo)(() => {
		return {
			total: leads.length,
			newCount: leads.filter((l) => l.status === "new").length,
			contacted: leads.filter((l) => l.status === "contacted").length,
			archived: leads.filter((l) => l.status === "archived").length
		};
	}, [leads]);
	const filteredLeads = (0, import_react.useMemo)(() => {
		return leads.filter((lead) => {
			const matchesSearch = lead.full_name.toLowerCase().includes(searchQuery.toLowerCase()) || lead.email.toLowerCase().includes(searchQuery.toLowerCase()) || lead.phone.toLowerCase().includes(searchQuery.toLowerCase()) || (lead.preferred_plan || "").toLowerCase().includes(searchQuery.toLowerCase());
			const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
			return matchesSearch && matchesStatus;
		});
	}, [
		leads,
		searchQuery,
		statusFilter
	]);
	if (isAuthenticated === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background flex flex-col items-center justify-center text-foreground gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-10 w-10 animate-spin text-silver" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-sm tracking-[0.2em] uppercase text-muted-foreground",
			children: "Checking Credentials..."
		})]
	});
	if (!isAuthenticated) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[oklch(0.08_0_0)] flex items-center justify-center px-4 relative overflow-hidden font-sans",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/4 left-1/4 w-96 h-96 bg-[oklch(0.92_0.012_85/0.03)] rounded-full blur-3xl" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-1/4 right-1/4 w-96 h-96 bg-[oklch(0.78_0.004_80/0.03)] rounded-full blur-3xl" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md relative z-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-4xl tracking-[0.18em] uppercase text-foreground",
							children: "MUSCLE FLEX"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-xs tracking-[0.4em] text-silver mt-1",
							children: "ADMINISTRATIVE PORTAL"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass rounded-xl p-8 sm:p-10 border border-border shadow-2xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 text-silver mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl tracking-wider uppercase",
								children: "Sign In"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleLogin,
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "admin_email",
									className: "font-display text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-2",
									children: "Admin Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "admin_email",
									type: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "name@muscleflex.club",
									required: true,
									autoFocus: true,
									className: "w-full bg-background/60 border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-silver transition-colors"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "admin_password",
									className: "font-display text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-2",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "admin_password",
									type: "password",
									value: password,
									onChange: (e) => setPassword(e.target.value),
									placeholder: "••••••••••••",
									required: true,
									className: "w-full bg-background/60 border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-silver transition-colors"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isLoggingIn,
									className: "btn-primary w-full py-4 text-sm font-semibold tracking-[0.2em] mt-2",
									children: isLoggingIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center justify-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), " Verifying..."]
									}) : "Access Dashboard"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-center mt-6 text-xs text-muted-foreground",
						children: "Protected area. Authorized personnel only."
					})
				]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground flex flex-col font-sans",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "border-b border-border bg-card/65 backdrop-blur-md sticky top-0 z-40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "leading-tight",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-xl tracking-[0.18em] text-foreground",
								children: "MUSCLE FLEX"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-[10px] tracking-[0.4em] text-silver",
								children: "LEADS CONTROL CENTER"
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								if (activeTab === "leads") checkSession();
								else if (activeTab === "offers") setOffersRefreshSignal((n) => n + 1);
								else if (activeTab === "gallery") setGalleryRefreshSignal((n) => n + 1);
								else fetchAdminsList();
							},
							disabled: isLoadingLeads || isLoadingAdmins,
							className: "p-2 text-muted-foreground hover:text-foreground rounded-md border border-border hover:bg-secondary/40 transition-colors",
							title: "Refresh lists",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 ${isLoadingLeads || isLoadingAdmins ? "animate-spin text-silver" : ""}` })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: handleLogout,
							className: "btn-outline py-2! px-4! text-xs! inline-flex items-center gap-2 border border-border hover:border-red-400/40 hover:text-red-400 font-display tracking-widest",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-3.5 w-3.5" }), " Logout"]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "flex-1 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 w-full",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-b border-border/60 mb-8 flex flex-wrap gap-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTab("leads"),
								className: `font-display text-sm tracking-[0.2em] uppercase pb-3 transition-colors relative ${activeTab === "leads" ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"}`,
								children: ["Leads Management", activeTab === "leads" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-0 bottom-0 w-full h-0.5 bg-silver" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTab("offers"),
								className: `font-display text-sm tracking-[0.2em] uppercase pb-3 transition-colors relative ${activeTab === "offers" ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"}`,
								children: ["Offers Management", activeTab === "offers" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-0 bottom-0 w-full h-0.5 bg-silver" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTab("gallery"),
								className: `font-display text-sm tracking-[0.2em] uppercase pb-3 transition-colors relative ${activeTab === "gallery" ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"}`,
								children: ["Photo Gallery", activeTab === "gallery" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-0 bottom-0 w-full h-0.5 bg-silver" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTab("admins"),
								className: `font-display text-sm tracking-[0.2em] uppercase pb-3 transition-colors relative ${activeTab === "admins" ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"}`,
								children: ["Administrators", activeTab === "admins" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-0 bottom-0 w-full h-0.5 bg-silver" })]
							})
						]
					}),
					activeTab === "leads" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8",
							children: [
								{
									label: "Total Submissions",
									value: stats.total,
									icon: Users,
									color: "text-blue-400"
								},
								{
									label: "New Leads",
									value: stats.newCount,
									icon: Clock,
									color: "text-amber-400"
								},
								{
									label: "In Progress / Contacted",
									value: stats.contacted,
									icon: RefreshCw,
									color: "text-indigo-400"
								},
								{
									label: "Archived / Success",
									value: stats.archived,
									icon: Archive,
									color: "text-emerald-400"
								}
							].map((card, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "glass rounded-xl p-5 border border-border flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground",
									children: card.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-3xl sm:text-4xl mt-1.5 text-foreground",
									children: card.value
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-10 w-10 rounded-lg bg-background/80 border border-border flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(card.icon, { className: `h-5 w-5 ${card.color}` })
								})]
							}, idx))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "glass rounded-xl p-4 border border-border mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex-1 max-w-md",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: searchQuery,
										onChange: (e) => setSearchQuery(e.target.value),
										placeholder: "Search leads by name, email, phone, or plan...",
										className: "w-full bg-background/50 border border-border rounded-md pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-silver transition-colors placeholder:text-muted-foreground/40"
									}),
									searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setSearchQuery(""),
										className: "absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-xs font-display tracking-widest",
										children: "Clear"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-1.5 bg-background/60 p-1 border border-border rounded-lg self-start md:self-auto font-display",
								children: [
									{
										id: "all",
										label: "All Leads"
									},
									{
										id: "new",
										label: "New"
									},
									{
										id: "contacted",
										label: "Contacted"
									},
									{
										id: "archived",
										label: "Archived"
									}
								].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setStatusFilter(tab.id),
									className: `px-3 py-1.5 rounded-md text-[10px] tracking-wider uppercase font-medium transition-all ${statusFilter === tab.id ? "bg-foreground text-background font-semibold" : "text-muted-foreground hover:text-foreground"}`,
									children: tab.label
								}, tab.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "glass rounded-xl border border-border overflow-hidden shadow-lg",
							children: isLoadingLeads && leads.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-24 text-center flex flex-col items-center justify-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-silver" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground font-display tracking-widest uppercase",
									children: "Loading Enquiries..."
								})]
							}) : filteredLeads.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-24 text-center flex flex-col items-center justify-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-10 w-10 text-muted-foreground/60 mb-2" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-lg tracking-wider uppercase text-silver",
										children: "No Leads Found"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground max-w-xs",
										children: searchQuery || statusFilter !== "all" ? "Try resetting your search query or choosing a different status filter." : "No customer enquiries have been submitted yet."
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-left border-collapse text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-b border-border bg-secondary/15",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground",
												children: "Received"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground",
												children: "Contact info"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground",
												children: "Plan Preferred"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground",
												children: "Status"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground text-right",
												children: "Actions"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y divide-border/60",
										children: filteredLeads.map((lead) => {
											const submissionDate = new Date(lead.created_at).toLocaleDateString("en-IN", {
												day: "numeric",
												month: "short",
												hour: "2-digit",
												minute: "2-digit"
											});
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												onClick: () => setSelectedLead(lead),
												className: "hover:bg-secondary/15 transition-colors cursor-pointer group",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "px-6 py-4 whitespace-nowrap",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2 text-foreground font-medium",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-3.5 w-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: submissionDate })]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[10px] text-muted-foreground/60 tracking-wider uppercase block mt-1",
															children: ["Source: ", lead.source || "Website Form"]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "px-6 py-4",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "font-semibold text-foreground",
																children: lead.full_name
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "text-xs text-muted-foreground mt-0.5",
																children: lead.email
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "text-xs text-muted-foreground/80 mt-0.5",
																children: lead.phone
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-6 py-4 whitespace-nowrap",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-col items-start gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: `px-2.5 py-1 rounded-full text-[10px] font-display font-semibold uppercase tracking-wider ${lead.preferred_plan === "annual" || lead.preferred_plan === "12-months" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : lead.preferred_plan === "6-months" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : lead.preferred_plan === "quarterly" || lead.preferred_plan === "3-months" ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" : lead.preferred_plan === "monthly" || lead.preferred_plan === "1-month" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "bg-muted text-muted-foreground border border-border"}`,
																children: lead.preferred_plan || "Unsure"
															}), lead.offer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-display uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-400/25",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-2.5 w-2.5" }), lead.offer.title]
															}) : lead.offer_id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-[10px] text-muted-foreground",
																children: [
																	"Offer ID: ",
																	lead.offer_id.slice(0, 8),
																	"…"
																]
															}) : null]
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-6 py-4 whitespace-nowrap",
														onClick: (e) => e.stopPropagation(),
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
															value: lead.status,
															disabled: isUpdatingId === lead.id,
															onChange: (e) => handleUpdateStatus(lead.id, e.target.value),
															className: `text-[10px] font-display rounded-md border px-2.5 py-1.5 font-medium uppercase tracking-wider focus:outline-none ${lead.status === "new" ? "bg-amber-500/10 border-amber-500/20 text-amber-400" : lead.status === "contacted" ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-400" : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"}`,
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																	value: "new",
																	className: "bg-card text-foreground",
																	children: "New"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																	value: "contacted",
																	className: "bg-card text-foreground",
																	children: "Contacted"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																	value: "archived",
																	className: "bg-card text-foreground",
																	children: "Archived"
																})
															]
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-6 py-4 whitespace-nowrap text-right",
														onClick: (e) => e.stopPropagation(),
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-end gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																onClick: () => setSelectedLead(lead),
																className: "p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/40 rounded-md border border-border transition-all",
																title: "Inspect lead details",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																onClick: () => handleDeleteLead(lead.id),
																disabled: isDeletingId === lead.id,
																className: "p-2 text-muted-foreground hover:text-red-400 hover:bg-red-500/10 rounded-md border border-border hover:border-red-500/20 transition-all",
																title: "Delete lead permanently",
																children: isDeletingId === lead.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-red-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
															})]
														})
													})
												]
											}, lead.id);
										})
									})]
								})
							})
						})
					] }),
					activeTab === "offers" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminOffersManager, { refreshSignal: offersRefreshSignal }),
					activeTab === "gallery" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGalleryManager, { refreshSignal: galleryRefreshSignal }),
					activeTab === "admins" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "glass rounded-xl border border-border overflow-hidden shadow-lg animate-in fade-in duration-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-6 py-5 border-b border-border bg-secondary/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg tracking-wider uppercase text-foreground",
								children: "System Administrators"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-0.5",
								children: "These accounts have security credentials to access the leads console."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setIsAddAdminOpen(true),
								className: "btn-primary py-2! px-5! text-xs! font-semibold inline-flex items-center gap-1.5 self-start sm:self-auto font-display tracking-widest",
								children: "Add New Admin"
							})]
						}), isLoadingAdmins && admins.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-20 text-center flex flex-col items-center justify-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-silver" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground font-display tracking-widest uppercase",
								children: "Loading Administrators..."
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left border-collapse text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-border bg-secondary/10",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground",
											children: "Admin Email"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground",
											children: "Account Created"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground text-right",
											children: "Actions"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-border/60",
									children: admins.map((adminUser) => {
										const isCurrentAdmin = !!currentAdminEmail && adminUser.email.toLowerCase() === currentAdminEmail.toLowerCase();
										const isLastAdmin = admins.length <= 1;
										const disableDelete = isCurrentAdmin || isLastAdmin || deletingAdminId === adminUser.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-secondary/15 transition-colors",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-6 py-4 whitespace-nowrap font-medium text-foreground",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-4 w-4 text-silver" }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: adminUser.email }),
															isCurrentAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "px-2 py-0.5 rounded-full text-[10px] font-display uppercase tracking-wider bg-secondary text-silver border border-border",
																children: "You"
															})
														]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-6 py-4 whitespace-nowrap text-muted-foreground",
													children: new Date(adminUser.created_at).toLocaleDateString("en-IN", {
														day: "numeric",
														month: "long",
														year: "numeric",
														hour: "2-digit",
														minute: "2-digit"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-6 py-4 whitespace-nowrap text-right",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														onClick: () => handleDeleteAdmin(adminUser),
														disabled: disableDelete,
														className: "p-2 text-muted-foreground hover:text-red-400 hover:bg-red-500/10 rounded-md border border-border hover:border-red-500/20 transition-all disabled:opacity-40 disabled:pointer-events-none",
														title: isCurrentAdmin ? "Cannot remove your own active session account" : isLastAdmin ? "Cannot remove the last remaining administrator" : "Remove administrator",
														children: deletingAdminId === adminUser.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-red-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
													})
												})
											]
										}, adminUser.id || adminUser.email);
									})
								})]
							})
						})]
					})
				]
			}),
			selectedLead && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center px-4 bg-background/85 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass w-full max-w-2xl rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-b border-border/80 px-6 py-5 flex items-center justify-between bg-secondary/15",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg tracking-wider uppercase text-foreground",
								children: "Enquiry Details"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] text-muted-foreground/60 uppercase tracking-widest mt-0.5",
								children: ["ID: ", selectedLead.id]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSelectedLead(null),
								className: "p-1.5 text-muted-foreground hover:text-foreground border border-border/60 hover:bg-secondary/40 rounded-md transition-colors",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 space-y-6 max-h-[80vh] overflow-y-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid sm:grid-cols-2 gap-6 border-b border-border pb-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground tracking-wider uppercase font-medium",
											children: "Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-base font-semibold text-foreground mt-1",
											children: selectedLead.full_name
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground tracking-wider uppercase font-medium",
											children: "Preferred Plan"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `px-2.5 py-1 rounded-full text-[10px] font-display font-semibold uppercase tracking-wider ${selectedLead.preferred_plan === "annual" || selectedLead.preferred_plan === "12-months" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : selectedLead.preferred_plan === "6-months" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : selectedLead.preferred_plan === "quarterly" || selectedLead.preferred_plan === "3-months" ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" : selectedLead.preferred_plan === "monthly" || selectedLead.preferred_plan === "1-month" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "bg-muted text-muted-foreground border border-border"}`,
												children: selectedLead.preferred_plan || "Unsure"
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground tracking-wider uppercase font-medium",
											children: "Email"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: `mailto:${selectedLead.email}`,
											className: "text-sm text-foreground hover:text-silver hover:underline flex items-center gap-1.5 mt-1",
											children: [
												selectedLead.email,
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground tracking-wider uppercase font-medium",
											children: "Phone Number"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: `tel:${selectedLead.phone}`,
											className: "text-sm text-foreground hover:text-silver hover:underline flex items-center gap-1.5 mt-1",
											children: [
												selectedLead.phone,
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })
											]
										})] }),
										(selectedLead.offer || selectedLead.offer_id) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "sm:col-span-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-muted-foreground tracking-wider uppercase font-medium",
												children: "Claimed Promotional Offer"
											}), selectedLead.offer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-1.5 inline-flex flex-wrap items-center gap-2 rounded-md border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-3.5 w-3.5 text-amber-300" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold",
														children: selectedLead.offer.title
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-amber-300/80",
														children: [
															"(",
															formatOfferRewardLabel(selectedLead.offer),
															")"
														]
													})
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-1 text-xs text-muted-foreground",
												children: ["Offer ID: ", selectedLead.offer_id]
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-b border-border pb-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-muted-foreground tracking-wider uppercase font-medium flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "h-3.5 w-3.5" }), " Message from User"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 text-sm text-foreground bg-background/50 border border-border p-4 rounded-md leading-relaxed whitespace-pre-wrap",
										children: selectedLead.message || "No message was left."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-display text-xs tracking-[0.2em] uppercase text-silver border-b border-border/40 pb-2",
											children: "Acquisition & Analytics"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid sm:grid-cols-2 gap-4 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-muted-foreground font-medium uppercase tracking-wide",
														children: "Lead Source:"
													}),
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-foreground",
														children: selectedLead.source || "Website Form"
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-muted-foreground font-medium uppercase tracking-wide",
														children: "Page Referrer:"
													}),
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-foreground truncate block max-w-full",
														title: selectedLead.referrer || "Direct",
														children: selectedLead.referrer || "Direct / None"
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-muted-foreground font-medium uppercase tracking-wide block mb-1",
														children: "Enquiry Page URL:"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
														href: selectedLead.page_url,
														target: "_blank",
														rel: "noopener noreferrer",
														className: "text-silver hover:underline break-all inline-flex items-center gap-1",
														children: [
															selectedLead.page_url,
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })
														]
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-3 gap-3 bg-secondary/10 p-3 rounded-lg border border-border/60 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground block text-[10px] uppercase tracking-wider",
													children: "UTM Source"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground font-semibold mt-0.5 block",
													children: selectedLead.utm_source || "—"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground block text-[10px] uppercase tracking-wider",
													children: "UTM Medium"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground font-semibold mt-0.5 block",
													children: selectedLead.utm_medium || "—"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground block text-[10px] uppercase tracking-wider",
													children: "UTM Campaign"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground font-semibold mt-0.5 block",
													children: selectedLead.utm_campaign || "—"
												})] })
											]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-border/80 px-6 py-4 flex items-center justify-between bg-secondary/15",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground font-medium",
									children: "Update Status:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: selectedLead.status,
									disabled: isUpdatingId === selectedLead.id,
									onChange: (e) => handleUpdateStatus(selectedLead.id, e.target.value),
									className: `text-[10px] font-display rounded-md border px-2.5 py-1.5 font-medium uppercase tracking-wider focus:outline-none ${selectedLead.status === "new" ? "bg-amber-500/10 border-amber-500/20 text-amber-400" : selectedLead.status === "contacted" ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-400" : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "new",
											className: "bg-card text-foreground",
											children: "New"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "contacted",
											className: "bg-card text-foreground",
											children: "Contacted"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "archived",
											className: "bg-card text-foreground",
											children: "Archived"
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => handleDeleteLead(selectedLead.id),
									disabled: isDeletingId === selectedLead.id,
									className: "btn-outline py-2! px-4! text-xs! border border-border hover:border-red-400/40 hover:text-red-400 inline-flex items-center gap-1.5 font-display tracking-widest",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), " Delete Lead"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setSelectedLead(null),
									className: "btn-primary py-2! px-4! text-xs! font-semibold font-display tracking-widest",
									children: "Close"
								})]
							})]
						})
					]
				})
			}),
			isAddAdminOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center px-4 bg-background/85 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass w-full max-w-md rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-b border-border/80 px-6 py-5 flex items-center justify-between bg-secondary/15",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg tracking-wider uppercase text-foreground",
							children: "Add New Administrator"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setIsAddAdminOpen(false),
							className: "p-1.5 text-muted-foreground hover:text-foreground border border-border/60 hover:bg-secondary/40 rounded-md transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleCreateAdmin,
						className: "p-6 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2",
								children: "Admin Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "email",
								value: newAdminEmail,
								onChange: (e) => setNewAdminEmail(e.target.value),
								placeholder: "name@muscleflex.club",
								required: true,
								className: "w-full bg-background/60 border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-silver transition-colors"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2",
								children: "Password (min 6 chars)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "password",
								value: newAdminPassword,
								onChange: (e) => setNewAdminPassword(e.target.value),
								placeholder: "••••••••",
								required: true,
								className: "w-full bg-background/60 border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-silver transition-colors"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2",
								children: "Confirm Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "password",
								value: newAdminConfirmPassword,
								onChange: (e) => setNewAdminConfirmPassword(e.target.value),
								placeholder: "••••••••",
								required: true,
								className: "w-full bg-background/60 border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-silver transition-colors"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-4 flex items-center justify-end gap-3 border-t border-border/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setIsAddAdminOpen(false),
									className: "btn-outline py-2! px-4! text-xs! font-display tracking-widest",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isCreatingAdmin,
									className: "btn-primary py-2! px-4! text-xs! font-semibold font-display tracking-widest",
									children: isCreatingAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3 w-3 animate-spin" }), " Adding..."]
									}) : "Add Admin Account"
								})]
							})
						]
					})]
				})
			})
		]
	});
}
//#endregion
export { AdminPage as component };
