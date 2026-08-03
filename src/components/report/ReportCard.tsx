import Link from "next/link";
import { MapPin, Waves, Clock } from "lucide-react";
import { FloodReport } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";
import { relativeTime, tierLabel } from "@/lib/utils";

export function ReportCard({ report }: { report: FloodReport }) {
  return (
    <Link href={`/report/${report.id}`}>
      <Card className="transition-shadow hover:shadow-md">
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-xs text-ink/40">{report.code}</p>
              <p className="mt-0.5 font-semibold text-ink">
                {report.location.street || "ไม่ระบุถนน"}, {report.location.district}
              </p>
            </div>
            <StatusBadge status={report.status} />
          </div>
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-ink/50">
            <span className="flex items-center gap-1">
              <Waves className="h-3.5 w-3.5" /> {tierLabel(report.waterLevelTier)}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> {report.location.subDistrict}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {relativeTime(report.createdAt)}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
