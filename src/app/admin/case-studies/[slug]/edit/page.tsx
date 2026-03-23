"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ContentEditor } from "@/components/admin/ContentEditor";

const CASE_STUDY_FIELDS = [
  { name: "title", label: "Title", type: "text" as const, required: true },
  { name: "description", label: "Description", type: "textarea" as const },
  { name: "client", label: "Client", type: "text" as const },
  { name: "role", label: "Role", type: "text" as const },
  { name: "duration", label: "Duration", type: "text" as const },
  { name: "impact", label: "Impact", type: "text" as const },
  { name: "tags", label: "Tags", type: "tags" as const },
  { name: "order", label: "Order", type: "text" as const },
];

/** Admin — Edit existing case study */
export default function EditCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/content/case-studies/${slug}`)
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
      <h1 className="text-2xl font-semibold text-foreground mb-6">Edit Case Study</h1>
      <ContentEditor
        apiPath="/api/content/case-studies"
        redirectPath="/admin/case-studies"
        fields={CASE_STUDY_FIELDS}
        initialData={data || {}}
        initialContent={content}
        editSlug={slug}
      />
    </div>
  );
}
