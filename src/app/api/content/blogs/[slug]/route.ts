import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getBlogPost, writeContentFile, deleteContentFile } from "@/lib/content";

/** GET /api/content/blogs/[slug] — Get a single blog post */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { slug } = await params;
  try {
    const { frontmatter, content } = await getBlogPost(slug);
    return NextResponse.json({ ...frontmatter, content });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}

/** PUT /api/content/blogs/[slug] — Update a blog post */
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { slug } = await params;
  const body = await req.json();
  const { content, ...frontmatter } = body;
  frontmatter.updated = new Date().toISOString().split("T")[0];

  await writeContentFile("blogs", slug, frontmatter, content || "");
  return NextResponse.json({ success: true });
}

/** DELETE /api/content/blogs/[slug] — Delete a blog post */
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { slug } = await params;
  await deleteContentFile("blogs", slug);
  return NextResponse.json({ success: true });
}
