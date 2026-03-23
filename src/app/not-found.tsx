import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ArrowLeft, Home } from "lucide-react";

/** Custom 404 page */
export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center">
      <Container className="text-center">
        <p className="text-sm font-medium tracking-[2px] uppercase text-accent mb-4">
          Page not found
        </p>
        <h1 className="text-6xl font-bold text-foreground mb-3">404</h1>
        <p className="text-muted mt-2 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Here are some places you can go instead:
        </p>
        <div className="flex items-center justify-center gap-3 mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent-hover transition-colors"
          >
            <Home className="w-4 h-4" /> Go Home
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-foreground rounded-lg text-sm font-medium hover:border-accent hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Read the Blog
          </Link>
        </div>
      </Container>
    </section>
  );
}
