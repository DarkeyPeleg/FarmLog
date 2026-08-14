"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { users } from "@/db/schema";
import { requireUser } from "@/lib/session";
import {
  flattenError,
  profileSchema,
  type ActionState,
} from "@/lib/validations";

function emptyToNull(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export async function updateProfileAction(
  _prev: ActionState | undefined,
  formData: FormData,
): Promise<ActionState | undefined> {
  const session = await requireUser();
  const parsed = profileSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone") || undefined,
    location: formData.get("location") || undefined,
  });

  if (!parsed.success) {
    return flattenError(parsed.error);
  }

  await db
    .update(users)
    .set({
      name: parsed.data.name,
      phone: emptyToNull(parsed.data.phone),
      location: emptyToNull(parsed.data.location),
    })
    .where(eq(users.id, session.user.id));

  revalidatePath("/profile");
  revalidatePath("/dashboard");
  revalidatePath("/admin");
  return { success: "Profile saved." };
}
