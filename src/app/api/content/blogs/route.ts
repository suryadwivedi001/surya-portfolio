import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getAllBlogPosts, writeContentFile } from "@/lib/content";
import { slugify, calculateReadingTime } from "@/lib/utils";

/** GET /api/content/blogs — List all blog posts (including unpublished) */
export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const posts = await getAllBlogPosts(true);
  return NextResponse.json(posts);
}

/** POST /api/content/blogs — Create a new blog post */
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
    readingTime: calculateReadingTime(content || ""),
    ...rest,
  };

  await writeContentFile("blogs", slug, frontmatter, content || "");
  return NextResponse.json({ slug }, { status: 201 });
}
