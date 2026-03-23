"use client";

const BUILDS = [
  {
    status: "SHIPPING",
    color: "#059669",
    title: "TechOps CoResolve Suite",
    org: "FuturePath.AI",
    description: "6 domain-specific AI products covering NOC operations, network troubleshooting, compute fleet management, hybrid cloud diagnostics, and major incident management — all on one orchestration platform.",
    tags: ["MCP", "AI Agents", "ITSM", "ServiceNow"],
  },
  {
    status: "SHIPPING",
    color: "#059669",
    title: "CMDB Intelligence Engine + Reality Correlation Engine",
    org: "FuturePath.AI",
    description: "The data quality foundation that makes enterprise AI trustworthy. 10-engine CMDB system + 11-engine ticket validation pipeline. The only end-to-end data quality layer in the market.",
    tags: ["Data Quality", "Entity Resolution", "NetFlow", "CMDB"],
  },
  {
    status: "PILOTING",
    color: "#2563eb",
    title: "WhatsApp Persona Bot Creator",
    org: "Side Project",
    description: "Building a platform that lets anyone create persona-oriented WhatsApp bots — different bots for different use cases, densities, and audiences. One creator interface, many bot personalities. Vibe coded using Claude + VS Code.",
    tags: ["Next.js", "Python", "WhatsApp API", "Claude", "Persona AI"],
  },
];

const ON_MY_MIND = [
  {
    label: "Service as a Software is the right model.",
    body: "The market education is 2 years behind. Enterprises want autonomous operations — they just don't know how to procure it yet. We're building the category, not just the product.",
  },
  {
    label: "Vibe coding changed how I prototype.",
    body: "I built the WhatsApp bot platform using Claude + VS Code from scratch. Front-end deployed engineers are real. As a PM who can build, I'm starting to question what 'technical PM' even means anymore.",
  },
  {
    label: "The platform beats the product every time.",
    body: "One platform that generates 9 products for different personas is worth more than 9 separately built products. I'm betting my entire career on this thesis right now.",
  },
];

export function NowSection() {
  return (
    <section id="now" className="py-16 md:py-[100px] bg-card">
      <div className="max-w-[1100px] mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16 fade-in">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span
                className="w-2 h-2 rounded-full bg-emerald-500"
                style={{ animation: "dot-pulse 2s ease-in-out infinite" }}
              />
              <span className="text-xs font-bold uppercase tracking-[3px] text-emerald-500">Live</span>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(32px,5vw,52px)] font-bold text-foreground leading-tight">
              What I&apos;m Building Now
            </h2>
            <p className="text-muted text-base mt-2">
              Active builds, pilots, and the ideas I can&apos;t stop thinking about.
            </p>
          </div>
          <p className="text-xs text-muted uppercase tracking-[2px] shrink-0">
            Updated March 2026
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-10">

          {/* Left — Active Builds */}
          <div className="space-y-5">
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-muted mb-6">Active Builds</p>
            {BUILDS.map((build, i) => (
              <div
                key={i}
                className="border border-border rounded-2xl p-6 bg-background hover:border-accent transition-all duration-300 hover:shadow-[0_8px_30px_var(--accent-glow)] hover:-translate-y-0.5 fade-in"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                {/* Status + Org */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-[10px] font-bold uppercase tracking-[1.5px] px-2.5 py-1 rounded-full text-white"
                    style={{ backgroundColor: build.color }}
                  >
                    {build.status}
                  </span>
                  <span className="text-[10px] font-medium text-muted uppercase tracking-[1px]">
                    {build.org}
                  </span>
                </div>

                <h3 className="text-base font-bold text-foreground mb-2 leading-snug">
                  {build.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed mb-4">
                  {build.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {build.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-medium text-muted border border-border px-2.5 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right — On My Mind */}
          <div className="fade-in">
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-muted mb-6">On My Mind</p>
            <div className="space-y-0">
              {ON_MY_MIND.map((thought, i) => (
                <div
                  key={i}
                  className="py-7 border-t border-border last:border-b group hover:pl-3 transition-all duration-300"
                >
                  <p className="text-sm font-bold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                    {thought.label}
                  </p>
                  <p className="text-sm text-secondary leading-relaxed">
                    {thought.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Forward-looking statement */}
            <div className="mt-10 rounded-2xl p-6 border border-accent/20 bg-accent-light">
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-accent mb-3">What&apos;s Next</p>
              <p className="text-sm text-foreground leading-relaxed font-medium">
                Building the platform that makes &ldquo;Service as a Software&rdquo; a category enterprises can actually buy — not just a thesis I believe in.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
