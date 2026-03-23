"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Download } from "lucide-react";
import { NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants";

/** Floating pill navbar with accent-colored dot indicator */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  /** Track which section is in the viewport as the user scrolls */
  useEffect(() => {
    if (pathname !== "/") { setActiveSection(""); return; }

    const sectionIds = NAV_LINKS
      .filter((l) => l.href.startsWith("/#"))
      .map((l) => l.href.slice(2)); // "/#about" → "about"

    const observers = sectionIds.flatMap((id) => {
      const el = document.getElementById(id);
      if (!el) return [];
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      return [obs];
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [pathname]);

  /** Handle nav clicks — smooth scroll on homepage, navigate + scroll from other pages */
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith("/#")) return; // let Next.js handle page routes normally
      e.preventDefault();
      const hash = href.slice(1); // "/#about" → "#about"
      if (pathname === "/") {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(href);
      }
    },
    [pathname, router]
  );

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    // Return focus to toggle button
    toggleRef.current?.focus();
  }, []);

  // Escape key closes mobile menu
  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeMobile();

      // Focus trap: Tab cycles within the mobile menu
      if (e.key === "Tab" && mobileMenuRef.current) {
        const focusable = mobileMenuRef.current.querySelectorAll<HTMLElement>(
          'a, button, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    // Prevent body scroll when menu is open
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    // Auto-focus first link
    const firstLink = mobileMenuRef.current?.querySelector<HTMLElement>("a");
    firstLink?.focus();

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen, closeMobile]);

  return (
    <>
      <nav className="fixed top-[52px] left-1/2 -translate-x-1/2 z-40" aria-label="Main navigation">
        <div
          className="flex items-center gap-1 px-3 py-2 rounded-full border border-border bg-background/95 backdrop-blur-md"
          style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.08)" }}
        >
          {/* Logo with accent dot */}
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-foreground px-4 py-2 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full bg-accent shrink-0"
              style={{ animation: "dot-pulse 2s ease-in-out infinite" }}
              aria-hidden="true"
            />
            Surya Prakash
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.startsWith("/#") ? link.href.slice(2) : null;
              const isActive = sectionId
                ? activeSection === sectionId
                : pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? "text-accent bg-accent-light font-semibold"
                      : "text-secondary hover:text-foreground hover:bg-accent-light"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Resume download — filled pill, visually distinct from ghost nav links */}
          <a
            href={SOCIAL_LINKS.resume}
            download="Surya_Dwivedi_PM_Resume.pdf"
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold bg-accent text-white rounded-full whitespace-nowrap hover:bg-accent-hover transition-colors duration-200 ml-1"
            aria-label="Download resume"
          >
            <Download className="w-3.5 h-3.5" />
            Resume
          </a>

          {/* Mobile Toggle */}
          <button
            ref={toggleRef}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Fullscreen Menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          ref={mobileMenuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-40 bg-background flex flex-col items-center justify-center gap-6"
        >
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.startsWith("/#") ? link.href.slice(2) : null;
            const isActive = sectionId
              ? activeSection === sectionId
              : pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={(e) => { handleNavClick(e, link.href); closeMobile(); }}
                className={`text-2xl font-medium transition-colors py-3 px-6 rounded-full ${
                  isActive ? "text-accent" : "text-secondary hover:text-accent"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={SOCIAL_LINKS.resume}
            download="Surya_Dwivedi_PM_Resume.pdf"
            onClick={closeMobile}
            className="inline-flex items-center gap-2 text-xl font-semibold bg-accent text-white py-3 px-8 rounded-full transition-colors hover:bg-accent-hover"
          >
            <Download className="w-5 h-5" /> Download Resume
          </a>
          <button
            onClick={closeMobile}
            className="mt-2 text-sm text-muted hover:text-foreground transition-colors"
          >
            Close menu
          </button>
        </div>
      )}
    </>
  );
}
