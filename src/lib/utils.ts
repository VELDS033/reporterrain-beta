import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function uid(prefix = "id"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
}

export function reportCode(seq: number): string {
  const year = new Date().getFullYear();
  return `RT-${year}-${String(seq).padStart(6, "0")}`;
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("th-TH", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function relativeTime(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "เมื่อสักครู่";
  if (mins < 60) return `${mins} นาทีที่แล้ว`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} ชั่วโมงที่แล้ว`;
  const days = Math.floor(hrs / 24);
  return `${days} วันที่แล้ว`;
}

export function tierFromCm(cm: number): "A" | "B" | "C" {
  if (cm < 20) return "A";
  if (cm <= 50) return "B";
  return "C";
}

export function severityScore(cm: number, hasPhotos: boolean): number {
  let score = Math.min(100, Math.round(cm * 1.2));
  if (hasPhotos) score += 10;
  return Math.min(100, score);
}

export function tierLabel(tier: "A" | "B" | "C"): string {
  return { A: "A · ต่ำกว่า 20 ซม.", B: "B · 20-50 ซม.", C: "C · มากกว่า 50 ซม." }[tier];
}

export function statusLabel(status: string): string {
  const map: Record<string, string> = {
    draft: "ฉบับร่าง",
    submitted: "ส่งรายงานแล้ว",
    validating: "กำลังตรวจสอบ",
    rejected: "ข้อมูลไม่ผ่าน",
    assigned: "มอบหมายหน่วยงานแล้ว",
    in_progress: "กำลังดำเนินการ",
    resolved: "แก้ไขแล้ว",
  };
  return map[status] ?? status;
}
