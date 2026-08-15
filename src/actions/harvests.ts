"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { harvestLogs } from "@/db/schema";
import { getOwnedPlot } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";
import {
  flattenError,
  harvestSchema,
  type ActionState,
} from "@/lib/validations";

export async function createHarvestAction(
  plotId: string,
  _prev: ActionState | undefined,
  formData: FormData,
): Promise<ActionState | undefined> {
  const session = await requireFarmer();
  const plot = await getOwnedPlot(plotId, session.user.id);
  if (!plot) {
    return { error: "Plot not found." };
  }

  const parsed = harvestSchema.safeParse({
    quantity: formData.get("quantity"),
    unitOfMeasure: formData.get("unitOfMeasure"),
    marketPricePerUnit: formData.get("marketPricePerUnit"),
    harvestDate: formData.get("harvestDate"),
  });

  if (!parsed.success) {
    return flattenError(parsed.error);
  }

  await db.insert(harvestLogs).values({
    plotId,
    quantity: parsed.data.quantity.toFixed(2),
    unitOfMeasure: parsed.data.unitOfMeasure,
    marketPricePerUnit: parsed.data.marketPricePerUnit.toFixed(2),
    harvestDate: parsed.data.harvestDate,
  });

  revalidatePath(`/plots/${plotId}`);
  revalidatePath("/dashboard");
  revalidatePath("/analytics");
  redirect(`/plots/${plotId}`);
}
