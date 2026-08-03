"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, MapPin, Waves, Building2 } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { FloodReport } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AIPanel } from "@/components/ai/AIPanel";
import { formatDateTime, tierLabel } from "@/lib/utils";

export function ReportSuccess({ report, onSubmitAnother }: { report: FloodReport; onSubmitAnother: () => void }) {
  const router = useRouter();

  return (
    <div className="mx-auto max-w-2xl animate-fade-up space-y-6">
      <div className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-semibold text-ink">รายงานสำเร็จ!</h1>
        <p className="mt-1 text-sm text-ink/60">
          ระบบได้แจ้ง <span className="font-medium text-ink">{report.assignedUnit}</span> แล้ว สถานะ: กำลังดำเนินการ
        </p>
      </div>

      <Card>
        <CardContent className="space-y-4 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-ink/40">รหัสรายงาน</p>
              <p className="font-mono text-lg font-semibold text-ink">{report.code}</p>
            </div>
            <QRCodeSVG value={report.code} size={64} bgColor="transparent" fgColor="#0F7A5C" />
          </div>

          <div className="grid grid-cols-1 gap-3 border-t border-primary-100 pt-4 sm:grid-cols-2">
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
              <div>
                <p className="text-sm font-medium text-ink">ตำแหน่ง</p>
                <p className="text-sm text-ink/60">
                  {report.location.street || "ไม่ระบุถนน"} {report.location.subDistrict}, {report.location.district}
                </p>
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
            <div className="flex items-start gap-2 sm:col-span-2">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
              <div>
                <p className="text-sm font-medium text-ink">หน่วยงานที่รับผิดชอบ</p>
                <p className="text-sm text-ink/60">{report.assignedUnit}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-primary-100 pt-4 text-xs text-ink/40">
            <span>ส่งเมื่อ {formatDateTime(report.createdAt)}</span>
            <Badge variant="success">คะแนนความเร่งด่วน {report.score}</Badge>
          </div>
        </CardContent>
      </Card>

      <AIPanel reportId={report.id} context={`ระดับ ${report.waterLevelTier} สูง ${report.waterLevelCm} ซม. ที่ ${report.location.district}`} />

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button className="flex-1" onClick={() => router.push(`/report/${report.id}`)}>
          ติดตามสถานะ
        </Button>
        <Button className="flex-1" variant="outline" onClick={onSubmitAnother}>
          ส่งรายงานเพิ่ม
        </Button>
        <Link href="/dashboard" className="flex-1">
          <Button className="w-full" variant="ghost">
            กลับหน้าแรก
          </Button>
        </Link>
      </div>
    </div>
  );
}
