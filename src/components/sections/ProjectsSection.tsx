import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import type { ProjectFrontmatter } from "@/lib/types";

const CARD_GRADIENTS = [
  "linear-gradient(135deg, #2563eb, #1e40af)",  // Blue
  "linear-gradient(135deg, #7c3aed, #5b21b6)",  // Purple
  "linear-gradient(135deg, #059669, #047857)",  // Emerald
  "linear-gradient(135deg, #e11d48, #be123c)",  // Rose
];

/** Featured projects — bento grid with distinct colored gradient cards */
export function ProjectsSection({
  projects,
  caseStudySlugs,
}: {
  projects: ProjectFrontmatter[];
  caseStudySlugs: string[]; // plain array — Set is not serializable in RSC payloads
}) {
  return (
    <section id="projects" className="py-16 md:py-[100px]">
      <div className="max-w-[1100px] mx-auto px-6">
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(32px,5vw,48px)] font-bold text-foreground text-center mb-4 fade-in">
          Featured Projects &amp; Case Studies
        </h2>
        <p className="text-lg text-muted text-center max-w-[600px] mx-auto mb-[60px] fade-in">
          Products and platforms I&apos;ve built and contributed to
        </p>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => {
            const isLarge = i === 0;
            return (
              <article
                key={project.slug}
                className={`relative group text-white rounded-3xl p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.2)] fade-in ${
                  isLarge ? "lg:row-span-2 min-h-[580px]" : "min-h-[280px]"
                }`}
                style={{
                  transitionDelay: `${i * 0.1}s`,
                  background: CARD_GRADIENTS[i % CARD_GRADIENTS.length],
                }}
              >
                {/* Decorative circle */}
                <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-white/10" />

                <div className="relative z-10">
                  <span className="text-xs font-semibold uppercase tracking-[1.5px] opacity-80 mb-4 block">
                    {project.tags[0] || "Project"}
                  </span>
                  <h3 className={`font-[family-name:var(--font-display)] font-bold leading-tight mb-3 ${isLarge ? "text-[42px]" : "text-[32px]"}`}>
                    {project.title}
                  </h3>
                  <p className="text-base leading-relaxed opacity-90 mb-4">
                    {project.description}
                  </p>

                  {/* Highlights — visible on hover */}
                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="space-y-1.5 max-h-0 overflow-hidden opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-500 ease-out">
                      {project.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm opacity-90">
                          <span className="mt-1 shrink-0 w-1.5 h-1.5 rounded-full bg-white/70" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="relative z-10 flex flex-wrap gap-3 mt-4">
                  {caseStudySlugs.includes(project.slug) && (
                    <Link
                      href={`/case-studies/${project.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 bg-white/95 text-gray-900 rounded-full w-fit hover:bg-white transition-colors"
                    >
                      <BookOpen className="w-4 h-4" /> Read Case Study
                    </Link>
                  )}
                  {(project.liveUrl || project.githubUrl) && (
                    <a
                      href={project.liveUrl || project.githubUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 bg-white/20 rounded-full w-fit hover:bg-white/30 transition-colors"
                    >
                      View Project <ArrowRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
