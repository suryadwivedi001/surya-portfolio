import Link from "next/link";
import { getAllBlogPosts } from "@/lib/content";
import { ContentList } from "@/components/admin/ContentList";
import { Plus } from "lucide-react";

/** Admin — Blog posts management list */
export default async function AdminBlogsPage() {
  const posts = await getAllBlogPosts(true);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Blog Posts</h1>
          <p className="text-sm text-muted mt-1">{posts.length} total posts</p>
        </div>
        <Link
          href="/admin/blogs/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent-hover transition-colors"
        >
          <Plus className="w-4 h-4" /> New Post
        </Link>
      </div>
      <ContentList
        items={posts.map((p) => ({ slug: p.slug, title: p.title, published: p.published, date: p.date }))}
        basePath="/admin/blogs"
        apiPath="/api/content/blogs"
      />
    </div>
  );
}
