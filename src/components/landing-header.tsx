import Link from "next/link";
import { Brand } from "@/components/brand";
import { buttonVariants } from "@/components/ui/button";

export function LandingHeader() {
  return (
    <header className="h-16">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 md:px-6">
        <Brand />
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className={buttonVariants({ variant: "ghost" })}
          >
            Sign in
          </Link>
          <Link href="/register" className={buttonVariants()}>
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}
