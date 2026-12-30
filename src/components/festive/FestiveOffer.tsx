import { PartyPopper, Sparkles, Tag } from "lucide-react";
import type { FestiveMode } from "@/lib/festive/festive-config";

export function SantaHatIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {/* Red cap */}
      <path
        d="M4 15C5.5 8.5 11.5 4.5 18 6.5C19.5 7 20.5 8.3 20.5 9.8C19 9.5 17.5 10.5 17.2 12L17 15H4Z"
        fill="#dc2626"
      />
      {/* White fur brim */}
      <rect x="3" y="14.5" width="15" height="3.6" rx="1.8" fill="#f8fafc" />
      {/* White pom-pom */}
      <circle cx="20.2" cy="10.2" r="2.1" fill="#f8fafc" />
    </svg>
  );
}

export type FestiveOfferBadgeProps = {
  isFestival: boolean;
  mode: FestiveMode;
  regularLabel?: string;
  festivalLabel?: string;
};

export function FestiveOfferBadge({
  isFestival,
  mode,
  regularLabel = "Club Offer",
  festivalLabel = "Festival Special",
}: FestiveOfferBadgeProps) {
  if (!isFestival) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-[10px] tracking-[0.25em] uppercase border bg-secondary/70 text-silver border-border">
        <Tag className="h-3 w-3" /> {regularLabel}
      </span>
    );
  }

  if (mode === "christmas") {
    return (
      <span className="relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-[10px] tracking-[0.25em] uppercase border bg-red-600/20 text-red-100 border-red-400/50">
        <SantaHatIcon className="h-3.5 w-3.5 -mt-0.5 shrink-0" />
        <span>Christmas Offer</span>
      </span>
    );
  }

  if (mode === "new-year") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-[10px] tracking-[0.25em] uppercase border bg-gradient-to-r from-red-600/25 to-amber-500/25 text-amber-200 border-amber-400/50">
        <PartyPopper className="h-3 w-3 text-amber-300 shrink-0" />
        <span>New Year Special</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-[10px] tracking-[0.25em] uppercase border bg-amber-500/15 text-amber-300 border-amber-400/40">
      <Sparkles className="h-3 w-3" /> {festivalLabel}
    </span>
  );
}
