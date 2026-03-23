import { AdminSidebar } from "@/components/admin/AdminSidebar";

/** Admin layout — sidebar + main content area. Protected by middleware. */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <AdminSidebar />
      <div className="flex-1 p-6 md:p-8">{children}</div>
    </div>
  );
}
