import Image from "next/image";
import type { Profile } from "@/lib/types";

const CHAPTERS = [
  {
    num: "01",
    org: "Veefitt Ventures — OVIS",
    period: "2019 – 2021",
    role: "Co-founder & Product Manager",
    theme: "Leadership Without Leverage",
    accent: "#7c3aed",
    insight: "You can't pay people to care. You have to make them believe. I registered the company, burned savings on compliance, and spent two years learning that leadership without financial incentive is the purest test of vision. No salary. No equity. Just the idea.",
    built: "Conviction",
    acts: null,
  },
  {
    num: "02",
    org: "Wipro Gallagher Solutions",
    period: "2021 – 2025",
    role: "Full Stack Developer → API Owner → Product Manager → AI PM",
    theme: "Four Years, Four Unlocks",
    accent: "#2563eb",
    insight: "Wipro wasn't one job — it was four distinct phases inside one company. Each year unlocked a different layer of how enterprise products actually work.",
    built: "Enterprise Mastery",
    acts: [
      {
        period: "2021 – 2022",
        role: "Full Stack Developer",
        label: "The Machine",
        body: "Before owning a product, I learned the machine underneath — APIs, auth, servers, front-end and back-end contracts. Every abstraction I build now, I know what's beneath it. Most PMs don't.",
      },
      {
        period: "2022 – 2023",
        role: "API Product Owner — Lending",
        label: "The Domain",
        body: "I owned the API contract between systems — consumer lending, mortgage origination, HMDA compliance. Knowing a domain from the inside changes how you build for it. I stopped building features and started building decisions.",
      },
      {
        period: "2023 – 2024",
        role: "Product Manager — Credit Card Origination",
        label: "The Build",
        body: "Raised approval rates +83% and cut decision time 93% (X & Y) by re-architecting the credit-card origination pipeline around constraint-driven design (Z) — 428% first-year ROI. Real learning: constraints aren't limitations — they're the brief.",
      },
      {
        period: "2024 – 2025",
        role: "AI PM — Underwriting Automation",
        label: "The AI Reckoning",
        body: "Extended AI automation to the 5% of loans that couldn't auto-approve (X) by building underwriting guidance that amplifies — not replaces — human judgment on trustworthy data (Z). This is where my data-quality obsession was born.",
      },
    ],
  },
  {
    num: "03",
    org: "FuturePath.AI",
    period: "2025 – Present",
    role: "Technical PM & Product Leader",
    theme: "Platforms Generate Products",
    accent: "#e11d48",
    insight: "9 products. One orchestration layer. Service as a Software. The insight that rewired how I think: don't build a product — build a platform that generates products for different personas. The best platform disappears. The product feels inevitable, not engineered.",
    built: "Platform Thinking",
    acts: [
      {
        period: "2025 – Present",
        role: "TechOps Platform & 9 Products",
        label: "The Platform",
        body: "Own and ship 9 enterprise products on one orchestration platform (X) — 12,000+ tickets worked by AI agents at 94–98% execution success and $0.10–0.23 per ticket (Y) — by architecting MCP-based tooling, dual governance, and a self-improving skill loop (Z).",
      },
      {
        period: "2026",
        role: "Enterprise Deployments",
        label: "The Adoption Curve",
        body: "Grew weekly agent usage 144 → 748 actions in five weeks with 83% week-over-week retention (X & Y) by shipping adoption analytics, an in-product capabilities pane, and a Partner Deployment Kit for repeatable enterprise rollouts (Z).",
      },
      {
        period: "2026",
        role: "Unit Economics",
        label: "The Cost Curve",
        body: "Drove per-ticket AI cost down to $0.10–0.23 while holding 94–98% execution success (X & Y) by tuning model tiers, automation pack design, and a biweekly release train with a preview environment per PR (Z).",
      },
    ],
  },
];

const IMPACTS = [
  {
    metric: "12,000+",
    outcome: "Resolved enterprise IT tickets with autonomous AI agents at 94–98% execution success",
    method: "Architecting a multi-tenant orchestration platform with MCP tooling, RAG knowledge, and dual governance",
  },
  {
    metric: "5×",
    outcome: "Grew weekly agent usage from 144 to 748 actions in five weeks on a live enterprise deployment",
    method: "Shipping adoption analytics, an in-product capabilities pane, and a Partner Deployment Kit for rollouts",
  },
  {
    metric: "$0.10",
    outcome: "Cut per-ticket AI cost to ten cents while holding 97–98% execution success at scale",
    method: "Migrating execution to a cost-optimized LLM tier and redesigning automation packs",
  },
  {
    metric: "96%",
    outcome: "Reduced diagnostic time for enterprise IT incidents",
    method: "Conceiving the CMDB Intelligence Engine and Reality Correlation Engine — 21 engines that fix the data before AI touches it",
  },
  {
    metric: "+83%",
    outcome: "Raised loan approval rates while cutting decision time by 93% — 428% first-year ROI",
    method: "Re-architecting the credit-card origination pipeline around constraint-driven design",
  },
  {
    metric: "83%",
    outcome: "Held week-over-week user retention across 58 active users on a production deployment",
    method: "Iterating onboarding with usage telemetry and per-tenant adoption dashboards",
  },
];

const DRIVES = [
  {
    icon: "⬛",
    label: "The Foundation Obsession",
    body: "I cannot build on broken ground. Before any feature, I need to know the data underneath is trustworthy. It's why I conceived CMDB IE and RCE before anything visible at FuturePath.",
  },
  {
    icon: "◈",
    label: "Leadership Without Leverage",
    body: "OVIS taught me: you can't buy belief. No salary, no equity, no authority — just vision. This shapes every cross-functional relationship I have. Influence through clarity, not hierarchy.",
  },
  {
    icon: "◎",
    label: "The Invisible Machine",
    body: "My best work is when users don't notice it. Loan closes. Ticket resolves. Alert silent. Engineering that feels inevitable — that's the standard I hold everything to.",
  },
];

const HUMAN = [
  { emoji: "🥋", label: "Martial Arts", sub: "Newbie. Still learning to fall properly." },
  { emoji: "♟️", label: "Chess Thinking", sub: "Strategy over tactics. Always." },
  { emoji: "🤖", label: "Robotics", sub: "Built an electric vehicle in college. ESVC 2019." },
  { emoji: "🔍", label: "Post-Mortem Obsessive", sub: "I reverse-engineer failure for fun." },
  { emoji: "📖", label: "Storyteller", sub: "Products are stories. I write both." },
  { emoji: "🏗️", label: "System Sketcher", sub: "Architecture before syntax. Always." },
];

export function AboutSection({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="py-16 md:py-[100px] overflow-hidden">

      {/* ── INTRO: Asymmetric — text dominant, photo bleeds ── */}
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-16 items-start mb-16">

          {/* Left — Identity */}
          <div className="fade-in">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-muted mb-6">About me</p>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(36px,5vw,60px)] font-bold text-foreground leading-[1.08] mb-8">
              I think from first principles —<br />
              because every great system is<br />
              <span className="italic text-gradient">discovered, not designed.</span>
            </h2>
            <div className="space-y-4 text-[15px] text-secondary leading-[1.85] text-justify">
              <p>
                I&apos;m a Technical PM at FuturePath AI owning 9 enterprise products on a single orchestration platform — a Service as a Software model where autonomous AI agents execute IT operations end-to-end.
              </p>
              <p>
                Every product I&apos;ve built starts from the same question: <em className="text-foreground not-italic font-medium">what does this really need to work?</em> At FuturePath, the answer was trustworthy data. At Wipro, it was a lending pipeline that actually made decisions. At OVIS, it was a team that believed in something bigger than a paycheck.
              </p>
              <p>
                {profile.backgroundParagraphs?.[0]}
              </p>
            </div>
          </div>

          {/* Right — Photo + Quote */}
          <div className="fade-in flex flex-col gap-6">
            <div className="relative w-full h-[320px] md:h-[380px]">
              <Image
                src="/images/profile/surya-profile.jpg"
                alt="Surya Prakash Dhar Dwivedi"
                fill
                className="object-cover object-top rounded-2xl"
                priority
              />
            </div>
            <div className="relative rounded-2xl p-6 border border-border bg-card overflow-hidden">
              <div className="absolute top-0 left-0 w-[3px] h-full bg-accent" />
              <blockquote className="text-[14px] text-secondary italic leading-relaxed pl-4">
                &ldquo;{profile.quote}&rdquo;
              </blockquote>
              <p className="mt-3 text-xs text-muted pl-4 font-medium">&mdash; {profile.name}</p>
            </div>
          </div>
        </div>

        {/* ── BRIDGE: The thread ── */}
        <div className="fade-in relative py-12 mb-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />
          </div>
          <div className="relative flex justify-center">
            <div className="bg-background px-8 py-4 rounded-full border border-border text-center max-w-[640px]">
              <p className="text-sm text-muted leading-relaxed">
                Three companies. Three chapters. One through-line —{" "}
                <span className="text-foreground font-medium">fix what&apos;s broken beneath before you build above it.</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── JOURNEY: Editorial chapters ── */}
      <div className="max-w-[1100px] mx-auto px-6 mt-8">
        <div className="space-y-0">
          {CHAPTERS.map((ch, i) => (
            <div
              key={i}
              className="fade-in relative group"
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              {/* Chapter row */}
              <div className="grid md:grid-cols-[200px_1fr] gap-6 md:gap-12 py-10 border-t border-border hover:border-accent/40 transition-colors duration-300">

                {/* Left — Chapter meta */}
                <div className="flex md:flex-col gap-3 md:gap-2 items-start">
                  {/* Big faded number — uses global accent so theme changes are felt here */}
                  <span
                    className="font-[family-name:var(--font-display)] text-[72px] font-bold leading-none select-none text-accent transition-colors duration-500"
                    style={{ opacity: 0.18 }}
                    aria-hidden="true"
                  >
                    {ch.num}
                  </span>
                  <div className="md:mt-[-16px]">
                    <p className="text-[10px] font-bold uppercase tracking-[2px] text-muted">{ch.period}</p>
                    <p className="text-xs text-secondary mt-1">{ch.org}</p>
                    <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-[1px] px-2.5 py-1 rounded-full bg-accent text-white transition-colors duration-500">
                      {ch.built}
                    </span>
                  </div>
                </div>

                {/* Right — Chapter content */}
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[2px] text-muted mb-2">{ch.role}</p>
                  <h3 className="font-[family-name:var(--font-display)] text-[clamp(22px,3vw,32px)] font-bold text-foreground mb-4 leading-tight">
                    {ch.theme}
                  </h3>
                  <p className="text-[14px] text-secondary leading-[1.85] max-w-[600px] mb-6">
                    {ch.insight}
                  </p>

                  {/* Acts — for multi-phase orgs like Wipro */}
                  {ch.acts && (
                    <div className="grid sm:grid-cols-2 gap-4 mt-2">
                      {ch.acts.map((act, j) => (
                        <div
                          key={j}
                          className="rounded-xl border border-border p-4 bg-card hover:border-accent transition-all duration-200"
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-accent transition-colors duration-500" />
                            <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-muted">{act.period}</span>
                          </div>
                          <p className="text-sm font-bold text-foreground mb-1">{act.label}</p>
                          <p className="text-[11px] text-muted mb-2">{act.role}</p>
                          <p className="text-xs text-secondary leading-relaxed">{act.body}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {/* Close border */}
          <div className="border-t border-border" />
        </div>
      </div>

      {/* ── IMPACT: X-Y-Z — Outcome · Metric · Method ── */}
      <div className="max-w-[1100px] mx-auto px-6 mt-20">
        <div className="fade-in mb-10">
          <p className="text-xs font-semibold uppercase tracking-[3px] text-muted mb-3">Impact</p>
          <h3 className="font-[family-name:var(--font-display)] text-[clamp(24px,3vw,36px)] font-bold text-foreground mb-2 leading-tight">
            Every claim, structured the same way.
          </h3>
          <p className="text-sm text-muted max-w-[640px] leading-relaxed">
            What I delivered <span className="text-accent font-semibold">(X)</span> · the hard number behind it{" "}
            <span className="text-accent font-semibold">(Y)</span> · how I made it happen{" "}
            <span className="text-accent font-semibold">(Z)</span>.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {IMPACTS.map((imp, i) => (
            <div
              key={i}
              className="fade-in rounded-xl border border-border p-5 bg-card hover:border-accent hover:-translate-y-0.5 transition-all duration-200"
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <p className="font-[family-name:var(--font-display)] text-[40px] font-bold leading-none text-accent transition-colors duration-500 mb-4">
                {imp.metric}
              </p>
              <p className="text-sm font-bold text-foreground leading-snug mb-2">{imp.outcome}</p>
              <p className="text-xs text-muted leading-relaxed">
                <span className="font-semibold text-secondary uppercase tracking-[1px] text-[10px] block mb-1">How</span>
                {imp.method}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── WHAT DRIVES ME + HUMAN SIDE ── */}
      <div className="max-w-[1100px] mx-auto px-6 mt-20">
        <div className="grid md:grid-cols-2 gap-16">

          {/* What Drives Me */}
          <div className="fade-in">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-muted mb-3">What Drives Me</p>
            <h3 className="font-[family-name:var(--font-display)] text-[clamp(24px,3vw,36px)] font-bold text-foreground mb-2 leading-tight">
              Three tensions I haven&apos;t resolved.
            </h3>
            <p className="text-sm text-muted mb-10">Probably never will.</p>
            <div className="space-y-6">
              {DRIVES.map((d, i) => (
                <div key={i} className="flex gap-5 group">
                  <div className="shrink-0 w-10 h-10 rounded-full border border-border flex items-center justify-center text-lg group-hover:border-accent group-hover:bg-accent-light transition-all duration-200">
                    {d.icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground mb-1">{d.label}</p>
                    <p className="text-sm text-secondary leading-relaxed">{d.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* The Human Side */}
          <div className="fade-in">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-muted mb-3">The Human Side</p>
            <h3 className="font-[family-name:var(--font-display)] text-[clamp(24px,3vw,36px)] font-bold text-foreground mb-2 leading-tight">
              When I&apos;m not thinking about data pipelines.
            </h3>
            <p className="text-sm text-muted mb-10">This is who I am off-screen.</p>
            <div className="grid grid-cols-2 gap-4">
              {HUMAN.map((h, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border p-4 bg-card hover:border-accent hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span className="text-xl mb-2 block">{h.emoji}</span>
                  <p className="text-sm font-semibold text-foreground mb-0.5">{h.label}</p>
                  <p className="text-xs text-muted leading-relaxed">{h.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── SKILLS ── */}
      <div className="max-w-[1100px] mx-auto px-6 mt-20 fade-in">
        <div className="border-t border-border pt-12">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[3px] text-muted mb-5">Technical Skills</p>
              <div className="flex flex-wrap gap-2.5">
                {profile.skills.technical.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-1.5 text-sm text-foreground border border-accent/40 rounded-full hover:bg-accent hover:text-white hover:border-accent transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[3px] text-muted mb-5">Tools &amp; Frameworks</p>
              <div className="flex flex-wrap gap-2.5">
                {profile.skills.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-1.5 text-sm text-foreground border border-accent/40 rounded-full hover:bg-accent hover:text-white hover:border-accent transition-all duration-200 cursor-default"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
