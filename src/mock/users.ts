import { User } from "@/types";

export const mockUsers: (User & { password: string })[] = [
  {
    id: "u_citizen_1",
    name: "สมชาย ใจดี",
    email: "citizen@reporterrain.dev",
    password: "citizen123",
    phone: "0891234567",
    role: "citizen",
    district: "เมืองขอนแก่น",
    createdAt: "2025-11-02T08:00:00.000Z",
    points: 240,
  },
  {
    id: "u_officer_1",
    name: "นายเจ้าหน้าที่ ประจำเขต",
    email: "officer@reporterrain.dev",
    password: "officer123",
    phone: "0899876543",
    role: "officer",
    district: "เมืองขอนแก่น",
    createdAt: "2025-06-15T08:00:00.000Z",
    points: 1200,
  },
  {
    id: "u_admin_1",
    name: "ผู้ดูแลระบบ",
    email: "admin@reporterrain.dev",
    password: "admin123",
    phone: "0812223333",
    role: "admin",
    district: "ขอนแก่น",
    createdAt: "2024-01-10T08:00:00.000Z",
    points: 5000,
  },
];
