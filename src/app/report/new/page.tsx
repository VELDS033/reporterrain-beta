import { AppShell } from "@/components/layout/AppShell";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { ReportWizard } from "@/components/report/ReportWizard";

export default function NewReportPage() {
  return (
    <ProtectedRoute>
      <AppShell>
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <ReportWizard />
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
