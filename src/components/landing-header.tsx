import Link from "next/link";
import { Brand } from "@/components/brand";
import { buttonVariants } from "@/components/ui/button";

export function LandingHeader({
  signedIn,
  homeHref,
  homeLabel,
}: {
  signedIn: boolean;
  homeHref: string;
  homeLabel: string;
}) {
  return (
    <header className="sticky top-0 z-20 h-16 w-full border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="flex h-full items-center justify-between px-4 md:px-8">
        <Brand />
        <div className="flex items-center gap-2">
          {signedIn ? (
            <Link href={homeHref} className={buttonVariants()}>
              {homeLabel}
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className={buttonVariants({ variant: "ghost" })}
              >
                Sign in
              </Link>
              <Link href="/register" className={buttonVariants()}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
