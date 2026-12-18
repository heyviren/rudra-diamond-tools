"use client";

import { useEffect, useState } from "react";
import { Icon, type IconName } from "./Icon";

type Pref = "auto" | "light" | "dark";

const ORDER: Pref[] = ["auto", "dark", "light"];
const LABEL: Record<Pref, string> = {
  auto: "Theme: automatic (follows your device)",
  dark: "Theme: night mode",
  light: "Theme: day mode",
};
const ICON: Record<Pref, IconName> = { auto: "contrast", dark: "moon", light: "sun" };

declare global {
  interface Window {
    __applyTheme?: () => void;
  }
}

/**
 * Night mode is automatic by default: the inline script in <head> (see THEME_SCRIPT in layout.tsx)
 * follows the device's light/dark setting before first paint and keeps following it live.
 * This button lets a visitor pin day or night instead; clicking cycles Auto → Night → Day.
 */
export function ThemeToggle() {
  const [pref, setPref] = useState<Pref>("auto");

  useEffect(() => {
    const p = document.documentElement.dataset.themePref;
    if (p === "light" || p === "dark") setPref(p);
  }, []);

  const cycle = () => {
    const next = ORDER[(ORDER.indexOf(pref) + 1) % ORDER.length];
    try {
      if (next === "auto") localStorage.removeItem("theme");
      else localStorage.setItem("theme", next);
    } catch {
      /* storage blocked: the choice still applies for this page view */
      document.documentElement.dataset.themeForce = next;
    }
    window.__applyTheme?.();
    setPref(next);
  };

  return (
    <button type="button" className="theme-toggle" onClick={cycle} aria-label={`${LABEL[pref]}. Click to change.`} title={LABEL[pref]}>
      <Icon name={ICON[pref]} />
    </button>
  );
}
