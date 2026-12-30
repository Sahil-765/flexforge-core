import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import {
  offerInputSchema,
  offerUpdateSchema,
  type Offer,
  type OfferCategory,
  type OfferDiscountType,
} from "@/lib/offers/offer-schema";
import {
  getDefaultIstDateTimeRange,
  istInputValueToUtcIso,
  utcToIstInputValue,
} from "@/lib/offers/offer-utils";
import { createOffer, updateOffer } from "@/lib/offers/offer-server";
import { OfferCard } from "./OfferCard";

type OfferFormState = {
  title: string;
  description: string;
  category: OfferCategory;
  discount_type: OfferDiscountType;
  discount_value: string;
  benefit_description: string;
  start_at: string;
  expires_at: string;
  priority: string;
  is_enabled: boolean;
};

type FormFieldErrors = Partial<Record<keyof OfferFormState, string>>;

function getInitialFormState(offer?: Offer | null): OfferFormState {
  if (offer) {
    return {
      title: offer.title,
      description: offer.description,
      category: offer.category,
      discount_type: offer.discount_type,
      discount_value: offer.discount_value != null ? String(offer.discount_value) : "",
      benefit_description: offer.benefit_description ?? "",
      start_at: utcToIstInputValue(offer.start_at),
      expires_at: utcToIstInputValue(offer.expires_at),
      priority: String(offer.priority),
      is_enabled: offer.is_enabled,
    };
  }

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
    is_enabled: true,
  };
}

export type OfferFormProps = {
  offer?: Offer | null;
  onClose: () => void;
  onSaved: (savedOffer: Offer, isEdit: boolean) => void;
};

export function OfferForm({ offer, onClose, onSaved }: OfferFormProps) {
  const isEditing = Boolean(offer);
  const [formState, setFormState] = useState<OfferFormState>(() => getInitialFormState(offer));
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const previewOffer: Offer = {
    id: offer?.id ?? "preview-offer",
    title: formState.title.trim() || "Sample Offer Title",
    description:
      formState.description.trim() ||
      "Describe the promotional offer, eligibility, or training perk here.",
    category: formState.category,
    discount_type: formState.discount_type,
    discount_value:
      formState.discount_type === "benefit" || !formState.discount_value.trim()
        ? null
        : Number(formState.discount_value) || 0,
    benefit_description: formState.benefit_description.trim() || null,
    start_at: istInputValueToUtcIso(formState.start_at) ?? new Date().toISOString(),
    expires_at:
      istInputValueToUtcIso(formState.expires_at) ??
      new Date(Date.now() + 7 * 86400_000).toISOString(),
    priority: Number.parseInt(formState.priority, 10) || 0,
    is_enabled: formState.is_enabled,
    created_at: offer?.created_at ?? new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const clearError = (field: keyof OfferFormState) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setFieldErrors({});

    const rawPayload = {
      ...(isEditing && offer ? { id: offer.id } : {}),
      title: formState.title,
      description: formState.description,
      category: formState.category,
      discount_type: formState.discount_type,
      discount_value: formState.discount_type === "benefit" ? null : formState.discount_value,
      benefit_description: formState.benefit_description,
      start_at: formState.start_at,
      expires_at: formState.expires_at,
      priority: formState.priority,
      is_enabled: formState.is_enabled,
    };

    const schema = isEditing ? offerUpdateSchema : offerInputSchema;
    const parsed = schema.safeParse(rawPayload);

    if (!parsed.success) {
      const nextErrors: FormFieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !nextErrors[key as keyof OfferFormState]) {
          nextErrors[key as keyof OfferFormState] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      toast.error("Please fix the highlighted offer fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = isEditing
        ? await updateOffer({ data: rawPayload })
        : await createOffer({ data: rawPayload });

      if (!result.ok) {
        if (result.fieldErrors) {
          const serverErrors: FormFieldErrors = {};
          for (const [key, msgs] of Object.entries(result.fieldErrors)) {
            if (msgs?.[0]) {
              serverErrors[key as keyof OfferFormState] = msgs[0];
            }
          }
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 bg-background/85 backdrop-blur-sm">
      <div className="glass w-full max-w-4xl rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[92vh]">
        <div className="border-b border-border/80 px-6 py-4 flex items-center justify-between bg-secondary/15 shrink-0">
          <div>
            <h3 className="font-display text-lg tracking-wider uppercase text-foreground">
              {isEditing ? "Edit Offer" : "Create New Offer"}
            </h3>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              All schedule inputs use Asia/Kolkata (IST) business time and are stored in UTC.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPreview((prev) => !prev)}
              className="btn-outline py-1.5! px-3! text-[11px]! inline-flex items-center gap-1.5"
            >
              {showPreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showPreview ? "Hide Preview" : "Live Preview"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-muted-foreground hover:text-foreground border border-border/60 hover:bg-secondary/40 rounded-md transition-colors"
              aria-label="Close offer form"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6">
          <div className={`grid gap-8 ${showPreview ? "lg:grid-cols-5" : "grid-cols-1"}`}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className={`space-y-5 ${showPreview ? "lg:col-span-3" : ""}`}
            >
              <div>
                <label
                  htmlFor="offer_title"
                  className="font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2"
                >
                  Offer Title *
                </label>
                <input
                  id="offer_title"
                  type="text"
                  value={formState.title}
                  onChange={(e) => {
                    clearError("title");
                    setFormState((prev) => ({ ...prev, title: e.target.value }));
                  }}
                  placeholder="e.g. Diwali Transformation Pass"
                  className="w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-silver transition-colors"
                />
                {fieldErrors.title && (
                  <p className="mt-1.5 text-xs text-red-400">{fieldErrors.title}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="offer_description"
                  className="font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2"
                >
                  Description *
                </label>
                <textarea
                  id="offer_description"
                  rows={3}
                  value={formState.description}
                  onChange={(e) => {
                    clearError("description");
                    setFormState((prev) => ({ ...prev, description: e.target.value }));
                  }}
                  placeholder="Explain what members get with this offer..."
                  className="w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-silver transition-colors resize-none"
                />
                {fieldErrors.description && (
                  <p className="mt-1.5 text-xs text-red-400">{fieldErrors.description}</p>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="offer_category"
                    className="font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2"
                  >
                    Category *
                  </label>
                  <select
                    id="offer_category"
                    value={formState.category}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        category: e.target.value as OfferCategory,
                      }))
                    }
                    className="w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-silver transition-colors"
                  >
                    <option value="regular" className="bg-card text-foreground">
                      Regular
                    </option>
                    <option value="festival" className="bg-card text-foreground">
                      Festival
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="offer_discount_type"
                    className="font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2"
                  >
                    Discount Type *
                  </label>
                  <select
                    id="offer_discount_type"
                    value={formState.discount_type}
                    onChange={(e) => {
                      const nextType = e.target.value as OfferDiscountType;
                      clearError("discount_value");
                      clearError("benefit_description");
                      setFormState((prev) => ({
                        ...prev,
                        discount_type: nextType,
                        discount_value: nextType === "benefit" ? "" : prev.discount_value,
                      }));
                    }}
                    className="w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-silver transition-colors"
                  >
                    <option value="percentage" className="bg-card text-foreground">
                      Percentage (%)
                    </option>
                    <option value="fixed" className="bg-card text-foreground">
                      Fixed Amount (₹)
                    </option>
                    <option value="benefit" className="bg-card text-foreground">
                      Custom Benefit
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="offer_discount_value"
                    className="font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2"
                  >
                    Discount Value{" "}
                    {formState.discount_type === "benefit"
                      ? "(Optional / Not Used)"
                      : formState.discount_type === "percentage"
                        ? "(%)"
                        : "(₹)"}
                  </label>
                  <input
                    id="offer_discount_value"
                    type="number"
                    min="0"
                    max={formState.discount_type === "percentage" ? "100" : undefined}
                    step="any"
                    disabled={formState.discount_type === "benefit"}
                    value={formState.discount_value}
                    onChange={(e) => {
                      clearError("discount_value");
                      setFormState((prev) => ({ ...prev, discount_value: e.target.value }));
                    }}
                    placeholder={
                      formState.discount_type === "benefit"
                        ? "Not needed for Custom Benefit"
                        : formState.discount_type === "percentage"
                          ? "e.g. 20"
                          : "e.g. 1500"
                    }
                    className="w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-silver transition-colors disabled:opacity-45"
                  />
                  {fieldErrors.discount_value && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.discount_value}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="offer_benefit_description"
                    className="font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2"
                  >
                    Custom Benefit Description{" "}
                    {formState.discount_type === "benefit" ? "*" : "(Optional bonus)"}
                  </label>
                  <input
                    id="offer_benefit_description"
                    type="text"
                    value={formState.benefit_description}
                    onChange={(e) => {
                      clearError("benefit_description");
                      setFormState((prev) => ({ ...prev, benefit_description: e.target.value }));
                    }}
                    placeholder="e.g. 2 Free Personal Training Sessions"
                    className="w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-silver transition-colors"
                  />
                  {fieldErrors.benefit_description && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.benefit_description}</p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="offer_start_at"
                    className="font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2"
                  >
                    Start Date & Time (IST) *
                  </label>
                  <input
                    id="offer_start_at"
                    type="datetime-local"
                    value={formState.start_at}
                    onChange={(e) => {
                      clearError("start_at");
                      setFormState((prev) => ({ ...prev, start_at: e.target.value }));
                    }}
                    className="w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-silver transition-colors"
                  />
                  {fieldErrors.start_at && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.start_at}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="offer_expires_at"
                    className="font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2"
                  >
                    Expiry Date & Time (IST) *
                  </label>
                  <input
                    id="offer_expires_at"
                    type="datetime-local"
                    value={formState.expires_at}
                    onChange={(e) => {
                      clearError("expires_at");
                      setFormState((prev) => ({ ...prev, expires_at: e.target.value }));
                    }}
                    className="w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-silver transition-colors"
                  />
                  {fieldErrors.expires_at && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.expires_at}</p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label
                    htmlFor="offer_priority"
                    className="font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-2"
                  >
                    Display Priority *
                  </label>
                  <input
                    id="offer_priority"
                    type="number"
                    step="1"
                    value={formState.priority}
                    onChange={(e) => {
                      clearError("priority");
                      setFormState((prev) => ({ ...prev, priority: e.target.value }));
                    }}
                    className="w-full bg-background/60 border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-silver transition-colors"
                  />
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Higher number appears first. Ties break by earliest expiry.
                  </p>
                  {fieldErrors.priority && (
                    <p className="mt-1 text-xs text-red-400">{fieldErrors.priority}</p>
                  )}
                </div>

                <div className="pt-2">
                  <label className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background/40 px-4 py-3 cursor-pointer">
                    <div>
                      <div className="font-display text-xs tracking-[0.2em] uppercase text-foreground">
                        Offer Enabled
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        {formState.is_enabled
                          ? "Active within scheduled window"
                          : "Hidden from public website"}
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={formState.is_enabled}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, is_enabled: e.target.checked }))
                      }
                      className="h-4 w-4 accent-foreground"
                    />
                  </label>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-border/60">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-outline py-2! px-4! text-xs! font-display tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary py-2! px-5! text-xs! font-semibold font-display tracking-widest disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-1.5">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> Saving...
                    </span>
                  ) : isEditing ? (
                    "Save Changes"
                  ) : (
                    "Create Offer"
                  )}
                </button>
              </div>
            </form>

            {showPreview && (
              <div className="lg:col-span-2 space-y-3 border-t lg:border-t-0 lg:border-l border-border/60 pt-6 lg:pt-0 lg:pl-6">
                <div className="font-display text-xs tracking-[0.25em] uppercase text-silver">
                  Public Card Preview
                </div>
                <OfferCard offer={previewOffer} isPreview />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
