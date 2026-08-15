import type { Metadata } from "next";
import { AnalyticsCharts } from "@/components/analytics-charts";
import { getFarmerDashboard } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";
import { displayCrop, formatGhs, formatPct } from "@/lib/utils";

export const metadata: Metadata = { title: "Analytics" };

export default async function AnalyticsPage() {
  const session = await requireFarmer();
  const { byCrop, charts } = await getFarmerDashboard(session.user.id);

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-[22px] font-semibold md:text-2xl">Analytics</h1>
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
                <p className="font-medium">{displayCrop(row.cropType)}</p>
                <p className="mt-2 font-mono text-sm tabular-nums text-muted-foreground">
                  {formatGhs(row.totalCost)} cost · {formatGhs(row.totalRevenue)}{" "}
                  revenue · {formatPct(row.profitMarginPct)}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
