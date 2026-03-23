/** Section heading with optional subtitle — used across all home page sections */
export function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10">
      <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted mt-2 text-base">{subtitle}</p>
      )}
    </div>
  );
}
