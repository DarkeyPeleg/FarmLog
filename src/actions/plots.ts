"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { farmActivities, harvestLogs, plots } from "@/db/schema";
import { getOwnedPlot } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";
import {
  flattenError,
  plotSchema,
  plotStatuses,
  type ActionState,
} from "@/lib/validations";

export async function createPlotAction(
  _prev: ActionState | undefined,
  formData: FormData,
): Promise<ActionState | undefined> {
  const session = await requireFarmer();
  const parsed = plotSchema.safeParse({
    plotName: formData.get("plotName"),
    cropType: formData.get("cropType"),
    acreage: formData.get("acreage"),
    latitude: formData.get("latitude"),
    longitude: formData.get("longitude"),
    plantingDate: formData.get("plantingDate"),
    unitOfMeasure: formData.get("unitOfMeasure"),
  });

  if (!parsed.success) {
    return flattenError(parsed.error);
  }

  const [created] = await db
    .insert(plots)
    .values({
      userId: session.user.id,
      plotName: parsed.data.plotName,
      cropType: parsed.data.cropType,
      acreage: parsed.data.acreage.toFixed(2),
      latitude: parsed.data.latitude.toFixed(6),
      longitude: parsed.data.longitude.toFixed(6),
      plantingDate: parsed.data.plantingDate,
      unitOfMeasure: parsed.data.unitOfMeasure,
      status: "active",
    })
    .returning({ id: plots.id });

  revalidatePath("/dashboard");
  revalidatePath("/analytics");
  revalidatePath("/plots");
  redirect(`/plots/${created.id}`);
}

export async function updatePlotAction(
  plotId: string,
  _prev: ActionState | undefined,
  formData: FormData,
): Promise<ActionState | undefined> {
  const session = await requireFarmer();
  const existing = await getOwnedPlot(plotId, session.user.id);
  if (!existing) {
    return { error: "Plot not found." };
  }

  const parsed = plotSchema.safeParse({
    plotName: formData.get("plotName"),
    cropType: formData.get("cropType"),
    acreage: formData.get("acreage"),
    latitude: formData.get("latitude"),
    longitude: formData.get("longitude"),
    plantingDate: formData.get("plantingDate"),
    unitOfMeasure: formData.get("unitOfMeasure"),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    return flattenError(parsed.error);
  }

  await db
    .update(plots)
    .set({
      plotName: parsed.data.plotName,
      cropType: parsed.data.cropType,
      acreage: parsed.data.acreage.toFixed(2),
      latitude: parsed.data.latitude.toFixed(6),
      longitude: parsed.data.longitude.toFixed(6),
      plantingDate: parsed.data.plantingDate,
      unitOfMeasure: parsed.data.unitOfMeasure,
      status: parsed.data.status ?? existing.status,
    })
    .where(and(eq(plots.id, plotId), eq(plots.userId, session.user.id)));

  revalidatePath("/dashboard");
  revalidatePath("/analytics");
  revalidatePath("/plots");
  revalidatePath(`/plots/${plotId}`);
  redirect(`/plots/${plotId}`);
}

export async function setPlotStatusAction(
  plotId: string,
  status: (typeof plotStatuses)[number],
): Promise<void> {
  const session = await requireFarmer();
  const existing = await getOwnedPlot(plotId, session.user.id);
  if (!existing) {
    return;
  }
  if (!plotStatuses.includes(status)) {
    return;
  }

  await db
    .update(plots)
    .set({ status })
    .where(and(eq(plots.id, plotId), eq(plots.userId, session.user.id)));

  revalidatePath("/dashboard");
  revalidatePath("/plots");
  revalidatePath(`/plots/${plotId}`);
}

export async function deletePlotAction(plotId: string): Promise<ActionState | undefined> {
  const session = await requireFarmer();
  const existing = await getOwnedPlot(plotId, session.user.id);
  if (!existing) {
    return { error: "Plot not found." };
  }

  await db
    .delete(plots)
    .where(and(eq(plots.id, plotId), eq(plots.userId, session.user.id)));

  revalidatePath("/dashboard");
  revalidatePath("/analytics");
  revalidatePath("/plots");
  redirect("/plots");
}

export async function deleteActivityAction(
  plotId: string,
  activityId: string,
): Promise<ActionState | undefined> {
  const session = await requireFarmer();
  const existing = await getOwnedPlot(plotId, session.user.id);
  if (!existing) {
    return { error: "Plot not found." };
  }

  await db
    .delete(farmActivities)
    .where(
      and(eq(farmActivities.id, activityId), eq(farmActivities.plotId, plotId)),
    );

  revalidatePath(`/plots/${plotId}`);
  revalidatePath("/dashboard");
  revalidatePath("/analytics");
}

export async function deleteHarvestAction(
  plotId: string,
  harvestId: string,
): Promise<ActionState | undefined> {
  const session = await requireFarmer();
  const existing = await getOwnedPlot(plotId, session.user.id);
  if (!existing) {
    return { error: "Plot not found." };
  }

  await db
    .delete(harvestLogs)
    .where(and(eq(harvestLogs.id, harvestId), eq(harvestLogs.plotId, plotId)));

  revalidatePath(`/plots/${plotId}`);
  revalidatePath("/dashboard");
  revalidatePath("/analytics");
}
