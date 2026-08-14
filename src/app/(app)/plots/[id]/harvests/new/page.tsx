import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HarvestForm } from "@/components/harvest-form";
import { getOwnedPlot } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";

export const metadata: Metadata = { title: "Log harvest" };

export default async function NewHarvestPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireFarmer();
  const { id } = await params;
  const plot = await getOwnedPlot(id, session.user.id);
  if (!plot) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-[22px] font-semibold md:text-2xl">Log harvest</h1>
      <p className="text-sm text-muted-foreground">
        {plot.plotName} · {plot.unitOfMeasure}
      </p>
      <HarvestForm plotId={plot.id} unit={plot.unitOfMeasure} />
    </div>
  );
}
