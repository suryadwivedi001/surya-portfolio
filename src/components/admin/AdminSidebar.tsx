"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, FileText, Briefcase, FolderOpen, ArrowLeft, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

const ADMIN_NAV = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Blog Posts", href: "/admin/blogs", icon: FileText },
  { label: "Case Studies", href: "/admin/case-studies", icon: Briefcase },
  { label: "Projects", href: "/admin/projects", icon: FolderOpen },
];

/** Admin sidebar navigation */
export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 border-r border-border bg-card min-h-[calc(100vh-3.5rem)] p-4 flex flex-col">
      {/* Nav Links */}
      <nav className="flex-1 space-y-1">
        {ADMIN_NAV.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
                isActive
                  ? "bg-accent/10 text-accent font-medium"
                  : "text-secondary hover:bg-accent-light hover:text-foreground"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="space-y-1 pt-4 border-t border-border">
        <Link
          href="/"
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-secondary hover:bg-accent-light hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Site
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-secondary hover:bg-accent-light hover:text-foreground transition-colors w-full"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>
    </aside>
  );
}
