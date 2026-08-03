"use client";

import { AlertCircle, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { WaterLevelTier } from "@/types";
import { cn, tierFromCm, tierLabel } from "@/lib/utils";

const tiers: { key: WaterLevelTier; label: string; range: string; color: string }[] = [
  { key: "A", label: "A", range: "ต่ำกว่า 20 ซม.", color: "border-primary-300 bg-primary-50" },
  { key: "B", label: "B", range: "20–50 ซม.", color: "border-amber-300 bg-amber-50" },
  { key: "C", label: "C", range: "มากกว่า 50 ซม.", color: "border-clay-300 bg-clay-50" },
];

interface Props {
  tier: WaterLevelTier | null;
  cm: number | null;
  onChangeTier: (t: WaterLevelTier) => void;
  onChangeCm: (cm: number | null) => void;
  error?: string;
  onBack: () => void;
  onNext: () => void;
}

export function StepWaterLevel({ tier, cm, onChangeTier, onChangeCm, error, onBack, onNext }: Props) {
  const handleCmChange = (raw: string) => {
    const num = raw === "" ? null : Number(raw);
    onChangeCm(num);
    if (num !== null && !Number.isNaN(num) && num > 0) {
      onChangeTier(tierFromCm(num));
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-xl font-semibold text-ink">ระดับความสูงของน้ำ</h2>
        <p className="mt-1 text-sm text-ink/60">เลือกระดับ A / B / C และกรอกความสูงของน้ำเป็นเซนติเมตร</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {tiers.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => onChangeTier(t.key)}
            className={cn(
              "rounded-xl border-2 p-4 text-left transition-all",
              tier === t.key ? t.color : "border-primary-100 bg-white hover:bg-primary-50/50"
            )}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-semibold text-ink">{t.label}</span>
              <Waves className={cn("h-5 w-5", tier === t.key ? "text-primary-600" : "text-ink/20")} />
            </div>
            <p className="mt-1 text-sm text-ink/60">{t.range}</p>
          </button>
        ))}
      </div>

      <div className="max-w-xs">
        <Label htmlFor="cm">ความสูงของน้ำ (เซนติเมตร)</Label>
        <Input
          id="cm"
          type="number"
          min={1}
          max={500}
          placeholder="เช่น 35"
          value={cm ?? ""}
          onChange={(e) => handleCmChange(e.target.value)}
        />
        {tier && cm ? (
          <p className="mt-1.5 text-xs text-ink/50">ระดับที่เลือก: {tierLabel(tier)}</p>
        ) : null}
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={onBack}>
          ย้อนกลับ
        </Button>
        <Button type="button" onClick={onNext}>
          ถัดไป
        </Button>
      </div>
    </div>
  );
}
