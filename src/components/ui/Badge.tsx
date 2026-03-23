import { cn } from "@/lib/utils";

/** Small tag/badge component for skills, categories, tags */
export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block px-2.5 py-0.5 text-xs font-medium rounded-full bg-card text-secondary",
        className
      )}
    >
      {children}
    </span>
  );
}
