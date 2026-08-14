import type { Metadata } from "next";
import Link from "next/link";
import { AnalyticsCharts } from "@/components/analytics-charts";
import { EmptyState } from "@/components/empty-state";
import { KpiStat } from "@/components/kpi-stat";
import { PlotCard } from "@/components/plot-card";
import { buttonVariants } from "@/components/ui/button";
import { getFarmerDashboard } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";
import { formatGhs, formatPct, formatSignedGhs } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await requireFarmer();
  const { bundles, totals, byCrop, charts } = await getFarmerDashboard(
    session.user.id,
  );
  const profitTone =
    totals.grossProfit > 0 ? "profit" : totals.grossProfit < 0 ? "loss" : "default";

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[22px] font-semibold md:text-2xl">Dashboard</h1>
        <Link href="/plots/new" className={buttonVariants()}>
          New plot
        </Link>
      </div>
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiStat label="Total cost" value={formatGhs(totals.totalCost)} />
        <KpiStat label="Revenue" value={formatGhs(totals.totalRevenue)} />
        <KpiStat
          label="Profit"
          value={formatSignedGhs(totals.grossProfit)}
          tone={profitTone}
        />
        <KpiStat label="Margin" value={formatPct(totals.profitMarginPct)} />
      </section>
      <AnalyticsCharts
        monthly={charts.monthly}
        breakdown={charts.breakdown}
        unitCosts={charts.unitCosts}
      />
      {byCrop.length > 1 ? (
        <section>
          <h2 className="text-lg font-semibold">By crop</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {byCrop.map((row) => (
              <div
                key={row.cropType}
                className="rounded-md border border-border bg-card p-4"
              >
                <p className="font-medium">{row.cropType}</p>
                <p className="mt-2 font-mono text-sm tabular-nums text-muted-foreground">
                  {formatGhs(row.totalCost)} cost · {formatGhs(row.totalRevenue)}{" "}
                  revenue · {formatPct(row.profitMarginPct)}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
      <section>
        <h2 className="text-lg font-semibold">Plots</h2>
        {bundles.length === 0 ? (
          <div className="mt-3">
            <EmptyState message="No plots yet." />
          </div>
        ) : (
          <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {bundles.map((row) => (
              <PlotCard key={row.plot.id} plot={row.plot} metrics={row.metrics} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
