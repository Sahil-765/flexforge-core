import { c as preprocessType, i as enumType, l as stringType, n as booleanType, o as numberType, r as coerce, s as objectType, u as ZodIssueCode } from "../_libs/zod.mjs";
import { o as istInputValueToUtcIso } from "./offer-utils-YSBODAAC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/offer-schema-BmE_RjvV.js
var offerCategorySchema = enumType(["regular", "festival"]);
var offerDiscountTypeSchema = enumType([
	"percentage",
	"fixed",
	"benefit"
]);
function normalizeTimestampToUtcIso(value) {
	const trimmed = value.trim();
	if (!trimmed) return null;
	if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(trimmed)) return istInputValueToUtcIso(trimmed);
	const parsed = new Date(trimmed);
	if (Number.isNaN(parsed.getTime())) return null;
	return parsed.toISOString();
}
var optionalNullableNumber = preprocessType((value) => {
	if (value === "" || value === void 0 || value === null) return null;
	if (typeof value === "number") return Number.isNaN(value) ? null : value;
	if (typeof value === "string") {
		const trimmed = value.trim();
		if (!trimmed) return null;
		const num = Number(trimmed);
		return Number.isNaN(num) ? value : num;
	}
	return value;
}, numberType({ invalid_type_error: "Discount value must be a valid number." }).nullable());
var offerBaseObjectSchema = objectType({
	title: stringType().trim().min(3, "Offer title must be at least 3 characters.").max(120, "Offer title must be 120 characters or fewer."),
	description: stringType().trim().min(10, "Description must be at least 10 characters.").max(600, "Description must be 600 characters or fewer."),
	category: offerCategorySchema,
	discount_type: offerDiscountTypeSchema,
	discount_value: optionalNullableNumber,
	benefit_description: stringType().trim().max(240, "Benefit description must be 240 characters or fewer.").optional().nullable().transform((val) => val && val.length > 0 ? val : null),
	start_at: stringType().trim().min(1, "Start date and time is required."),
	expires_at: stringType().trim().min(1, "Expiry date and time is required."),
	priority: coerce.number({ invalid_type_error: "Priority must be an integer." }).int("Priority must be a whole number.").min(-9999, "Priority must be -9999 or higher.").max(9999, "Priority must be 9999 or lower."),
	is_enabled: booleanType()
});
function validateOfferBusinessRules(data, ctx) {
	if (data.discount_type === "percentage") {
		if (data.discount_value === null || data.discount_value <= 0 || data.discount_value > 100) ctx.addIssue({
			code: ZodIssueCode.custom,
			path: ["discount_value"],
			message: "Percentage discount must be between 1 and 100."
		});
	} else if (data.discount_type === "fixed") {
		if (data.discount_value === null || data.discount_value <= 0) ctx.addIssue({
			code: ZodIssueCode.custom,
			path: ["discount_value"],
			message: "Fixed discount amount must be greater than 0."
		});
	} else if (data.discount_type === "benefit") {
		if (!data.benefit_description || data.benefit_description.trim().length < 3) ctx.addIssue({
			code: ZodIssueCode.custom,
			path: ["benefit_description"],
			message: "Custom benefit description is required (at least 3 characters)."
		});
	}
	const startIso = normalizeTimestampToUtcIso(data.start_at);
	if (!startIso) ctx.addIssue({
		code: ZodIssueCode.custom,
		path: ["start_at"],
		message: "Please provide a valid start date and time."
	});
	const expiresIso = normalizeTimestampToUtcIso(data.expires_at);
	if (!expiresIso) ctx.addIssue({
		code: ZodIssueCode.custom,
		path: ["expires_at"],
		message: "Please provide a valid expiry date and time."
	});
	if (startIso && expiresIso && new Date(expiresIso).getTime() <= new Date(startIso).getTime()) ctx.addIssue({
		code: ZodIssueCode.custom,
		path: ["expires_at"],
		message: "Expiry date and time must be strictly after start date and time."
	});
}
var offerInputSchema = offerBaseObjectSchema.superRefine(validateOfferBusinessRules).transform((data) => ({
	...data,
	discount_value: data.discount_type === "benefit" ? null : data.discount_value,
	start_at: normalizeTimestampToUtcIso(data.start_at),
	expires_at: normalizeTimestampToUtcIso(data.expires_at)
}));
var offerUpdateSchema = offerBaseObjectSchema.extend({ id: stringType().uuid("Invalid offer ID.") }).superRefine(validateOfferBusinessRules).transform((data) => ({
	...data,
	discount_value: data.discount_type === "benefit" ? null : data.discount_value,
	start_at: normalizeTimestampToUtcIso(data.start_at),
	expires_at: normalizeTimestampToUtcIso(data.expires_at)
}));
var offerIdSchema = objectType({ id: stringType().uuid("Invalid offer ID.") });
var toggleOfferStatusSchema = objectType({
	id: stringType().uuid("Invalid offer ID."),
	is_enabled: booleanType()
});
//#endregion
export { toggleOfferStatusSchema as i, offerInputSchema as n, offerUpdateSchema as r, offerIdSchema as t };
