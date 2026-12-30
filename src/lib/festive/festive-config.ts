export type FestiveMode = "christmas" | "new-year" | "none";

/**
 * Centralized seasonal festive date windows evaluated in Asia/Kolkata (IST).
 * Update these month/day boundaries to adjust when festive effects activate.
 */
export const FESTIVE_SCHEDULE = {
  timezone: "Asia/Kolkata",
  christmas: {
    month: 12,
    startDay: 20,
    endDay: 25,
  },
  newYear: {
    decemberMonth: 12,
    decemberStartDay: 26,
    decemberEndDay: 31,
    januaryMonth: 1,
    januaryStartDay: 1,
    januaryEndDay: 2,
  },
} as const;

export function getIstMonthAndDay(now: Date = new Date()): { month: number; day: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: FESTIVE_SCHEDULE.timezone,
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);

  const month = Number(parts.find((part) => part.type === "month")?.value ?? 0);
  const day = Number(parts.find((part) => part.type === "day")?.value ?? 0);
  return { month, day };
}

export function getActiveFestiveMode(now: Date = new Date()): FestiveMode {
  const { month, day } = getIstMonthAndDay(now);
  const { christmas, newYear } = FESTIVE_SCHEDULE;

  if (month === christmas.month && day >= christmas.startDay && day <= christmas.endDay) {
    return "christmas";
  }

  if (
    (month === newYear.decemberMonth &&
      day >= newYear.decemberStartDay &&
      day <= newYear.decemberEndDay) ||
    (month === newYear.januaryMonth &&
      day >= newYear.januaryStartDay &&
      day <= newYear.januaryEndDay)
  ) {
    return "new-year";
  }

  return "none";
}

export function getFestiveOfferTheme(isFestival: boolean, mode: FestiveMode) {
  if (!isFestival) {
    return {
      cardClass: "bg-card border border-border hover:border-silver/45 shadow-card",
      cardGlowClass: "",
      popupBorderClass: "bg-card border border-silver/30",
      popupGlowClass: "",
      popupLeftOverlayClass:
        "bg-[linear-gradient(180deg,oklch(0.08_0_0/0.45)_0%,oklch(0.08_0_0/0.82)_65%,oklch(0.06_0_0/0.96)_100%)]",
      rewardTextClass: "text-metal",
      benefitTextClass: "text-silver",
      subtitleClass: "text-muted-foreground",
      iconAccentClass: "text-silver",
      ctaClass: "btn-primary",
      counterCardClass: "bg-card/95 border-silver/30 shadow-2xl",
      counterPillClass: "bg-card/95 border-silver/35 text-foreground",
      counterDotClass: "bg-emerald-400",
      counterCtaClass: "bg-foreground text-background hover:bg-silver",
    };
  }

  if (mode === "christmas") {
    return {
      cardClass:
        "bg-card border border-red-500/45 hover:border-red-400/75 shadow-[0_25px_70px_-30px_rgba(220,38,38,0.4)]",
      cardGlowClass:
        "bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.16),transparent_62%)]",
      popupBorderClass:
        "bg-card border border-red-500/55 shadow-[0_35px_100px_-20px_rgba(220,38,38,0.45)]",
      popupGlowClass:
        "bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.14),transparent_65%)]",
      popupLeftOverlayClass:
        "bg-[linear-gradient(180deg,rgba(15,15,15,0.48)_0%,rgba(69,10,10,0.78)_62%,rgba(12,12,12,0.96)_100%)]",
      rewardTextClass: "text-red-400",
      benefitTextClass: "text-red-100/90",
      subtitleClass: "text-red-200/85",
      iconAccentClass: "text-red-400",
      ctaClass:
        "bg-red-600 text-white hover:bg-red-500 shadow-[0_12px_30px_-10px_rgba(220,38,38,0.55)] hover:-translate-y-0.5",
      counterCardClass:
        "bg-card/95 border-red-500/45 shadow-[0_20px_55px_-15px_rgba(220,38,38,0.42)]",
      counterPillClass:
        "bg-card/95 border-red-500/50 text-red-100 shadow-[0_12px_35px_-10px_rgba(220,38,38,0.45)]",
      counterDotClass: "bg-red-400",
      counterCtaClass: "bg-red-600 text-white hover:bg-red-500",
    };
  }

  if (mode === "new-year") {
    return {
      cardClass:
        "bg-card border border-amber-400/50 hover:border-amber-300/80 shadow-[0_25px_70px_-30px_rgba(245,158,11,0.38)]",
      cardGlowClass:
        "bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.16),rgba(220,38,38,0.08)_45%,transparent_72%)]",
      popupBorderClass:
        "bg-card border border-amber-400/55 shadow-[0_35px_100px_-20px_rgba(245,158,11,0.42)]",
      popupGlowClass:
        "bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.15),rgba(220,38,38,0.08)_45%,transparent_70%)]",
      popupLeftOverlayClass:
        "bg-[linear-gradient(180deg,rgba(15,15,15,0.45)_0%,rgba(65,18,12,0.78)_60%,rgba(10,10,10,0.96)_100%)]",
      rewardTextClass:
        "bg-gradient-to-r from-red-400 via-amber-300 to-yellow-200 bg-clip-text text-transparent",
      benefitTextClass: "text-amber-200/90",
      subtitleClass: "text-amber-200/90",
      iconAccentClass: "text-amber-300",
      ctaClass:
        "bg-gradient-to-r from-red-600 via-red-500 to-amber-400 text-white hover:from-red-500 hover:to-amber-300 shadow-[0_12px_30px_-10px_rgba(239,68,68,0.45)] hover:-translate-y-0.5",
      counterCardClass:
        "bg-card/95 border-amber-400/50 shadow-[0_20px_55px_-15px_rgba(245,158,11,0.4)]",
      counterPillClass:
        "bg-card/95 border-amber-400/50 text-amber-200 shadow-[0_12px_35px_-10px_rgba(245,158,11,0.45)]",
      counterDotClass: "bg-amber-300",
      counterCtaClass:
        "bg-gradient-to-r from-red-600 to-amber-400 text-white hover:from-red-500 hover:to-amber-300",
    };
  }

  return {
    cardClass:
      "bg-card border border-amber-400/40 hover:border-amber-300/75 shadow-[0_25px_70px_-30px_oklch(0.75_0.15_75/0.35)]",
    cardGlowClass:
      "bg-[radial-gradient(ellipse_at_top_right,oklch(0.78_0.14_75/0.14),transparent_62%)]",
    popupBorderClass:
      "bg-card border border-amber-400/50 shadow-[0_35px_100px_-20px_oklch(0.75_0.15_75/0.45)]",
    popupGlowClass:
      "bg-[radial-gradient(ellipse_at_top_right,oklch(0.78_0.14_75/0.16),transparent_65%)]",
    popupLeftOverlayClass:
      "bg-[linear-gradient(180deg,oklch(0.1_0_0/0.45)_0%,oklch(0.12_0.03_75/0.8)_60%,oklch(0.08_0_0/0.96)_100%)]",
    rewardTextClass: "text-amber-300",
    benefitTextClass: "text-amber-200/85",
    subtitleClass: "text-amber-200/90",
    iconAccentClass: "text-amber-300",
    ctaClass:
      "bg-amber-300 text-background hover:bg-amber-200 shadow-[0_12px_30px_-10px_oklch(0.75_0.15_75/0.5)] hover:-translate-y-0.5",
    counterCardClass:
      "bg-card/95 border-amber-400/45 shadow-[0_20px_55px_-15px_oklch(0.75_0.15_75/0.4)]",
    counterPillClass:
      "bg-card/95 border-amber-400/50 text-amber-200 shadow-[0_12px_35px_-10px_oklch(0.75_0.15_75/0.45)]",
    counterDotClass: "bg-amber-300",
    counterCtaClass: "bg-amber-300 text-background hover:bg-amber-200",
  };
}
