import {
  Basket,
  Broom,
  Drop,
  Flask,
  Package,
  Plant,
  SprayBottle,
  Truck,
  Users,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { DeleteRowButton } from "@/components/delete-row-button";
import { EmptyState } from "@/components/empty-state";
import { buttonVariants } from "@/components/ui/button";
import type { FarmActivity, HarvestLog } from "@/db/schema";
import { formatDate, formatGhs, toNumber } from "@/lib/utils";
import { activityLabel, unitLabels } from "@/lib/validations";

function ActivityIcon({ type }: { type: string }) {
  const className = "size-4 text-primary";
  switch (type) {
    case "seed":
    case "seed_planting":
      return <Plant className={className} weight="regular" />;
    case "fertilizer":
      return <Flask className={className} weight="regular" />;
    case "pesticide":
    case "pesticide_fungicide":
      return <SprayBottle className={className} weight="regular" />;
    case "weeding":
      return <Broom className={className} weight="regular" />;
    case "irrigation":
      return <Drop className={className} weight="regular" />;
    case "labour":
      return <Users className={className} weight="regular" />;
    case "transport":
      return <Truck className={className} weight="regular" />;
    default:
      return <Package className={className} weight="regular" />;
  }
}

function LedgerIcon({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary"
    >
      {children}
    </span>
  );
}

export function ActivityLedger({
  plotId,
  activities,
}: {
  plotId: string;
  activities: FarmActivity[];
}) {
  const hasRows = activities.length > 0;

  return (
    <section>
      <div className="mb-3 flex min-h-11 items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Activities</h2>
        {hasRows ? (
          <Link
            href={`/plots/${plotId}/activities/new`}
            className={buttonVariants()}
          >
            Log activity
          </Link>
        ) : null}
      </div>
      {hasRows ? (
        <ul className="overflow-hidden rounded-md border border-border bg-card">
          {activities.map((row) => (
            <li
              key={row.id}
              className="flex gap-3 border-b border-border p-4 last:border-b-0"
            >
              <LedgerIcon>
                <ActivityIcon type={row.activityType} />
              </LedgerIcon>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium">
                    {activityLabel(row.activityType)}
                  </p>
                  <p className="shrink-0 font-mono text-sm tabular-nums md:text-base">
                    {formatGhs(toNumber(row.costGhs))}
                  </p>
                </div>
                <div className="mt-1 flex items-center justify-between gap-3">
                  <p className="min-w-0 truncate text-[13px] text-muted-foreground">
                    {formatDate(row.activityDate)}
                    {row.description ? ` · ${row.description}` : ""}
                  </p>
                  <DeleteRowButton
                    plotId={plotId}
                    rowId={row.id}
                    kind="activity"
                    label={activityLabel(row.activityType)}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          message="No costs logged."
          actionHref={`/plots/${plotId}/activities/new`}
          actionLabel="Log activity"
        />
      )}
    </section>
  );
}

export function HarvestLedger({
  plotId,
  harvests,
}: {
  plotId: string;
  harvests: HarvestLog[];
}) {
  const hasRows = harvests.length > 0;

  return (
    <section>
      <div className="mb-3 flex min-h-11 items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Harvests</h2>
        {hasRows ? (
          <Link
            href={`/plots/${plotId}/harvests/new`}
            className={buttonVariants()}
          >
            Log harvest
          </Link>
        ) : null}
      </div>
      {hasRows ? (
        <ul className="overflow-hidden rounded-md border border-border bg-card">
          {harvests.map((row) => (
            <li
              key={row.id}
              className="flex gap-3 border-b border-border p-4 last:border-b-0"
            >
              <LedgerIcon>
                <Basket className="size-4 text-primary" weight="regular" />
              </LedgerIcon>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium">
                    {toNumber(row.quantity)}{" "}
                    {unitLabels[row.unitOfMeasure] ?? row.unitOfMeasure}
                  </p>
                  <p className="shrink-0 font-mono text-sm tabular-nums md:text-base">
                    {formatGhs(
                      toNumber(row.quantity) *
                        toNumber(row.marketPricePerUnit),
                    )}
                  </p>
                </div>
                <div className="mt-1 flex items-center justify-between gap-3">
                  <p className="min-w-0 truncate text-[13px] text-muted-foreground">
                    {formatDate(row.harvestDate)} ·{" "}
                    {formatGhs(toNumber(row.marketPricePerUnit))} each
                  </p>
                  <DeleteRowButton
                    plotId={plotId}
                    rowId={row.id}
                    kind="harvest"
                    label="harvest"
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          message="No harvest yet. Margin stays n/a until you log one."
          actionHref={`/plots/${plotId}/harvests/new`}
          actionLabel="Log harvest"
        />
      )}
    </section>
  );
}
