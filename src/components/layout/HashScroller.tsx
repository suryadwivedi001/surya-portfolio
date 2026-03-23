"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scrolls to the hash anchor after navigation from a sub-page back to the homepage.
 * Needed because Next.js App Router renders the page before the browser can scroll to the hash.
 */
export function HashScroller() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    // Delay lets the page fully hydrate and paint all sections before scrolling.
    // 120ms was too short — sections with fade-in animations weren't in the DOM yet.
    const timer = setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    }, 300);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
