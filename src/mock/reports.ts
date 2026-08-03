import { FloodReport } from "@/types";
import { reportCode, severityScore } from "@/lib/utils";

const districts = [
  { name: "อำเภอเมืองขอนแก่น", sub: "ในเมือง", lat: 16.4419, lng: 102.836 },
  { name: "อำเภอบ้านไผ่", sub: "บ้านไผ่", lat: 16.0864, lng: 102.7156 },
  { name: "อำเภอชุมแพ", sub: "ชุมแพ", lat: 16.5423, lng: 102.0925 },
  { name: "อำเภอน้ำพอง", sub: "น้ำพอง", lat: 16.6631, lng: 102.8258 },
  { name: "อำเภอกระนวน", sub: "หนองโก", lat: 16.7469, lng: 103.0231 },
];

const streets = [
  "ถนนมิตรภาพ",
  "ถนนศรีจันทร์",
  "ถนนหน้าเมือง",
  "ถนนกลางเมือง",
  "ถนนประชาสโมสร",
  "ถนนรอบบึงแก่นนคร",
];

function pick<T>(arr: T[], i: number): T {
  return arr[i % arr.length];
}

const statuses: FloodReport["status"][] = [
  "submitted",
  "validating",
  "assigned",
  "in_progress",
  "resolved",
  "in_progress",
  "assigned",
  "resolved",
];

const tiers: FloodReport["waterLevelTier"][] = ["A", "B", "C"];

export const mockReports: FloodReport[] = Array.from({ length: 18 }).map((_, i) => {
  const d = pick(districts, i);
  const tier = pick(tiers, i);
  const cm = tier === "A" ? 10 + (i % 8) : tier === "B" ? 22 + (i % 25) : 55 + (i % 60);
  const createdAt = new Date(Date.now() - i * 1000 * 60 * 60 * (7 + (i % 5))).toISOString();
  const status = pick(statuses, i);
  return {
    id: `r_${i + 1}`,
    code: reportCode(1000 + i),
    reporterId: i % 3 === 0 ? "u_officer_1" : "u_citizen_1",
    reporterName: i % 3 === 0 ? "นายเจ้าหน้าที่ ประจำเขต" : "สมชาย ใจดี",
    location: {
      point: { lat: d.lat + (i % 5) * 0.003, lng: d.lng + (i % 5) * 0.003 },
      street: pick(streets, i),
      subDistrict: d.sub,
      district: d.name,
    },
    waterLevelTier: tier,
    waterLevelCm: cm,
    photos: [],
    details: i % 2 === 0 ? "น้ำท่วมขังบริเวณถนน รถเล็กสัญจรลำบาก" : "",
    status,
    assignedUnit: status === "submitted" || status === "validating" ? undefined : "สำนักงานป้องกันและบรรเทาสาธารณภัย เขต " + ((i % 4) + 1),
    score: severityScore(cm, i % 2 === 0),
    createdAt,
    updatedAt: createdAt,
    timeline: [
      {
        id: `t_${i}_1`,
        label: "ส่งรายงาน",
        description: "ผู้ใช้ส่งรายงานเข้าสู่ระบบ",
        timestamp: createdAt,
        status: "submitted",
      },
      ...(status !== "submitted"
        ? [
            {
              id: `t_${i}_2`,
              label: "ตรวจสอบข้อมูล",
              description: "ระบบตรวจสอบความถูกต้องของข้อมูลผ่านเรียบร้อย",
              timestamp: createdAt,
              status: "validating" as const,
            },
          ]
        : []),
      ...(status === "assigned" || status === "in_progress" || status === "resolved"
        ? [
            {
              id: `t_${i}_3`,
              label: "มอบหมายหน่วยงาน",
              description: "แจ้งหน่วยงานที่เกี่ยวข้องรับผิดชอบพื้นที่",
              timestamp: createdAt,
              status: "assigned" as const,
            },
          ]
        : []),
      ...(status === "in_progress" || status === "resolved"
        ? [
            {
              id: `t_${i}_4`,
              label: "กำลังดำเนินการ",
              description: "เจ้าหน้าที่ลงพื้นที่ดำเนินการแก้ไข",
              timestamp: createdAt,
              status: "in_progress" as const,
            },
          ]
        : []),
      ...(status === "resolved"
        ? [
            {
              id: `t_${i}_5`,
              label: "แก้ไขแล้ว",
              description: "ดำเนินการแก้ไขปัญหาเรียบร้อยแล้ว",
              timestamp: createdAt,
              status: "resolved" as const,
            },
          ]
        : []),
    ],
  };
});

export const khonKaenDistricts = districts;
