import type { MDXComponents as MDXComponentsType } from "mdx/types";

/** Custom component mappings for MDX content rendering */
export const mdxComponents: MDXComponentsType = {
  h1: (props) => (
    <h1 className="text-3xl font-bold mt-8 mb-4 text-foreground" {...props} />
  ),
  h2: (props) => (
    <h2 className="text-2xl font-semibold mt-6 mb-3 text-foreground" {...props} />
  ),
  h3: (props) => (
    <h3 className="text-xl font-medium mt-4 mb-2 text-foreground" {...props} />
  ),
  p: (props) => (
    <p className="text-secondary leading-relaxed mb-4" {...props} />
  ),
  a: (props) => {
    const isExternal = props.href?.startsWith("http");
    return (
      <a
        className="text-accent hover:underline"
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        {...props}
      />
    );
  },
  ul: (props) => (
    <ul className="list-disc pl-6 mb-4 space-y-1 text-secondary" {...props} />
  ),
  ol: (props) => (
    <ol className="list-decimal pl-6 mb-4 space-y-1 text-secondary" {...props} />
  ),
  blockquote: (props) => (
    <blockquote className="border-l-4 border-accent/30 pl-4 italic text-muted my-4" {...props} />
  ),
  code: (props) => (
    <code className="bg-card text-sm px-1.5 py-0.5 rounded font-mono" {...props} />
  ),
  pre: (props) => (
    <pre className="bg-card border border-border rounded-lg p-4 overflow-x-auto my-4 text-sm" {...props} />
  ),
  hr: () => <hr className="border-border my-8" />,
  table: (props) => (
    <div className="overflow-x-auto my-4">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th className="border border-border bg-card px-4 py-2 text-left font-medium" {...props} />
  ),
  td: (props) => (
    <td className="border border-border px-4 py-2" {...props} />
  ),
};
