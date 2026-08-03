"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { WizardStepper } from "./WizardStepper";
import { StepLocation } from "./StepLocation";
import { StepWaterLevel } from "./StepWaterLevel";
import { StepPhotos } from "./StepPhotos";
import { ReportSuccess } from "./ReportSuccess";
import { useReportDraft } from "@/features/reports/useReportDraft";
import { useAuth } from "@/features/auth/AuthContext";
import { reportService } from "@/services/mock/reportService";
import { locationSchema, waterLevelSchema } from "@/lib/validations";
import { FloodReport } from "@/types";
import { useToast } from "@/components/ui/toast";
import { AlertCircle } from "lucide-react";

type Step = 1 | 2 | 3;

export function ReportWizard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { draft, save, clear, hydrated } = useReportDraft();
  const [step, setStep] = useState<Step>(1);
  const [locationError, setLocationError] = useState<string | undefined>();
  const [waterLevelError, setWaterLevelError] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [completedReport, setCompletedReport] = useState<FloodReport | null>(null);

  if (!hydrated) return null;

  if (completedReport) {
    return (
      <ReportSuccess
        report={completedReport}
        onSubmitAnother={() => {
          clear();
          setCompletedReport(null);
          setStep(1);
        }}
      />
    );
  }

  const goToStep2 = () => {
    const result = locationSchema.safeParse(draft.location);
    if (!result.success) {
      setLocationError(result.error.issues[0]?.message ?? "กรุณาปักหมุด/ระบุตำแหน่ง");
      return;
    }
    setLocationError(undefined);
    setStep(2);
  };

  const goToStep3 = () => {
    const result = waterLevelSchema.safeParse({
      waterLevelTier: draft.waterLevelTier,
      waterLevelCm: draft.waterLevelCm,
    });
    if (!result.success) {
      setWaterLevelError(result.error.issues[0]?.message ?? "กรุณาเลือกระดับน้ำและกรอกความสูง");
      return;
    }
    setWaterLevelError(undefined);
    setStep(3);
  };

  const handleSubmit = async () => {
    if (!user) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const report = await reportService.create({
        reporterId: user.id,
        reporterName: user.name,
        location: draft.location,
        waterLevelTier: draft.waterLevelTier!,
        waterLevelCm: draft.waterLevelCm!,
        photos: draft.photos,
        details: draft.details,
      });
      clear();
      setCompletedReport(report);
      toast({ title: "ส่งรายงานสำเร็จ", description: report.code, variant: "success" });
    } catch (e) {
      // Flowchart: "แจ้งข้อผิดพลาดให้ผู้ใช้กลับไปแก้ไขข้อมูล"
      setSubmitError(e instanceof Error ? e.message : "เกิดข้อผิดพลาด กรุณาลองใหม่");
      setStep(1);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <WizardStepper current={step} />

      {submitError && (
        <div className="flex items-center gap-2 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {submitError}
        </div>
      )}

      <Card>
        <CardContent className="p-6">
          {step === 1 && (
            <StepLocation
              value={draft.location}
              onChange={(location) => save({ location })}
              error={locationError}
              onNext={goToStep2}
            />
          )}
          {step === 2 && (
            <StepWaterLevel
              tier={draft.waterLevelTier}
              cm={draft.waterLevelCm}
              onChangeTier={(waterLevelTier) => save({ waterLevelTier })}
              onChangeCm={(waterLevelCm) => save({ waterLevelCm })}
              error={waterLevelError}
              onBack={() => setStep(1)}
              onNext={goToStep3}
            />
          )}
          {step === 3 && (
            <StepPhotos
              photos={draft.photos}
              details={draft.details}
              onChangePhotos={(photos) => save({ photos })}
              onChangeDetails={(details) => save({ details })}
              submitting={submitting}
              onBack={() => setStep(2)}
              onSubmit={handleSubmit}
            />
          )}
        </CardContent>
      </Card>

      <p className="text-center text-xs text-ink/40">ระบบบันทึกฉบับร่างอัตโนมัติ ข้อมูลจะไม่หายแม้ปิดหน้าต่างนี้</p>
    </div>
  );
}
