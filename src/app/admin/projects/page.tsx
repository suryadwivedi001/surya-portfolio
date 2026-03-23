import Link from "next/link";
import { getAllProjects } from "@/lib/content";
import { ContentList } from "@/components/admin/ContentList";
import { Plus } from "lucide-react";

/** Admin — Projects management list */
export default async function AdminProjectsPage() {
  const projects = await getAllProjects(true);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Projects</h1>
          <p className="text-sm text-muted mt-1">{projects.length} total</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent-hover transition-colors"
        >
          <Plus className="w-4 h-4" /> New Project
        </Link>
      </div>
      <ContentList
        items={projects.map((p) => ({ slug: p.slug, title: p.title, published: p.published }))}
        basePath="/admin/projects"
        apiPath="/api/content/projects"
      />
    </div>
  );
}
