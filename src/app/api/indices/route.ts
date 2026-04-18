import { NextResponse } from "next/server";
import { getMarketIndices } from "@/lib/akshare-client";

export async function GET() {
  try {
    const data = await getMarketIndices();
    return NextResponse.json({ success: true, data });
  } catch (err) {
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
