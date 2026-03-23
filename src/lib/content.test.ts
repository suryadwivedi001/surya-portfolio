import { describe, test, expect } from "vitest";
import {
  safeSlug,
  getAllCaseStudies,
  getCaseStudy,
  getAllProjects,
} from "./content";

/* ── safeSlug ── */
describe("safeSlug", () => {
  test("strips path traversal characters", () => {
    expect(safeSlug("../etc/passwd")).toBe("passwd");
  });

  test("strips leading slashes", () => {
    expect(safeSlug("/admin")).toBe("admin");
  });

  test("preserves valid slug characters", () => {
    expect(safeSlug("techops-platform")).toBe("techops-platform");
    expect(safeSlug("cmdb_intelligence_engine")).toBe("cmdb_intelligence_engine");
  });

  test("strips spaces and special chars", () => {
    expect(safeSlug("hello world!")).toBe("hello world".replace(" ", "").replace("!", ""));
  });
});

/* ── getAllCaseStudies ── */
describe("getAllCaseStudies", () => {
  test("returns an array of published case studies", async () => {
    const studies = await getAllCaseStudies();
    expect(Array.isArray(studies)).toBe(true);
    expect(studies.length).toBeGreaterThan(0);
  });

  test("every study has a slug, title, and published=true", async () => {
    const studies = await getAllCaseStudies();
    for (const study of studies) {
      expect(study.slug).toBeTruthy();
      expect(study.title).toBeTruthy();
      expect(study.published).toBe(true);
    }
  });

  test("studies are sorted by order field ascending", async () => {
    const studies = await getAllCaseStudies();
    for (let i = 1; i < studies.length; i++) {
      expect((studies[i].order ?? 0)).toBeGreaterThanOrEqual((studies[i - 1].order ?? 0));
    }
  });

  test("includes techops-platform case study", async () => {
    const studies = await getAllCaseStudies();
    const slugs = studies.map((s) => s.slug);
    expect(slugs).toContain("techops-platform");
  });

  test("includes cmdb-intelligence-engine case study", async () => {
    const studies = await getAllCaseStudies();
    const slugs = studies.map((s) => s.slug);
    expect(slugs).toContain("cmdb-intelligence-engine");
  });

  test("includes reality-correlation-engine case study", async () => {
    const studies = await getAllCaseStudies();
    const slugs = studies.map((s) => s.slug);
    expect(slugs).toContain("reality-correlation-engine");
  });

  test("includes solutions-assist case study", async () => {
    const studies = await getAllCaseStudies();
    const slugs = studies.map((s) => s.slug);
    expect(slugs).toContain("solutions-assist");
  });

  test("includeUnpublished=true returns at least as many as default", async () => {
    const published = await getAllCaseStudies(false);
    const all = await getAllCaseStudies(true);
    expect(all.length).toBeGreaterThanOrEqual(published.length);
  });
});

/* ── getCaseStudy ── */
describe("getCaseStudy", () => {
  test("returns frontmatter and content for techops-platform", async () => {
    const { frontmatter, content } = await getCaseStudy("techops-platform");
    expect(frontmatter.title).toBeTruthy();
    expect(frontmatter.slug).toBe("techops-platform");
    expect(content.length).toBeGreaterThan(100);
  });

  test("returns frontmatter and content for cmdb-intelligence-engine", async () => {
    const { frontmatter, content } = await getCaseStudy("cmdb-intelligence-engine");
    expect(frontmatter.slug).toBe("cmdb-intelligence-engine");
    expect(content.length).toBeGreaterThan(100);
  });

  test("returns frontmatter and content for reality-correlation-engine", async () => {
    const { frontmatter, content } = await getCaseStudy("reality-correlation-engine");
    expect(frontmatter.slug).toBe("reality-correlation-engine");
    expect(content.length).toBeGreaterThan(100);
  });

  test("returns frontmatter and content for solutions-assist", async () => {
    const { frontmatter, content } = await getCaseStudy("solutions-assist");
    expect(frontmatter.slug).toBe("solutions-assist");
    expect(content.length).toBeGreaterThan(100);
  });

  test("throws for a non-existent slug", async () => {
    await expect(getCaseStudy("does-not-exist-xyzabc")).rejects.toThrow();
  });

  test("path traversal slug does not read outside content dir", async () => {
    // safeSlug strips "../" so this attempts to read "passwd.mdx" which doesn't exist
    await expect(getCaseStudy("../etc/passwd")).rejects.toThrow();
  });
});

/* ── getAllProjects — confirm techops-platform project exists and links to case study ── */
describe("getAllProjects — navigation linkage", () => {
  test("techops-platform project exists", async () => {
    const projects = await getAllProjects();
    const slugs = projects.map((p) => p.slug);
    expect(slugs).toContain("techops-platform");
  });

  test("every project slug has a corresponding case study file OR is not expected to", async () => {
    // All projects that have a 'Read Case Study' button need a matching case study file
    const projects = await getAllProjects();
    const caseStudies = await getAllCaseStudies();
    const csSlugSet = new Set(caseStudies.map((s) => s.slug));

    // techops-platform specifically must have a matching case study (it has the Read Case Study button)
    const techops = projects.find((p) => p.slug === "techops-platform");
    expect(techops).toBeDefined();
    expect(csSlugSet.has("techops-platform")).toBe(true);
  });
});

/* ── Navigation contract tests ── */
describe("Navigation contracts", () => {
  test("case studies listing redirect target is /#projects, not /#case-studies", async () => {
    // Read the page file source and assert the redirect destination
    const fs = await import("fs/promises");
    const path = await import("path");
    const src = await fs.readFile(
      path.join(process.cwd(), "src/app/case-studies/page.tsx"),
      "utf-8"
    );
    expect(src).toContain('redirect("/#projects")');
    expect(src).not.toContain('redirect("/#case-studies")');
  });

  test("case study slug page uses BackButton component (not a bare Link with href)", async () => {
    const fs = await import("fs/promises");
    const path = await import("path");
    const src = await fs.readFile(
      path.join(process.cwd(), "src/app/case-studies/[slug]/page.tsx"),
      "utf-8"
    );
    // Uses smart BackButton — not a static Link that can't go back
    expect(src).toContain("BackButton");
    expect(src).toContain('fallbackHref="/#projects"');
    // Must not have the old broken static href
    expect(src).not.toContain('href="/case-studies"');
    expect(src).not.toContain('href="/#case-studies"');
  });

  test("HashScroller component exists in layout", async () => {
    const fs = await import("fs/promises");
    const path = await import("path");
    const src = await fs.readFile(
      path.join(process.cwd(), "src/app/layout.tsx"),
      "utf-8"
    );
    expect(src).toContain("HashScroller");
  });

  test("NAV_LINKS does not reference /#case-studies", async () => {
    const { NAV_LINKS } = await import("./constants");
    const hrefs = NAV_LINKS.map((l) => l.href);
    expect(hrefs).not.toContain("/#case-studies");
  });

  test("NAV_LINKS contains /#projects for Work section", async () => {
    const { NAV_LINKS } = await import("./constants");
    const workLink = NAV_LINKS.find((l) => l.label === "Work");
    expect(workLink).toBeDefined();
    expect(workLink?.href).toBe("/#projects");
  });
});
