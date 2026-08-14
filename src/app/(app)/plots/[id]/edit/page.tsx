import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DeletePlotButton } from "@/components/delete-plot-button";
import { PlotForm } from "@/components/plot-form";
import { getPlotBundle } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";

export const metadata: Metadata = { title: "Edit plot" };

export default async function EditPlotPage({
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

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[22px] font-semibold md:text-2xl">Edit plot</h1>
        <DeletePlotButton
          plotId={bundle.plot.id}
          plotName={bundle.plot.plotName}
        />
      </div>
      <PlotForm plot={bundle.plot} unitLocked={bundle.harvests.length > 0} />
    </div>
  );
}
