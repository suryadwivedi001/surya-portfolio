import Link from "next/link";
import { getAllBlogPosts, getAllCaseStudies, getAllProjects } from "@/lib/content";
import { FileText, Briefcase, FolderOpen, Plus } from "lucide-react";

/** Admin dashboard — content overview with quick actions */
export default async function AdminDashboard() {
  const [blogs, caseStudies, projects] = await Promise.all([
    getAllBlogPosts(true),
    getAllCaseStudies(true),
    getAllProjects(true),
  ]);

  const stats = [
    { label: "Blog Posts", count: blogs.length, href: "/admin/blogs", icon: FileText },
    { label: "Case Studies", count: caseStudies.length, href: "/admin/case-studies", icon: Briefcase },
    { label: "Projects", count: projects.length, href: "/admin/projects", icon: FolderOpen },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
      <p className="text-sm text-muted mt-1">Manage your portfolio content</p>

      {/* Stats Cards */}
      <div className="grid sm:grid-cols-3 gap-4 mt-6">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="border border-border rounded-lg p-5 hover:border-accent transition-colors"
          >
            <div className="flex items-center justify-between">
              <stat.icon className="w-5 h-5 text-muted" />
              <span className="text-2xl font-semibold text-foreground">{stat.count}</span>
            </div>
            <p className="text-sm text-secondary mt-2">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/blogs/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent-hover transition-colors"
          >
            <Plus className="w-4 h-4" /> New Blog Post
          </Link>
          <Link
            href="/admin/case-studies/new"
            className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium text-foreground hover:bg-card transition-colors"
          >
            <Plus className="w-4 h-4" /> New Case Study
          </Link>
          <Link
            href="/admin/projects/new"
            className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium text-foreground hover:bg-card transition-colors"
          >
            <Plus className="w-4 h-4" /> New Project
          </Link>
        </div>
      </div>
    </div>
  );
}
