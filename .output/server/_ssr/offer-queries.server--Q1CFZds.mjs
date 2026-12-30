import { s as sortOffersByPriorityAndExpiry } from "./offer-utils-YSBODAAC.mjs";
import { i as toggleOfferStatusSchema, n as offerInputSchema, r as offerUpdateSchema, t as offerIdSchema } from "./offer-schema-BmE_RjvV.mjs";
import { n as getSupabaseServiceClient } from "./supabase-server-Dmh_mzsJ.mjs";
import { r as verifyAdminSession } from "./admin-auth-CvORTq_K.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/offer-queries.server--Q1CFZds.js
function normalizeOfferRow(row) {
	const rawDiscount = row.discount_value;
	let discountValue = null;
	if (rawDiscount !== null && rawDiscount !== void 0 && rawDiscount !== "") {
		const num = Number(rawDiscount);
		discountValue = Number.isNaN(num) ? null : num;
	}
	return {
		id: String(row.id),
		title: String(row.title),
		description: String(row.description),
		category: row.category === "festival" ? "festival" : "regular",
		discount_type: row.discount_type === "fixed" || row.discount_type === "benefit" ? row.discount_type : "percentage",
		discount_value: discountValue,
		benefit_description: typeof row.benefit_description === "string" && row.benefit_description.length > 0 ? row.benefit_description : null,
		start_at: String(row.start_at),
		expires_at: String(row.expires_at),
		priority: Number(row.priority ?? 0),
		is_enabled: Boolean(row.is_enabled),
		created_at: String(row.created_at),
		updated_at: String(row.updated_at)
	};
}
function isMissingOffersTableError(error) {
	if (!error) return false;
	return error.code === "42P01" || error.code === "PGRST205" || (error.message?.includes("public.offers") ?? false);
}
async function queryActiveOffers() {
	try {
		const supabase = getSupabaseServiceClient();
		const nowIso = (/* @__PURE__ */ new Date()).toISOString();
		const { data, error } = await supabase.from("offers").select("*").eq("is_enabled", true).lte("start_at", nowIso).gt("expires_at", nowIso).order("priority", { ascending: false }).order("expires_at", { ascending: true });
		if (error) {
			if (isMissingOffersTableError(error)) {
				console.warn("Offers table is not created yet; returning empty active offers list.");
				return [];
			}
			console.error("Failed to fetch active offers", error);
			return [];
		}
		return sortOffersByPriorityAndExpiry((data ?? []).map((row) => normalizeOfferRow(row)));
	} catch (error) {
		console.error("Unexpected error fetching active offers", error);
		return [];
	}
}
async function queryFeaturedOffer() {
	return (await queryActiveOffers())[0] ?? null;
}
async function queryAllOffersAdmin(request) {
	if (!verifyAdminSession(request)) return {
		ok: false,
		status: 401,
		error: "Unauthorized access. Please login first."
	};
	try {
		const { data, error } = await getSupabaseServiceClient().from("offers").select("*").order("priority", { ascending: false }).order("expires_at", { ascending: true }).order("created_at", { ascending: false });
		if (error) {
			console.error("Failed to fetch all offers", error);
			return {
				ok: false,
				status: 500,
				error: "Failed to load offers from database."
			};
		}
		return {
			ok: true,
			offers: sortOffersByPriorityAndExpiry((data ?? []).map((row) => normalizeOfferRow(row)))
		};
	} catch (error) {
		console.error("Unexpected error loading offers", error);
		return {
			ok: false,
			status: 500,
			error: "Unexpected error loading offers."
		};
	}
}
async function createOfferAdmin(request, payload) {
	if (!verifyAdminSession(request)) return {
		ok: false,
		status: 401,
		error: "Unauthorized access. Please login first."
	};
	const parsed = offerInputSchema.safeParse(payload);
	if (!parsed.success) return {
		ok: false,
		status: 400,
		error: "Please fix the highlighted offer fields.",
		fieldErrors: parsed.error.flatten().fieldErrors
	};
	try {
		const supabase = getSupabaseServiceClient();
		const nowIso = (/* @__PURE__ */ new Date()).toISOString();
		const { data, error } = await supabase.from("offers").insert({
			...parsed.data,
			created_at: nowIso,
			updated_at: nowIso
		}).select("*").single();
		if (error) {
			console.error("Failed to create offer", error);
			return {
				ok: false,
				status: 500,
				error: "Failed to save offer in database."
			};
		}
		return {
			ok: true,
			offer: normalizeOfferRow(data)
		};
	} catch (error) {
		console.error("Unexpected error creating offer", error);
		return {
			ok: false,
			status: 500,
			error: "Unexpected error creating offer."
		};
	}
}
async function updateOfferAdmin(request, payload) {
	if (!verifyAdminSession(request)) return {
		ok: false,
		status: 401,
		error: "Unauthorized access. Please login first."
	};
	const parsed = offerUpdateSchema.safeParse(payload);
	if (!parsed.success) return {
		ok: false,
		status: 400,
		error: "Please fix the highlighted offer fields.",
		fieldErrors: parsed.error.flatten().fieldErrors
	};
	const { id, ...fields } = parsed.data;
	try {
		const { data, error } = await getSupabaseServiceClient().from("offers").update({
			...fields,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", id).select("*").maybeSingle();
		if (error) {
			console.error("Failed to update offer", error);
			return {
				ok: false,
				status: 500,
				error: "Failed to update offer."
			};
		}
		if (!data) return {
			ok: false,
			status: 404,
			error: "Offer not found."
		};
		return {
			ok: true,
			offer: normalizeOfferRow(data)
		};
	} catch (error) {
		console.error("Unexpected error updating offer", error);
		return {
			ok: false,
			status: 500,
			error: "Unexpected error updating offer."
		};
	}
}
async function deleteOfferAdmin(request, payload) {
	if (!verifyAdminSession(request)) return {
		ok: false,
		status: 401,
		error: "Unauthorized access. Please login first."
	};
	const parsed = offerIdSchema.safeParse(payload);
	if (!parsed.success) return {
		ok: false,
		status: 400,
		error: "Invalid offer ID."
	};
	try {
		const { error } = await getSupabaseServiceClient().from("offers").delete().eq("id", parsed.data.id);
		if (error) {
			console.error("Failed to delete offer", error);
			return {
				ok: false,
				status: 500,
				error: "Failed to delete offer."
			};
		}
		return { ok: true };
	} catch (error) {
		console.error("Unexpected error deleting offer", error);
		return {
			ok: false,
			status: 500,
			error: "Unexpected error deleting offer."
		};
	}
}
async function toggleOfferStatusAdmin(request, payload) {
	if (!verifyAdminSession(request)) return {
		ok: false,
		status: 401,
		error: "Unauthorized access. Please login first."
	};
	const parsed = toggleOfferStatusSchema.safeParse(payload);
	if (!parsed.success) return {
		ok: false,
		status: 400,
		error: "Invalid offer status payload."
	};
	try {
		const { data, error } = await getSupabaseServiceClient().from("offers").update({
			is_enabled: parsed.data.is_enabled,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", parsed.data.id).select("*").maybeSingle();
		if (error) {
			console.error("Failed to toggle offer status", error);
			return {
				ok: false,
				status: 500,
				error: "Failed to update offer status."
			};
		}
		if (!data) return {
			ok: false,
			status: 404,
			error: "Offer not found."
		};
		return {
			ok: true,
			offer: normalizeOfferRow(data)
		};
	} catch (error) {
		console.error("Unexpected error toggling offer status", error);
		return {
			ok: false,
			status: 500,
			error: "Unexpected error updating offer status."
		};
	}
}
//#endregion
export { createOfferAdmin, deleteOfferAdmin, queryActiveOffers, queryAllOffersAdmin, queryFeaturedOffer, toggleOfferStatusAdmin, updateOfferAdmin };
