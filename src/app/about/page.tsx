import { AppShell } from "@/components/layout/AppShell";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <ProtectedRoute>
      <AppShell>
        <div className="mx-auto max-w-2xl space-y-6 px-4 py-10 sm:px-6">
          <h1 className="font-display text-2xl font-semibold text-ink">เกี่ยวกับ Reporterrain</h1>
          <Card>
            <CardContent className="space-y-3 p-6 text-sm leading-relaxed text-ink/70">
              <p>
                Reporterrain เป็นแพลตฟอร์มรายงานสถานการณ์น้ำท่วมสำหรับจังหวัดขอนแก่น ออกแบบมาเพื่อให้ประชาชนแจ้งจุดน้ำท่วมได้อย่างรวดเร็ว
                และให้หน่วยงานที่เกี่ยวข้องตอบสนองได้ทันเวลา
              </p>
              <p>
                ระบบรองรับผู้ใช้งาน 3 บทบาท ได้แก่ ประชาชน เจ้าหน้าที่ และผู้ดูแลระบบ พร้อมแดชบอร์ดสรุปผล การแจ้งเตือนแบบเรียลไทม์
                และการวิเคราะห์ด้วย AI เพื่อช่วยจัดลำดับความสำคัญของรายงาน
              </p>
              <p>เวอร์ชันนี้ใช้ข้อมูลจำลอง (mock data) เพื่อสาธิตการทำงาน พร้อมสถาปัตยกรรมที่รองรับการเชื่อมต่อ backend จริงในอนาคต</p>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
