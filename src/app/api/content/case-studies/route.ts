import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getAllCaseStudies, writeContentFile } from "@/lib/content";
import { slugify } from "@/lib/utils";

/** GET /api/content/case-studies — List all case studies */
export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const studies = await getAllCaseStudies(true);
  return NextResponse.json(studies);
}

/** POST /api/content/case-studies — Create a new case study */
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { title, content, ...rest } = body;

  if (!title) return NextResponse.json({ error: "Title is required" }, { status: 400 });

  const slug = slugify(title);
  const frontmatter = {
    title,
    slug,
    date: new Date().toISOString().split("T")[0],
    ...rest,
  };

  await writeContentFile("case-studies", slug, frontmatter, content || "");
  return NextResponse.json({ slug }, { status: 201 });
}
