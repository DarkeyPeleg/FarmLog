import type { Metadata } from "next";
import { KpiStat } from "@/components/kpi-stat";
import { getAdminCounts } from "@/lib/queries";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = { title: "Stats" };

export default async function AdminPage() {
  await requireAdmin();
  const counts = await getAdminCounts();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-[22px] font-semibold md:text-2xl">Stats</h1>
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <KpiStat label="Farmers" value={String(counts.farmers)} />
        <KpiStat label="Plots" value={String(counts.plots)} />
        <KpiStat label="Harvests" value={String(counts.harvests)} />
      </section>
    </div>
  );
}
