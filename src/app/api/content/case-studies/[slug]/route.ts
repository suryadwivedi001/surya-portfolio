import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getCaseStudy, writeContentFile, deleteContentFile } from "@/lib/content";

/** GET /api/content/case-studies/[slug] */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { slug } = await params;
  try {
    const { frontmatter, content } = await getCaseStudy(slug);
    return NextResponse.json({ ...frontmatter, content });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}

/** PUT /api/content/case-studies/[slug] */
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { slug } = await params;
  const body = await req.json();
  const { content, ...frontmatter } = body;

  await writeContentFile("case-studies", slug, frontmatter, content || "");
  return NextResponse.json({ success: true });
}

/** DELETE /api/content/case-studies/[slug] */
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { slug } = await params;
  await deleteContentFile("case-studies", slug);
  return NextResponse.json({ success: true });
}
