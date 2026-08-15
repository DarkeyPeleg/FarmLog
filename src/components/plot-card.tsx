import Link from "next/link";
import { CropGlyph } from "@/components/crop-glyph";
import { StatusBadge } from "@/components/status-badge";
import type { Plot } from "@/db/schema";
import type { ProfitResult } from "@/lib/profit-engine";
import {
  cn,
  displayCrop,
  formatAcres,
  formatGhs,
  formatPct,
  toNumber,
} from "@/lib/utils";

export function PlotCard({
  plot,
  metrics,
}: {
  plot: Plot;
  metrics: ProfitResult;
}) {
  const marginTone =
    metrics.profitMarginPct === null
      ? "default"
      : metrics.profitMarginPct > 0
        ? "profit"
        : metrics.profitMarginPct < 0
          ? "loss"
          : "default";

  return (
    <Link
      href={`/plots/${plot.id}`}
      aria-label={`${plot.plotName}, ${displayCrop(plot.cropType)}, ${plot.status}`}
      className={cn(
        "block cursor-pointer rounded-md border border-border bg-card p-4 transition-colors duration-200 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        (plot.status === "inactive" || plot.status === "archived") &&
          "opacity-70",
      )}
    >
      <div className="flex items-start gap-3">
        <CropGlyph crop={plot.cropType} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-semibold md:text-lg">
              {plot.plotName}
            </h3>
            <StatusBadge status={plot.status} />
          </div>
          <p className="mt-1 text-[13px] text-muted-foreground">
            {displayCrop(plot.cropType)} · {formatAcres(toNumber(plot.acreage))}
          </p>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-2">
        <div className="rounded-sm bg-secondary px-2 py-2">
          <dt className="text-[12px] text-muted-foreground">Cost</dt>
          <dd className="mt-1 font-mono text-sm tabular-nums">
            {formatGhs(metrics.totalCost)}
          </dd>
        </div>
        <div className="rounded-sm bg-secondary px-2 py-2">
          <dt className="text-[12px] text-muted-foreground">Revenue</dt>
          <dd className="mt-1 font-mono text-sm tabular-nums">
            {formatGhs(metrics.totalRevenue)}
          </dd>
        </div>
        <div className="rounded-sm bg-secondary px-2 py-2">
          <dt className="text-[12px] text-muted-foreground">Margin</dt>
          <dd
            className={cn(
              "mt-1 font-mono text-sm tabular-nums",
              marginTone === "profit" && "text-primary",
              marginTone === "loss" && "text-destructive",
            )}
          >
            {formatPct(metrics.profitMarginPct)}
          </dd>
        </div>
      </dl>
    </Link>
  );
}
