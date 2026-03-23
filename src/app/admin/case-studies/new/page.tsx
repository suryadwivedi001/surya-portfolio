"use client";

import { ContentEditor } from "@/components/admin/ContentEditor";

const CASE_STUDY_FIELDS = [
  { name: "title", label: "Title", type: "text" as const, required: true, placeholder: "Case Study Title" },
  { name: "description", label: "Description", type: "textarea" as const, placeholder: "Brief overview of the case study" },
  { name: "client", label: "Client", type: "text" as const, placeholder: "Client or Company" },
  { name: "role", label: "Role", type: "text" as const, placeholder: "Product Manager" },
  { name: "duration", label: "Duration", type: "text" as const, placeholder: "6 months" },
  { name: "impact", label: "Impact", type: "text" as const, placeholder: "+30% Revenue" },
  { name: "tags", label: "Tags", type: "tags" as const, placeholder: "Fintech, AI, SaaS" },
  { name: "order", label: "Order", type: "text" as const, placeholder: "1" },
];

/** Admin — Create new case study */
export default function NewCaseStudyPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground mb-6">New Case Study</h1>
      <ContentEditor
        apiPath="/api/content/case-studies"
        redirectPath="/admin/case-studies"
        fields={CASE_STUDY_FIELDS}
      />
    </div>
  );
}
