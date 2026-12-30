import { verifyAdminSession } from "../admin-auth";
import { getSupabaseServiceClient } from "../supabase-server";
import {
  offerIdSchema,
  offerInputSchema,
  offerUpdateSchema,
  toggleOfferStatusSchema,
  type Offer,
} from "./offer-schema";
import { sortOffersByPriorityAndExpiry } from "./offer-utils";

export type OfferMutationResult =
  | { ok: true; offer?: Offer }
  | {
      ok: false;
      status: number;
      error: string;
      fieldErrors?: Record<string, string[] | undefined>;
    };

function normalizeOfferRow(row: Record<string, unknown>): Offer {
  const rawDiscount = row.discount_value;
  let discountValue: number | null = null;
  if (rawDiscount !== null && rawDiscount !== undefined && rawDiscount !== "") {
    const num = Number(rawDiscount);
    discountValue = Number.isNaN(num) ? null : num;
  }

  return {
    id: String(row.id),
    title: String(row.title),
    description: String(row.description),
    category: row.category === "festival" ? "festival" : "regular",
    discount_type:
      row.discount_type === "fixed" || row.discount_type === "benefit"
        ? row.discount_type
        : "percentage",
    discount_value: discountValue,
    benefit_description:
      typeof row.benefit_description === "string" && row.benefit_description.length > 0
        ? row.benefit_description
        : null,
    start_at: String(row.start_at),
    expires_at: String(row.expires_at),
    priority: Number(row.priority ?? 0),
    is_enabled: Boolean(row.is_enabled),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

function isMissingOffersTableError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  return (
    error.code === "42P01" ||
    error.code === "PGRST205" ||
    (error.message?.includes("public.offers") ?? false)
  );
}

export async function queryActiveOffers(): Promise<Offer[]> {
  try {
    const supabase = getSupabaseServiceClient();
    const nowIso = new Date().toISOString();

    const { data, error } = await supabase
      .from("offers")
      .select("*")
      .eq("is_enabled", true)
      .lte("start_at", nowIso)
      .gt("expires_at", nowIso)
      .order("priority", { ascending: false })
      .order("expires_at", { ascending: true });

    if (error) {
      if (isMissingOffersTableError(error)) {
        console.warn("Offers table is not created yet; returning empty active offers list.");
        return [];
      }
      console.error("Failed to fetch active offers", error);
      return [];
    }

    return sortOffersByPriorityAndExpiry(
      (data ?? []).map((row) => normalizeOfferRow(row as Record<string, unknown>)),
    );
  } catch (error) {
    console.error("Unexpected error fetching active offers", error);
    return [];
  }
}

export async function queryFeaturedOffer(): Promise<Offer | null> {
  const offers = await queryActiveOffers();
  return offers[0] ?? null;
}

export async function queryAllOffersAdmin(
  request: Request,
): Promise<{ ok: true; offers: Offer[] } | { ok: false; status: number; error: string }> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  try {
    const supabase = getSupabaseServiceClient();
    const { data, error } = await supabase
      .from("offers")
      .select("*")
      .order("priority", { ascending: false })
      .order("expires_at", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Failed to fetch all offers", error);
      return { ok: false, status: 500, error: "Failed to load offers from database." };
    }

    return {
      ok: true,
      offers: sortOffersByPriorityAndExpiry(
        (data ?? []).map((row) => normalizeOfferRow(row as Record<string, unknown>)),
      ),
    };
  } catch (error) {
    console.error("Unexpected error loading offers", error);
    return { ok: false, status: 500, error: "Unexpected error loading offers." };
  }
}

export async function createOfferAdmin(
  request: Request,
  payload: unknown,
): Promise<OfferMutationResult> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  const parsed = offerInputSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      status: 400,
      error: "Please fix the highlighted offer fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const supabase = getSupabaseServiceClient();
    const nowIso = new Date().toISOString();
    const { data, error } = await supabase
      .from("offers")
      .insert({
        ...parsed.data,
        created_at: nowIso,
        updated_at: nowIso,
      })
      .select("*")
      .single();

    if (error) {
      console.error("Failed to create offer", error);
      return { ok: false, status: 500, error: "Failed to save offer in database." };
    }

    return { ok: true, offer: normalizeOfferRow(data as Record<string, unknown>) };
  } catch (error) {
    console.error("Unexpected error creating offer", error);
    return { ok: false, status: 500, error: "Unexpected error creating offer." };
  }
}

export async function updateOfferAdmin(
  request: Request,
  payload: unknown,
): Promise<OfferMutationResult> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  const parsed = offerUpdateSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      status: 400,
      error: "Please fix the highlighted offer fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { id, ...fields } = parsed.data;

  try {
    const supabase = getSupabaseServiceClient();
    const { data, error } = await supabase
      .from("offers")
      .update({
        ...fields,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select("*")
      .maybeSingle();

    if (error) {
      console.error("Failed to update offer", error);
      return { ok: false, status: 500, error: "Failed to update offer." };
    }

    if (!data) {
      return { ok: false, status: 404, error: "Offer not found." };
    }

    return { ok: true, offer: normalizeOfferRow(data as Record<string, unknown>) };
  } catch (error) {
    console.error("Unexpected error updating offer", error);
    return { ok: false, status: 500, error: "Unexpected error updating offer." };
  }
}

export async function deleteOfferAdmin(
  request: Request,
  payload: unknown,
): Promise<OfferMutationResult> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  const parsed = offerIdSchema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, status: 400, error: "Invalid offer ID." };
  }

  try {
    const supabase = getSupabaseServiceClient();
    const { error } = await supabase.from("offers").delete().eq("id", parsed.data.id);

    if (error) {
      console.error("Failed to delete offer", error);
      return { ok: false, status: 500, error: "Failed to delete offer." };
    }

    return { ok: true };
  } catch (error) {
    console.error("Unexpected error deleting offer", error);
    return { ok: false, status: 500, error: "Unexpected error deleting offer." };
  }
}

export async function toggleOfferStatusAdmin(
  request: Request,
  payload: unknown,
): Promise<OfferMutationResult> {
  const session = verifyAdminSession(request);
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized access. Please login first." };
  }

  const parsed = toggleOfferStatusSchema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, status: 400, error: "Invalid offer status payload." };
  }

  try {
    const supabase = getSupabaseServiceClient();
    const { data, error } = await supabase
      .from("offers")
      .update({
        is_enabled: parsed.data.is_enabled,
        updated_at: new Date().toISOString(),
      })
      .eq("id", parsed.data.id)
      .select("*")
      .maybeSingle();

    if (error) {
      console.error("Failed to toggle offer status", error);
      return { ok: false, status: 500, error: "Failed to update offer status." };
    }

    if (!data) {
      return { ok: false, status: 404, error: "Offer not found." };
    }

    return { ok: true, offer: normalizeOfferRow(data as Record<string, unknown>) };
  } catch (error) {
    console.error("Unexpected error toggling offer status", error);
    return { ok: false, status: 500, error: "Unexpected error updating offer status." };
  }
}
