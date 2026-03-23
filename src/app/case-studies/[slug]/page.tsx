import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { BackButton } from "@/components/ui/BackButton";
import { getAllCaseStudies, getCaseStudy } from "@/lib/content";
import { renderMDX } from "@/lib/mdx";

/** Generate static paths for all published case studies */
export async function generateStaticParams() {
  const studies = await getAllCaseStudies();
  return studies.map((s) => ({ slug: s.slug }));
}

/** Dynamic metadata for SEO */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { frontmatter } = await getCaseStudy(slug);
    return {
      title: frontmatter.title as string,
      description: frontmatter.description as string,
      openGraph: {
        title: frontmatter.title as string,
        description: frontmatter.description as string,
        type: "article",
      },
    };
  } catch {
    return { title: "Case Study Not Found" };
  }
}

/** Individual case study page */
export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let frontmatter: Record<string, unknown>;
  let rawContent: string = "";

  try {
    const result = await getCaseStudy(slug);
    frontmatter = result.frontmatter;
    rawContent = result.content;
  } catch {
    notFound();
  }

  const { content } = await renderMDX(rawContent);

  return (
    <section className="py-16 md:py-24">
      <Container className="max-w-3xl">
        {/* Back button — uses router.back() to preserve scroll position,
            falls back to /#projects for direct/shared links */}
        <BackButton fallbackHref="/#projects" label="Back to Projects" />

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            {frontmatter!.title as string}
          </h1>
          <div className="flex items-center gap-3 mt-3 text-sm text-muted">
            <span>{frontmatter!.role as string}</span>
            <span>&middot;</span>
            <span>{frontmatter!.duration as string}</span>
            {typeof frontmatter!.impact === "string" && frontmatter!.impact && (
              <>
                <span>&middot;</span>
                <span className="text-accent font-medium">{frontmatter!.impact}</span>
              </>
            )}
          </div>
          <p className="text-secondary mt-3 leading-relaxed">
            {frontmatter!.description as string}
          </p>
          {(frontmatter!.tags as string[])?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {(frontmatter!.tags as string[]).map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          )}
        </header>

        {/* Content */}
        <article className="prose prose-gray max-w-none">{content}</article>
      </Container>
    </section>
  );
}
