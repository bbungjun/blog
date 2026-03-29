import { NextResponse } from "next/server";
import { getMergedNotes } from "@/lib/content";

export function GET() {
  return NextResponse.json(getMergedNotes());
}
