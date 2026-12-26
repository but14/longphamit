import { NextRequest, NextResponse } from "next/server";
import { getAllPosts, getPostBySlug } from "@/sanity/queries";

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");
  try {
    const data = slug ? await getPostBySlug(slug) : await getAllPosts();
    return NextResponse.json(data, {
      headers: { "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=120" },
    });
  } catch {
    return NextResponse.json({ error: "Could not load posts" }, { status: 502 });
  }
}
