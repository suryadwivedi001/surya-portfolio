/** Scrolling marquee bar pinned to the very top of the viewport */
export function TopBanner() {
  const items = [
    "Technical PM @ FuturePath.AI",
    "AI Orchestration",
    "9 Products in Production",
    "Enterprise IT Automation",
    "GenAI Integration",
    "Product Strategy",
    "B2B SaaS",
    "Autonomous AI Agents",
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-accent text-white h-8 overflow-hidden">
      <div
        className="marquee-track flex w-max items-center h-full"
        style={{ animation: "marquee-scroll 30s linear infinite" }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span className="text-[11px] font-medium tracking-[1.5px] uppercase px-4 whitespace-nowrap">
              {item}
            </span>
            <span className="text-white/40 text-xs">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
