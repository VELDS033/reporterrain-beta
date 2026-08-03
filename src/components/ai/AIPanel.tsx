"use client";

import { useEffect, useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { aiService } from "@/services/mock/aiService";
import { AISuggestion } from "@/types";

export function AIPanel({ reportId, context }: { reportId: string; context: string }) {
  const [suggestion, setSuggestion] = useState<AISuggestion | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    aiService.summarizeReport(reportId, context).then((s) => {
      if (active) {
        setSuggestion(s);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [reportId, context]);

  return (
    <Card className="border-primary-200 bg-primary-50/50">
      <CardContent className="p-5">
        <div className="mb-2 flex items-center gap-2 text-primary-700">
          <Sparkles className="h-4 w-4" />
          <p className="text-sm font-semibold">AI ช่วยสรุปและแนะนำ</p>
        </div>
        {loading ? (
          <div className="flex items-center gap-2 text-sm text-ink/50">
            <Loader2 className="h-4 w-4 animate-spin" /> กำลังวิเคราะห์ข้อมูล...
          </div>
        ) : suggestion ? (
          <div className="space-y-2 text-sm text-ink/70">
            <p>{suggestion.summary}</p>
            <p className="font-medium text-ink">คำแนะนำ: {suggestion.recommendation}</p>
            <p className="text-xs text-ink/40">ความเชื่อมั่น {Math.round(suggestion.confidence * 100)}%</p>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
