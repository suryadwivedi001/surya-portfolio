import { ChevronUp } from "lucide-react";

/** Minimal footer with back-to-top button */
export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-10">
      <div className="max-w-[1100px] mx-auto px-6 flex items-center justify-between">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} Surya Prakash Dhar Dwivedi. Built with <span className="text-accent">passion</span> for AI.
        </p>
        <a
          href="#hero"
          className="w-11 h-11 rounded-full border border-border bg-background flex items-center justify-center text-secondary hover:bg-accent hover:border-accent hover:text-white transition-all duration-300"
          aria-label="Back to top"
        >
          <ChevronUp className="w-5 h-5" />
        </a>
      </div>
    </footer>
  );
}
