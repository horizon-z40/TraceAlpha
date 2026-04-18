import { NextRequest, NextResponse } from "next/server";
import { templateStrategies } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({
    success: true,
    data: templateStrategies,
    total: templateStrategies.length,
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  // In a real app, save to database
  const newStrategy = {
    id: `strat_${Date.now()}`,
    userId: "demo_user",
    ...body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: [],
    isTemplate: false,
  };
  return NextResponse.json({ success: true, data: newStrategy }, { status: 201 });
}
