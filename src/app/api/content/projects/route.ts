import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getAllProjects, writeContentFile } from "@/lib/content";
import { slugify } from "@/lib/utils";

/** GET /api/content/projects — List all projects */
export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const projects = await getAllProjects(true);
  return NextResponse.json(projects);
}

/** POST /api/content/projects — Create a new project */
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { title, content, ...rest } = body;

  if (!title) return NextResponse.json({ error: "Title is required" }, { status: 400 });

  const slug = slugify(title);
  const frontmatter = { title, slug, ...rest };

  await writeContentFile("projects", slug, frontmatter, content || "");
  return NextResponse.json({ slug }, { status: 201 });
}
