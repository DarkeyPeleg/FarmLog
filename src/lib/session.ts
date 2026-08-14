import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { auth } from "@/auth";

export async function getSession() {
  try {
    return await auth();
  } catch (error) {
    if (error instanceof AuthError) {
      return null;
    }
    return null;
  }
}

export async function requireUser() {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/login");
  }
  return session;
}

export async function requireFarmer() {
  const session = await requireUser();
  if (session.user.role !== "farmer") {
    redirect("/admin");
  }
  return session;
}

export async function requireAdmin() {
  const session = await requireUser();
  if (session.user.role !== "admin") {
    redirect("/dashboard");
  }
  return session;
}
