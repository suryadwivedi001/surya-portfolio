"use client";

import { useEffect, useCallback, useRef } from "react";

const THEMES = ["ocean", "coral", "emerald", "violet", "amber", "rose"] as const;

const THEME_LABELS: Record<(typeof THEMES)[number], string> = {
  ocean: "Ocean Blue",
  coral: "Coral Red",
  emerald: "Emerald Green",
  violet: "Violet Purple",
  amber: "Amber Gold",
  rose: "Rose Pink",
};

/**
 * Invisible global listener that cycles the site accent color on every click.
 * Spawns a small ripple at the click point for visual feedback.
 * Announces theme changes to screen readers via aria-live region.
 */
export function ThemeSwitcher() {
  const indexRef = useRef(0);
  const announceRef = useRef<HTMLDivElement>(null);

  const cycleTheme = useCallback((e: MouseEvent) => {
    // Skip clicks on interactive elements (links, buttons, inputs)
    const target = e.target as HTMLElement;
    if (target.closest("a, button, input, textarea, select, [role='button'], [role='dialog']")) return;

    indexRef.current = (indexRef.current + 1) % THEMES.length;
    const next = THEMES[indexRef.current];

    // The default theme (ocean) uses no data attribute
    if (next === "ocean") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", next);
    }

    // Announce theme change to screen readers
    if (announceRef.current) {
      announceRef.current.textContent = `Theme changed to ${THEME_LABELS[next]}`;
    }

    // Spawn ripple at click position
    const ripple = document.createElement("div");
    ripple.className = "theme-ripple";
    ripple.style.left = `${e.clientX - 50}px`;
    ripple.style.top = `${e.clientY - 50}px`;
    document.body.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());

    // Floating theme pill — brief, centered, tells user what changed
    const existing = document.getElementById("theme-pill");
    if (existing) existing.remove();

    const pill = document.createElement("div");
    pill.id = "theme-pill";
    pill.textContent = `● ${THEME_LABELS[next]}`;
    pill.style.cssText = [
      "position:fixed",
      "bottom:32px",
      "left:50%",
      "transform:translateX(-50%)",
      "background:var(--accent)",
      "color:#fff",
      "font-size:11px",
      "font-weight:700",
      "letter-spacing:2px",
      "text-transform:uppercase",
      "padding:8px 20px",
      "border-radius:100px",
      "z-index:9999",
      "opacity:0",
      "transition:opacity 0.25s ease",
      "pointer-events:none",
      "white-space:nowrap",
    ].join(";");
    document.body.appendChild(pill);
    requestAnimationFrame(() => { pill.style.opacity = "1"; });
    setTimeout(() => {
      pill.style.opacity = "0";
      pill.addEventListener("transitionend", () => pill.remove(), { once: true });
    }, 1600);
  }, []);

  useEffect(() => {
    document.addEventListener("click", cycleTheme);
    return () => document.removeEventListener("click", cycleTheme);
  }, [cycleTheme]);

  return (
    <div
      ref={announceRef}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="sr-only"
    />
  );
}
