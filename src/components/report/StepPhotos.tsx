"use client";

import { useRef } from "react";
import { ImagePlus, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ReportPhoto } from "@/types";
import { uid } from "@/lib/utils";

interface Props {
  photos: ReportPhoto[];
  details: string;
  onChangePhotos: (photos: ReportPhoto[]) => void;
  onChangeDetails: (details: string) => void;
  submitting: boolean;
  onBack: () => void;
  onSubmit: () => void;
}

export function StepPhotos({ photos, details, onChangePhotos, onChangeDetails, submitting, onBack, onSubmit }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const remaining = 3 - photos.length;
    const toAdd = Array.from(files).slice(0, remaining);
    const next: ReportPhoto[] = toAdd.map((f) => ({
      id: uid("photo"),
      url: URL.createObjectURL(f),
      name: f.name,
      size: f.size,
    }));
    onChangePhotos([...photos, ...next]);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-xl font-semibold text-ink">รูปภาพและรายละเอียดเพิ่มเติม</h2>
        <p className="mt-1 text-sm text-ink/60">แนบรูปภาพได้สูงสุด 3 รูป (ไม่บังคับ) เพื่อช่วยให้เจ้าหน้าที่ประเมินสถานการณ์ได้แม่นยำขึ้น</p>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {photos.map((p) => (
          <div key={p.id} className="group relative aspect-square overflow-hidden rounded-lg border border-primary-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.url} alt={p.name} className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => onChangePhotos(photos.filter((x) => x.id !== p.id))}
              className="absolute right-1 top-1 rounded-full bg-ink/60 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
        {photos.length < 3 && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-primary-200 text-ink/40 hover:border-primary-400 hover:text-primary-600"
          >
            <ImagePlus className="h-6 w-6" />
            <span className="text-xs">เพิ่มรูป</span>
          </button>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      <div>
        <Label htmlFor="details">รายละเอียดเพิ่มเติม (ไม่บังคับ)</Label>
        <Textarea
          id="details"
          placeholder="เช่น การจราจรติดขัด รถเล็กผ่านไม่ได้ มีบ้านเรือนได้รับผลกระทบ..."
          value={details}
          onChange={(e) => onChangeDetails(e.target.value)}
        />
      </div>

      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={onBack} disabled={submitting}>
          ย้อนกลับ
        </Button>
        <Button type="button" onClick={onSubmit} disabled={submitting} variant="clay">
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitting ? "กำลังส่งรายงาน..." : "ส่งรายงาน"}
        </Button>
      </div>
    </div>
  );
}
