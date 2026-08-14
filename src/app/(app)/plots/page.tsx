import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { PlotCard } from "@/components/plot-card";
import { buttonVariants } from "@/components/ui/button";
import { getFarmerDashboard } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";

export const metadata: Metadata = { title: "Plots" };

export default async function PlotsPage() {
  const session = await requireFarmer();
  const { bundles } = await getFarmerDashboard(session.user.id);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[22px] font-semibold md:text-2xl">Plots</h1>
        <Link href="/plots/new" className={buttonVariants()}>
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
