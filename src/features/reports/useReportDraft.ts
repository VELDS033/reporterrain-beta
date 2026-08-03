"use client";

import { useCallback, useEffect, useState } from "react";
import { ReportDraft } from "@/types";

const DRAFT_KEY = "reporterrain_report_draft";

const emptyDraft: ReportDraft = {
  location: { point: null, street: "", subDistrict: "", district: "" },
  waterLevelTier: null,
  waterLevelCm: null,
  photos: [],
  details: "",
  updatedAt: new Date().toISOString(),
};

export function useReportDraft() {
  const [draft, setDraft] = useState<ReportDraft>(emptyDraft);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (raw) {
      try {
        setDraft(JSON.parse(raw));
      } catch {
        /* ignore corrupt draft */
      }
    }
    setHydrated(true);
  }, []);

  const save = useCallback((patch: Partial<ReportDraft>) => {
    setDraft((prev) => {
      const next = { ...prev, ...patch, updatedAt: new Date().toISOString() };
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    window.localStorage.removeItem(DRAFT_KEY);
    setDraft(emptyDraft);
  }, []);

  return { draft, save, clear, hydrated };
}
