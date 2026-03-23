import { Container } from "@/components/layout/Container";

export default function BlogPostLoading() {
  return (
    <section className="py-16 md:py-24">
      <Container className="max-w-3xl">
        {/* Back link skeleton */}
        <div className="h-4 w-24 bg-card rounded mb-8 animate-pulse" />

        {/* Header skeleton */}
        <div className="mb-8">
          <div className="h-9 w-4/5 bg-card rounded-lg mb-3 animate-pulse" />
          <div className="flex items-center gap-3 mt-3">
            <div className="h-4 w-24 bg-card rounded animate-pulse" />
            <div className="h-4 w-20 bg-card rounded animate-pulse" />
          </div>
          <div className="flex gap-1.5 mt-3">
            <div className="h-5 w-14 bg-card rounded-full animate-pulse" />
            <div className="h-5 w-16 bg-card rounded-full animate-pulse" />
          </div>
        </div>

        {/* Content skeleton */}
        <div className="space-y-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-4 w-full bg-card rounded animate-pulse" />
              <div className="h-4 w-5/6 bg-card rounded animate-pulse" />
              {i % 3 === 0 && <div className="h-4 w-2/3 bg-card rounded animate-pulse" />}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
