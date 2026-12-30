import { leadFormSchema } from "./lead-schema";
import { getSupabaseServiceClient } from "./supabase-server";
import { isOfferCurrentlyActive } from "./offers/offer-utils";

type ContactBody = {
  full_name?: string;
  email?: string;
  phone?: string;
  message?: string;
  preferred_plan?: string;
  offer_id?: string | null;
  source?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  page_url?: string;
  referrer?: string;
  honeypot?: string;
};

export type LeadSubmissionResult = {
  ok: boolean;
  status: number;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  offerInvalid?: boolean;
  retryAfterSeconds?: number;
};

const requestBuckets = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request) {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}

function rateLimit(request: Request) {
  const ip = getClientIp(request);
  const now = Date.now();
  const windowMs = 60_000;
  const maxRequests = 5;
  const current = requestBuckets.get(ip);

  if (!current || current.resetAt <= now) {
    requestBuckets.set(ip, { count: 1, resetAt: now + windowMs });
    return null;
  }

  if (current.count >= maxRequests) {
    return current.resetAt - now;
  }

  current.count += 1;
  requestBuckets.set(ip, current);
  return null;
}

function sanitizeBody(body: ContactBody) {
  const normalize = (value: unknown) =>
    typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";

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
    honeypot: normalize(body.honeypot),
  };
}

// Hook for future post-submission integrations (Email notifications, SMS, CRM sync, etc.)
async function triggerFutureIntegrations(lead: Record<string, unknown>) {
  console.log("Future extensibility hook triggered for lead:", lead.email);
}

export async function processLeadSubmission(
  payload: unknown,
  request: Request,
): Promise<LeadSubmissionResult> {
  const retryAfter = rateLimit(request);
  if (retryAfter != null) {
    return {
      ok: false,
      status: 429,
      retryAfterSeconds: Math.ceil(retryAfter / 1000),
      error: "Too many requests. Please wait a minute and try again.",
    };
  }

  const parsed = leadFormSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      status: 400,
      error: "Please correct the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const sanitized = sanitizeBody(parsed.data);
  if (sanitized.honeypot) {
    return { ok: true, status: 200 };
  }

  try {
    const supabase = getSupabaseServiceClient();

    // Server-side offer validation when an offer is claimed
    let validatedOfferId: string | null = null;
    if (sanitized.offer_id) {
      const { data: offer, error: offerError } = await supabase
        .from("offers")
        .select("id, is_enabled, start_at, expires_at")
        .eq("id", sanitized.offer_id)
        .maybeSingle();

      if (offerError) {
        console.error("Offer verification failed during lead submission", offerError);
        return {
          ok: false,
          status: 500,
          error: "We could not verify the selected offer right now. Please try again shortly.",
        };
      }

      if (!offer || !isOfferCurrentlyActive(offer, new Date())) {
        return {
          ok: false,
          status: 400,
          offerInvalid: true,
          error:
            "The selected offer is no longer active or has expired. Please clear it or choose another offer.",
        };
      }

      validatedOfferId = offer.id;
    }

    const insertPayload: Record<string, unknown> = {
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
      created_at: new Date().toISOString(),
    };

    if (validatedOfferId) {
      insertPayload.offer_id = validatedOfferId;
    }

    const { error } = await supabase.from("leads").insert(insertPayload);

    if (error) {
      console.error("Lead insert failed", error);
      return {
        ok: false,
        status: 500,
        error: "We could not save your enquiry right now. Please try again shortly.",
      };
    }

    triggerFutureIntegrations({
      ...sanitized,
      offer_id: validatedOfferId,
      created_at: new Date().toISOString(),
    }).catch((err) => {
      console.error("Post-submission integrations failed", err);
    });

    return { ok: true, status: 201 };
  } catch (error) {
    console.error("Unexpected contact handler error", error);
    return {
      ok: false,
      status: 500,
      error: "Something went wrong while submitting your enquiry.",
    };
  }
}
