import Image from "next/image";
import Link from "next/link";
import {
  ChartLine,
  MapPin,
  Notebook,
} from "@phosphor-icons/react/ssr";
import { LandingHeader } from "@/components/landing-header";
import { buttonVariants } from "@/components/ui/button";
import { getSession } from "@/lib/session";
import { formatGhs, formatPct, formatSignedGhs } from "@/lib/utils";

function Ctas({
  signedIn,
  homeHref,
  homeLabel,
}: {
  signedIn: boolean;
  homeHref: string;
  homeLabel: string;
}) {
  if (signedIn) {
    return (
      <Link href={homeHref} className={buttonVariants()}>
        {homeLabel}
      </Link>
    );
  }

  return (
    <>
      <Link href="/register" className={buttonVariants()}>
        Register
      </Link>
      <Link href="/login" className={buttonVariants({ variant: "outline" })}>
        Sign in
      </Link>
    </>
  );
}

export default async function HomePage() {
  const session = await getSession();
  const signedIn = Boolean(session?.user);
  const homeHref = session?.user?.role === "admin" ? "/admin" : "/dashboard";
  const homeLabel = session?.user?.role === "admin" ? "Stats" : "Dashboard";

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <LandingHeader
        signedIn={signedIn}
        homeHref={homeHref}
        homeLabel={homeLabel}
      />
      <main className="flex-1">
        <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 pt-10 md:grid-cols-12 md:gap-10 md:px-6 md:pt-16 lg:pt-20">
          <div className="md:col-span-5">
            <h1 className="max-w-xl text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
              See what a plot actually made.
            </h1>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted-foreground">
              Log costs and harvests. Get unit cost, revenue, and margin in GHS.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Ctas
                signedIn={signedIn}
                homeHref={homeHref}
                homeLabel={homeLabel}
              />
            </div>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-md border border-border md:col-span-7 md:aspect-auto md:min-h-112">
            <Image
              src="/images/hero-maize-field.png"
              alt="Maize plot in late season light"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </section>

        <section className="border-y border-border bg-secondary">
          <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-12">
            <p className="text-[13px] font-medium text-muted-foreground">
              Sample maize plot
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-6 lg:grid-cols-4">
              <div>
                <dt className="text-[13px] text-muted-foreground">Cost</dt>
                <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums md:text-[28px]">
                  {formatGhs(1200)}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-muted-foreground">Revenue</dt>
                <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums md:text-[28px]">
                  {formatGhs(3200)}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-muted-foreground">Profit</dt>
                <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums text-primary md:text-[28px]">
                  {formatSignedGhs(2000)}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-muted-foreground">Margin</dt>
                <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums md:text-[28px]">
                  {formatPct(62.5)}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
          <div className="grid gap-4 md:grid-cols-12">
            <article className="overflow-hidden rounded-md border border-border bg-card md:col-span-7">
              <div className="relative aspect-4/3 md:aspect-16/10">
                <Image
                  src="/images/fact-maize-crop.png"
                  alt="Close view of maize plants in a farm plot"
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 md:p-6">
                <h2 className="text-lg font-semibold">
                  Log every cost against a plot.
                </h2>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
                  Seeds and planting, fertilizer, pesticides, weeding,
                  irrigation, labour, and transport sit on the plot they belong
                  to.
                </p>
              </div>
            </article>
            <div className="grid gap-4 md:col-span-5">
              <article className="rounded-md bg-secondary p-5 md:p-6">
                <h2 className="text-lg font-semibold">
                  Record harvest in bags, kilograms, or crates.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Each harvest stores quantity, unit, and selling price per
                  unit.
                </p>
              </article>
              <article className="rounded-md border border-border bg-card p-5 md:p-6">
                <p className="text-[13px] text-muted-foreground">
                  Sample maize plot
                </p>
                <p className="mt-3 font-mono text-[28px] font-semibold tabular-nums text-primary">
                  {formatGhs(2000)}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  profit, {formatPct(62.5)} margin
                </p>
                <h2 className="mt-6 text-lg font-semibold">
                  Read unit cost and margin.
                </h2>
              </article>
            </div>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Keep the season in one place.
            </h2>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-muted-foreground">
              GPS, daily costs, harvests, and charts, tied to each plot.
            </p>
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <div className="flex gap-3">
                <MapPin size={20} weight="regular" className="mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium">Plots</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Name, crop, acres, GPS, and planting date.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Notebook
                  size={20}
                  weight="regular"
                  className="mt-0.5 shrink-0"
                />
                <div>
                  <h3 className="font-medium">Daily costs</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Seven activity types, each dated and in GHS.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <ChartLine
                  size={20}
                  weight="regular"
                  className="mt-0.5 shrink-0"
                />
                <div>
                  <h3 className="font-medium">Harvest and charts</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Quantity, unit, and selling price, then spend versus
                    revenue.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative mt-12 aspect-video overflow-hidden rounded-md border border-border md:aspect-21/9">
              <Image
                src="/images/harvest-bags.png"
                alt="Harvested maize in sacks at the edge of a plot"
                fill
                sizes="(max-width: 768px) 100vw, 80vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 text-sm md:px-6">
          <span>FarmLog</span>
          {signedIn ? (
            <Link href={homeHref} className="inline-flex min-h-11 items-center">
              {homeLabel}
            </Link>
          ) : (
            <Link href="/login" className="inline-flex min-h-11 items-center">
              Sign in
            </Link>
          )}
        </div>
      </footer>
    </div>
  );
}
