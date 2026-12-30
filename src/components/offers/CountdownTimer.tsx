import { useEffect, useRef, useState } from "react";
import type { FestiveMode } from "@/lib/festive/festive-config";

type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
};

function computeCountdown(expiresAt: string, nowMs: number = Date.now()): CountdownParts {
  const targetMs = new Date(expiresAt).getTime();
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 };
  }

  const totalMs = Math.max(0, targetMs - nowMs);
  const totalSeconds = Math.floor(totalMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, totalMs };
}

export type CountdownTimerProps = {
  expiresAt: string;
  onExpire?: () => void;
  variant?: "regular" | "festival" | "popup";
  festiveMode?: FestiveMode;
  compact?: boolean;
  inline?: boolean;
  disableExpireCallback?: boolean;
};

export function CountdownTimer({
  expiresAt,
  onExpire,
  variant = "regular",
  festiveMode = "none",
  compact = false,
  inline = false,
  disableExpireCallback = false,
}: CountdownTimerProps) {
  const [countdown, setCountdown] = useState<CountdownParts>(() => computeCountdown(expiresAt));
  const expiredNotifiedForRef = useRef<string | null>(null);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    const sync = () => {
      const next = computeCountdown(expiresAt);
      setCountdown(next);
      if (
        next.totalMs <= 0 &&
        !disableExpireCallback &&
        expiredNotifiedForRef.current !== expiresAt
      ) {
        expiredNotifiedForRef.current = expiresAt;
        onExpireRef.current?.();
      }
      return next.totalMs;
    };

    const remaining = sync();
    if (remaining <= 0) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      const nextRemaining = sync();
      if (nextRemaining <= 0) {
        window.clearInterval(timerId);
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [expiresAt, disableExpireCallback]);

  const segments = [
    { label: "Days", value: countdown.days },
    { label: "Hrs", value: countdown.hours },
    { label: "Min", value: countdown.minutes },
    { label: "Sec", value: countdown.seconds },
  ];

  const isFestival = variant === "festival";
  const boxClass =
    isFestival && festiveMode === "christmas"
      ? "bg-red-500/10 border-red-400/35 text-red-100"
      : isFestival && festiveMode === "new-year"
        ? "bg-gradient-to-b from-red-500/15 to-amber-500/15 border-amber-400/40 text-amber-200"
        : isFestival
          ? "bg-amber-500/10 border-amber-400/30 text-amber-200"
          : variant === "popup"
            ? "bg-background/80 border-silver/25 text-foreground"
            : "bg-background/70 border-border text-foreground";

  const labelClass =
    isFestival && festiveMode === "christmas"
      ? "text-red-200/80"
      : isFestival
        ? "text-amber-300/75"
        : "text-muted-foreground";

  if (inline) {
    return (
      <div
        suppressHydrationWarning
        aria-label="Offer countdown timer"
        className={`inline-flex items-center gap-1 font-display text-sm tracking-wider tabular-nums ${
          isFestival && festiveMode === "christmas"
            ? "text-red-100"
            : isFestival
              ? "text-amber-200"
              : "text-foreground"
        }`}
      >
        <span>{String(countdown.days).padStart(2, "0")}d</span>
        <span className="opacity-50">:</span>
        <span>{String(countdown.hours).padStart(2, "0")}h</span>
        <span className="opacity-50">:</span>
        <span>{String(countdown.minutes).padStart(2, "0")}m</span>
        <span className="opacity-50">:</span>
        <span>{String(countdown.seconds).padStart(2, "0")}s</span>
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-4 ${compact ? "gap-1.5" : "gap-2 sm:gap-2.5"}`}
      aria-label="Offer countdown timer"
    >
      {segments.map((segment) => (
        <div
          key={segment.label}
          className={`rounded-md border text-center ${boxClass} ${
            compact ? "px-1.5 py-1.5" : "px-2 py-2.5"
          }`}
        >
          <div
            suppressHydrationWarning
            className={`font-display leading-none tabular-nums ${
              compact ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"
            }`}
          >
            {String(segment.value).padStart(2, "0")}
          </div>
          <div
            className={`mt-1 font-display uppercase tracking-[0.2em] ${labelClass} ${
              compact ? "text-[9px]" : "text-[10px]"
            }`}
          >
            {segment.label}
          </div>
        </div>
      ))}
    </div>
  );
}
