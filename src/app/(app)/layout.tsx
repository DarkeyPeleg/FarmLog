import { AppSidebar } from "@/components/app-sidebar";
import { getCurrentUser } from "@/lib/queries";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AuthedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireUser();
  const profile = await getCurrentUser(session.user.id);

  return (
    <div className="min-h-dvh bg-background md:flex">
      <AppSidebar
        user={{
          name: profile?.name ?? session.user.name,
          location: profile?.location ?? session.user.location,
          role: session.user.role,
        }}
      />
      <div className="min-w-0 flex-1">
        <div className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-8">
          {children}
        </div>
      </div>
    </div>
  );
}
