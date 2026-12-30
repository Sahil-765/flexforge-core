import { z } from "zod";
import { istInputValueToUtcIso } from "./offer-utils";

export const offerCategorySchema = z.enum(["regular", "festival"]);
export const offerDiscountTypeSchema = z.enum(["percentage", "fixed", "benefit"]);

export type OfferCategory = z.infer<typeof offerCategorySchema>;
export type OfferDiscountType = z.infer<typeof offerDiscountTypeSchema>;

export type Offer = {
  id: string;
  title: string;
  description: string;
  category: OfferCategory;
  discount_type: OfferDiscountType;
  discount_value: number | null;
  benefit_description: string | null;
  start_at: string;
  expires_at: string;
  priority: number;
  is_enabled: boolean;
  created_at: string;
  updated_at: string;
};

export type OfferStatus = "upcoming" | "active" | "expired" | "disabled";

function normalizeTimestampToUtcIso(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  // Accept IST datetime-local strings ("YYYY-MM-DDTHH:mm" or with seconds)
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(trimmed)) {
    return istInputValueToUtcIso(trimmed);
  }

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return parsed.toISOString();
}

const optionalNullableNumber = z.preprocess(
  (value) => {
    if (value === "" || value === undefined || value === null) return null;
    if (typeof value === "number") return Number.isNaN(value) ? null : value;
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (!trimmed) return null;
      const num = Number(trimmed);
      return Number.isNaN(num) ? value : num;
    }
    return value;
  },
  z.number({ invalid_type_error: "Discount value must be a valid number." }).nullable(),
);

const offerBaseObjectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Offer title must be at least 3 characters.")
    .max(120, "Offer title must be 120 characters or fewer."),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters.")
    .max(600, "Description must be 600 characters or fewer."),
  category: offerCategorySchema,
  discount_type: offerDiscountTypeSchema,
  discount_value: optionalNullableNumber,
  benefit_description: z
    .string()
    .trim()
    .max(240, "Benefit description must be 240 characters or fewer.")
    .optional()
    .nullable()
    .transform((val) => (val && val.length > 0 ? val : null)),
  start_at: z.string().trim().min(1, "Start date and time is required."),
  expires_at: z.string().trim().min(1, "Expiry date and time is required."),
  priority: z.coerce
    .number({ invalid_type_error: "Priority must be an integer." })
    .int("Priority must be a whole number.")
    .min(-9999, "Priority must be -9999 or higher.")
    .max(9999, "Priority must be 9999 or lower."),
  is_enabled: z.boolean(),
});

function validateOfferBusinessRules(
  data: z.infer<typeof offerBaseObjectSchema>,
  ctx: z.RefinementCtx,
) {
  if (data.discount_type === "percentage") {
    if (data.discount_value === null || data.discount_value <= 0 || data.discount_value > 100) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["discount_value"],
        message: "Percentage discount must be between 1 and 100.",
      });
    }
  } else if (data.discount_type === "fixed") {
    if (data.discount_value === null || data.discount_value <= 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["discount_value"],
        message: "Fixed discount amount must be greater than 0.",
      });
    }
  } else if (data.discount_type === "benefit") {
    if (!data.benefit_description || data.benefit_description.trim().length < 3) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["benefit_description"],
        message: "Custom benefit description is required (at least 3 characters).",
      });
    }
  }

  const startIso = normalizeTimestampToUtcIso(data.start_at);
  if (!startIso) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["start_at"],
      message: "Please provide a valid start date and time.",
    });
  }

  const expiresIso = normalizeTimestampToUtcIso(data.expires_at);
  if (!expiresIso) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["expires_at"],
      message: "Please provide a valid expiry date and time.",
    });
  }

  if (startIso && expiresIso && new Date(expiresIso).getTime() <= new Date(startIso).getTime()) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["expires_at"],
      message: "Expiry date and time must be strictly after start date and time.",
    });
  }
}

export const offerInputSchema = offerBaseObjectSchema
  .superRefine(validateOfferBusinessRules)
  .transform((data) => ({
    ...data,
    discount_value: data.discount_type === "benefit" ? null : data.discount_value,
    start_at: normalizeTimestampToUtcIso(data.start_at)!,
    expires_at: normalizeTimestampToUtcIso(data.expires_at)!,
  }));

export const offerUpdateSchema = offerBaseObjectSchema
  .extend({
    id: z.string().uuid("Invalid offer ID."),
  })
  .superRefine(validateOfferBusinessRules)
  .transform((data) => ({
    ...data,
    discount_value: data.discount_type === "benefit" ? null : data.discount_value,
    start_at: normalizeTimestampToUtcIso(data.start_at)!,
    expires_at: normalizeTimestampToUtcIso(data.expires_at)!,
  }));

export const offerIdSchema = z.object({
  id: z.string().uuid("Invalid offer ID."),
});

export const toggleOfferStatusSchema = z.object({
  id: z.string().uuid("Invalid offer ID."),
  is_enabled: z.boolean(),
});

export type OfferFormValues = z.input<typeof offerInputSchema>;
export type NormalizedOfferInput = z.output<typeof offerInputSchema>;
