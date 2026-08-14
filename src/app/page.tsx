import Image from "next/image";
import Link from "next/link";
import { getSession } from "@/lib/session";
import { Brand } from "@/components/brand";
import { LandingHeader } from "@/components/landing-header";
import { buttonVariants } from "@/components/ui/button";
import { formatGhs, formatPct } from "@/lib/utils";

export default async function HomePage() {
  const session = await getSession();
  const signedIn = Boolean(session?.user);
  const homeHref = session?.user?.role === "admin" ? "/admin" : "/dashboard";

  return (
    <div className="flex min-h-[100dvh] flex-col">
      {signedIn ? (
        <header className="h-16">
          <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 md:px-6">
            <Brand />
          </div>
        </header>
      ) : (
        <LandingHeader />
      )}
      <main className="flex-1">
        <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-16 pt-10 md:grid-cols-2 md:gap-12 md:px-6 md:pt-16 lg:pt-20">
          <div>
            <h1 className="max-w-xl text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
              See what a plot actually made.
            </h1>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted-foreground">
              Log costs and harvests. Get unit cost, revenue, and margin in GHS.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {signedIn ? (
                <Link href={homeHref} className={buttonVariants()}>
                  {session?.user?.role === "admin" ? "Stats" : "Dashboard"}
                </Link>
              ) : (
                <>
                  <Link href="/register" className={buttonVariants()}>
                    Register
                  </Link>
                  <Link
                    href="/login"
                    className={buttonVariants({ variant: "outline" })}
                  >
                    Sign in
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-border md:aspect-[5/4]">
            <Image
              src="/images/hero-maize-field.png"
              alt="Maize plot in late season light"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </section>
        <section className="mx-auto grid max-w-7xl gap-4 px-4 pb-20 md:grid-cols-3 md:px-6">
          <article className="overflow-hidden rounded-md border border-border bg-card">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/fact-maize-crop.png"
                alt="Close view of maize plants in a farm plot"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="text-lg font-semibold">Log every cost against a plot.</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Seed, fertiliser, labour, and the rest sit on the plot they belong to.
              </p>
            </div>
          </article>
          <article className="rounded-md bg-secondary p-6">
              <h2 className="text-lg font-semibold">Record harvest in bags, kilograms, or crates.</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Each harvest stores quantity, unit, and selling price per unit.
              </p>
          </article>
          <article className="rounded-md border border-border bg-card p-6">
            <p className="text-[12px] text-muted-foreground">Sample maize plot</p>
            <p className="mt-3 font-mono text-[28px] font-semibold tabular-nums text-primary">
              {formatGhs(2000)}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              profit · {formatPct(62.5)} margin
            </p>
            <h2 className="mt-6 text-lg font-semibold">Read unit cost and margin.</h2>
          </article>
        </section>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 text-sm md:px-6">
          <span>FarmLog</span>
          {signedIn ? (
            <Link href={homeHref} className="min-h-11 inline-flex items-center">
              {session?.user?.role === "admin" ? "Stats" : "Dashboard"}
            </Link>
          ) : (
            <Link href="/login" className="min-h-11 inline-flex items-center">
              Sign in
            </Link>
          )}
        </div>
      </footer>
    </div>
  );
}
