import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";
import type {
  BlogFrontmatter,
  CaseStudyFrontmatter,
  ProjectFrontmatter,
  Experience,
  Profile,
} from "./types";
import { calculateReadingTime } from "./utils";
import {
  blogFrontmatterSchema,
  caseStudyFrontmatterSchema,
  projectFrontmatterSchema,
  parseFrontmatter,
} from "./schemas";

/* ── Paths ── */
const CONTENT_DIR = path.join(process.cwd(), "content");

/** Sanitize slug to prevent path traversal */
export function safeSlug(slug: string): string {
  return path.basename(slug).replace(/[^a-zA-Z0-9_-]/g, "");
}

/* ── Generic Helpers ── */

/** List all .mdx files in a content subdirectory */
async function getContentFiles(subdir: string): Promise<string[]> {
  const dir = path.join(CONTENT_DIR, subdir);
  try {
    const files = await fs.readdir(dir);
    return files.filter((f) => f.endsWith(".mdx"));
  } catch {
    return [];
  }
}

/** Read and parse a single MDX file, returning frontmatter + raw content */
async function readContentFile(subdir: string, slug: string) {
  const filePath = path.join(CONTENT_DIR, subdir, `${safeSlug(slug)}.mdx`);
  const raw = await fs.readFile(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { frontmatter: data as Record<string, unknown>, content, filePath };
}

/** Write an MDX file with frontmatter + content */
export async function writeContentFile(
  subdir: string,
  slug: string,
  frontmatter: Record<string, unknown>,
  content: string
) {
  const dir = path.join(CONTENT_DIR, subdir);
  await fs.mkdir(dir, { recursive: true });
  const filePath = path.join(dir, `${safeSlug(slug)}.mdx`);
  const fileContent = matter.stringify(content, frontmatter);
  await fs.writeFile(filePath, fileContent, "utf-8");
}

/** Delete an MDX file */
export async function deleteContentFile(subdir: string, slug: string) {
  const filePath = path.join(CONTENT_DIR, subdir, `${safeSlug(slug)}.mdx`);
  await fs.unlink(filePath);
}

/* ── Blog Posts ── */

/** Get all blog posts, sorted by date (newest first) */
export async function getAllBlogPosts(
  includeUnpublished = false
): Promise<BlogFrontmatter[]> {
  const files = await getContentFiles("blogs");
  const posts = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(".mdx", "");
      const { frontmatter, content } = await readContentFile("blogs", slug);
      const parsed = parseFrontmatter(blogFrontmatterSchema, frontmatter, `blogs/${slug}`);
      return {
        ...parsed,
        slug,
        readingTime: calculateReadingTime(content),
      } as BlogFrontmatter;
    })
  );
  return posts
    .filter((p) => includeUnpublished || p.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/** Get a single blog post by slug */
export async function getBlogPost(slug: string) {
  return readContentFile("blogs", slug);
}

/** Extract all unique tags from published blog posts */
export async function getAllBlogTags(): Promise<string[]> {
  const posts = await getAllBlogPosts();
  const tags = new Set(posts.flatMap((p) => p.tags || []));
  return Array.from(tags).sort();
}

/* ── Case Studies ── */

/** Get all case studies, sorted by order */
export async function getAllCaseStudies(
  includeUnpublished = false
): Promise<CaseStudyFrontmatter[]> {
  const files = await getContentFiles("case-studies");
  const studies = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(".mdx", "");
      const { frontmatter } = await readContentFile("case-studies", slug);
      const parsed = parseFrontmatter(caseStudyFrontmatterSchema, frontmatter, `case-studies/${slug}`);
      return { ...parsed, slug } as CaseStudyFrontmatter;
    })
  );
  return studies
    .filter((s) => includeUnpublished || s.published)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}

/** Get a single case study by slug */
export async function getCaseStudy(slug: string) {
  return readContentFile("case-studies", slug);
}

/* ── Projects ── */

/** Get all projects, sorted by order */
export async function getAllProjects(
  includeUnpublished = false
): Promise<ProjectFrontmatter[]> {
  const files = await getContentFiles("projects");
  const projects = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(".mdx", "");
      const { frontmatter } = await readContentFile("projects", slug);
      const parsed = parseFrontmatter(projectFrontmatterSchema, frontmatter, `projects/${slug}`);
      return { ...parsed, slug } as ProjectFrontmatter;
    })
  );
  return projects
    .filter((p) => includeUnpublished || p.published)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}

/** Get a single project by slug */
export async function getProject(slug: string) {
  return readContentFile("projects", slug);
}

/* ── Structured Data (JSON) ── */

/** Read experience timeline from JSON */
export async function getExperience(): Promise<Experience[]> {
  const filePath = path.join(CONTENT_DIR, "experience.json");
  const raw = await fs.readFile(filePath, "utf-8");
  return JSON.parse(raw);
}

/** Read profile data from JSON */
export async function getProfile(): Promise<Profile> {
  const filePath = path.join(CONTENT_DIR, "profile.json");
  const raw = await fs.readFile(filePath, "utf-8");
  return JSON.parse(raw);
}
