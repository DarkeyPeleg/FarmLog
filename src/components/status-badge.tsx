import { Badge } from "@/components/ui/badge";
import type { PlotStatus } from "@/db/schema";
import { plotStatusLabels } from "@/lib/validations";

export function StatusBadge({ status }: { status: PlotStatus }) {
  const variant =
    status === "active"
      ? "forest"
      : status === "harvested"
        ? "muted"
        : "outline";
  return <Badge variant={variant}>{plotStatusLabels[status]}</Badge>;
}
