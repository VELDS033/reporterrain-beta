import { Badge } from "@/components/ui/badge";
import { ReportStatus } from "@/types";
import { statusLabel } from "@/lib/utils";

const variantMap: Record<ReportStatus, "default" | "success" | "warning" | "critical" | "outline"> = {
  draft: "outline",
  submitted: "default",
  validating: "warning",
  rejected: "critical",
  assigned: "warning",
  in_progress: "warning",
  resolved: "success",
};

export function StatusBadge({ status }: { status: ReportStatus }) {
  return <Badge variant={variantMap[status]}>{statusLabel(status)}</Badge>;
}
