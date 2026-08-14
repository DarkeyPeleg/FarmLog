"use server";

import { eq } from "drizzle-orm";
import { AuthError } from "next-auth";
import { redirect, unstable_rethrow } from "next/navigation";
import { signIn } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { hashPassword } from "@/lib/password";
import {
  flattenError,
  loginSchema,
  registerSchema,
  type ActionState,
} from "@/lib/validations";

function emptyToNull(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function readField(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

async function signInWithPassword(email: string, password: string) {
  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof AuthError && error.type === "CredentialsSignin") {
      return { error: "Email or password is wrong." };
    }
    return { error: "Could not sign in. Try again." };
  }
  return undefined;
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

  const passwordHash = await hashPassword(parsed.data.password);
  await db.insert(users).values({
    name: parsed.data.name,
    email: parsed.data.email,
    passwordHash,
    phone: emptyToNull(parsed.data.phone),
    location: emptyToNull(parsed.data.location),
    role: "farmer",
  });

  const signInError = await signInWithPassword(
    parsed.data.email,
    parsed.data.password,
  );
  if (signInError) {
    return { error: "Account created. Sign in failed. Try signing in." };
  }
  redirect("/dashboard");
}

export async function loginAction(
  _prev: ActionState | undefined,
  formData: FormData,
): Promise<ActionState | undefined> {
  const parsed = loginSchema.safeParse({
    email: readField(formData, "email"),
    password: readField(formData, "password"),
  });

  if (!parsed.success) {
    return flattenError(parsed.error);
  }

  const signInError = await signInWithPassword(
    parsed.data.email,
    parsed.data.password,
  );
  if (signInError) {
    return signInError;
  }
  redirect("/dashboard");
}
