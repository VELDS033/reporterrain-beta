import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatCard({
  icon: Icon,
  label,
  value,
  trend,
  tone = "primary",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  trend?: string;
  tone?: "primary" | "clay" | "amber";
}) {
  const toneMap = {
    primary: "bg-primary-50 text-primary-600",
    clay: "bg-clay-50 text-clay-600",
    amber: "bg-amber-50 text-amber-600",
  };
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-lg", toneMap[tone])}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs text-ink/50">{label}</p>
          <p className="font-display text-xl font-semibold text-ink">{value}</p>
          {trend && <p className="text-xs text-emerald-600">{trend}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
