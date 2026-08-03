"use client";

import { useEffect, useState } from "react";
import { Bell, CloudRain, ClipboardCheck, Info, UserCog } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/features/auth/AuthContext";
import { notificationService } from "@/services/mock/notificationService";
import { AppNotification } from "@/types";
import { cn, relativeTime } from "@/lib/utils";

const iconMap: Record<AppNotification["type"], typeof Bell> = {
  weather_alert: CloudRain,
  status_update: ClipboardCheck,
  assignment: UserCog,
  system: Info,
};

export default function NotificationsPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    notificationService.list(user.id).then((n) => {
      setItems(n);
      setLoading(false);
    });
  }, [user]);

  const markRead = async (id: string) => {
    await notificationService.markRead(id);
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAll = async () => {
    if (!user) return;
    await notificationService.markAllRead(user.id);
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <ProtectedRoute>
      <AppShell>
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-2xl font-semibold text-ink">การแจ้งเตือน</h1>
              <p className="mt-1 text-sm text-ink/60">อัปเดตสถานะรายงานและการแจ้งเตือนสภาพอากาศ</p>
            </div>
            <Button variant="outline" size="sm" onClick={markAll}>
              อ่านทั้งหมด
            </Button>
          </div>

          <div className="space-y-3">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-20 w-full" />)
              : items.map((n) => {
                  const Icon = iconMap[n.type];
                  return (
                    <Card
                      key={n.id}
                      className={cn(!n.read && "border-primary-300 bg-primary-50/40")}
                    >
                      <CardContent className="flex items-start gap-3 p-4">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-ink">{n.title}</p>
                            {!n.read && <span className="h-2 w-2 rounded-full bg-clay-500" />}
                          </div>
                          <p className="mt-0.5 text-sm text-ink/60">{n.message}</p>
                          <div className="mt-2 flex items-center gap-3">
                            <p className="text-xs text-ink/40">{relativeTime(n.createdAt)}</p>
                            {!n.read && (
                              <button
                                onClick={() => markRead(n.id)}
                                className="text-xs font-medium text-primary-600 hover:underline"
                              >
                                ทำเครื่องหมายว่าอ่านแล้ว
                              </button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
          </div>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
