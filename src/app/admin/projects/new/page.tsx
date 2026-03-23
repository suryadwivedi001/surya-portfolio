"use client";

import { ContentEditor } from "@/components/admin/ContentEditor";

const PROJECT_FIELDS = [
  { name: "title", label: "Title", type: "text" as const, required: true, placeholder: "Project Name" },
  { name: "description", label: "Description", type: "textarea" as const, placeholder: "Brief project description" },
  { name: "tags", label: "Tags", type: "tags" as const, placeholder: "React, TypeScript, AI" },
  { name: "liveUrl", label: "Live URL", type: "text" as const, placeholder: "https://..." },
  { name: "githubUrl", label: "GitHub URL", type: "text" as const, placeholder: "https://github.com/..." },
  { name: "order", label: "Order", type: "text" as const, placeholder: "1" },
];

/** Admin — Create new project */
export default function NewProjectPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground mb-6">New Project</h1>
      <ContentEditor
        apiPath="/api/content/projects"
        redirectPath="/admin/projects"
        fields={PROJECT_FIELDS}
      />
    </div>
  );
}
