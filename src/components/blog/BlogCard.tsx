import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import type { BlogFrontmatter } from "@/lib/types";
import { Clock } from "lucide-react";

/** Blog post preview card for listing pages */
export function BlogCard({ post }: { post: BlogFrontmatter }) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <Card className="hover:shadow-sm transition-shadow">
        <div className="flex items-center gap-2 text-xs text-muted mb-2">
          <time>{formatDate(post.date)}</time>
          {post.readingTime && (
            <>
              <span>&middot;</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3" /> {post.readingTime} min read
              </span>
            </>
          )}
        </div>
        <h3 className="text-lg font-medium text-foreground">{post.title}</h3>
        <p className="text-sm text-muted mt-1 leading-relaxed line-clamp-2">
          {post.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {post.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} className="text-[11px]">{tag}</Badge>
          ))}
        </div>
      </Card>
    </Link>
  );
}
