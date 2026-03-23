import Link from "next/link";
import { getAllCaseStudies } from "@/lib/content";
import { ContentList } from "@/components/admin/ContentList";
import { Plus } from "lucide-react";

/** Admin — Case studies management list */
export default async function AdminCaseStudiesPage() {
  const studies = await getAllCaseStudies(true);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Case Studies</h1>
          <p className="text-sm text-muted mt-1">{studies.length} total</p>
        </div>
        <Link
          href="/admin/case-studies/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent-hover transition-colors"
        >
          <Plus className="w-4 h-4" /> New Case Study
        </Link>
      </div>
      <ContentList
        items={studies.map((s) => ({ slug: s.slug, title: s.title, published: s.published, date: s.date }))}
        basePath="/admin/case-studies"
        apiPath="/api/content/case-studies"
      />
    </div>
  );
}
