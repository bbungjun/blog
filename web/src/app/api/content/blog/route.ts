import { NextRequest, NextResponse } from "next/server";
import { buildContentPayload, getAllCollectionItems, upsertContentItem } from "@/lib/content";

export const runtime = "nodejs";

export function GET() {
  return NextResponse.json(getAllCollectionItems("blog"));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const item = await upsertContentItem("blog", {
      title: body.title,
      slug: body.slug,
      publishedAt: body.publishedAt,
      summary: body.summary,
      tags: body.tags,
      category: body.category,
      draft: body.draft,
      content: body.content,
      videoUrl: body.videoUrl,
    });

    return NextResponse.json(item ? buildContentPayload(item) : null, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create blog post";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
