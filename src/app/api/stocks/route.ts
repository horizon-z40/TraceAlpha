import { NextRequest, NextResponse } from "next/server";
import { getStockSnapshot } from "@/lib/akshare-client";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get("limit") || "200");
  const universe = searchParams.get("universe") || "CSI500";

  try {
    const data = await getStockSnapshot(universe, limit);
    return NextResponse.json({
      success: true,
      source: data.length > 0 ? "akshare" : "mock",
      data,
      total: data.length,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
