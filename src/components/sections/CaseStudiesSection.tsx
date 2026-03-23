import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudyFrontmatter } from "@/lib/types";

/** Case studies section on home page — card list with accent highlights */
export function CaseStudiesSection({ caseStudies }: { caseStudies: CaseStudyFrontmatter[] }) {
  return (
    <section id="case-studies" className="bg-card py-16 md:py-[100px]">
      <div className="max-w-[1100px] mx-auto px-6">
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(32px,5vw,48px)] font-bold text-foreground text-center mb-4 fade-in">
          Featured Projects &amp; Case Studies
        </h2>
        <p className="text-lg text-muted text-center max-w-[600px] mx-auto mb-[60px] fade-in">
          Deep dives into problems I&apos;ve solved
        </p>

        <div className="grid gap-5">
          {caseStudies.map((study, i) => (
            <Link key={study.slug} href={`/case-studies/${study.slug}`}>
              <div
                className="border border-border rounded-2xl p-8 bg-background transition-all duration-300 hover:border-accent hover:-translate-y-1 hover:shadow-[0_12px_40px_var(--accent-glow)] fade-in"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    {/* Date Badge */}
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-[1px] px-3 py-1.5 bg-accent-light text-accent rounded-full mb-3">
                      {study.role} &middot; {study.duration}
                    </span>
                    <h3 className="text-2xl font-bold text-foreground mb-2">{study.title}</h3>
                    <p className="text-sm text-secondary leading-relaxed">{study.description}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {study.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="text-xs text-muted bg-card px-2.5 py-1 rounded-full border border-border">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-accent font-semibold text-sm shrink-0">
                    {study.impact} <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
