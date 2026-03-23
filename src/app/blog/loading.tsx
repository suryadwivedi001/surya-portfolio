import { Container } from "@/components/layout/Container";

export default function BlogLoading() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        {/* Heading skeleton */}
        <div className="text-center mb-10">
          <div className="h-8 w-32 bg-card rounded-lg mx-auto mb-3 animate-pulse" />
          <div className="h-4 w-64 bg-card rounded mx-auto animate-pulse" />
        </div>

        {/* Tag filter skeleton */}
        <div className="flex flex-wrap gap-2 mb-8">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-6 w-16 bg-card rounded-full animate-pulse" />
          ))}
        </div>

        {/* Post card skeletons */}
        <div className="grid gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="border border-border rounded-lg p-6 animate-pulse">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-3 w-20 bg-card rounded" />
                <div className="h-3 w-16 bg-card rounded" />
              </div>
              <div className="h-5 w-3/4 bg-card rounded mb-2" />
              <div className="h-4 w-full bg-card rounded mb-1" />
              <div className="h-4 w-2/3 bg-card rounded mb-3" />
              <div className="flex gap-1.5">
                <div className="h-5 w-12 bg-card rounded-full" />
                <div className="h-5 w-14 bg-card rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
