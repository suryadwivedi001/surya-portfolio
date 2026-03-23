/* ── Site-wide Constants ── */

export const SITE_CONFIG = {
  name: "Surya Prakash Dhar Dwivedi",
  title: "Product Leader — FuturePath.AI",
  description:
    "Product Leader at FuturePath.AI — owning the TechOps & AI Orchestration Platform for enterprise IT operations with autonomous AI agents.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};

/** Navigation links — smooth scroll for home sections, routes for pages */
export const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#projects" },
  { label: "Now", href: "/#now" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
] as const;

/** Social links */
export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/surya-prakash-dhar-dwivedi/",
  github: "https://github.com/suryadwivedi",
  email: "surya.dwivedi01@outlook.com",
  phone: "+91 8847313113",
  resume: "/resume/Surya_Dwivedi_PM_Resume.pdf",
} as const;
