"use client";

import { ContentEditor } from "@/components/admin/ContentEditor";

/** Blog post fields for the frontmatter form */
const BLOG_FIELDS = [
  { name: "title", label: "Title", type: "text" as const, required: true, placeholder: "My Blog Post Title" },
  { name: "description", label: "Description", type: "textarea" as const, placeholder: "Brief summary of the post" },
  { name: "tags", label: "Tags", type: "tags" as const, placeholder: "AI, Product Management, SaaS" },
  { name: "category", label: "Category", type: "text" as const, placeholder: "AI Insights" },
];

/** Admin — Create new blog post */
export default function NewBlogPostPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground mb-6">New Blog Post</h1>
      <ContentEditor
        apiPath="/api/content/blogs"
        redirectPath="/admin/blogs"
        fields={BLOG_FIELDS}
      />
    </div>
  );
}
