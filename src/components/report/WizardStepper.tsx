import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { n: 1, label: "ตำแหน่ง" },
  { n: 2, label: "ระดับน้ำ" },
  { n: 3, label: "รูปภาพ & รายละเอียด" },
];

export function WizardStepper({ current }: { current: number }) {
  return (
    <ol className="flex items-center gap-2 sm:gap-4">
      {steps.map((s, i) => (
        <li key={s.n} className="flex flex-1 items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors",
                current > s.n
                  ? "bg-primary-500 text-white"
                  : current === s.n
                  ? "bg-primary-500 text-white ring-4 ring-primary-100"
                  : "bg-primary-50 text-ink/40"
              )}
            >
              {current > s.n ? <Check className="h-4 w-4" /> : s.n}
            </div>
            <span
              className={cn(
                "hidden text-sm font-medium sm:block",
                current >= s.n ? "text-ink" : "text-ink/40"
              )}
            >
              {s.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={cn("h-0.5 flex-1", current > s.n ? "bg-primary-500" : "bg-primary-100")} />
          )}
        </li>
      ))}
    </ol>
  );
}
