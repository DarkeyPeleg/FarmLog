export type ActivityInput = {
  costGhs: number;
};

export type HarvestInput = {
  quantity: number;
  marketPricePerUnit: number;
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
