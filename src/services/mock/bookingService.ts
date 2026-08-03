import { IBookingService } from "@/services/api/interfaces";
import { FieldVisitSlot } from "@/types";
import { uid } from "@/lib/utils";
import { khonKaenDistricts } from "@/mock/reports";

const delay = (ms = 400) => new Promise((res) => setTimeout(res, ms));

function seed(): FieldVisitSlot[] {
  const officers = ["จนท. วิชัย", "จนท. สุดา", "จนท. ประยุทธ", "จนท. อารีย์"];
  const slots: FieldVisitSlot[] = [];
  for (let d = 0; d < 6; d++) {
    const date = new Date();
    date.setDate(date.getDate() + d);
    ["09:00", "11:00", "14:00", "16:00"].forEach((start, i) => {
      slots.push({
        id: uid("slot"),
        date: date.toISOString(),
        startTime: start,
        endTime: `${Number(start.split(":")[0]) + 1}:00`,
        officerName: officers[(d + i) % officers.length],
        district: khonKaenDistricts[(d + i) % khonKaenDistricts.length].name,
        capacity: 3,
        booked: (d + i) % 4,
      });
    });
  }
  return slots;
}

let store = seed();

class MockBookingService implements IBookingService {
  async listSlots(district?: string) {
    await delay();
    return district ? store.filter((s) => s.district === district) : store;
  }
  async bookSlot(slotId: string) {
    await delay(500);
    const idx = store.findIndex((s) => s.id === slotId);
    if (idx === -1) throw new Error("ไม่พบคิวที่เลือก");
    if (store[idx].booked >= store[idx].capacity) throw new Error("คิวนี้เต็มแล้ว");
    store[idx] = { ...store[idx], booked: store[idx].booked + 1 };
    return store[idx];
  }
}

export const bookingService = new MockBookingService();
