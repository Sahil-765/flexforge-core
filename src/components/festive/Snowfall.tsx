import type { CSSProperties } from "react";
import type { FestiveMode } from "@/lib/festive/festive-config";

type SnowParticle = {
  left: string;
  size: string;
  duration: string;
  delay: string;
  opacity: number;
  sway: string;
  glyph: string;
};

type ConfettiParticle = {
  left: string;
  width: string;
  height: string;
  duration: string;
  delay: string;
  opacity: number;
  sway: string;
  tone: "red" | "gold";
};

const SNOWFLAKES: SnowParticle[] = [
  {
    left: "4%",
    size: "13px",
    duration: "13s",
    delay: "-2s",
    opacity: 0.65,
    sway: "16px",
    glyph: "❄",
  },
  {
    left: "10%",
    size: "10px",
    duration: "16s",
    delay: "-8s",
    opacity: 0.48,
    sway: "-14px",
    glyph: "❅",
  },
  {
    left: "16%",
    size: "14px",
    duration: "12s",
    delay: "-5s",
    opacity: 0.68,
    sway: "20px",
    glyph: "❄",
  },
  {
    left: "22%",
    size: "9px",
    duration: "18s",
    delay: "-11s",
    opacity: 0.45,
    sway: "-18px",
    glyph: "•",
  },
  {
    left: "29%",
    size: "12px",
    duration: "14s",
    delay: "-3s",
    opacity: 0.6,
    sway: "14px",
    glyph: "❄",
  },
  {
    left: "35%",
    size: "11px",
    duration: "15s",
    delay: "-9s",
    opacity: 0.52,
    sway: "-12px",
    glyph: "✻",
  },
  {
    left: "42%",
    size: "14px",
    duration: "11.5s",
    delay: "-6s",
    opacity: 0.65,
    sway: "22px",
    glyph: "❄",
  },
  {
    left: "49%",
    size: "9px",
    duration: "17s",
    delay: "-1s",
    opacity: 0.46,
    sway: "-16px",
    glyph: "•",
  },
  {
    left: "56%",
    size: "13px",
    duration: "13.5s",
    delay: "-7s",
    opacity: 0.62,
    sway: "18px",
    glyph: "❅",
  },
  {
    left: "63%",
    size: "10px",
    duration: "16.5s",
    delay: "-12s",
    opacity: 0.46,
    sway: "-20px",
    glyph: "•",
  },
  {
    left: "70%",
    size: "14px",
    duration: "12.5s",
    delay: "-4s",
    opacity: 0.66,
    sway: "16px",
    glyph: "❄",
  },
  {
    left: "77%",
    size: "11px",
    duration: "15.5s",
    delay: "-10s",
    opacity: 0.52,
    sway: "-14px",
    glyph: "✻",
  },
  {
    left: "84%",
    size: "13px",
    duration: "14s",
    delay: "-6s",
    opacity: 0.6,
    sway: "18px",
    glyph: "❄",
  },
  {
    left: "90%",
    size: "9px",
    duration: "17.5s",
    delay: "-3s",
    opacity: 0.44,
    sway: "-15px",
    glyph: "•",
  },
  {
    left: "95%",
    size: "13px",
    duration: "12.8s",
    delay: "-9s",
    opacity: 0.64,
    sway: "-18px",
    glyph: "❅",
  },
  {
    left: "6%",
    size: "10px",
    duration: "15s",
    delay: "-14s",
    opacity: 0.5,
    sway: "12px",
    glyph: "✻",
  },
  {
    left: "46%",
    size: "12px",
    duration: "14.5s",
    delay: "-13s",
    opacity: 0.55,
    sway: "15px",
    glyph: "❄",
  },
  {
    left: "74%",
    size: "10px",
    duration: "16s",
    delay: "-15s",
    opacity: 0.48,
    sway: "-12px",
    glyph: "•",
  },
];

const CONFETTI: ConfettiParticle[] = [
  {
    left: "7%",
    width: "6px",
    height: "10px",
    duration: "12s",
    delay: "-2s",
    opacity: 0.5,
    sway: "18px",
    tone: "gold",
  },
  {
    left: "18%",
    width: "5px",
    height: "9px",
    duration: "14s",
    delay: "-7s",
    opacity: 0.45,
    sway: "-16px",
    tone: "red",
  },
  {
    left: "31%",
    width: "6px",
    height: "10px",
    duration: "11.5s",
    delay: "-4s",
    opacity: 0.52,
    sway: "20px",
    tone: "gold",
  },
  {
    left: "44%",
    width: "5px",
    height: "10px",
    duration: "13s",
    delay: "-6s",
    opacity: 0.46,
    sway: "-15px",
    tone: "red",
  },
  {
    left: "57%",
    width: "6px",
    height: "11px",
    duration: "11.8s",
    delay: "-8s",
    opacity: 0.54,
    sway: "22px",
    tone: "gold",
  },
  {
    left: "68%",
    width: "5px",
    height: "9px",
    duration: "14.5s",
    delay: "-3s",
    opacity: 0.44,
    sway: "-20px",
    tone: "red",
  },
  {
    left: "79%",
    width: "6px",
    height: "10px",
    duration: "12.2s",
    delay: "-9s",
    opacity: 0.5,
    sway: "16px",
    tone: "gold",
  },
  {
    left: "91%",
    width: "5px",
    height: "10px",
    duration: "13.8s",
    delay: "-5s",
    opacity: 0.46,
    sway: "-14px",
    tone: "red",
  },
];

export type SnowfallProps = {
  mode: FestiveMode;
};

export function Snowfall({ mode }: SnowfallProps) {
  if (mode === "none") {
    return null;
  }

  const visibleSnowflakes = mode === "christmas" ? SNOWFLAKES : SNOWFLAKES.slice(0, 14);

  return (
    <div className="festive-overlay" aria-hidden="true">
      {visibleSnowflakes.map((flake, index) => (
        <span
          key={`snow-${index}`}
          className="festive-snowflake"
          style={
            {
              left: flake.left,
              fontSize: flake.size,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              "--flake-opacity": flake.opacity,
              "--flake-sway": flake.sway,
            } as CSSProperties
          }
        >
          {flake.glyph}
        </span>
      ))}

      {mode === "new-year" &&
        CONFETTI.map((piece, index) => (
          <span
            key={`confetti-${index}`}
            className={`festive-confetti-piece ${
              piece.tone === "red" ? "festive-confetti-red" : "festive-confetti-gold"
            }`}
            style={
              {
                left: piece.left,
                width: piece.width,
                height: piece.height,
                animationDuration: piece.duration,
                animationDelay: piece.delay,
                "--confetti-opacity": piece.opacity,
                "--confetti-sway": piece.sway,
              } as CSSProperties
            }
          />
        ))}
    </div>
  );
}
