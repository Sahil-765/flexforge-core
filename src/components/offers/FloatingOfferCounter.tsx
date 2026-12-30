import { useState } from "react";
import { ArrowUpRight, ChevronUp, Minimize2, PartyPopper, Sparkles, Tag } from "lucide-react";
import type { Offer } from "@/lib/offers/offer-schema";
import { formatOfferRewardLabel, isOfferCurrentlyActive } from "@/lib/offers/offer-utils";
import { getActiveFestiveMode, getFestiveOfferTheme } from "@/lib/festive/festive-config";
import { SantaHatIcon } from "@/components/festive/FestiveOffer";
import { CountdownTimer } from "./CountdownTimer";

export type FloatingOfferCounterProps = {
  offers: Offer[];
  onClaimOffer: (offer: Offer) => void;
  onOfferExpired: () => void;
};

export function FloatingOfferCounter({
  offers,
  onClaimOffer,
  onOfferExpired,
}: FloatingOfferCounterProps) {
  const [isMinimized, setIsMinimized] = useState(false);

  const activeOffers = offers.filter((offer) => isOfferCurrentlyActive(offer));
  if (activeOffers.length === 0) {
    return null;
  }

  // Prefer currently running festival offer; fall back to highest-priority regular offer
  const targetOffer =
    activeOffers.find((offer) => offer.category === "festival") ??
    activeOffers.find((offer) => offer.category === "regular") ??
    activeOffers[0];

  if (!targetOffer) {
    return null;
  }

  const isFestival = targetOffer.category === "festival";
  const festiveMode = getActiveFestiveMode();
  const theme = getFestiveOfferTheme(isFestival, festiveMode);
  const rewardLabel = formatOfferRewardLabel(targetOffer);

  const liveLabel =
    isFestival && festiveMode === "christmas"
      ? "Christmas Offer Live"
      : isFestival && festiveMode === "new-year"
        ? "New Year Offer Live"
        : isFestival
          ? "Festive Offer Live"
          : "Offer Live";

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40">
        <button
          type="button"
          onClick={() => setIsMinimized(false)}
          aria-label="Expand live offer counter"
          className={`flex items-center gap-2.5 rounded-full px-3.5 py-2 backdrop-blur-lg border shadow-2xl transition-all duration-300 hover:scale-[1.02] ${theme.counterPillClass}`}
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${theme.counterDotClass}`}
            />
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${theme.counterDotClass}`}
            />
          </span>
          <span
            className={`font-display text-xs tracking-widest uppercase ${theme.rewardTextClass}`}
          >
            {rewardLabel}
          </span>
          <CountdownTimer
            expiresAt={targetOffer.expires_at}
            variant={isFestival ? "festival" : "regular"}
            festiveMode={festiveMode}
            inline
            onExpire={onOfferExpired}
          />
          <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Live promotional offer countdown"
      className={`fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 w-[250px] sm:w-[276px] max-w-[calc(100vw-6.5rem)] rounded-xl backdrop-blur-lg border p-3.5 transition-all duration-300 ${theme.counterCardClass}`}
    >
      {isFestival && festiveMode !== "none" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 -right-4 z-20 rotate-[18deg]"
        >
          <SantaHatIcon className="h-9 w-9 drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)]" />
        </div>
      )}

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="relative flex h-2 w-2 shrink-0">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${theme.counterDotClass}`}
            />
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${theme.counterDotClass}`}
            />
          </span>
          <span
            className={`inline-flex items-center gap-1 font-display text-[10px] tracking-[0.22em] uppercase truncate ${theme.subtitleClass}`}
          >
            {isFestival ? (
              festiveMode === "christmas" ? (
                <>
                  <SantaHatIcon className="h-3.5 w-3.5 shrink-0" /> {liveLabel}
                </>
              ) : festiveMode === "new-year" ? (
                <>
                  <PartyPopper className="h-3 w-3 shrink-0" /> {liveLabel}
                </>
              ) : (
                <>
                  <Sparkles className="h-3 w-3 shrink-0" /> {liveLabel}
                </>
              )
            ) : (
              <>
                <Tag className="h-3 w-3 shrink-0" /> {liveLabel}
              </>
            )}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsMinimized(true)}
          aria-label="Minimize offer counter"
          className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors shrink-0"
        >
          <Minimize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mt-2 flex items-baseline justify-between gap-2">
        <div className="font-display text-sm uppercase tracking-wider text-foreground truncate">
          {targetOffer.title}
        </div>
        <div className={`font-display text-base shrink-0 ${theme.rewardTextClass}`}>
          {rewardLabel}
        </div>
      </div>

      <div className="mt-2.5">
        <CountdownTimer
          expiresAt={targetOffer.expires_at}
          variant={isFestival ? "festival" : "regular"}
          festiveMode={festiveMode}
          compact
          onExpire={onOfferExpired}
        />
      </div>

      <button
        type="button"
        onClick={() => onClaimOffer(targetOffer)}
        className={`mt-2.5 w-full inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 px-3 font-display text-[11px] tracking-[0.2em] uppercase transition-all ${theme.counterCtaClass}`}
      >
        Claim Now <ArrowUpRight className="h-3.5 w-3.5" />
      </button>
    </aside>
  );
}
