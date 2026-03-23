import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { getAllBlogPosts, getBlogPost } from "@/lib/content";
import { renderMDX } from "@/lib/mdx";
import { formatDate, calculateReadingTime } from "@/lib/utils";
import { ArrowLeft, Clock } from "lucide-react";

/** Generate static paths for all published blog posts */
export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

/** Dynamic metadata for SEO */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { frontmatter } = await getBlogPost(slug);
    return {
      title: frontmatter.title as string,
      description: frontmatter.description as string,
      openGraph: {
        title: frontmatter.title as string,
        description: frontmatter.description as string,
        type: "article",
        publishedTime: frontmatter.date as string,
      },
    };
  } catch {
    return { title: "Post Not Found" };
  }
}

/** Individual blog post page */
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let frontmatter: Record<string, unknown>;
  let rawContent: string;

  try {
    const result = await getBlogPost(slug);
    frontmatter = result.frontmatter;
    rawContent = result.content;
  } catch {
    notFound();
  }

  const { content } = await renderMDX(rawContent);

  return (
    <section className="py-16 md:py-24">
      <Container className="max-w-3xl">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog
        </Link>

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            {frontmatter.title as string}
          </h1>
          <div className="flex items-center gap-3 mt-3 text-sm text-muted">
            <time>{formatDate(frontmatter.date as string)}</time>
            <span>&middot;</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {calculateReadingTime(rawContent)} min read
            </span>
          </div>
          {(frontmatter.tags as string[])?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {(frontmatter.tags as string[]).map((tag) => (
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
