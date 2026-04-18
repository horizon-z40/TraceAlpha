import { NextResponse } from "next/server";
import { getDataSourceStatus } from "@/lib/akshare-client";

export async function GET() {
  try {
    const sources = await getDataSourceStatus();
    return NextResponse.json({ success: true, data: sources });
  } catch (err) {
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
