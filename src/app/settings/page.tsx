"use client";

import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Database, RefreshCw, CheckCircle, XCircle, AlertCircle } from "lucide-react";

interface DataSourceStatus {
  name: string;
  status: "connected" | "unavailable" | "disabled";
  description: string;
  version?: string;
}

export default function SettingsPage() {
  const [sources, setSources] = useState<DataSourceStatus[]>([
    { name: "Mock Data", status: "connected", description: "内置模拟数据" },
    { name: "AKShare", status: "unavailable", description: "检测中..." },
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkDataSources() {
      try {
        const res = await fetch("/api/datasource");
        const json = await res.json();
        if (json.success && json.data) {
          setSources(json.data);
        }
      } catch (err) {
        console.warn("Failed to check data sources:", err);
      } finally {
        setLoading(false);
      }
    }
    checkDataSources();
  }, []);

  const refreshSources = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/datasource");
      const json = await res.json();
      if (json.success && json.data) {
        setSources(json.data);
      }
    } catch (err) {
      console.warn("Failed to refresh:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <Topbar title="设置" subtitle="账户与平台偏好设置" />
      <div className="p-6 max-w-2xl space-y-5">
        <Card>
          <CardHeader><CardTitle>账户信息</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="用户名" defaultValue="demo_user" />
              <Input label="邮箱" defaultValue="demo@tracealpha.com" type="email" />
            </div>
            <div className="mt-4">
              <Button variant="outline" size="sm">保存更改</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>回测默认设置</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="默认基准"
                defaultValue="000300.SH"
                options={[
                  { value: "000300.SH", label: "沪深300" },
                  { value: "000905.SH", label: "中证500" },
                  { value: "000001.SH", label: "上证综指" },
                ]}
              />
              <Select
                label="默认调仓频率"
                defaultValue="monthly"
                options={[
                  { value: "daily", label: "每日" },
                  { value: "weekly", label: "每周" },
                  { value: "monthly", label: "每月" },
                  { value: "quarterly", label: "每季度" },
                ]}
              />
              <Input label="默认手续费 (BP)" type="number" defaultValue="10" />
              <Input label="默认滑点 (BP)" type="number" defaultValue="5" />
              <Input label="默认初始资金 (元)" type="number" defaultValue="1000000" />
            </div>
            <div className="mt-4">
              <Button variant="outline" size="sm">保存设置</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>数据源配置</CardTitle>
              <Button variant="ghost" size="sm" onClick={refreshSources} disabled={loading}>
                <RefreshCw className={cn("w-3.5 h-3.5", loading && "animate-spin")} />
                刷新状态
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sources.map((src) => (
                <div
                  key={src.name}
                  className={cn(
                    "flex items-center justify-between p-4 rounded-lg border",
                    src.status === "connected"
                      ? "border-green-500/30 bg-green-500/5"
                      : src.status === "unavailable"
                      ? "border-orange-500/30 bg-orange-500/5"
                      : "border-[#1e2a3a] bg-[#0f1117]"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center",
                        src.status === "connected"
                          ? "bg-green-500/20"
                          : src.status === "unavailable"
                          ? "bg-orange-500/20"
                          : "bg-slate-500/20"
                      )}
                    >
                      <Database
                        className={cn(
                          "w-4 h-4",
                          src.status === "connected"
                            ? "text-green-400"
                            : src.status === "unavailable"
                            ? "text-orange-400"
                            : "text-slate-500"
                        )}
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-slate-200">{src.name}</p>
                        {src.version && (
                          <span className="text-xs text-slate-500">v{src.version}</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">{src.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {src.status === "connected" && (
                      <Badge variant="success">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        已连接
                      </Badge>
                    )}
                    {src.status === "unavailable" && (
                      <Badge variant="warning">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        不可用
                      </Badge>
                    )}
                    {src.status === "disabled" && (
                      <Badge variant="outline">
                        <XCircle className="w-3 h-3 mr-1" />
                        未配置
                      </Badge>
                    )}
                  </div>
                </div>
              ))}

              {/* Setup instructions */}
              {sources.some((s) => s.name === "AKShare" && s.status !== "connected") && (
                <div className="rounded-lg border border-blue-500/20 bg-blue-500/5 p-4">
                  <p className="text-xs font-medium text-blue-400 mb-2">启用 AKShare 数据源</p>
                  <ol className="text-xs text-slate-400 space-y-1.5 list-decimal list-inside">
                    <li>安装 Python 依赖: <code className="px-1.5 py-0.5 rounded bg-[#0f1117] text-slate-300">pip install -r backend/requirements.txt</code></li>
                    <li>启动后端服务: <code className="px-1.5 py-0.5 rounded bg-[#0f1117] text-slate-300">cd backend && python main.py</code></li>
                    <li>或设置环境变量: <code className="px-1.5 py-0.5 rounded bg-[#0f1117] text-slate-300">AKSHARE_BACKEND_URL=http://localhost:8000</code></li>
                  </ol>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Risk disclaimer */}
        <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
          <p className="text-[10px] text-slate-500 leading-relaxed">
            ⚠️ 本平台所有回测分析仅供研究验证使用，不构成投资建议。历史回测结果受数据质量、交易成本假设等影响，不代表未来表现。
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
