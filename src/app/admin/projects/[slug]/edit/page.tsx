"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ContentEditor } from "@/components/admin/ContentEditor";

const PROJECT_FIELDS = [
  { name: "title", label: "Title", type: "text" as const, required: true },
  { name: "description", label: "Description", type: "textarea" as const },
  { name: "tags", label: "Tags", type: "tags" as const },
  { name: "liveUrl", label: "Live URL", type: "text" as const },
  { name: "githubUrl", label: "GitHub URL", type: "text" as const },
  { name: "order", label: "Order", type: "text" as const },
];

/** Admin — Edit existing project */
export default function EditProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/content/projects/${slug}`)
      .then((res) => res.json())
      .then((json) => {
        const { content: body, ...frontmatter } = json;
        setData(frontmatter);
        setContent(body || "");
        setLoading(false);
      });
  }, [slug]);

  if (loading) return <p className="text-muted">Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground mb-6">Edit Project</h1>
      <ContentEditor
        apiPath="/api/content/projects"
        redirectPath="/admin/projects"
        fields={PROJECT_FIELDS}
        initialData={data || {}}
        initialContent={content}
        editSlug={slug}
      />
    </div>
  );
}
