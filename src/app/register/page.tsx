import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { RegisterForm } from "@/components/register-form";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Register" };

export default async function RegisterPage() {
  const session = await getSession();
  if (session?.user) {
    redirect(session.user.role === "admin" ? "/admin" : "/dashboard");
  }

  return (
    <AuthShell
      title="Register"
      description="Create an account, add a plot, and start logging costs in GHS."
      switchHref="/login"
      switchLabel="Sign in"
      switchPrompt="Already have an account?"
    >
      <RegisterForm />
    </AuthShell>
  );
}
