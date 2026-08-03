"use client";

import { useEffect, useState } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { ReportCard } from "@/components/report/ReportCard";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { reportService } from "@/services/mock/reportService";
import { FloodReport } from "@/types";
import { useDebounce } from "@/hooks/useDebounce";

const PAGE_SIZE = 6;

export default function ReportHistoryPage() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 350);
  const [status, setStatus] = useState("");
  const [tier, setTier] = useState("");
  const [sortBy, setSortBy] = useState<"createdAt" | "score" | "waterLevelCm">("createdAt");
  const [page, setPage] = useState(1);
  const [reports, setReports] = useState<FloodReport[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    reportService
      .list({
        query: debouncedQuery || undefined,
        status: status || undefined,
        tier: tier || undefined,
        sortBy,
        sortDir: "desc",
        page,
        pageSize: PAGE_SIZE,
      })
      .then((res) => {
        setReports(res.items);
        setTotal(res.total);
        setLoading(false);
      });
  }, [debouncedQuery, status, tier, sortBy, page]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <ProtectedRoute>
      <AppShell>
        <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
          <div>
            <h1 className="font-display text-2xl font-semibold text-ink">ประวัติรายงาน</h1>
            <p className="mt-1 text-sm text-ink/60">ค้นหา กรอง และติดตามรายงานน้ำท่วมทั้งหมด</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/30" />
              <Input
                placeholder="ค้นหารหัสรายงาน ถนน หรืออำเภอ..."
                className="pl-9"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <Select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="sm:w-44"
            >
              <option value="">ทุกสถานะ</option>
              <option value="submitted">ส่งรายงานแล้ว</option>
              <option value="validating">กำลังตรวจสอบ</option>
              <option value="assigned">มอบหมายแล้ว</option>
              <option value="in_progress">กำลังดำเนินการ</option>
              <option value="resolved">แก้ไขแล้ว</option>
            </Select>
            <Select
              value={tier}
              onChange={(e) => {
                setTier(e.target.value);
                setPage(1);
              }}
              className="sm:w-40"
            >
              <option value="">ทุกระดับ</option>
              <option value="A">ระดับ A</option>
              <option value="B">ระดับ B</option>
              <option value="C">ระดับ C</option>
            </Select>
            <Select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)} className="sm:w-48">
              <option value="createdAt">เรียงตามวันที่ล่าสุด</option>
              <option value="score">เรียงตามความเร่งด่วน</option>
              <option value="waterLevelCm">เรียงตามความสูงของน้ำ</option>
            </Select>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-28 w-full" />
              ))}
            </div>
          ) : reports.length === 0 ? (
            <div className="rounded-xl border border-dashed border-primary-200 p-12 text-center text-ink/50">
              ไม่พบรายงานที่ตรงกับเงื่อนไข
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {reports.map((r) => (
                <ReportCard key={r.id} report={r} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-2">
              <Button variant="outline" size="icon" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm text-ink/60">
                หน้า {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="icon"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
