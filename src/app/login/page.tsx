import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { LoginForm } from "@/components/login-form";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  const session = await getSession();
  if (session?.user) {
    redirect(session.user.role === "admin" ? "/admin" : "/dashboard");
  }

  return (
    <AuthShell
      title="Sign in"
      description="Log costs and harvests. See unit cost, revenue, and margin in GHS."
      switchHref="/register"
      switchLabel="Register"
      switchPrompt="No account?"
    >
      <LoginForm />
      <div className="mt-6 rounded-md bg-secondary p-4 text-sm">
        <p className="font-medium">Demo accounts</p>
        <dl className="mt-3 space-y-3">
          <div>
            <dt className="text-[12px] text-muted-foreground">Farmer</dt>
            <dd className="font-mono text-[13px] tabular-nums">
              ama@farmlog.test
            </dd>
            <dd className="font-mono text-[13px] tabular-nums text-muted-foreground">
              FarmLog2026!
            </dd>
          </div>
          <div>
            <dt className="text-[12px] text-muted-foreground">Admin</dt>
            <dd className="font-mono text-[13px] tabular-nums">
              admin@farmlog.test
            </dd>
            <dd className="font-mono text-[13px] tabular-nums text-muted-foreground">
              Admin2026!
            </dd>
          </div>
        </dl>
      </div>
    </AuthShell>
  );
}
