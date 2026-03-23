/* ── Content Type Definitions ── */

/** Blog post frontmatter + content */
export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  updated?: string;
  description: string;
  tags: string[];
  category: string;
  published: boolean;
  featured: boolean;
  coverImage?: string;
  readingTime?: number;
  content: string;
}

/** Case study frontmatter + content */
export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  date: string;
  description: string;
  tags: string[];
  coverImage?: string;
  role: string;
  duration: string;
  impact: string;
  published: boolean;
  order: number;
  content: string;
}

/** Project frontmatter + content */
export interface Project {
  slug: string;
  title: string;
  description: string;
  highlights?: string[];
  tags: string[];
  coverImage?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  order: number;
  published: boolean;
  content: string;
}

/** Experience entry (structured JSON, not MDX) */
export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  description: string;
  achievements: string[];
  technologies: string[];
}

/** Profile data for hero + about sections */
export interface Profile {
  name: string;
  title: string;
  tagline: string;
  about: string;
  quote: string;
  backgroundParagraphs?: string[];
  marqueeSkills?: string[];
  marqueeImpact?: string[];
  skills: {
    technical: string[];
    tools: string[];
  };
  social: {
    linkedin: string;
    github: string;
    email: string;
    phone: string;
  };
  resumeUrl?: string;
}

/* ── Frontmatter-only types (without raw content) ── */
export type BlogFrontmatter = Omit<BlogPost, "content">;
export type CaseStudyFrontmatter = Omit<CaseStudy, "content">;
export type ProjectFrontmatter = Omit<Project, "content">;
