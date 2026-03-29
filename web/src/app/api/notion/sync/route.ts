import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { fetchNotionNotes } from "@/lib/notion";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const secret = request.headers.get("x-admin-secret");

  if (!process.env.ADMIN_SYNC_SECRET || secret !== process.env.ADMIN_SYNC_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.NOTION_API_KEY || !process.env.NOTION_DATABASE_ID) {
    return NextResponse.json({ error: "Missing NOTION_API_KEY or NOTION_DATABASE_ID" }, { status: 400 });
  }

  try {
    const notes = await fetchNotionNotes(process.env.NOTION_DATABASE_ID, process.env.NOTION_API_KEY);
    const cacheDir = path.join(process.cwd(), "content", "notion-cache");
    await fs.mkdir(cacheDir, { recursive: true });
    await fs.writeFile(path.join(cacheDir, "notes.json"), JSON.stringify(notes, null, 2), "utf8");

    return NextResponse.json({ synced: notes.length, updatedAt: new Date().toISOString() });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
