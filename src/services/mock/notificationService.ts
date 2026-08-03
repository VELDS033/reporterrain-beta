import { INotificationService } from "@/services/api/interfaces";
import { AppNotification } from "@/types";
import { uid } from "@/lib/utils";

const delay = (ms = 350) => new Promise((res) => setTimeout(res, ms));

function seed(): AppNotification[] {
  const now = Date.now();
  return [
    {
      id: uid("ntf"),
      type: "weather_alert",
      title: "แจ้งเตือนฝนตกหนัก",
      message: "คาดการณ์ฝนตกหนักในเขตอำเภอเมืองขอนแก่นช่วง 18:00-22:00 น.",
      read: false,
      createdAt: new Date(now - 1000 * 60 * 25).toISOString(),
    },
    {
      id: uid("ntf"),
      type: "status_update",
      title: "รายงานของคุณถูกมอบหมายแล้ว",
      message: "รายงาน RT-2026-002001 ถูกส่งต่อไปยังหน่วยงานที่เกี่ยวข้องแล้ว",
      read: false,
      createdAt: new Date(now - 1000 * 60 * 60 * 3).toISOString(),
    },
    {
      id: uid("ntf"),
      type: "assignment",
      title: "งานใหม่ในพื้นที่รับผิดชอบ",
      message: "มีรายงานน้ำท่วมระดับ C เข้ามาใหม่ในเขตน้ำพอง โปรดตรวจสอบ",
      read: true,
      createdAt: new Date(now - 1000 * 60 * 60 * 20).toISOString(),
    },
    {
      id: uid("ntf"),
      type: "system",
      title: "อัปเดตระบบ",
      message: "Reporterrain เวอร์ชันใหม่พร้อมฟีเจอร์แดชบอร์ดสรุปผลแบบกราฟ",
      read: true,
      createdAt: new Date(now - 1000 * 60 * 60 * 48).toISOString(),
    },
  ];
}

let store = seed();

class MockNotificationService implements INotificationService {
  async list(_userId: string) {
    await delay();
    return store;
  }
  async markRead(id: string) {
    await delay(150);
    store = store.map((n) => (n.id === id ? { ...n, read: true } : n));
  }
  async markAllRead(_userId: string) {
    await delay(150);
    store = store.map((n) => ({ ...n, read: true }));
  }
}

export const notificationService = new MockNotificationService();
