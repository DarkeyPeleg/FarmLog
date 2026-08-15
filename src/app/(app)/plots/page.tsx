import { Plus } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { PlotCard } from "@/components/plot-card";
import { buttonVariants } from "@/components/ui/button";
import { getFarmerDashboard } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";
import { formatAcres, toNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Plots" };

export default async function PlotsPage() {
  const session = await requireFarmer();
  const { bundles } = await getFarmerDashboard(session.user.id);
  const totalAcres = bundles.reduce(
    (sum, row) => sum + toNumber(row.plot.acreage),
    0,
  );
  const plotCount =
    bundles.length === 1 ? "1 plot" : `${bundles.length} plots`;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-semibold md:text-2xl">Plots</h1>
          {bundles.length > 0 ? (
            <p className="mt-1 text-sm text-muted-foreground">
              {plotCount} · {formatAcres(totalAcres)}
            </p>
          ) : null}
        </div>
        <Link href="/plots/new" className={buttonVariants()}>
          <Plus className="size-5" weight="regular" />
          New plot
        </Link>
      </div>
      {bundles.length === 0 ? (
        <EmptyState message="No plots yet." />
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {bundles.map((row) => (
            <PlotCard key={row.plot.id} plot={row.plot} metrics={row.metrics} />
          ))}
        </div>
      )}
    </div>
  );
}
