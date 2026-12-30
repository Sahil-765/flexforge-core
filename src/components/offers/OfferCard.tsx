import { ArrowRight, CalendarClock } from "lucide-react";
import type { Offer } from "@/lib/offers/offer-schema";
import {
  formatIstDateTime,
  formatOfferRewardLabel,
  isOfferCurrentlyActive,
} from "@/lib/offers/offer-utils";
import { getActiveFestiveMode, getFestiveOfferTheme } from "@/lib/festive/festive-config";
import { FestiveOfferBadge, SantaHatIcon } from "@/components/festive/FestiveOffer";
import { CountdownTimer } from "./CountdownTimer";

export type OfferCardProps = {
  offer: Offer;
  onClaimOffer?: (offer: Offer) => void;
  onExpire?: () => void;
  isPreview?: boolean;
};

export function OfferCard({ offer, onClaimOffer, onExpire, isPreview = false }: OfferCardProps) {
  const isFestival = offer.category === "festival";
  const festiveMode = getActiveFestiveMode();
  const theme = getFestiveOfferTheme(isFestival, festiveMode);
  const rewardLabel = formatOfferRewardLabel(offer);
  const isCurrentlyActive = isOfferCurrentlyActive(offer);
  const canClaim = isPreview || isCurrentlyActive;

  return (
    <article
      className={`group relative flex flex-col justify-between rounded-xl p-7 sm:p-8 transition-all duration-500 hover:-translate-y-1 ${theme.cardClass}`}
    >
      {isFestival && theme.cardGlowClass && (
        <div
          className={`pointer-events-none absolute inset-0 overflow-hidden rounded-xl ${theme.cardGlowClass}`}
        />
      )}

      {isFestival && festiveMode !== "none" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 -right-3.5 z-20 rotate-[18deg]"
        >
          <SantaHatIcon className="h-10 w-10 drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)]" />
        </div>
      )}

      <div className="relative z-10">
        {/* Top Row: Category Badge & Discount Type */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <FestiveOfferBadge isFestival={isFestival} mode={festiveMode} />

          <span
            className={`font-display text-xs tracking-[0.2em] uppercase ${theme.subtitleClass}`}
          >
            {offer.discount_type === "percentage"
              ? "Percentage Discount"
              : offer.discount_type === "fixed"
                ? "Flat Savings"
                : "Member Perk"}
          </span>
        </div>

        {/* Reward Highlight */}
        <div className="mt-6">
          <div
            className={`inline-block font-display text-4xl sm:text-5xl uppercase leading-none ${theme.rewardTextClass}`}
          >
            {rewardLabel}
          </div>
          {offer.discount_type !== "benefit" && offer.benefit_description ? (
            <p className={`mt-2 text-xs font-medium tracking-wide ${theme.benefitTextClass}`}>
              + {offer.benefit_description}
            </p>
          ) : null}
        </div>

        {/* Title & Description */}
        <h3 className="mt-5 font-display text-2xl sm:text-3xl uppercase tracking-wide text-foreground">
          {offer.title}
        </h3>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{offer.description}</p>
      </div>

      {/* Footer: Expiry + Countdown + Claim CTA */}
      <div className="relative z-10 mt-8 pt-6 border-t border-border/70 space-y-5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarClock className={`h-4 w-4 shrink-0 ${theme.iconAccentClass}`} />
          <span>Valid until {formatIstDateTime(offer.expires_at)}</span>
        </div>

        <CountdownTimer
          expiresAt={offer.expires_at}
          onExpire={onExpire}
          variant={offer.category}
          festiveMode={festiveMode}
          disableExpireCallback={isPreview}
        />

        <button
          type="button"
          disabled={!canClaim}
          onClick={() => {
            if (!isPreview && canClaim) {
              onClaimOffer?.(offer);
            }
          }}
          className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md font-display text-sm tracking-[0.2em] uppercase transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none ${theme.ctaClass}`}
        >
          {canClaim ? (
            <>
              Claim Offer <ArrowRight className="h-4 w-4" />
            </>
          ) : (
            "Offer Expired"
          )}
        </button>
      </div>
    </article>
  );
}
