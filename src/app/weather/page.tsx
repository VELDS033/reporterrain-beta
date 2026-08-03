"use client";

import { useEffect, useState } from "react";
import { CalendarClock, MapPinned } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { AppShell } from "@/components/layout/AppShell";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { WeatherCard } from "@/components/weather/WeatherCard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { weatherService } from "@/services/mock/weatherService";
import { bookingService } from "@/services/mock/bookingService";
import { WeatherForecastDay, WeatherNow, FloodRiskPoint, FieldVisitSlot } from "@/types";
import { useToast } from "@/components/ui/toast";

const riskColor: Record<FloodRiskPoint["riskLevel"], "success" | "warning" | "critical" | "default"> = {
  low: "success",
  moderate: "warning",
  high: "critical",
  critical: "critical",
};

const riskLabel: Record<FloodRiskPoint["riskLevel"], string> = {
  low: "ต่ำ",
  moderate: "ปานกลาง",
  high: "สูง",
  critical: "วิกฤต",
};

export default function WeatherPage() {
  const { toast } = useToast();
  const [now, setNow] = useState<WeatherNow | null>(null);
  const [forecast, setForecast] = useState<WeatherForecastDay[]>([]);
  const [risk, setRisk] = useState<FloodRiskPoint[]>([]);
  const [slots, setSlots] = useState<FieldVisitSlot[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      weatherService.getCurrent(),
      weatherService.getForecast(),
      weatherService.getFloodRisk(),
      bookingService.listSlots(),
    ]).then(([n, f, r, s]) => {
      setNow(n);
      setForecast(f);
      setRisk(r);
      setSlots(s.slice(0, 8));
      setLoading(false);
    });
  }, []);

  const chartData = forecast.map((d) => ({
    day: new Date(d.date).toLocaleDateString("th-TH", { weekday: "short" }),
    rain: d.rainChance,
  }));

  const book = async (slotId: string) => {
    try {
      const updated = await bookingService.bookSlot(slotId);
      setSlots((prev) => prev.map((s) => (s.id === slotId ? updated : s)));
      toast({ title: "จองคิวสำเร็จ", variant: "success" });
    } catch (e) {
      toast({ title: "จองไม่สำเร็จ", description: e instanceof Error ? e.message : undefined, variant: "error" });
    }
  };

  return (
    <ProtectedRoute>
      <AppShell>
        <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
          <div>
            <h1 className="font-display text-2xl font-semibold text-ink">สภาพอากาศและความเสี่ยงน้ำท่วม</h1>
            <p className="mt-1 text-sm text-ink/60">ข้อมูลพยากรณ์อากาศและระดับความเสี่ยงรายอำเภอในจังหวัดขอนแก่น</p>
          </div>

          {loading ? (
            <Skeleton className="h-48 w-full" />
          ) : (
            now && <div className="max-w-md">{<WeatherCard weather={now} />}</div>
          )}

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>โอกาสเกิดฝน 7 วันข้างหน้า</CardTitle>
                <CardDescription>เปอร์เซ็นต์โอกาสฝนตกรายวัน</CardDescription>
              </CardHeader>
              <CardContent className="h-64 p-2 pr-5">
                {loading ? (
                  <Skeleton className="h-full w-full" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5efe9" />
                      <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#5b6b64" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 12, fill: "#5b6b64" }} axisLine={false} tickLine={false} unit="%" />
                      <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #cdebe0", fontSize: 12 }} />
                      <Bar dataKey="rain" fill="#0F7A5C" radius={[6, 6, 0, 0]} name="โอกาสฝนตก" />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPinned className="h-4 w-4" /> ความเสี่ยงรายอำเภอ
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 p-6 pt-0">
                {loading
                  ? Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)
                  : risk.map((r) => (
                      <div key={r.district} className="flex items-center justify-between text-sm">
                        <div>
                          <p className="font-medium text-ink">{r.district}</p>
                          <p className="text-xs text-ink/50">{r.activeReports} รายงานที่ยังไม่ปิด</p>
                        </div>
                        <Badge variant={riskColor[r.riskLevel]}>{riskLabel[r.riskLevel]}</Badge>
                      </div>
                    ))}
              </CardContent>
            </Card>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-2">
              <CalendarClock className="h-5 w-5 text-primary-600" />
              <h2 className="font-display text-lg font-semibold text-ink">จองคิวเจ้าหน้าที่ลงพื้นที่</h2>
            </div>
            {loading ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-24 w-full" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {slots.map((s) => {
                  const full = s.booked >= s.capacity;
                  return (
                    <Card key={s.id}>
                      <CardContent className="space-y-2 p-4">
                        <p className="text-sm font-semibold text-ink">
                          {new Date(s.date).toLocaleDateString("th-TH", { day: "2-digit", month: "short" })} · {s.startTime}-{s.endTime}
                        </p>
                        <p className="text-xs text-ink/50">{s.officerName}</p>
                        <p className="text-xs text-ink/50">{s.district}</p>
                        <p className="text-xs text-ink/40">{s.booked}/{s.capacity} จองแล้ว</p>
                        <Button size="sm" className="w-full" disabled={full} onClick={() => book(s.id)}>
                          {full ? "เต็มแล้ว" : "จองคิว"}
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
