import type { Experience } from "@/lib/types";

/** Format "2023-01" to "Jan 2023" */
function formatPeriod(date: string): string {
  const [year, month] = date.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[parseInt(month) - 1]} ${year}`;
}

/** Experience section — card grid layout (abhaypandey.info style) */
export function ExperienceSection({ experiences }: { experiences: Experience[] }) {
  return (
    <section id="experience" className="py-16 md:py-[100px]">
      <div className="max-w-[1100px] mx-auto px-6">
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(32px,5vw,48px)] font-bold text-foreground text-center mb-4 fade-in">
          Experience
        </h2>
        <p className="text-lg text-muted text-center max-w-[600px] mx-auto mb-[60px] fade-in">
          My journey in building AI-powered products
        </p>

        {/* Card Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp, i) => (
            <div
              key={exp.id}
              className="border border-border rounded-2xl p-8 bg-background transition-all duration-300 hover:border-accent hover:-translate-y-1 hover:shadow-[0_12px_40px_var(--accent-glow)] fade-in"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Date Badge */}
              <span className="inline-block text-[11px] font-semibold uppercase tracking-[1px] px-3 py-1.5 bg-accent-light text-accent rounded-full mb-4">
                {exp.current
                  ? `${formatPeriod(exp.startDate)} - Present`
                  : `${formatPeriod(exp.startDate)} - ${formatPeriod(exp.endDate!)}`}
              </span>

              <h3 className="text-2xl font-bold text-foreground mb-1">{exp.company}</h3>
              <p className="text-base text-accent font-medium mb-3">{exp.role}</p>
              <p className="text-sm text-secondary leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
