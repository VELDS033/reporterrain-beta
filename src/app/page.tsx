import Link from "next/link";
import { ArrowRight, MapPinned, BellRing, LineChart, QrCode, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const tiers = [
  { key: "A", label: "เฝ้าระวัง", desc: "ต่ำกว่า 20 ซม.", color: "bg-primary-300", h: "h-8" },
  { key: "B", label: "เตือนภัย", desc: "20–50 ซม.", color: "bg-amber-400", h: "h-16" },
  { key: "C", label: "วิกฤต", desc: "มากกว่า 50 ซม.", color: "bg-clay-500", h: "h-28" },
];

const features = [
  { icon: MapPinned, title: "ปักหมุดจุดน้ำท่วม", desc: "ระบุตำแหน่งแม่นยำด้วยแผนที่ หรือกรอกชื่อถนน/ตำบล" },
  { icon: LineChart, title: "แดชบอร์ดสรุปผล", desc: "ติดตามสถิติ แนวโน้ม และความเสี่ยงรายอำเภอแบบเรียลไทม์" },
  { icon: BellRing, title: "แจ้งเตือนภายในแอป", desc: "รับการแจ้งเตือนสภาพอากาศและสถานะรายงานทันที" },
  { icon: QrCode, title: "QR สำหรับลงพื้นที่", desc: "สร้างและสแกน QR เพื่อยืนยันการลงพื้นที่ของเจ้าหน้าที่" },
  { icon: ShieldCheck, title: "ตรวจสอบข้อมูลอัตโนมัติ", desc: "ระบบตรวจสอบความครบถ้วนก่อนส่งต่อหน่วยงาน" },
  { icon: Users, title: "แบ่งบทบาทผู้ใช้", desc: "ประชาชน เจ้าหน้าที่ และผู้ดูแลระบบ เข้าถึงฟีเจอร์ต่างกัน" },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
            <div className="animate-fade-up">
              <span className="inline-flex items-center rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
                ระบบรายงานสถานการณ์น้ำท่วม · จังหวัดขอนแก่น
              </span>
              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
                วัดระดับน้ำที่หน้าบ้านคุณ
                <br />
                <span className="text-primary-600">ก่อนที่มันจะสายเกินไป</span>
              </h1>
              <p className="mt-5 max-w-lg text-balance text-lg text-ink/60">
                Reporterrain ให้ประชาชนแจ้งจุดน้ำท่วมได้ในไม่กี่ขั้นตอน พร้อมส่งต่อหน่วยงานที่เกี่ยวข้องอัตโนมัติ
                และให้เจ้าหน้าที่ติดตามสถานการณ์ได้แบบเรียลไทม์
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/login">
                  <Button size="lg">
                    เริ่มใช้งาน <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button size="lg" variant="outline">
                    ดูวิธีการทำงาน
                  </Button>
                </Link>
              </div>
              <div className="mt-10 flex gap-8 text-sm text-ink/50">
                <div>
                  <p className="font-display text-2xl font-semibold text-ink">2,481</p>
                  <p>รายงานสะสม</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-ink">26</p>
                  <p>อำเภอครอบคลุม</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-ink">11 นาที</p>
                  <p>เวลาตอบสนองเฉลี่ย</p>
                </div>
              </div>
            </div>

            {/* Signature element: animated river gauge reflecting the A/B/C tier system */}
            <div className="relative mx-auto flex h-[420px] w-full max-w-sm items-end justify-center gap-6 rounded-2xl border border-primary-100 bg-white p-8 shadow-sm">
              {tiers.map((t, i) => (
                <div key={t.key} className="flex flex-col items-center gap-3">
                  <div className="relative flex h-64 w-14 items-end overflow-hidden rounded-full border border-primary-100 bg-primary-50">
                    <div
                      className={`w-full ${t.color} ${t.h} animate-fade-up rounded-t-full`}
                      style={{ animationDelay: `${i * 150}ms` }}
                    />
                    <span className="absolute inset-x-0 top-2 text-center text-xs font-semibold text-ink/40">
                      {t.key}
                    </span>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-ink">{t.label}</p>
                    <p className="text-xs text-ink/50">{t.desc}</p>
                  </div>
                </div>
              ))}
              <div className="absolute -bottom-3 left-1/2 h-3 w-3 -translate-x-1/2 animate-ripple rounded-full bg-primary-400" />
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-primary-100 bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display text-3xl font-semibold text-ink">ทำได้ครบในแอปเดียว</h2>
            <p className="mt-2 max-w-xl text-ink/60">
              ตั้งแต่แจ้งเหตุ ตรวจสอบ ไปจนถึงติดตามผล ออกแบบมาให้ใช้งานง่ายทั้งบนมือถือและเดสก์ท็อป
            </p>
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <div key={f.title} className="rounded-xl border border-primary-100 p-6 transition-shadow hover:shadow-md">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-ink">{f.title}</h3>
                  <p className="mt-1 text-sm text-ink/60">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary-700 py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                พร้อมแจ้งเหตุน้ำท่วมในพื้นที่ของคุณหรือยัง?
              </h2>
              <p className="mt-1 text-primary-100">ใช้เวลาไม่ถึง 2 นาที ไม่ต้องติดตั้งแอปเพิ่ม</p>
            </div>
            <Link href="/login">
              <Button size="lg" variant="clay">
                แจ้งเหตุตอนนี้ <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
