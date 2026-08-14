import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  farmActivities,
  harvestLogs,
  plots,
  users,
  type FarmActivity,
  type HarvestLog,
  type Plot,
} from "@/db/schema";
import { computeProfit, rollupByCrop } from "@/lib/profit-engine";
import { toNumber } from "@/lib/utils";

function asEnginePlot(plot: Plot, activities: FarmActivity[], harvests: HarvestLog[]) {
  return {
    cropType: plot.cropType,
    acreage: toNumber(plot.acreage),
    activities: activities.map((row) => ({ costGhs: toNumber(row.costGhs) })),
    harvests: harvests.map((row) => ({
      quantity: toNumber(row.quantity),
      marketPricePerUnit: toNumber(row.marketPricePerUnit),
    })),
  };
}

export async function getOwnedPlot(plotId: string, userId: string) {
  const [plot] = await db
    .select()
    .from(plots)
    .where(and(eq(plots.id, plotId), eq(plots.userId, userId)))
    .limit(1);
  return plot ?? null;
}

export async function getPlotBundle(plotId: string, userId: string) {
  const plot = await getOwnedPlot(plotId, userId);
  if (!plot) {
    return null;
  }

  const [activities, harvests] = await Promise.all([
    db
      .select()
      .from(farmActivities)
      .where(eq(farmActivities.plotId, plotId))
      .orderBy(desc(farmActivities.activityDate), desc(farmActivities.createdAt)),
    db
      .select()
      .from(harvestLogs)
      .where(eq(harvestLogs.plotId, plotId))
      .orderBy(desc(harvestLogs.harvestDate), desc(harvestLogs.createdAt)),
  ]);

  return {
    plot,
    activities,
    harvests,
    metrics: computeProfit(asEnginePlot(plot, activities, harvests)),
  };
}

export async function getFarmerDashboard(userId: string) {
  const farmerPlots = await db
    .select()
    .from(plots)
    .where(eq(plots.userId, userId))
    .orderBy(desc(plots.createdAt));

  const bundles = await Promise.all(
    farmerPlots.map(async (plot) => {
      const [activities, harvests] = await Promise.all([
        db.select().from(farmActivities).where(eq(farmActivities.plotId, plot.id)),
        db.select().from(harvestLogs).where(eq(harvestLogs.plotId, plot.id)),
      ]);
      return {
        plot,
        activities,
        harvests,
        metrics: computeProfit(asEnginePlot(plot, activities, harvests)),
      };
    }),
  );

  const totals = computeProfit({
    acreage: bundles.reduce((sum, row) => sum + toNumber(row.plot.acreage), 0),
    activities: bundles.flatMap((row) =>
      row.activities.map((activity) => ({ costGhs: toNumber(activity.costGhs) })),
    ),
    harvests: bundles.flatMap((row) =>
      row.harvests.map((harvest) => ({
        quantity: toNumber(harvest.quantity),
        marketPricePerUnit: toNumber(harvest.marketPricePerUnit),
      })),
    ),
  });

  const byCrop = rollupByCrop(
    bundles.map((row) => asEnginePlot(row.plot, row.activities, row.harvests)),
  );

  return { bundles, totals, byCrop };
}

export async function getAdminCounts() {
  const [farmerRow] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(users)
    .where(eq(users.role, "farmer"));
  const [plotRow] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(plots);
  const [harvestRow] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(harvestLogs);

  return {
    farmers: farmerRow?.count ?? 0,
    plots: plotRow?.count ?? 0,
    harvests: harvestRow?.count ?? 0,
  };
}
