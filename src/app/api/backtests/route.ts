import { NextResponse } from "next/server";
import { mockBacktestResults } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({
    success: true,
    data: mockBacktestResults,
    total: mockBacktestResults.length,
  });
}
