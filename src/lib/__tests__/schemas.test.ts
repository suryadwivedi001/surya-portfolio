import { describe, it, expect, vi } from "vitest";
import {
  blogFrontmatterSchema,
  caseStudyFrontmatterSchema,
  projectFrontmatterSchema,
  parseFrontmatter,
} from "../schemas";

describe("blogFrontmatterSchema", () => {
  const valid = {
    title: "My Post",
    date: "2026-03-20",
  };

  it("accepts valid minimal frontmatter", () => {
    const result = blogFrontmatterSchema.safeParse(valid);
    expect(result.success).toBe(true);
  });

  it("applies defaults for optional fields", () => {
    const result = blogFrontmatterSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.tags).toEqual([]);
    expect(result.data.published).toBe(false);
    expect(result.data.featured).toBe(false);
    expect(result.data.description).toBe("");
    expect(result.data.category).toBe("");
  });

  it("rejects empty title", () => {
    const result = blogFrontmatterSchema.safeParse({ ...valid, title: "" });
    expect(result.success).toBe(false);
  });

  it("rejects missing title", () => {
    const result = blogFrontmatterSchema.safeParse({ date: "2026-03-20" });
    expect(result.success).toBe(false);
  });

  it("rejects missing date", () => {
    const result = blogFrontmatterSchema.safeParse({ title: "Post" });
    expect(result.success).toBe(false);
  });

  it("accepts full frontmatter with all fields", () => {
    const result = blogFrontmatterSchema.safeParse({
      title: "Full Post",
      date: "2026-03-20",
      updated: "2026-03-21",
      description: "A detailed post",
      tags: ["ai", "product"],
      category: "Engineering",
      published: true,
      featured: true,
      coverImage: "/images/cover.jpg",
      readingTime: 5,
    });
    expect(result.success).toBe(true);
  });
});

describe("caseStudyFrontmatterSchema", () => {
  it("accepts valid minimal case study", () => {
    const result = caseStudyFrontmatterSchema.safeParse({ title: "CMDB Engine" });
    expect(result.success).toBe(true);
  });

  it("applies defaults", () => {
    const result = caseStudyFrontmatterSchema.safeParse({ title: "Test" });
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.published).toBe(false);
    expect(result.data.order).toBe(0);
    expect(result.data.tags).toEqual([]);
  });

  it("rejects empty title", () => {
    const result = caseStudyFrontmatterSchema.safeParse({ title: "" });
    expect(result.success).toBe(false);
  });
});

describe("projectFrontmatterSchema", () => {
  it("accepts valid project", () => {
    const result = projectFrontmatterSchema.safeParse({ title: "My Project" });
    expect(result.success).toBe(true);
  });

  it("applies defaults", () => {
    const result = projectFrontmatterSchema.safeParse({ title: "Project" });
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.featured).toBe(false);
    expect(result.data.published).toBe(false);
    expect(result.data.order).toBe(0);
  });

  it("rejects missing title", () => {
    const result = projectFrontmatterSchema.safeParse({});
    expect(result.success).toBe(false);
  });
});

describe("parseFrontmatter()", () => {
  it("returns parsed data when schema is valid", () => {
    const result = parseFrontmatter(
      blogFrontmatterSchema,
      { title: "Valid", date: "2026-03-20" },
      "test"
    );
    expect(result.title).toBe("Valid");
  });

  it("falls back to raw data on invalid frontmatter (graceful degradation)", () => {
    const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const raw = { title: "", date: "2026-03-20" }; // empty title fails schema
    const result = parseFrontmatter(blogFrontmatterSchema, raw, "test-file.mdx");
    // Returns raw data as-is — site doesn't crash on bad MDX
    expect(result).toEqual(raw);
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("[content] Invalid frontmatter in test-file.mdx:"),
      expect.anything()
    );
    consoleSpy.mockRestore();
  });

  it("includes the file context in the warning", () => {
    const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    parseFrontmatter(blogFrontmatterSchema, { title: "" }, "my-broken-post.mdx");
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("my-broken-post.mdx"),
      expect.anything()
    );
    consoleSpy.mockRestore();
  });
});
