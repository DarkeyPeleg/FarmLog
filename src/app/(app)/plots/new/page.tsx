import type { Metadata } from "next";
import { PlotForm } from "@/components/plot-form";
import { requireFarmer } from "@/lib/session";

export const metadata: Metadata = { title: "New plot" };

export default async function NewPlotPage() {
  await requireFarmer();
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-[22px] font-semibold md:text-2xl">New plot</h1>
      <PlotForm />
    </div>
  );
}
