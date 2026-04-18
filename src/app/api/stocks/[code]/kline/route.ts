import { NextRequest, NextResponse } from "next/server";
import { getStockKline } from "@/lib/akshare-client";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  const { searchParams } = new URL(request.url);
  const startDate = searchParams.get("start_date") || "20200101";
  const endDate = searchParams.get("end_date") || "";

  try {
    const data = await getStockKline(code, startDate, endDate);
    return NextResponse.json({ success: true, data });
  } catch (err) {
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
