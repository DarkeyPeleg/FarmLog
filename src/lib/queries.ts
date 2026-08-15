import { and, asc, desc, eq, gte, inArray, lte, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  farmActivities,
  harvestLogs,
  plots,
  todos,
  users,
  type FarmActivity,
  type HarvestLog,
  type Plot,
} from "@/db/schema";
import {
  computeProfit,
  costBreakdownByCategory,
  monthlySpendVsRevenue,
  rollupByCrop,
  unitCostByPlotAndSeason,
} from "@/lib/profit-engine";
import { toNumber } from "@/lib/utils";
import { activityLabel, unitLabels } from "@/lib/validations";

function asEnginePlot(plot: Plot, activities: FarmActivity[], harvests: HarvestLog[]) {
  return {
    cropType: plot.cropType,
    acreage: toNumber(plot.acreage),
    activities: activities.map((row) => ({
      costGhs: toNumber(row.costGhs),
      activityType: row.activityType,
      activityDate: row.activityDate,
    })),
    harvests: harvests.map((row) => ({
      quantity: toNumber(row.quantity),
      marketPricePerUnit: toNumber(row.marketPricePerUnit),
      harvestDate: row.harvestDate,
      unitOfMeasure: row.unitOfMeasure,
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

export type RecentLog = {
  kind: "activity" | "harvest";
  id: string;
  plotId: string;
  plotName: string;
  date: string;
  title: string;
  detail: string | null;
  amount: number;
  activityType: string | null;
};

export async function getFarmerDashboard(userId: string) {
  const farmerPlots = await db
    .select()
    .from(plots)
    .where(eq(plots.userId, userId))
    .orderBy(desc(plots.createdAt));

  if (farmerPlots.length === 0) {
    const empty = computeProfit({ acreage: 0, activities: [], harvests: [] });
    return {
      bundles: [],
      totals: empty,
      byCrop: [],
      charts: { monthly: [], breakdown: [], unitCosts: [] },
      recentLogs: [],
    };
  }

  const plotIds = farmerPlots.map((plot) => plot.id);
  const [activities, harvests] = await Promise.all([
    db.select().from(farmActivities).where(inArray(farmActivities.plotId, plotIds)),
    db.select().from(harvestLogs).where(inArray(harvestLogs.plotId, plotIds)),
  ]);

  const activitiesByPlot = new Map<string, FarmActivity[]>();
  const harvestsByPlot = new Map<string, HarvestLog[]>();
  for (const row of activities) {
    const list = activitiesByPlot.get(row.plotId) ?? [];
    list.push(row);
    activitiesByPlot.set(row.plotId, list);
  }
  for (const row of harvests) {
    const list = harvestsByPlot.get(row.plotId) ?? [];
    list.push(row);
    harvestsByPlot.set(row.plotId, list);
  }

  const bundles = farmerPlots.map((plot) => {
    const plotActivities = activitiesByPlot.get(plot.id) ?? [];
    const plotHarvests = harvestsByPlot.get(plot.id) ?? [];
    return {
      plot,
      activities: plotActivities,
      harvests: plotHarvests,
      metrics: computeProfit(asEnginePlot(plot, plotActivities, plotHarvests)),
    };
  });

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

  const charts = {
    monthly: monthlySpendVsRevenue({
      activities: activities.map((row) => ({
        costGhs: toNumber(row.costGhs),
        activityDate: row.activityDate,
      })),
      harvests: harvests.map((row) => ({
        quantity: toNumber(row.quantity),
        marketPricePerUnit: toNumber(row.marketPricePerUnit),
        harvestDate: row.harvestDate,
      })),
    }),
    breakdown: costBreakdownByCategory(
      activities.map((row) => ({
        costGhs: toNumber(row.costGhs),
        activityType: row.activityType,
      })),
    ).map((row) => ({ ...row, label: activityLabel(row.type) })),
    unitCosts: unitCostByPlotAndSeason(
      farmerPlots.map((plot) => ({
        plotName: plot.plotName,
        cropType: plot.cropType,
        plantingDate: plot.plantingDate,
        acreage: toNumber(plot.acreage),
        activities: (activitiesByPlot.get(plot.id) ?? []).map((row) => ({
          costGhs: toNumber(row.costGhs),
        })),
        harvests: (harvestsByPlot.get(plot.id) ?? []).map((row) => ({
          quantity: toNumber(row.quantity),
          marketPricePerUnit: toNumber(row.marketPricePerUnit),
          unitOfMeasure: row.unitOfMeasure,
        })),
      })),
    ),
  };

  const plotNameById = new Map(
    farmerPlots.map((plot) => [plot.id, plot.plotName]),
  );

  const recentLogs = [
    ...activities.map((row) => ({
      kind: "activity" as const,
      id: row.id,
      plotId: row.plotId,
      plotName: plotNameById.get(row.plotId) ?? "Plot",
      date: row.activityDate,
      sortAt:
        row.createdAt instanceof Date
          ? row.createdAt.getTime()
          : new Date(row.createdAt).getTime(),
      title: activityLabel(row.activityType),
      detail: row.description,
      amount: toNumber(row.costGhs),
      activityType: row.activityType,
    })),
    ...harvests.map((row) => ({
      kind: "harvest" as const,
      id: row.id,
      plotId: row.plotId,
      plotName: plotNameById.get(row.plotId) ?? "Plot",
      date: row.harvestDate,
      sortAt:
        row.createdAt instanceof Date
          ? row.createdAt.getTime()
          : new Date(row.createdAt).getTime(),
      title: "Harvest",
      detail: `${toNumber(row.quantity)} ${unitLabels[row.unitOfMeasure] ?? row.unitOfMeasure}`,
      amount: toNumber(row.quantity) * toNumber(row.marketPricePerUnit),
      activityType: null as string | null,
    })),
  ]
    .sort((a, b) => {
      const byDate = b.date.localeCompare(a.date);
      if (byDate !== 0) {
        return byDate;
      }
      return b.sortAt - a.sortAt;
    })
    .slice(0, 8)
    .map(({ sortAt: _sortAt, ...row }) => row);

  return { bundles, totals, byCrop, charts, recentLogs };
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

export async function getCurrentUser(userId: string) {
  const [user] = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      phone: users.phone,
      location: users.location,
      role: users.role,
    })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);
  return user ?? null;
}

export async function getOwnedTodo(todoId: string, userId: string) {
  const [todo] = await db
    .select()
    .from(todos)
    .where(and(eq(todos.id, todoId), eq(todos.userId, userId)))
    .limit(1);
  return todo ?? null;
}

export async function getCalendarTodos(
  userId: string,
  startIso: string,
  endIso: string,
) {
  return db
    .select()
    .from(todos)
    .where(
      and(
        eq(todos.userId, userId),
        gte(todos.dueDate, startIso),
        lte(todos.dueDate, endIso),
      ),
    )
    .orderBy(asc(todos.done), desc(todos.createdAt));
}
