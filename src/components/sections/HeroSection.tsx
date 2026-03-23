import type { Profile } from "@/lib/types";

/** Hero section — split layout with photo + philosophical headline */
export function HeroSection({ profile }: { profile: Profile }) {
  const marqueeItems = profile.marqueeSkills ?? [
    "AI Transformation", "Product Strategy", "B2B SaaS", "Lending Technology",
    "GenAI Integration", "Product Discovery", "Credit Risk Analysis",
  ];

  const impactItems = profile.marqueeImpact ?? [
    "750+ Screens Led", "30% Loan Closure Boost", "25% Revenue Growth",
    "4+ Years Experience", "Problem Solver", "Storyteller",
  ];

  return (
    <section id="hero" className="min-h-screen flex flex-col">
      {/* Main Statement */}
      <div className="flex-1 flex flex-col items-center justify-center pt-[160px] pb-0 px-6">
        <div className="max-w-[1000px] mx-auto text-center">
          {/* Eyebrow */}
          <p className="text-sm font-medium tracking-[3px] uppercase text-muted mb-8 fade-in hero-fade">
            {profile.title}
          </p>

          {/* Main Headline */}
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(40px,8vw,80px)] font-bold text-foreground leading-[1.05] mb-6 fade-in hero-fade">
            The best systems don&apos;t just<br />
            <span className="impression-number">process the world</span> —<br />
            they understand it.
          </h1>

          {/* Substatement */}
          <p className="font-[family-name:var(--font-display)] text-[clamp(20px,3.5vw,36px)] italic text-accent leading-[1.3] mb-8 fade-in hero-fade">
            I build the ones that do.
          </p>

          {/* Description */}
          <p className="text-base text-secondary max-w-[540px] mx-auto leading-relaxed fade-in hero-fade">
            I&apos;m <strong className="text-foreground">Surya Prakash</strong> — Technical PM at FuturePath.AI,
            owning 9 AI products and the orchestration platform they run on.
            I turn messy enterprise data into autonomous IT operations.
          </p>

          {/* Click hint */}
          <p className="text-[11px] tracking-[2px] uppercase text-accent/70 mt-10 fade-in hero-fade font-semibold">
            ↯ Click anywhere to change the vibe
          </p>

        </div>
      </div>

      {/* Marquee Banner — skills */}
      <div
        className="marquee-container w-screen overflow-hidden py-4 border-t border-b border-border fade-in hero-fade"
        role="marquee"
        aria-label="Skills and expertise"
      >
        <p className="sr-only">{marqueeItems.join(", ")}</p>
        <div
          className="marquee-track flex w-max"
          style={{ animation: "marquee-scroll 25s linear infinite" }}
          aria-hidden="true"
        >
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center shrink-0">
              <span className="text-lg font-semibold text-foreground px-4 tracking-tight">{item}</span>
              <span className="text-sm text-muted px-2">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* Marquee Banner — accent colored */}
      <div
        className="marquee-container w-screen overflow-hidden py-4 bg-accent fade-in hero-fade"
        role="marquee"
        aria-label="Impact metrics"
      >
        <p className="sr-only">{impactItems.join(", ")}</p>
        <div
          className="marquee-track flex w-max"
          style={{ animation: "marquee-reverse 20s linear infinite" }}
          aria-hidden="true"
        >
          {[...impactItems, ...impactItems].map((item, i) => (
            <span key={i} className="flex items-center shrink-0">
              <span className="text-lg font-semibold text-white px-4">{item}</span>
              <span className="text-sm text-white/50 px-2">&#x2022;</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
