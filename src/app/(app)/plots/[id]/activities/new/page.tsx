import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ActivityForm } from "@/components/activity-form";
import { getOwnedPlot } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";

export const metadata: Metadata = { title: "Log activity" };

export default async function NewActivityPage({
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
      <h1 className="text-[22px] font-semibold md:text-2xl">Log activity</h1>
      <p className="text-sm text-muted-foreground">{plot.plotName}</p>
      <ActivityForm plotId={plot.id} />
    </div>
  );
}
