"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { farmActivities } from "@/db/schema";
import { getOwnedPlot } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";
import {
  activitySchema,
  flattenError,
  type ActionState,
} from "@/lib/validations";

export async function createActivityAction(
  plotId: string,
  _prev: ActionState | undefined,
  formData: FormData,
): Promise<ActionState | undefined> {
  const session = await requireFarmer();
  const plot = await getOwnedPlot(plotId, session.user.id);
  if (!plot) {
    return { error: "Plot not found." };
  }

  const parsed = activitySchema.safeParse({
    activityType: formData.get("activityType"),
    description: formData.get("description"),
    costGhs: formData.get("costGhs"),
    activityDate: formData.get("activityDate"),
  });

  if (!parsed.success) {
    return flattenError(parsed.error);
  }

  await db.insert(farmActivities).values({
    plotId,
    activityType: parsed.data.activityType,
    description: parsed.data.description,
    costGhs: parsed.data.costGhs.toFixed(2),
    activityDate: parsed.data.activityDate,
  });

  revalidatePath(`/plots/${plotId}`);
  revalidatePath("/dashboard");
  revalidatePath("/analytics");
  redirect(`/plots/${plotId}`);
}
