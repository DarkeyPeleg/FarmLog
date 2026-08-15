import { KpiStat } from "@/components/kpi-stat";
import type { ProfitResult } from "@/lib/profit-engine";
import { formatGhs, formatPct, formatSignedGhs } from "@/lib/utils";

export function PlotMetricsPanel({ metrics }: { metrics: ProfitResult }) {
  const profitTone =
    metrics.grossProfit > 0
      ? "profit"
      : metrics.grossProfit < 0
        ? "loss"
        : "default";

  return (
    <section className="lg:sticky lg:top-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border lg:grid-cols-5">
        <KpiStat
          label="Profit"
          value={formatSignedGhs(metrics.grossProfit)}
          tone={profitTone}
          embedded
          className="order-1 lg:order-4"
        />
        <KpiStat
          label="Margin"
          value={formatPct(metrics.profitMarginPct)}
          tone={profitTone}
          embedded
          className="order-2 lg:order-5"
        />
        <KpiStat
          label="Unit cost"
          value={formatGhs(metrics.unitCost)}
          embedded
          className="order-3 lg:order-1"
        />
        <KpiStat
          label="Cost per acre"
          value={formatGhs(metrics.costPerAcre)}
          embedded
          className="order-4 lg:order-2"
        />
        <KpiStat
          label="Revenue"
          value={formatGhs(metrics.totalRevenue)}
          embedded
          className="order-5 col-span-2 lg:order-3 lg:col-span-1"
        />
      </div>
    </section>
  );
}
