import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeletePlotButton } from "@/components/delete-plot-button";
import { DeleteRowButton } from "@/components/delete-row-button";
import { EmptyState } from "@/components/empty-state";
import { KpiStat } from "@/components/kpi-stat";
import { StatusBadge } from "@/components/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { getPlotBundle } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";
import {
  formatAcres,
  formatDate,
  formatGhs,
  formatPct,
  formatSignedGhs,
  toNumber,
} from "@/lib/utils";
import { activityLabel, unitLabels } from "@/lib/validations";
import { getPlotForecast } from "@/lib/weather";
import { WeatherForecast } from "@/components/weather-forecast";

export const metadata: Metadata = { title: "Plot" };

export default async function PlotDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireFarmer();
  const { id } = await params;
  const bundle = await getPlotBundle(id, session.user.id);
  if (!bundle) {
    notFound();
  }

  const { plot, activities, harvests, metrics } = bundle;
  const profitTone =
    metrics.grossProfit > 0 ? "profit" : metrics.grossProfit < 0 ? "loss" : "default";
  const forecast = await getPlotForecast(
    toNumber(plot.latitude),
    toNumber(plot.longitude),
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[22px] font-semibold md:text-2xl">
              {plot.plotName}
            </h1>
            <StatusBadge status={plot.status} />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {plot.cropType} · {formatAcres(toNumber(plot.acreage))} · planted{" "}
            {formatDate(plot.plantingDate)} · {toNumber(plot.latitude).toFixed(4)},{" "}
            {toNumber(plot.longitude).toFixed(4)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/plots/${plot.id}/edit`}
            className={buttonVariants({ variant: "outline" })}
          >
            Edit plot
          </Link>
          <DeletePlotButton plotId={plot.id} plotName={plot.plotName} />
        </div>
      </div>

      <section className="grid grid-cols-2 gap-3 lg:sticky lg:top-6 lg:grid-cols-5">
        <KpiStat label="Unit cost" value={formatGhs(metrics.unitCost)} />
        <KpiStat label="Cost per acre" value={formatGhs(metrics.costPerAcre)} />
        <KpiStat label="Revenue" value={formatGhs(metrics.totalRevenue)} />
        <KpiStat
          label="Profit"
          value={formatSignedGhs(metrics.grossProfit)}
          tone={profitTone}
        />
        <KpiStat label="Margin" value={formatPct(metrics.profitMarginPct)} />
      </section>

      <WeatherForecast days={forecast} />

      <div className="grid gap-8 lg:grid-cols-2">
        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">Activities</h2>
            <Link
              href={`/plots/${plot.id}/activities/new`}
              className={buttonVariants()}
            >
              Log activity
            </Link>
          </div>
          {activities.length === 0 ? (
            <EmptyState message="No costs logged." />
          ) : (
            <ul className="divide-y divide-border rounded-md border border-border bg-card">
              {activities.map((row) => (
                <li
                  key={row.id}
                  className="flex flex-col gap-2 p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="font-medium">
                      {activityLabel(row.activityType)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(row.activityDate)} · {row.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono tabular-nums">
                      {formatGhs(toNumber(row.costGhs))}
                    </p>
                    <DeleteRowButton
                      plotId={plot.id}
                      rowId={row.id}
                      kind="activity"
                      label={activityLabel(row.activityType)}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">Harvests</h2>
            <Link
              href={`/plots/${plot.id}/harvests/new`}
              className={buttonVariants()}
            >
              Log harvest
            </Link>
          </div>
          {harvests.length === 0 ? (
            <EmptyState message="No harvest yet. Margin stays n/a until you log one." />
          ) : (
            <ul className="divide-y divide-border rounded-md border border-border bg-card">
              {harvests.map((row) => (
                <li
                  key={row.id}
                  className="flex flex-col gap-2 p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="font-medium">
                      {toNumber(row.quantity)}{" "}
                      {unitLabels[row.unitOfMeasure] ?? row.unitOfMeasure}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(row.harvestDate)} ·{" "}
                      {formatGhs(toNumber(row.marketPricePerUnit))} each
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono tabular-nums">
                      {formatGhs(
                        toNumber(row.quantity) * toNumber(row.marketPricePerUnit),
                      )}
                    </p>
                    <DeleteRowButton
                      plotId={plot.id}
                      rowId={row.id}
                      kind="harvest"
                      label="harvest"
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
