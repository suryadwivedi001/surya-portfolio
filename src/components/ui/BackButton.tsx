"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  fallbackHref?: string;
  label?: string;
  className?: string;
}

/**
 * Back navigation button that navigates to fallbackHref.
 *
 * We deliberately do NOT use router.back() because:
 * - window.history.length includes external pages, making it unreliable
 * - router.back() can navigate the user OUT of the site entirely
 * - router.push() is deterministic and always lands on the right page
 *
 * The HashScroller in layout.tsx handles scrolling to the correct section
 * after navigation (e.g., /#projects scrolls to the projects section).
 */
export function BackButton({
  fallbackHref = "/",
  label = "Back",
  className = "",
}: BackButtonProps) {
  const router = useRouter();

  function handleClick() {
    router.push(fallbackHref);
  }

  return (
    <button
      onClick={handleClick}
      className={`inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors mb-8 cursor-pointer ${className}`}
    >
      <ArrowLeft className="w-3.5 h-3.5" />
      {label}
    </button>
  );
}
