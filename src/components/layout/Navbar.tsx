"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, CloudRain, Menu, User as UserIcon, LogOut } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/features/auth/AuthContext";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/dashboard", label: "แดชบอร์ด" },
  { href: "/report/new", label: "แจ้งปัญหา" },
  { href: "/report/history", label: "ประวัติรายงาน" },
  { href: "/weather", label: "สภาพอากาศ" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-primary-100 bg-sand/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-500 text-white">
            <CloudRain className="h-5 w-5" />
          </div>
          <span className="font-display text-lg font-semibold text-ink">Reporterrain</span>
        </Link>

        {user && (
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  pathname.startsWith(l.href)
                    ? "bg-primary-50 text-primary-700"
                    : "text-ink/60 hover:bg-primary-50 hover:text-primary-700"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link href="/notifications">
                <Button variant="ghost" size="icon" aria-label="การแจ้งเตือน">
                  <Bell className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/profile">
                <Button variant="ghost" size="icon" aria-label="โปรไฟล์">
                  <UserIcon className="h-5 w-5" />
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                aria-label="ออกจากระบบ"
                onClick={async () => {
                  await logout();
                  router.push("/login");
                }}
              >
                <LogOut className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen((o) => !o)}>
                <Menu className="h-5 w-5" />
              </Button>
            </>
          ) : (
            <Link href="/login">
              <Button>เข้าสู่ระบบ</Button>
            </Link>
          )}
        </div>
      </div>

      {open && user && (
        <nav className="flex flex-col gap-1 border-t border-primary-100 px-4 py-3 md:hidden">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-ink/70 hover:bg-primary-50"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
