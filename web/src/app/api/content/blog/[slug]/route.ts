import { NextRequest, NextResponse } from "next/server";
import { buildContentPayload, deleteContentItem, findBySlug, upsertContentItem } from "@/lib/content";

export const runtime = "nodejs";

export function GET(_: NextRequest, { params }: { params: { slug: string } }) {
  const item = findBySlug("blog", params.slug);

  if (!item) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(buildContentPayload(item));
}

export async function PATCH(request: NextRequest, { params }: { params: { slug: string } }) {
  try {
    const body = await request.json();
    const item = await upsertContentItem(
      "blog",
      {
        title: body.title,
        slug: body.slug,
        publishedAt: body.publishedAt,
        summary: body.summary,
        tags: body.tags,
        category: body.category,
        draft: body.draft,
        content: body.content,
        videoUrl: body.videoUrl,
      },
      params.slug
    );

    return NextResponse.json(item ? buildContentPayload(item) : null);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update blog post";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_: NextRequest, { params }: { params: { slug: string } }) {
  const deleted = await deleteContentItem("blog", params.slug);

  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ deleted: true });
}
