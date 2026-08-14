import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProfileForm } from "@/components/profile-form";
import { getCurrentUser } from "@/lib/queries";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const session = await requireUser();
  const user = await getCurrentUser(session.user.id);
  if (!user) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-[22px] font-semibold md:text-2xl">Profile</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Name, phone, and location used on this account.
        </p>
      </div>
      <ProfileForm
        name={user.name}
        email={user.email}
        phone={user.phone}
        location={user.location}
      />
    </div>
  );
}
