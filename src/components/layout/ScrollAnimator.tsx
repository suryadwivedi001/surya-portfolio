"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Intersection Observer that adds .visible to .fade-in elements on scroll.
 *
 * Must subscribe to pathname: the Root Layout never unmounts in Next.js App Router,
 * so useEffect(fn, []) fires only once on initial load. On client-side navigation,
 * new .fade-in elements are created but the old observer never watches them — they
 * stay at opacity:0 forever. Re-running on pathname change fixes this.
 */
export function ScrollAnimator() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { rootMargin: "0px 0px 0px 0px", threshold: 0.05 }
    );

    document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

    // Immediately show hero elements
    setTimeout(() => {
      document.querySelectorAll(".hero-fade").forEach((el, i) => {
        setTimeout(() => el.classList.add("visible"), i * 100);
      });
    }, 100);

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
