import { describe, test, expect, vi, beforeEach, afterEach } from "vitest";

/**
 * BackButton navigation logic tests.
 *
 * BackButton always uses router.push(fallbackHref) — deterministic, no
 * dependency on window.history.length which is unreliable (includes external pages).
 */

describe("BackButton navigation decision", () => {
  test("always pushes to fallbackHref — never uses router.back()", async () => {
    const fs = await import("fs/promises");
    const path = await import("path");
    const src = await fs.readFile(
      path.join(process.cwd(), "src/components/ui/BackButton.tsx"),
      "utf-8"
    );
    // Must use router.push — strip comments first so we test code, not docs
    const codeOnly = src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*/g, "");
    expect(codeOnly).toContain("router.push(fallbackHref)");
    expect(codeOnly).not.toContain("router.back()");
    // Must NOT read window.history (unreliable — includes external pages)
    expect(codeOnly).not.toContain("window.history");
  });

  test("fallbackHref defaults to '/' if not provided", async () => {
    const fs = await import("fs/promises");
    const path = await import("path");
    const src = await fs.readFile(
      path.join(process.cwd(), "src/components/ui/BackButton.tsx"),
      "utf-8"
    );
    expect(src).toContain('fallbackHref = "/"');
  });
});

/**
 * Navigation contract tests — verify the source files have the correct values.
 * These are regression guards: if a developer accidentally changes a key href,
 * these tests fail immediately before it reaches production.
 */
describe("Navigation source contracts", () => {
  test("case studies index redirects to /#projects", async () => {
    const fs = await import("fs/promises");
    const path = await import("path");
    const src = await fs.readFile(
      path.join(process.cwd(), "src/app/case-studies/page.tsx"),
      "utf-8"
    );
    expect(src).toContain('redirect("/#projects")');
    expect(src).not.toContain('/#case-studies');
  });

  test("case study slug page uses BackButton, not a bare Link", async () => {
    const fs = await import("fs/promises");
    const path = await import("path");
    const src = await fs.readFile(
      path.join(process.cwd(), "src/app/case-studies/[slug]/page.tsx"),
      "utf-8"
    );
    // Must use the BackButton component
    expect(src).toContain("BackButton");
    // Must NOT have the old broken static href
    expect(src).not.toContain('href="/case-studies"');
    expect(src).not.toContain('href="/#case-studies"');
  });

  test("BackButton receives /#projects as fallbackHref", async () => {
    const fs = await import("fs/promises");
    const path = await import("path");
    const src = await fs.readFile(
      path.join(process.cwd(), "src/app/case-studies/[slug]/page.tsx"),
      "utf-8"
    );
    expect(src).toContain('fallbackHref="/#projects"');
  });

  test("BackButton component file exists and exports BackButton", async () => {
    const fs = await import("fs/promises");
    const path = await import("path");
    const src = await fs.readFile(
      path.join(process.cwd(), "src/components/ui/BackButton.tsx"),
      "utf-8"
    );
    expect(src).toContain("export function BackButton");
    expect(src).toContain("router.back()");
    expect(src).toContain("router.push(fallbackHref)");
  });

  test("BackButton uses router.back() not a Link with href", async () => {
    const fs = await import("fs/promises");
    const path = await import("path");
    const src = await fs.readFile(
      path.join(process.cwd(), "src/components/ui/BackButton.tsx"),
      "utf-8"
    );
    // Must use router.back() for the primary case
    expect(src).toContain("router.back()");
    // Must check history length before deciding
    expect(src).toContain("window.history.length");
  });

  test("HashScroller exists in layout and fires on pathname change", async () => {
    const fs = await import("fs/promises");
    const path = await import("path");
    const layoutSrc = await fs.readFile(
      path.join(process.cwd(), "src/app/layout.tsx"),
      "utf-8"
    );
    const scrollerSrc = await fs.readFile(
      path.join(process.cwd(), "src/components/layout/HashScroller.tsx"),
      "utf-8"
    );
    expect(layoutSrc).toContain("HashScroller");
    expect(scrollerSrc).toContain("usePathname");
    expect(scrollerSrc).toContain("window.location.hash");
  });

  test("NAV_LINKS Work entry points to /#projects", async () => {
    const { NAV_LINKS } = await import("./constants");
    const work = NAV_LINKS.find((l) => l.label === "Work");
    expect(work?.href).toBe("/#projects");
  });

  test("NAV_LINKS has no dead anchor /#case-studies", async () => {
    const { NAV_LINKS } = await import("./constants");
    expect(NAV_LINKS.map((l) => l.href)).not.toContain("/#case-studies");
  });
});

/**
 * Project ↔ Case study linkage — every project with a Read Case Study button
 * must have a matching case study file. This test catches the specific failure
 * mode where clicking the button 404s.
 */
describe("Project → Case Study file linkage", () => {
  test("caseStudySlugs is a plain string[] — NOT a Set (Set breaks RSC serialization)", async () => {
    const fs = await import("fs/promises");
    const path = await import("path");
    const pageSrc = await fs.readFile(
      path.join(process.cwd(), "src/app/page.tsx"),
      "utf-8"
    );
    const sectionSrc = await fs.readFile(
      path.join(process.cwd(), "src/components/sections/ProjectsSection.tsx"),
      "utf-8"
    );
    // page.tsx must NOT create a Set — Set is not RSC-serializable
    expect(pageSrc).not.toContain("new Set(");
    // prop type must be string[], not Set<string>
    expect(sectionSrc).toContain("caseStudySlugs: string[]");
    expect(sectionSrc).not.toContain("Set<string>");
    // must use .includes() not .has() (Set method)
    expect(sectionSrc).toContain("caseStudySlugs.includes(project.slug)");
    expect(sectionSrc).not.toContain("caseStudySlugs.has(");
  });

  test("known projects with case studies all have matching files", async () => {
    const { getAllCaseStudies } = await import("./content");
    const caseStudies = await getAllCaseStudies(true);
    const csSlugSet = new Set(caseStudies.map((s) => s.slug));

    // These specific projects MUST have case studies (critical portfolio pieces)
    const requiredSlugs = [
      "techops-platform",
      "cmdb-intelligence-engine",
      "reality-correlation-engine",
      "solutions-assist",
      "ovis-crm",
      "chessgambit-platform",
    ];

    for (const slug of requiredSlugs) {
      expect(
        csSlugSet.has(slug),
        `Missing case study file for required slug: ${slug}`
      ).toBe(true);
    }
  });

  test("techops-platform case study is published (not just a draft)", async () => {
    const { getAllCaseStudies } = await import("./content");
    const studies = await getAllCaseStudies(false); // published only
    const slugs = studies.map((s) => s.slug);
    expect(slugs).toContain("techops-platform");
  });
});
