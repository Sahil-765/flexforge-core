import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { getActiveFestiveMode, type FestiveMode } from "@/lib/festive/festive-config";
import { Snowfall } from "./Snowfall";
import "./festive.css";

export function FestiveEffects() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<FestiveMode>("none");

  useEffect(() => {
    setMounted(true);
    setMode(getActiveFestiveMode());

    const intervalId = window.setInterval(
      () => {
        setMode(getActiveFestiveMode());
      },
      60 * 60 * 1000,
    );

    return () => window.clearInterval(intervalId);
  }, []);

  // Never render festive effects in the admin dashboard or outside festive date windows
  if (!mounted || pathname.startsWith("/admin") || mode === "none") {
    return null;
  }

  return <Snowfall mode={mode} />;
}
