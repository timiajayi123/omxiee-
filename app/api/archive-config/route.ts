import { NextResponse } from "next/server";
import { getArchiveConfig } from "@/lib/archiveConfig";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getArchiveConfig(), { headers: { "Cache-Control": "no-store" } });
}
