import { SOCIAL_LINKS } from "@/lib/constants";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

/** Contact section — pill-style CTA buttons */
export function ContactSection() {
  return (
    <section id="contact" className="py-[100px] text-center">
      <div className="max-w-[1100px] mx-auto px-6">
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(32px,5vw,48px)] font-bold text-foreground mb-4 fade-in">
          Let&apos;s Connect
        </h2>
        <p className="text-lg text-muted max-w-[600px] mx-auto mb-[60px] fade-in">
          Interested in collaborating or just want to say hello?
        </p>

        {/* Contact Buttons */}
        <div className="flex justify-center gap-5 flex-wrap fade-in">
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="flex items-center gap-2.5 px-8 py-4 text-[15px] font-semibold bg-card text-foreground border border-border rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_var(--accent-glow)] hover:bg-accent hover:border-accent hover:text-white"
          >
            <Mail className="w-5 h-5" /> Email
          </a>
          <a
            href={`tel:${SOCIAL_LINKS.phone}`}
            className="flex items-center gap-2.5 px-8 py-4 text-[15px] font-semibold bg-card text-foreground border border-border rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_var(--accent-glow)] hover:bg-accent hover:border-accent hover:text-white"
          >
            <Phone className="w-5 h-5" /> Call
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-8 py-4 text-[15px] font-semibold bg-card text-foreground border border-border rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_var(--accent-glow)] hover:bg-[#0077b5] hover:border-[#0077b5] hover:text-white"
          >
            <Linkedin className="w-5 h-5" /> LinkedIn
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-8 py-4 text-[15px] font-semibold bg-card text-foreground border border-border rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_var(--accent-glow)] hover:bg-[#333] hover:border-[#333] hover:text-white"
          >
            <Github className="w-5 h-5" /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
