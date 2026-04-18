import { NextRequest, NextResponse } from "next/server";
import { mockBacktestResults } from "@/lib/mock-data";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const bt = mockBacktestResults.find((b) => b.id === id);
  if (!bt) {
    return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: bt });
}
