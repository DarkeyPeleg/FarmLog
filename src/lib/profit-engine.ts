export type ActivityInput = {
  costGhs: number;
  activityType?: string;
  activityDate?: string;
};

export type HarvestInput = {
  quantity: number;
  marketPricePerUnit: number;
  harvestDate?: string;
  unitOfMeasure?: string;
};

export type ProfitResult = {
  totalCost: number;
  totalYield: number;
  totalRevenue: number;
  unitCost: number | null;
  grossProfit: number;
  profitMarginPct: number | null;
  costPerAcre: number | null;
};

export function computeProfit(input: {
  acreage: number;
  activities: ActivityInput[];
  harvests: HarvestInput[];
}): ProfitResult {
  const totalCost = input.activities.reduce((sum, row) => sum + row.costGhs, 0);
  const totalYield = input.harvests.reduce((sum, row) => sum + row.quantity, 0);
  const totalRevenue = input.harvests.reduce(
    (sum, row) => sum + row.quantity * row.marketPricePerUnit,
    0,
  );
  const unitCost = totalYield > 0 ? totalCost / totalYield : null;
  const grossProfit = totalRevenue - totalCost;
  const profitMarginPct =
    totalRevenue > 0 ? (grossProfit / totalRevenue) * 100 : null;
  const costPerAcre = input.acreage > 0 ? totalCost / input.acreage : null;

  return {
    totalCost,
    totalYield,
    totalRevenue,
    unitCost,
    grossProfit,
    profitMarginPct,
    costPerAcre,
  };
}

export function rollupByCrop(
  plots: Array<{
    cropType: string;
    acreage: number;
    activities: ActivityInput[];
    harvests: HarvestInput[];
  }>,
): Array<{ cropType: string } & ProfitResult> {
  const grouped = new Map<
    string,
    { acreage: number; activities: ActivityInput[]; harvests: HarvestInput[] }
  >();

  for (const plot of plots) {
    const current = grouped.get(plot.cropType) ?? {
      acreage: 0,
      activities: [],
      harvests: [],
    };
    current.acreage += plot.acreage;
    current.activities.push(...plot.activities);
    current.harvests.push(...plot.harvests);
    grouped.set(plot.cropType, current);
  }

  return [...grouped.entries()].map(([cropType, value]) => ({
    cropType,
    ...computeProfit(value),
  }));
}

function monthKey(isoDate: string): string {
  return isoDate.slice(0, 7);
}

export function monthlySpendVsRevenue(input: {
  activities: Array<{ costGhs: number; activityDate: string }>;
  harvests: Array<{
    quantity: number;
    marketPricePerUnit: number;
    harvestDate: string;
  }>;
}): Array<{ month: string; spend: number; revenue: number }> {
  const map = new Map<string, { spend: number; revenue: number }>();

  for (const row of input.activities) {
    const key = monthKey(row.activityDate);
    const current = map.get(key) ?? { spend: 0, revenue: 0 };
    current.spend += row.costGhs;
    map.set(key, current);
  }
  for (const row of input.harvests) {
    const key = monthKey(row.harvestDate);
    const current = map.get(key) ?? { spend: 0, revenue: 0 };
    current.revenue += row.quantity * row.marketPricePerUnit;
    map.set(key, current);
  }

  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, value]) => ({ month, ...value }));
}

export function costBreakdownByCategory(
  activities: Array<{ costGhs: number; activityType: string }>,
): Array<{ type: string; label: string; cost: number }> {
  const map = new Map<string, number>();
  for (const row of activities) {
    map.set(row.activityType, (map.get(row.activityType) ?? 0) + row.costGhs);
  }
  return [...map.entries()]
    .map(([type, cost]) => ({ type, label: type, cost }))
    .filter((row) => row.cost > 0)
    .sort((a, b) => b.cost - a.cost);
}

export function unitCostByPlotAndSeason(
  plots: Array<{
    plotName: string;
    cropType: string;
    plantingDate: string;
    acreage: number;
    activities: ActivityInput[];
    harvests: HarvestInput[];
  }>,
): Array<{
  label: string;
  cropType: string;
  season: string;
  unitCost: number;
  unit: string;
}> {
  const rows: Array<{
    label: string;
    cropType: string;
    season: string;
    unitCost: number;
    unit: string;
  }> = [];

  for (const plot of plots) {
    if (plot.harvests.length === 0) {
      continue;
    }
    const season = plot.plantingDate.slice(0, 4);
    const byUnit = new Map<string, HarvestInput[]>();
    for (const harvest of plot.harvests) {
      const unit = harvest.unitOfMeasure ?? "bags";
      const list = byUnit.get(unit) ?? [];
      list.push(harvest);
      byUnit.set(unit, list);
    }
    for (const [unit, harvests] of byUnit) {
      const result = computeProfit({
        acreage: plot.acreage,
        activities: plot.activities,
        harvests,
      });
      if (result.unitCost === null) {
        continue;
      }
      rows.push({
        label: `${plot.plotName} · ${season}`,
        cropType: plot.cropType,
        season,
        unitCost: result.unitCost,
        unit,
      });
    }
  }

  return rows.sort((a, b) => a.cropType.localeCompare(b.cropType));
}
