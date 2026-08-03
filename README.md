# Reporterrain

ระบบรายงานสถานการณ์น้ำท่วมและสภาพอากาศ สำหรับจังหวัดขอนแก่น — Next.js App Router + TypeScript + Tailwind CSS

Built from the attached frontend brief and workflow diagram. Uses mock services behind a
repository/interface layer (`src/services/api/interfaces.ts`) so swapping in a real
backend later means only rewriting `src/services/mock/*` — no component changes needed.

## Stack

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS, custom design tokens (see `tailwind.config.ts`)
- React Hook Form + Zod for validation
- Framer Motion for micro-interactions
- Recharts for the dashboard/weather charts
- qrcode.react for report QR codes
- Radix primitives (Dialog/Tabs) for accessible components

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. Demo accounts (shown on the login screen):

| Role        | Email                       | Password     |
|-------------|------------------------------|--------------|
| Citizen     | citizen@reporterrain.dev     | citizen123   |
| Officer     | officer@reporterrain.dev     | officer123   |
| Admin       | admin@reporterrain.dev       | admin123     |

## Project structure

```
src/
  app/                # Routes (App Router) — one folder per page
  components/
    ui/                # Reusable primitives (button, card, input, dialog, toast...)
    layout/            # Navbar, Footer, AppShell, ProtectedRoute
    report/             # Report wizard steps, report card, status badge
    dashboard/          # Stat cards, charts
    weather/            # Weather card
    ai/                 # AI recommendation panel
  features/
    auth/               # AuthContext (session, login/logout, role)
    reports/            # useReportDraft — autosave draft to localStorage
  services/
    api/interfaces.ts   # Contracts — swap mock for REST/GraphQL here
    mock/                # Mock implementations (auth, reports, weather, notifications, AI, booking)
  mock/                 # Seed data for Khon Kaen province
  types/                # Shared TypeScript types
  lib/                  # utils.ts (formatters, scoring), validations.ts (Zod schemas)
  hooks/                # useDebounce, etc.
```

## Implemented workflow (matches the supplied flowchart)

1. **Home** — weather summary + latest flood situation.
2. **แจ้งปัญหาน้ำท่วม** → Step 1: pin location or enter street/sub-district (validated —
   blocks advancing until complete).
3. Step 2: choose water level tier A/B/C + enter height in cm (validated).
4. Step 3: attach up to 3 photos + optional details → submit.
5. System "processes": validates data; on failure, returns the user to fix it; on success,
   notifies the relevant department (simulated) and shows the success screen with a
   generated report code, QR code, AI summary, and timeline.
6. From the success screen: track status / submit another report / return home — exactly
   as in the flowchart's final decision node.

## Feature checklist coverage

- ฟอร์มกรอกและบันทึกข้อมูล — report wizard, profile form
- ล็อกอินและแบ่งบทบาทผู้ใช้ — citizen/officer/admin roles, protected routes
- รายการ ค้นหา และตัวกรอง — report history page
- คำนวณให้คะแนนตามเงื่อนไข — severity score in `lib/utils.ts`
- ระบบจองคิวหรือปฏิทิน — field-visit booking on the weather page
- Dashboard สรุปผลเป็นกราฟ — Recharts on dashboard & weather pages
- สร้างและสแกน QR Code — QR code on the report success screen
- อัปโหลดรูปภาพหรือไฟล์ — photo upload with preview (max 3)
- แจ้งเตือนภายในแอป — notification center
- เรียก AI ช่วยสรุปหรือแนะนำ — AI panel on report success/detail pages

## Publishing to GitHub

This was built in a sandboxed environment without network/git-push access, so push it
from your machine:

```bash
cd reporterrain
git init
git add .
git commit -m "Initial commit: Reporterrain frontend"
git branch -M main
git remote add origin https://github.com/<your-username>/reporterrain.git
git push -u origin main
```

Then deploy for free on [Vercel](https://vercel.com/new) by importing the GitHub repo —
zero config needed for a standard Next.js app.

## Connecting a real backend later

1. Implement each interface in `src/services/api/interfaces.ts` against your REST/GraphQL
   API (e.g. `src/services/rest/reportService.ts`).
2. Swap the import in the pages/components from `@/services/mock/...` to your new module.
3. Everything else (forms, validation, UI) stays the same.
