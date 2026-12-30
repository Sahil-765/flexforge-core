import { useEffect, useState, useCallback } from "react";
import { ArrowRight, X } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import logoImg from "@/assets/logo.png";
import { SafeImage } from "@/components/ui/safe-image";
import { LOGO_FALLBACK_SRC } from "@/lib/constants";
import type { Offer } from "@/lib/offers/offer-schema";
import {
  formatIstDateTime,
  formatOfferRewardLabel,
  isOfferCurrentlyActive,
} from "@/lib/offers/offer-utils";
import { getActiveFestiveMode, getFestiveOfferTheme } from "@/lib/festive/festive-config";
import { FestiveOfferBadge, SantaHatIcon } from "@/components/festive/FestiveOffer";
import { CountdownTimer } from "./CountdownTimer";

const POPUP_DELAY_MS = 1800;

export type OfferPopupProps = {
  offer: Offer | null;
  onClaimOffer: (offer: Offer) => void;
  onOfferExpired: () => void;
};

export function OfferPopup({ offer, onClaimOffer, onOfferExpired }: OfferPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dismissedOfferId, setDismissedOfferId] = useState<string | null>(null);

  const offerId = offer?.id ?? null;
  const offerIsEnabled = offer?.is_enabled ?? false;
  const offerStartAt = offer?.start_at ?? "";
  const offerExpiresAt = offer?.expires_at ?? "";

  const dismissPopup = useCallback(() => {
    if (offerId) {
      setDismissedOfferId(offerId);
    }
    setIsOpen(false);
  }, [offerId]);

  useEffect(() => {
    if (!offerId || !offerIsEnabled) {
      setIsOpen(false);
      return undefined;
    }

    const activeCheck = isOfferCurrentlyActive({
      is_enabled: offerIsEnabled,
      start_at: offerStartAt,
      expires_at: offerExpiresAt,
    });

    if (!activeCheck || dismissedOfferId === offerId) {
      setIsOpen(false);
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      if (
        isOfferCurrentlyActive({
          is_enabled: offerIsEnabled,
          start_at: offerStartAt,
          expires_at: offerExpiresAt,
        }) &&
        dismissedOfferId !== offerId
      ) {
        setIsOpen(true);
      }
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timerId);
  }, [offerId, offerIsEnabled, offerStartAt, offerExpiresAt, dismissedOfferId]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismissPopup();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, dismissPopup]);

  if (!isOpen || !offer || !isOfferCurrentlyActive(offer)) {
    return null;
  }

  const isFestival = offer.category === "festival";
  const festiveMode = getActiveFestiveMode();
  const theme = getFestiveOfferTheme(isFestival, festiveMode);
  const rewardLabel = formatOfferRewardLabel(offer);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-offer-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-300"
      onClick={dismissPopup}
    >
      <div
        className={`relative w-full max-w-3xl rounded-2xl shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] animate-in zoom-in-95 fade-in duration-300 ${theme.popupBorderClass}`}
        onClick={(event) => event.stopPropagation()}
      >
        {isFestival && festiveMode !== "none" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-4 z-40 rotate-[18deg]"
          >
            <SantaHatIcon className="h-11 w-11 drop-shadow-[0_6px_14px_rgba(0,0,0,0.7)]" />
          </div>
        )}

        {/* Close Button */}
        <button
          type="button"
          onClick={dismissPopup}
          aria-label="Close promotional popup"
          className="absolute top-3.5 right-3.5 z-30 grid h-9 w-9 place-items-center rounded-full border border-border/80 bg-background/80 backdrop-blur-sm text-muted-foreground hover:text-foreground hover:border-silver transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid md:grid-cols-12 max-h-[92vh] overflow-y-auto md:overflow-hidden rounded-2xl">
          {/* Left Editorial Visual Panel (E-commerce / Apparel Drop Style) */}
          <div className="relative md:col-span-5 min-h-[180px] md:min-h-[460px] overflow-hidden bg-black">
            <SafeImage
              src={heroImg}
              alt="Muscle Flex Fitness Club"
              fallbackSrc={heroImg}
              className="absolute inset-0 h-full w-full object-cover object-center scale-105"
            />
            <div className={`absolute inset-0 ${theme.popupLeftOverlayClass}`} />

            <div className="relative z-10 h-full p-6 flex flex-col justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <SafeImage
                    src={logoImg}
                    alt="Muscle Flex"
                    fallbackSrc={LOGO_FALLBACK_SRC}
                    className="h-9 w-9 rounded-full ring-1 ring-silver/40 object-cover"
                  />
                  {isFestival && festiveMode !== "none" && (
                    <SantaHatIcon className="absolute -top-2.5 -right-2 h-5 w-5 rotate-12" />
                  )}
                </div>
                <div className="leading-tight">
                  <div className="font-display text-sm tracking-[0.22em] text-foreground">
                    MUSCLE FLEX
                  </div>
                  <div className="font-display text-[9px] tracking-[0.35em] text-silver">
                    FITNESS CLUB
                  </div>
                </div>
              </div>

              <div className="mt-8 md:mt-0">
                <div
                  className={`font-display text-[10px] tracking-[0.35em] uppercase ${theme.subtitleClass}`}
                >
                  {isFestival && festiveMode === "christmas"
                    ? "Christmas Celebration Drop"
                    : isFestival && festiveMode === "new-year"
                      ? "New Year Celebration Drop"
                      : isFestival
                        ? "Limited Festival Drop"
                        : "Exclusive Member Drop"}
                </div>
                <div
                  className={`mt-1.5 font-display text-4xl sm:text-5xl md:text-6xl uppercase leading-[0.9] ${theme.rewardTextClass}`}
                >
                  {rewardLabel}
                </div>
                {offer.discount_type !== "benefit" && offer.benefit_description ? (
                  <p className={`mt-2 text-xs font-medium tracking-wide ${theme.benefitTextClass}`}>
                    + {offer.benefit_description}
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          {/* Right Editorial Content & CTA Panel */}
          <div className="relative md:col-span-7 p-6 sm:p-8 md:p-9 flex flex-col justify-between">
            {isFestival && theme.popupGlowClass && (
              <div className={`pointer-events-none absolute inset-0 ${theme.popupGlowClass}`} />
            )}

            <div className="relative z-10">
              <FestiveOfferBadge
                isFestival={isFestival}
                mode={festiveMode}
                regularLabel="Featured Offer"
                festivalLabel="Festival Special"
              />

              <h2
                id="promo-offer-title"
                className="mt-4 font-display text-3xl sm:text-4xl uppercase tracking-wide text-foreground leading-[0.95] pr-6"
              >
                {offer.title}
              </h2>

              <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                {offer.description}
              </p>

              <div className="mt-6 rounded-xl border border-border/80 bg-background/50 p-4">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground">
                    Offer Ends In
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {formatIstDateTime(offer.expires_at)}
                  </span>
                </div>
                <CountdownTimer
                  expiresAt={offer.expires_at}
                  variant={isFestival ? "festival" : "popup"}
                  festiveMode={festiveMode}
                  compact
                  onExpire={() => {
                    setIsOpen(false);
                    onOfferExpired();
                  }}
                />
              </div>
            </div>

            <div className="relative z-10 mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  dismissPopup();
                  onClaimOffer(offer);
                }}
                className={`w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-md font-display text-sm tracking-[0.25em] uppercase transition-all duration-300 ${theme.ctaClass}`}
              >
                Unlock & Claim Offer <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={dismissPopup}
                className="w-full py-2 text-center font-display text-[11px] tracking-[0.25em] uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                No thanks, continue browsing
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
