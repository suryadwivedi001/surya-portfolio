import { cn } from "@/lib/utils";

/** Centered max-width container with horizontal padding */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("max-w-4xl mx-auto px-4 md:px-6", className)}>
      {children}
    </div>
  );
}
