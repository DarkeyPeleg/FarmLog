import { AppHeader } from "@/components/app-header";
import { requireUser } from "@/lib/session";

export default async function AuthedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireUser();

  return (
    <div className="min-h-[100dvh] bg-background">
      <AppHeader
        user={{
          name: session.user.name,
          location: session.user.location,
          role: session.user.role,
        }}
      />
      <div className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-8">
        {children}
      </div>
    </div>
  );
}
