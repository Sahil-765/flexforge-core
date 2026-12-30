import { a as literalType, l as stringType, s as objectType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/lead-schema-7AzSqu5d.js
var EMAIL_LOCAL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
var DOMAIN_LABEL_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;
var TLD_REGEX = /^(?:[a-zA-Z]{2,}|xn--[a-zA-Z0-9-]{2,})$/;
var DUMMY_MOBILE_NUMBERS = new Set(["9876543210", "6789012345"]);
function isValidStandardEmail(value) {
	const trimmed = value.trim();
	if (!trimmed || trimmed.length > 254 || /\s/.test(trimmed)) return false;
	const parts = trimmed.split("@");
	if (parts.length !== 2) return false;
	const [local, domain] = parts;
	if (!local || local.length > 64 || local.startsWith(".") || local.endsWith(".") || local.includes("..") || !EMAIL_LOCAL_REGEX.test(local)) return false;
	if (!domain || domain.length > 253 || domain.includes("..")) return false;
	const labels = domain.split(".");
	if (labels.length < 2) return false;
	if (!labels.every((label) => DOMAIN_LABEL_REGEX.test(label))) return false;
	const tld = labels[labels.length - 1];
	return TLD_REGEX.test(tld);
}
function isValidPhoneNumber(value) {
	const trimmed = value.trim();
	if (!/^[6-9]\d{9}$/.test(trimmed)) return false;
	if (/^(\d)\1{9}$/.test(trimmed) || DUMMY_MOBILE_NUMBERS.has(trimmed)) return false;
	return true;
}
var emailSchema = stringType().trim().min(1, "Email address is required.").max(254, "Email address must be 254 characters or fewer.").email("Please enter a valid email address.").refine(isValidStandardEmail, "Please enter a valid email address (e.g. name@example.com).");
var phoneSchema = stringType().trim().min(1, "Mobile number is required.").regex(/^\d+$/, "Mobile number must contain only digits (no letters or special characters).").length(10, "Mobile number must be exactly 10 digits.").refine(isValidPhoneNumber, "Please enter a valid working 10-digit mobile number.");
var leadFormSchema = objectType({
	full_name: stringType().trim().min(2, "Please enter your full name (at least 2 characters).").max(120, "Full name must be 120 characters or fewer."),
	email: emailSchema,
	phone: phoneSchema,
	message: stringType().trim().max(1e3).optional().or(literalType("")),
	preferred_plan: stringType().trim().max(120).optional().or(literalType("")),
	offer_id: stringType().trim().uuid("Invalid offer selection.").optional().nullable().or(literalType("")),
	source: stringType().trim().max(120).optional().or(literalType("")),
	utm_source: stringType().trim().max(120).optional().or(literalType("")),
	utm_medium: stringType().trim().max(120).optional().or(literalType("")),
	utm_campaign: stringType().trim().max(120).optional().or(literalType("")),
	page_url: stringType().trim().url().max(2048),
	referrer: stringType().trim().max(2048).optional().or(literalType("")),
	honeypot: stringType().trim().max(0).optional().or(literalType(""))
});
//#endregion
export { leadFormSchema as n, emailSchema as t };
