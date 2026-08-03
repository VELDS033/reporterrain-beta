import { IReportService, PaginatedResult, ReportFilters } from "@/services/api/interfaces";
import { FloodReport } from "@/types";
import { mockReports } from "@/mock/reports";
import { reportCode, severityScore, uid } from "@/lib/utils";

const delay = (ms = 700) => new Promise((res) => setTimeout(res, ms));

// In-memory store seeded from mock data (persists for the session/tab)
let store: FloodReport[] = [...mockReports];
let seq = 2000;

class MockReportService implements IReportService {
  async list(filters: ReportFilters): Promise<PaginatedResult<FloodReport>> {
    await delay(450);
    let items = [...store];

    if (filters.status) items = items.filter((r) => r.status === filters.status);
    if (filters.tier) items = items.filter((r) => r.waterLevelTier === filters.tier);
    if (filters.district) items = items.filter((r) => r.location.district === filters.district);
    if (filters.query) {
      const q = filters.query.toLowerCase();
      items = items.filter(
        (r) =>
          r.code.toLowerCase().includes(q) ||
          r.location.street.toLowerCase().includes(q) ||
          r.location.district.toLowerCase().includes(q) ||
          r.details.toLowerCase().includes(q)
      );
    }

    const sortBy = filters.sortBy ?? "createdAt";
    const dir = filters.sortDir === "asc" ? 1 : -1;
    items.sort((a, b) => {
      const av = sortBy === "createdAt" ? new Date(a.createdAt).getTime() : (a[sortBy] as number);
      const bv = sortBy === "createdAt" ? new Date(b.createdAt).getTime() : (b[sortBy] as number);
      return av > bv ? dir : av < bv ? -dir : 0;
    });

    const page = filters.page ?? 1;
    const pageSize = filters.pageSize ?? 8;
    const start = (page - 1) * pageSize;
    const paged = items.slice(start, start + pageSize);

    return { items: paged, total: items.length, page, pageSize };
  }

  async getById(id: string): Promise<FloodReport | null> {
    await delay(300);
    return store.find((r) => r.id === id) ?? null;
  }

  async create(
    payload: Omit<FloodReport, "id" | "code" | "status" | "score" | "createdAt" | "updatedAt" | "timeline">
  ): Promise<FloodReport> {
    // Simulates: ระบบประมวลผล -> ตรวจสอบข้อมูล -> ผ่าน/ไม่ผ่าน -> แจ้งหน่วยงาน
    await delay(900);

    const hasLocation = !!payload.location.point || (!!payload.location.street && !!payload.location.subDistrict);
    const hasWaterLevel = payload.waterLevelCm > 0;
    if (!hasLocation || !hasWaterLevel) {
      throw new Error("ข้อมูลไม่ผ่านการตรวจสอบ กรุณากลับไปแก้ไขข้อมูล");
    }

    seq += 1;
    const now = new Date().toISOString();
    const score = severityScore(payload.waterLevelCm, payload.photos.length > 0);
    const assignedUnit = `สำนักงานป้องกันและบรรเทาสาธารณภัย เขต ${1 + (seq % 4)}`;

    const report: FloodReport = {
      ...payload,
      id: uid("report"),
      code: reportCode(seq),
      status: "assigned",
      score,
      createdAt: now,
      updatedAt: now,
      assignedUnit,
      timeline: [
        {
          id: uid("evt"),
          label: "ส่งรายงาน",
          description: "ผู้ใช้ส่งรายงานเข้าสู่ระบบสำเร็จ",
          timestamp: now,
          status: "submitted",
        },
        {
          id: uid("evt"),
          label: "ตรวจสอบข้อมูล",
          description: "ระบบตรวจสอบข้อมูลที่ส่งเข้ามาผ่านเรียบร้อย",
          timestamp: now,
          status: "validating",
        },
        {
          id: uid("evt"),
          label: "แจ้งหน่วยงานที่เกี่ยวข้อง",
          description: `แจ้งไปยัง ${assignedUnit} สถานะ: กำลังดำเนินการ`,
          timestamp: now,
          status: "assigned",
        },
      ],
    };

    store = [report, ...store];
    return report;
  }

  async updateStatus(id: string, status: FloodReport["status"], note?: string): Promise<FloodReport> {
    await delay(400);
    const idx = store.findIndex((r) => r.id === id);
    if (idx === -1) throw new Error("ไม่พบรายงาน");
    const now = new Date().toISOString();
    const updated: FloodReport = {
      ...store[idx],
      status,
      updatedAt: now,
      timeline: [
        ...store[idx].timeline,
        {
          id: uid("evt"),
          label: "อัปเดตสถานะ",
          description: note ?? `สถานะเปลี่ยนเป็น ${status}`,
          timestamp: now,
          status,
        },
      ],
    };
    store[idx] = updated;
    return updated;
  }
}

export const reportService = new MockReportService();
