import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BlogCard } from "@/components/blog/BlogCard";
import { Badge } from "@/components/ui/Badge";
import { getAllBlogPosts, getAllBlogTags } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts on AI transformation, product management, and building scalable B2B SaaS products.",
};

/** Blog listing page with all published posts */
export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const params = await searchParams;
  const [allPosts, allTags] = await Promise.all([
    getAllBlogPosts(),
    getAllBlogTags(),
  ]);

  // Filter by tag if provided
  const activeTag = params.tag;
  const posts = activeTag
    ? allPosts.filter((p) => p.tags.includes(activeTag))
    : allPosts;

  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading
          title="Blog"
          subtitle="Thoughts on AI, product management, and technology"
        />

        {/* Tag Filter */}
        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter by tag">
            <Link href="/blog">
              <Badge className={!activeTag ? "bg-accent text-white" : ""}>
                All
              </Badge>
            </Link>
            {allTags.map((tag) => (
              <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`}>
                <Badge className={activeTag === tag ? "bg-accent text-white" : ""}>
                  {tag}
                </Badge>
              </Link>
            ))}
          </div>
        )}

        {/* Posts Grid */}
        {posts.length > 0 ? (
          <div className="grid gap-4">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-muted text-center py-12">No blog posts yet. Check back soon!</p>
        )}
      </Container>
    </section>
  );
}
