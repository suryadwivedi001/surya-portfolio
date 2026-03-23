import { z } from "zod";

/** Blog post frontmatter schema */
export const blogFrontmatterSchema = z.object({
  title: z.string().min(1, "Title is required"),
  date: z.string().min(1, "Date is required"),
  updated: z.string().optional(),
  description: z.string().default(""),
  tags: z.array(z.string()).default([]),
  category: z.string().default(""),
  published: z.boolean().default(false),
  featured: z.boolean().default(false),
  coverImage: z.string().optional(),
  readingTime: z.number().optional(),
});

/** Case study frontmatter schema */
export const caseStudyFrontmatterSchema = z.object({
  title: z.string().min(1, "Title is required"),
  client: z.string().default(""),
  date: z.string().default(""),
  description: z.string().default(""),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().optional(),
  role: z.string().default(""),
  duration: z.string().default(""),
  impact: z.string().default(""),
  published: z.boolean().default(false),
  order: z.number().default(0),
});

/** Project frontmatter schema */
export const projectFrontmatterSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().default(""),
  highlights: z.array(z.string()).optional(),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().optional(),
  liveUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  featured: z.boolean().default(false),
  order: z.number().default(0),
  published: z.boolean().default(false),
});

/**
 * Safely parse frontmatter with a zod schema.
 * Returns parsed data on success, logs warning and returns raw data on failure.
 */
export function parseFrontmatter<T>(
  schema: z.ZodSchema<T>,
  data: Record<string, unknown>,
  context: string
): T {
  const result = schema.safeParse(data);
  if (result.success) return result.data;

  console.warn(
    `[content] Invalid frontmatter in ${context}:`,
    result.error.flatten().fieldErrors
  );
  // Return data as-is for graceful degradation
  return data as T;
}
