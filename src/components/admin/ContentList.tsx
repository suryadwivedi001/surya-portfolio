"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { Toast } from "@/components/ui/Toast";

interface ContentItem {
  slug: string;
  title: string;
  published: boolean;
  date?: string;
}

interface ContentListProps {
  items: ContentItem[];
  basePath: string;       // e.g., "/admin/blogs"
  apiPath: string;        // e.g., "/api/content/blogs"
}

/** Generic content list table with edit/delete actions */
export function ContentList({ items, basePath, apiPath }: ContentListProps) {
  const router = useRouter();
  const [deleting, setDeleting] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  async function handleDelete(slug: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeleting(slug);

    try {
      const res = await fetch(`${apiPath}/${slug}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Failed to delete (${res.status})`);
      }
      setToast({ message: `"${title}" deleted successfully`, type: "success" });
      router.refresh();
    } catch (err) {
      setToast({ message: (err as Error).message, type: "error" });
    } finally {
      setDeleting(null);
    }
  }

  if (items.length === 0) {
    return <p className="text-muted text-sm py-8 text-center">No content yet.</p>;
  }

  return (
    <>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <div className="border border-border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-card">
            <tr>
              <th className="text-left px-4 py-2.5 font-medium text-secondary">Title</th>
              <th className="text-left px-4 py-2.5 font-medium text-secondary hidden sm:table-cell">Status</th>
              <th className="text-right px-4 py-2.5 font-medium text-secondary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.slug} className="border-t border-border">
                <td className="px-4 py-3 text-foreground">{item.title}</td>
                <td className="px-4 py-3 hidden sm:table-cell">
                  <span
                    className={`inline-block px-2 py-0.5 text-xs rounded-full ${
                      item.published
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`${basePath}/${item.slug}/edit`}
                      className="p-1.5 text-secondary hover:text-accent transition-colors"
                      aria-label={`Edit ${item.title}`}
                    >
                      <Pencil className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(item.slug, item.title)}
                      disabled={deleting === item.slug}
                      className="p-1.5 text-secondary hover:text-red-600 transition-colors disabled:opacity-50"
                      aria-label={`Delete ${item.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
