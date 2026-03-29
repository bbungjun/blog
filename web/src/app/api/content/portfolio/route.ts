import { NextResponse } from "next/server";
import { getCollection } from "@/lib/content";

export function GET() {
  return NextResponse.json(getCollection("portfolio"));
}
