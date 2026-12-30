import { n as leadFormSchema } from "./lead-schema-7AzSqu5d.mjs";
import { a as isOfferCurrentlyActive } from "./offer-utils-YSBODAAC.mjs";
import { n as getSupabaseServiceClient } from "./supabase-server-Dmh_mzsJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-server-s8GivGBU.js
var requestBuckets = /* @__PURE__ */ new Map();
function getClientIp(request) {
	return request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? request.headers.get("x-real-ip") ?? "unknown";
}
function rateLimit(request) {
	const ip = getClientIp(request);
	const now = Date.now();
	const windowMs = 6e4;
	const maxRequests = 5;
	const current = requestBuckets.get(ip);
	if (!current || current.resetAt <= now) {
		requestBuckets.set(ip, {
			count: 1,
			resetAt: now + windowMs
		});
		return null;
	}
	if (current.count >= maxRequests) return current.resetAt - now;
	current.count += 1;
	requestBuckets.set(ip, current);
	return null;
}
function sanitizeBody(body) {
	const normalize = (value) => typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
	return {
		full_name: normalize(body.full_name),
		email: normalize(body.email).toLowerCase(),
		phone: normalize(body.phone),
		message: normalize(body.message),
		preferred_plan: normalize(body.preferred_plan),
		offer_id: normalize(body.offer_id) || null,
		source: normalize(body.source) || "website-contact-form",
		utm_source: normalize(body.utm_source),
		utm_medium: normalize(body.utm_medium),
		utm_campaign: normalize(body.utm_campaign),
		page_url: normalize(body.page_url),
		referrer: normalize(body.referrer),
		honeypot: normalize(body.honeypot)
	};
}
async function triggerFutureIntegrations(lead) {
	console.log("Future extensibility hook triggered for lead:", lead.email);
}
async function processLeadSubmission(payload, request) {
	const retryAfter = rateLimit(request);
	if (retryAfter != null) return {
		ok: false,
		status: 429,
		retryAfterSeconds: Math.ceil(retryAfter / 1e3),
		error: "Too many requests. Please wait a minute and try again."
	};
	const parsed = leadFormSchema.safeParse(payload);
	if (!parsed.success) return {
		ok: false,
		status: 400,
		error: "Please correct the highlighted fields and try again.",
		fieldErrors: parsed.error.flatten().fieldErrors
	};
	const sanitized = sanitizeBody(parsed.data);
	if (sanitized.honeypot) return {
		ok: true,
		status: 200
	};
	try {
		const supabase = getSupabaseServiceClient();
		let validatedOfferId = null;
		if (sanitized.offer_id) {
			const { data: offer, error: offerError } = await supabase.from("offers").select("id, is_enabled, start_at, expires_at").eq("id", sanitized.offer_id).maybeSingle();
			if (offerError) {
				console.error("Offer verification failed during lead submission", offerError);
				return {
					ok: false,
					status: 500,
					error: "We could not verify the selected offer right now. Please try again shortly."
				};
			}
			if (!offer || !isOfferCurrentlyActive(offer, /* @__PURE__ */ new Date())) return {
				ok: false,
				status: 400,
				offerInvalid: true,
				error: "The selected offer is no longer active or has expired. Please clear it or choose another offer."
			};
			validatedOfferId = offer.id;
		}
		const insertPayload = {
			full_name: sanitized.full_name,
			email: sanitized.email,
			phone: sanitized.phone,
			message: sanitized.message || null,
			preferred_plan: sanitized.preferred_plan || null,
			source: sanitized.source,
			utm_source: sanitized.utm_source || null,
			utm_medium: sanitized.utm_medium || null,
			utm_campaign: sanitized.utm_campaign || null,
			page_url: sanitized.page_url,
			referrer: sanitized.referrer || null,
			status: "new",
			created_at: (/* @__PURE__ */ new Date()).toISOString()
		};
		if (validatedOfferId) insertPayload.offer_id = validatedOfferId;
		const { error } = await supabase.from("leads").insert(insertPayload);
		if (error) {
			console.error("Lead insert failed", error);
			return {
				ok: false,
				status: 500,
				error: "We could not save your enquiry right now. Please try again shortly."
			};
		}
		triggerFutureIntegrations({
			...sanitized,
			offer_id: validatedOfferId,
			created_at: (/* @__PURE__ */ new Date()).toISOString()
		}).catch((err) => {
			console.error("Post-submission integrations failed", err);
		});
		return {
			ok: true,
			status: 201
		};
	} catch (error) {
		console.error("Unexpected contact handler error", error);
		return {
			ok: false,
			status: 500,
			error: "Something went wrong while submitting your enquiry."
		};
	}
}
//#endregion
export { processLeadSubmission };
