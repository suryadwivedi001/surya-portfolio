import { cn } from "@/lib/utils";

/** Reusable card component with subtle border and hover effect */
export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border border-border rounded-lg p-6 hover:border-gray-300 transition-colors",
        className
      )}
    >
      {children}
    </div>
  );
}
