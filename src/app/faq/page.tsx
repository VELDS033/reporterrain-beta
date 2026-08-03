"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "ระดับน้ำ A/B/C คืออะไร?",
    a: "A คือระดับต่ำกว่า 20 ซม. (เฝ้าระวัง), B คือ 20-50 ซม. (เตือนภัย), และ C คือมากกว่า 50 ซม. (วิกฤต) ระบบจะแนะนำระดับให้อัตโนมัติเมื่อกรอกความสูงของน้ำ",
  },
  {
    q: "ต้องปักหมุดตำแหน่งเสมอหรือไม่?",
    a: "ไม่จำเป็น คุณสามารถกรอกชื่อถนนและตำบล/แขวงแทนการปักหมุดได้ แต่ต้องมีข้อมูลอย่างใดอย่างหนึ่งให้ครบถ้วน",
  },
  {
    q: "หลังส่งรายงานแล้วจะเกิดอะไรขึ้น?",
    a: "ระบบจะตรวจสอบความครบถ้วนของข้อมูล แล้วแจ้งไปยังหน่วยงานที่รับผิดชอบพื้นที่นั้นโดยอัตโนมัติ คุณสามารถติดตามสถานะได้ที่หน้าประวัติรายงาน",
  },
  {
    q: "แนบรูปภาพได้กี่รูป?",
    a: "แนบได้สูงสุด 3 รูปต่อรายงาน ไม่บังคับแต่แนะนำให้แนบเพื่อความแม่นยำในการประเมิน",
  },
  {
    q: "ข้อมูลของฉันจะถูกใช้อย่างไร?",
    a: "ข้อมูลตำแหน่งและรายละเอียดจะถูกส่งให้หน่วยงานที่เกี่ยวข้องเพื่อวางแผนช่วยเหลือเท่านั้น",
  },
];

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ProtectedRoute>
      <AppShell>
        <div className="mx-auto max-w-2xl space-y-6 px-4 py-10 sm:px-6">
          <h1 className="font-display text-2xl font-semibold text-ink">คำถามที่พบบ่อย</h1>
          <div className="divide-y divide-primary-100 rounded-xl border border-primary-100 bg-white">
            {faqs.map((f, i) => (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between p-5 text-left"
                >
                  <span className="font-medium text-ink">{f.q}</span>
                  <ChevronDown className={cn("h-4 w-4 text-ink/40 transition-transform", open === i && "rotate-180")} />
                </button>
                {open === i && <p className="px-5 pb-5 text-sm text-ink/60">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
