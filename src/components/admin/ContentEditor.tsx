"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MarkdownEditor } from "./MarkdownEditor";
import { Toast } from "@/components/ui/Toast";
import { Save, Eye, EyeOff } from "lucide-react";

interface Field {
  name: string;
  label: string;
  type: "text" | "textarea" | "tags";
  placeholder?: string;
  required?: boolean;
}

interface ContentEditorProps {
  /** API endpoint for save/update (e.g., "/api/content/blogs") */
  apiPath: string;
  /** Redirect path after save (e.g., "/admin/blogs") */
  redirectPath: string;
  /** Frontmatter fields to render */
  fields: Field[];
  /** Initial values for edit mode */
  initialData?: Record<string, unknown>;
  /** Initial MDX content body */
  initialContent?: string;
  /** Existing slug for edit mode (omit for create) */
  editSlug?: string;
}

/** Reusable content editor — frontmatter form + markdown body editor */
export function ContentEditor({
  apiPath,
  redirectPath,
  fields,
  initialData = {},
  initialContent = "",
  editSlug,
}: ContentEditorProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<Record<string, unknown>>(initialData);
  const [content, setContent] = useState(initialContent);
  const [published, setPublished] = useState((initialData.published as boolean) ?? false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  function updateField(name: string, value: unknown) {
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  function validate(): boolean {
    const errors: Record<string, string> = {};
    for (const field of fields) {
      if (field.required) {
        const value = formData[field.name];
        if (!value || (typeof value === "string" && !value.trim())) {
          errors[field.name] = `${field.label} is required`;
        }
      }
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setError("");
    setSaving(true);

    const body = {
      ...formData,
      content,
      published,
    };

    try {
      const url = editSlug ? `${apiPath}/${editSlug}` : apiPath;
      const method = editSlug ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save");
      }

      setToast({ message: editSlug ? "Updated successfully" : "Created successfully", type: "success" });

      // Slight delay so user sees the toast before redirect
      setTimeout(() => {
        router.push(redirectPath);
        router.refresh();
      }, 500);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {error && (
        <div role="alert" className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
          {error}
        </div>
      )}

      {/* Frontmatter Fields */}
      <div className="grid sm:grid-cols-2 gap-4">
        {fields.map((field) => (
          <div key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
            <label htmlFor={`field-${field.name}`} className="block text-sm font-medium text-foreground mb-1">
              {field.label}
              {field.required && <span className="text-red-500 ml-0.5">*</span>}
            </label>
            {field.type === "textarea" ? (
              <textarea
                id={`field-${field.name}`}
                value={(formData[field.name] as string) || ""}
                onChange={(e) => updateField(field.name, e.target.value)}
                placeholder={field.placeholder}
                rows={3}
                aria-invalid={!!fieldErrors[field.name]}
                aria-describedby={fieldErrors[field.name] ? `error-${field.name}` : undefined}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent resize-none ${
                  fieldErrors[field.name] ? "border-red-300" : "border-border"
                }`}
              />
            ) : field.type === "tags" ? (
              <input
                id={`field-${field.name}`}
                value={
                  Array.isArray(formData[field.name])
                    ? (formData[field.name] as string[]).join(", ")
                    : (formData[field.name] as string) || ""
                }
                onChange={(e) =>
                  updateField(
                    field.name,
                    e.target.value.split(",").map((t) => t.trim()).filter(Boolean)
                  )
                }
                placeholder={field.placeholder || "Tag1, Tag2, Tag3"}
                className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
              />
            ) : (
              <input
                id={`field-${field.name}`}
                type="text"
                value={(formData[field.name] as string) || ""}
                onChange={(e) => updateField(field.name, e.target.value)}
                placeholder={field.placeholder}
                aria-invalid={!!fieldErrors[field.name]}
                aria-describedby={fieldErrors[field.name] ? `error-${field.name}` : undefined}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent ${
                  fieldErrors[field.name] ? "border-red-300" : "border-border"
                }`}
              />
            )}
            {fieldErrors[field.name] && (
              <p id={`error-${field.name}`} className="text-xs text-red-600 mt-1">
                {fieldErrors[field.name]}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Published Toggle */}
      <button
        type="button"
        onClick={() => setPublished(!published)}
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm border transition-colors ${
          published
            ? "border-green-300 bg-green-50 text-green-700"
            : "border-border bg-card text-secondary"
        }`}
      >
        {published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
        {published ? "Published" : "Draft"}
      </button>

      {/* Markdown Editor */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Content</label>
        <MarkdownEditor value={content} onChange={setContent} />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent-hover transition-colors disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : editSlug ? "Update" : "Create"}
        </button>
        <button
          type="button"
          onClick={() => router.push(redirectPath)}
          className="px-4 py-2 text-sm text-secondary hover:text-foreground transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
