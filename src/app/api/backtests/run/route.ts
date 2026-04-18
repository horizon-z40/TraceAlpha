import { NextRequest, NextResponse } from "next/server";
import { runBacktest } from "@/lib/akshare-client";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = await runBacktest({
      strategyName: body.config?.name || "未命名策略",
      universe: body.config?.universe || "CSI500",
      benchmark: body.config?.benchmark || "000300.SH",
      startDate: body.config?.startDate || "2020-01-01",
      endDate: body.config?.endDate || "2024-12-31",
      rebalanceFreq: body.config?.rebalanceFreq || "monthly",
      holdCount: body.config?.holdCount || 20,
      weightMethod: body.config?.weightMethod || "equal",
      commissionBps: body.config?.commission || 10,
      slippageBps: body.config?.slippage || 5,
      initialCapital: body.config?.initialCapital || 1_000_000,
      filterRules: body.config?.filterGroups?.[0]?.conditions?.map((c: any) => ({
        field: c.field,
        operator: c.operator,
        value: c.value,
      })) || [],
      sortRules: body.config?.sortRules?.map((r: any) => ({
        field: r.field,
        direction: r.direction,
        weight: r.weight,
      })) || [],
    });

    return NextResponse.json({ success: true, data: result }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
