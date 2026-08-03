"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ClipboardList, Gauge, TrendingUp, ArrowRight } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { WeatherCard } from "@/components/weather/WeatherCard";
import { StatCard } from "@/components/dashboard/StatCard";
import { IncidentChart } from "@/components/dashboard/IncidentChart";
import { ReportCard } from "@/components/report/ReportCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/features/auth/AuthContext";
import { weatherService } from "@/services/mock/weatherService";
import { reportService } from "@/services/mock/reportService";
import { FloodReport, WeatherNow } from "@/types";

export default function DashboardPage() {
  const { user } = useAuth();
  const [weather, setWeather] = useState<WeatherNow | null>(null);
  const [reports, setReports] = useState<FloodReport[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([weatherService.getCurrent(), reportService.list({ page: 1, pageSize: 4 })]).then(
      ([w, r]) => {
        setWeather(w);
        setReports(r.items);
        setTotal(r.total);
        setLoading(false);
      }
    );
  }, []);

  const activeCount = reports.filter((r) => r.status !== "resolved").length;

  return (
    <ProtectedRoute>
      <AppShell>
        <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="font-display text-2xl font-semibold text-ink">
                สวัสดี, {user?.name.split(" ")[0]} 👋
              </h1>
              <p className="mt-1 text-sm text-ink/60">นี่คือสรุปสถานการณ์น้ำท่วมและสภาพอากาศล่าสุด</p>
            </div>
            <Link href="/report/new">
              <Button size="lg" variant="clay">
                <AlertTriangle className="h-4 w-4" /> แจ้งปัญหาน้ำท่วม
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {weather ? <WeatherCard weather={weather} /> : <Skeleton className="h-48 w-full lg:col-span-1" />}
            <div className="grid grid-cols-2 gap-4 lg:col-span-2 lg:grid-cols-4">
              <StatCard icon={ClipboardList} label="รายงานทั้งหมด" value={String(total)} tone="primary" />
              <StatCard icon={Gauge} label="กำลังดำเนินการ" value={String(activeCount)} tone="amber" />
              <StatCard icon={TrendingUp} label="แนวโน้มสัปดาห์นี้" value="+18%" trend="เพิ่มขึ้นจากสัปดาห์ก่อน" tone="clay" />
              <StatCard icon={AlertTriangle} label="พื้นที่เสี่ยงสูง" value="2 อำเภอ" tone="amber" />
            </div>
          </div>

          <IncidentChart />

          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-ink">รายงานล่าสุด</h2>
              <Link href="/report/history" className="flex items-center gap-1 text-sm text-primary-600 hover:underline">
                ดูทั้งหมด <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-28 w-full" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {reports.map((r) => (
                  <ReportCard key={r.id} report={r} />
                ))}
              </div>
            )}
          </div>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
