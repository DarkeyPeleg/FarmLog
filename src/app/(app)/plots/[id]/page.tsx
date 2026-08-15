import { ArrowLeft, MapPin } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CropGlyph } from "@/components/crop-glyph";
import { DeletePlotButton } from "@/components/delete-plot-button";
import {
  ActivityLedger,
  HarvestLedger,
} from "@/components/plot-ledger";
import { PlotMetricsPanel } from "@/components/plot-metrics-panel";
import { PlotStatusButton } from "@/components/plot-status-button";
import { StatusBadge } from "@/components/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { getPlotBundle } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";
import {
  displayCrop,
  formatAcres,
  formatDate,
  formatGps,
  toNumber,
} from "@/lib/utils";
import { unitLabels } from "@/lib/validations";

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

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <Link
          href="/plots"
          className="inline-flex min-h-11 w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <ArrowLeft className="size-4" weight="regular" />
          Plots
        </Link>

        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="flex items-start gap-3">
            <CropGlyph crop={plot.cropType} className="size-12" />
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-[22px] font-semibold md:text-2xl">
                  {plot.plotName}
                </h1>
                <StatusBadge status={plot.status} />
              </div>
              <p className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" weight="regular" />
                {formatGps(
                  toNumber(plot.latitude),
                  toNumber(plot.longitude),
                )}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <PlotStatusButton plotId={plot.id} status={plot.status} />
            <Link
              href={`/plots/${plot.id}/edit`}
              className={buttonVariants({ variant: "outline" })}
            >
              Edit plot
            </Link>
            <DeletePlotButton plotId={plot.id} plotName={plot.plotName} />
          </div>
        </div>

        <dl className="grid grid-cols-2 overflow-hidden rounded-md border border-border bg-card sm:grid-cols-4">
          <div className="border-b border-r border-border px-3 py-3 sm:border-b-0">
            <dt className="text-[12px] text-muted-foreground">Crop</dt>
            <dd className="mt-1 text-sm font-medium">
              {displayCrop(plot.cropType)}
            </dd>
          </div>
          <div className="border-b border-border px-3 py-3 sm:border-b-0 sm:border-r">
            <dt className="text-[12px] text-muted-foreground">Acreage</dt>
            <dd className="mt-1 text-sm font-medium">
              {formatAcres(toNumber(plot.acreage))}
            </dd>
          </div>
          <div className="border-r border-border px-3 py-3">
            <dt className="text-[12px] text-muted-foreground">Planted</dt>
            <dd className="mt-1 text-sm font-medium">
              {formatDate(plot.plantingDate)}
            </dd>
          </div>
          <div className="px-3 py-3">
            <dt className="text-[12px] text-muted-foreground">Harvest unit</dt>
            <dd className="mt-1 text-sm font-medium">
              {unitLabels[plot.unitOfMeasure] ?? plot.unitOfMeasure}
            </dd>
          </div>
        </dl>
      </div>

      <PlotMetricsPanel metrics={metrics} />

      <div className="grid gap-8 lg:grid-cols-2">
        <ActivityLedger plotId={plot.id} activities={activities} />
        <HarvestLedger plotId={plot.id} harvests={harvests} />
      </div>
    </div>
  );
}
