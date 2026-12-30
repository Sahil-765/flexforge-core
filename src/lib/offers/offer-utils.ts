import type { Offer, OfferStatus } from "./offer-schema";

export const BUSINESS_TIMEZONE = "Asia/Kolkata";
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

/**
 * Converts a UTC ISO timestamp into a `YYYY-MM-DDTHH:mm` string in Asia/Kolkata (IST)
 * for HTML `<input type="datetime-local" />` controls.
 */
export function utcToIstInputValue(utcIso: string): string {
  const date = new Date(utcIso);
  if (Number.isNaN(date.getTime())) return "";

  const istDate = new Date(date.getTime() + IST_OFFSET_MS);
  const year = istDate.getUTCFullYear();
  const month = String(istDate.getUTCMonth() + 1).padStart(2, "0");
  const day = String(istDate.getUTCDate()).padStart(2, "0");
  const hours = String(istDate.getUTCHours()).padStart(2, "0");
  const minutes = String(istDate.getUTCMinutes()).padStart(2, "0");
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

/**
 * Converts a `YYYY-MM-DDTHH:mm` (or `YYYY-MM-DDTHH:mm:ss`) string entered in Asia/Kolkata (IST)
 * into a UTC ISO string.
 */
export function istInputValueToUtcIso(istLocal: string): string | null {
  const trimmed = istLocal.trim();
  const match = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})(?::(\d{2}))?$/.exec(trimmed);
  if (!match) return null;

  const seconds = match[3] ?? "00";
  const parsed = new Date(`${match[1]}T${match[2]}:${seconds}+05:30`);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString();
}

/**
 * Returns default start/expiry IST input values for creating a new offer.
 */
export function getDefaultIstDateTimeRange(): { startAt: string; expiresAt: string } {
  const now = Date.now();
  const sevenDaysLater = now + 7 * 24 * 60 * 60 * 1000;
  return {
    startAt: utcToIstInputValue(new Date(now).toISOString()),
    expiresAt: utcToIstInputValue(new Date(sevenDaysLater).toISOString()),
  };
}

/**
 * Formats a UTC timestamp for readable display in Asia/Kolkata (IST).
 */
export function formatIstDateTime(utcIso: string): string {
  const date = new Date(utcIso);
  if (Number.isNaN(date.getTime())) return "Invalid date";

  const formatted = new Intl.DateTimeFormat("en-IN", {
    timeZone: BUSINESS_TIMEZONE,
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);

  return `${formatted} IST`;
}

/**
 * Computes the live eligibility status of an offer at `now`.
 */
export function getOfferStatus(
  offer: Pick<Offer, "is_enabled" | "start_at" | "expires_at">,
  now: Date = new Date(),
): OfferStatus {
  if (!offer.is_enabled) return "disabled";

  const nowMs = now.getTime();
  const startMs = new Date(offer.start_at).getTime();
  const expiresMs = new Date(offer.expires_at).getTime();

  if (nowMs < startMs) return "upcoming";
  if (nowMs >= expiresMs) return "expired";
  return "active";
}

export function isOfferCurrentlyActive(
  offer: Pick<Offer, "is_enabled" | "start_at" | "expires_at">,
  now: Date = new Date(),
): boolean {
  return getOfferStatus(offer, now) === "active";
}

/**
 * Orders offers by higher numeric priority first, then sooner expiry first.
 */
export function sortOffersByPriorityAndExpiry<T extends Pick<Offer, "priority" | "expires_at">>(
  offers: T[],
): T[] {
  return [...offers].sort((a, b) => {
    if (b.priority !== a.priority) {
      return b.priority - a.priority;
    }
    return new Date(a.expires_at).getTime() - new Date(b.expires_at).getTime();
  });
}

/**
 * Formats the primary discount/benefit badge label for an offer.
 */
export function formatOfferRewardLabel(
  offer: Pick<Offer, "discount_type" | "discount_value" | "benefit_description">,
): string {
  if (offer.discount_type === "percentage" && offer.discount_value != null) {
    return `${offer.discount_value}% OFF`;
  }
  if (offer.discount_type === "fixed" && offer.discount_value != null) {
    const formattedAmount = new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0,
    }).format(offer.discount_value);
    return `₹${formattedAmount} OFF`;
  }
  return offer.benefit_description?.trim() || "Special Offer";
}
