"use server";

import { hash } from "bcrypt";
import { eq } from "drizzle-orm";
import { signIn } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import {
  flattenError,
  registerSchema,
  type ActionState,
} from "@/lib/validations";
import { AuthError } from "next-auth";

function emptyToNull(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export async function registerAction(
  _prev: ActionState | undefined,
  formData: FormData,
): Promise<ActionState | undefined> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    phone: formData.get("phone") || undefined,
    location: formData.get("location") || undefined,
  });

  if (!parsed.success) {
    return flattenError(parsed.error);
  }

  const [existing] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, parsed.data.email))
    .limit(1);

  if (existing) {
    return {
      error: "An account with this email already exists.",
      fieldErrors: { email: ["Use a different email."] },
    };
  }

  const passwordHash = await hash(parsed.data.password, 12);
  await db.insert(users).values({
    name: parsed.data.name,
    email: parsed.data.email,
    passwordHash,
    phone: emptyToNull(parsed.data.phone),
    location: emptyToNull(parsed.data.location),
    role: "farmer",
  });

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo: "/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Account created. Sign in failed. Try signing in." };
    }
    throw error;
  }
}

export async function loginAction(
  _prev: ActionState | undefined,
  formData: FormData,
): Promise<ActionState | undefined> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Email or password is wrong." };
    }
    throw error;
  }
}
