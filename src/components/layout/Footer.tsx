import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-primary-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-ink/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} Reporterrain — ระบบแจ้งเตือนและรายงานสถานการณ์น้ำท่วม จังหวัดขอนแก่น</p>
        <div className="flex gap-4">
          <Link href="/about" className="hover:text-primary-700">เกี่ยวกับเรา</Link>
          <Link href="/faq" className="hover:text-primary-700">คำถามที่พบบ่อย</Link>
          <Link href="/help" className="hover:text-primary-700">ช่วยเหลือ</Link>
        </div>
      </div>
    </footer>
  );
}
