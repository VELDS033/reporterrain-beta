"use client";

import { useState } from "react";
import { MapPin, LocateFixed, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ReportLocation } from "@/types";
import { khonKaenDistricts } from "@/mock/reports";

interface Props {
  value: ReportLocation;
  onChange: (val: ReportLocation) => void;
  error?: string;
  onNext: () => void;
}

export function StepLocation({ value, onChange, error, onNext }: Props) {
  const [locating, setLocating] = useState(false);

  const handlePin = () => {
    setLocating(true);
    // Simulated geolocation — picks a realistic Khon Kaen coordinate
    setTimeout(() => {
      const d = khonKaenDistricts[Math.floor(Math.random() * khonKaenDistricts.length)];
      onChange({
        ...value,
        point: { lat: d.lat + (Math.random() - 0.5) * 0.01, lng: d.lng + (Math.random() - 0.5) * 0.01 },
        district: value.district || d.name,
        subDistrict: value.subDistrict || d.sub,
      });
      setLocating(false);
    }, 900);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-xl font-semibold text-ink">ระบุตำแหน่งจุดน้ำท่วม</h2>
        <p className="mt-1 text-sm text-ink/60">ปักหมุดตำแหน่งบนแผนที่ หรือกรอกชื่อถนนและตำบล/แขวงให้ครบถ้วน</p>
      </div>

      {/* Map placeholder */}
      <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-xl border border-primary-100 bg-[linear-gradient(135deg,theme(colors.primary.50),theme(colors.sand))]">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(theme(colors.primary.200)_1px,transparent_1px),linear-gradient(90deg,theme(colors.primary.200)_1px,transparent_1px)] [background-size:24px_24px]" />
        {value.point ? (
          <div className="relative z-10 flex flex-col items-center gap-2">
            <MapPin className="h-8 w-8 text-clay-500" fill="currentColor" fillOpacity={0.15} />
            <p className="rounded-md bg-white/90 px-2 py-1 text-xs font-mono text-ink/70">
              {value.point.lat.toFixed(5)}, {value.point.lng.toFixed(5)}
            </p>
          </div>
        ) : (
          <p className="relative z-10 text-sm text-ink/40">ยังไม่ได้ปักหมุด — แผนที่แบบจำลอง</p>
        )}
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="absolute bottom-3 right-3 bg-white"
          onClick={handlePin}
          disabled={locating}
        >
          <LocateFixed className="h-4 w-4" />
          {locating ? "กำลังปักหมุด..." : "ปักหมุดตำแหน่งปัจจุบัน"}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="street">ชื่อถนน</Label>
          <Input
            id="street"
            placeholder="เช่น ถนนมิตรภาพ"
            value={value.street}
            onChange={(e) => onChange({ ...value, street: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="subDistrict">ตำบล/แขวง</Label>
          <Input
            id="subDistrict"
            placeholder="เช่น ในเมือง"
            value={value.subDistrict}
            onChange={(e) => onChange({ ...value, subDistrict: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="district">อำเภอ</Label>
          <Input
            id="district"
            placeholder="เช่น อำเภอเมืองขอนแก่น"
            value={value.district}
            onChange={(e) => onChange({ ...value, district: e.target.value })}
          />
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="flex justify-end">
        <Button type="button" onClick={onNext}>
          ถัดไป
        </Button>
      </div>
    </div>
  );
}
