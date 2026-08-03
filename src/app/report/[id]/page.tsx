"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { MapPin, Waves, Building2, ArrowLeft, Check } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusBadge } from "@/components/report/StatusBadge";
import { AIPanel } from "@/components/ai/AIPanel";
import { useAuth } from "@/features/auth/AuthContext";
import { reportService } from "@/services/mock/reportService";
import { FloodReport, ReportStatus } from "@/types";
import { formatDateTime, tierLabel } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";

const nextStatusMap: Partial<Record<ReportStatus, ReportStatus>> = {
  assigned: "in_progress",
  in_progress: "resolved",
};

export default function ReportDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const { toast } = useToast();
  const [report, setReport] = useState<FloodReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    reportService.getById(params.id).then((r) => {
      setReport(r);
      setLoading(false);
    });
  }, [params.id]);

  const advanceStatus = async () => {
    if (!report) return;
    const next = nextStatusMap[report.status];
    if (!next) return;
    setUpdating(true);
    try {
      const updated = await reportService.updateStatus(report.id, next);
      setReport(updated);
      toast({ title: "อัปเดตสถานะแล้ว", description: `เปลี่ยนเป็น ${next}`, variant: "success" });
    } finally {
      setUpdating(false);
    }
  };

  return (
    <ProtectedRoute>
      <AppShell>
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1 text-sm text-ink/50 hover:text-primary-600"
          >
            <ArrowLeft className="h-4 w-4" /> กลับ
          </button>

          {loading || !report ? (
            <div className="space-y-4">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-sm text-ink/40">{report.code}</p>
                  <h1 className="font-display text-2xl font-semibold text-ink">
                    {report.location.street || "ไม่ระบุถนน"}, {report.location.district}
                  </h1>
                </div>
                <StatusBadge status={report.status} />
              </div>

              <Card>
                <CardContent className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                    <div>
                      <p className="text-sm font-medium text-ink">ตำแหน่ง</p>
                      <p className="text-sm text-ink/60">
                        {report.location.subDistrict}, {report.location.district}
                      </p>
                      {report.location.point && (
                        <p className="mt-0.5 font-mono text-xs text-ink/40">
                          {report.location.point.lat.toFixed(5)}, {report.location.point.lng.toFixed(5)}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Waves className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                    <div>
                      <p className="text-sm font-medium text-ink">ระดับน้ำ</p>
                      <p className="text-sm text-ink/60">
                        {tierLabel(report.waterLevelTier)} — {report.waterLevelCm} ซม.
                      </p>
                    </div>
                  </div>
                  {report.assignedUnit && (
                    <div className="flex items-start gap-2 sm:col-span-2">
                      <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                      <div>
                        <p className="text-sm font-medium text-ink">หน่วยงานที่รับผิดชอบ</p>
                        <p className="text-sm text-ink/60">{report.assignedUnit}</p>
                      </div>
                    </div>
                  )}
                  {report.details && (
                    <div className="sm:col-span-2">
                      <p className="text-sm font-medium text-ink">รายละเอียดเพิ่มเติม</p>
                      <p className="text-sm text-ink/60">{report.details}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>ไทม์ไลน์สถานะ</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <ol className="space-y-5 border-l-2 border-primary-100 pl-5">
                    {report.timeline.map((evt) => (
                      <li key={evt.id} className="relative">
                        <span className="absolute -left-[27px] flex h-4 w-4 items-center justify-center rounded-full bg-primary-500">
                          <Check className="h-2.5 w-2.5 text-white" />
                        </span>
                        <p className="text-sm font-medium text-ink">{evt.label}</p>
                        <p className="text-sm text-ink/60">{evt.description}</p>
                        <p className="mt-0.5 text-xs text-ink/40">{formatDateTime(evt.timestamp)}</p>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>

              <AIPanel
                reportId={report.id}
                context={`ระดับ ${report.waterLevelTier} สูง ${report.waterLevelCm} ซม. ที่ ${report.location.district}`}
              />

              {(user?.role === "officer" || user?.role === "admin") && nextStatusMap[report.status] && (
                <Button onClick={advanceStatus} disabled={updating} className="w-full sm:w-auto">
                  {updating ? "กำลังอัปเดต..." : `อัปเดตสถานะเป็น "${nextStatusMap[report.status]}"`}
                </Button>
              )}
            </>
          )}
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
