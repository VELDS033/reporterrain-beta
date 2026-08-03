import { AppShell } from "@/components/layout/AppShell";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Waves, ImagePlus, Send } from "lucide-react";

const steps = [
  { icon: MapPin, title: "ระบุตำแหน่ง", desc: "ปักหมุดบนแผนที่ หรือกรอกชื่อถนนและตำบล/แขวง" },
  { icon: Waves, title: "เลือกระดับน้ำ", desc: "เลือกระดับ A/B/C และกรอกความสูงของน้ำเป็นเซนติเมตร" },
  { icon: ImagePlus, title: "แนบรูปภาพ", desc: "อัปโหลดรูปได้สูงสุด 3 รูป พร้อมรายละเอียดเพิ่มเติม (ไม่บังคับ)" },
  { icon: Send, title: "ส่งรายงาน", desc: "ระบบตรวจสอบข้อมูลและแจ้งหน่วยงานที่เกี่ยวข้องให้อัตโนมัติ" },
];

export default function HelpPage() {
  return (
    <ProtectedRoute>
      <AppShell>
        <div className="mx-auto max-w-3xl space-y-8 px-4 py-10 sm:px-6">
          <div>
            <h1 className="font-display text-2xl font-semibold text-ink">วิธีใช้งาน Reporterrain</h1>
            <p className="mt-1 text-sm text-ink/60">ขั้นตอนการแจ้งปัญหาน้ำท่วมใช้เวลาไม่ถึง 2 นาที</p>
          </div>
          <div className="space-y-4">
            {steps.map((s, i) => (
              <Card key={s.title}>
                <CardContent className="flex items-start gap-4 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-500 font-semibold text-white">
                    {i + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <s.icon className="h-4 w-4 text-primary-600" />
                      <p className="font-semibold text-ink">{s.title}</p>
                    </div>
                    <p className="mt-1 text-sm text-ink/60">{s.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
