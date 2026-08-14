import { describe, expect, it } from "vitest";
import {
  computeProfit,
  costBreakdownByCategory,
  monthlySpendVsRevenue,
  rollupByCrop,
  unitCostByPlotAndSeason,
} from "./profit-engine";

describe("computeProfit", () => {
  it("matches the demo maize seed math", () => {
    const result = computeProfit({
      acreage: 2.4,
      activities: [{ costGhs: 400 }, { costGhs: 500 }, { costGhs: 300 }],
      harvests: [{ quantity: 40, marketPricePerUnit: 80 }],
    });

    expect(result.totalCost).toBe(1200);
    expect(result.totalYield).toBe(40);
    expect(result.totalRevenue).toBe(3200);
    expect(result.unitCost).toBe(30);
    expect(result.grossProfit).toBe(2000);
    expect(result.profitMarginPct).toBe(62.5);
    expect(result.costPerAcre).toBe(500);
  });

  it("returns n/a metrics when there is no yield or revenue", () => {
    const result = computeProfit({
      acreage: 1,
      activities: [{ costGhs: 150 }],
      harvests: [],
    });

    expect(result.totalCost).toBe(150);
    expect(result.totalYield).toBe(0);
    expect(result.totalRevenue).toBe(0);
    expect(result.unitCost).toBeNull();
    expect(result.grossProfit).toBe(-150);
    expect(result.profitMarginPct).toBeNull();
    expect(result.costPerAcre).toBe(150);
  });

  it("returns null cost per acre when acreage is zero", () => {
    const result = computeProfit({
      acreage: 0,
      activities: [{ costGhs: 10 }],
      harvests: [],
    });
    expect(result.costPerAcre).toBeNull();
  });
});

describe("rollupByCrop", () => {
  it("groups plots of the same crop", () => {
    const rows = rollupByCrop([
      {
        cropType: "maize",
        acreage: 2,
        activities: [{ costGhs: 100 }],
        harvests: [{ quantity: 10, marketPricePerUnit: 20 }],
      },
      {
        cropType: "maize",
        acreage: 1,
        activities: [{ costGhs: 50 }],
        harvests: [{ quantity: 5, marketPricePerUnit: 20 }],
      },
      {
        cropType: "cassava",
        acreage: 1,
        activities: [{ costGhs: 40 }],
        harvests: [],
      },
    ]);

    const maize = rows.find((row) => row.cropType === "maize");
    const cassava = rows.find((row) => row.cropType === "cassava");

    expect(maize?.totalCost).toBe(150);
    expect(maize?.totalRevenue).toBe(300);
    expect(maize?.grossProfit).toBe(150);
    expect(cassava?.totalCost).toBe(40);
    expect(cassava?.profitMarginPct).toBeNull();
  });
});

describe("monthlySpendVsRevenue", () => {
  it("groups spend and revenue by month", () => {
    const rows = monthlySpendVsRevenue({
      activities: [
        { costGhs: 400, activityDate: "2026-04-12" },
        { costGhs: 500, activityDate: "2026-05-03" },
      ],
      harvests: [
        { quantity: 40, marketPricePerUnit: 80, harvestDate: "2026-08-01" },
      ],
    });
    expect(rows.find((row) => row.month === "2026-04")?.spend).toBe(400);
    expect(rows.find((row) => row.month === "2026-08")?.revenue).toBe(3200);
  });
});

describe("costBreakdownByCategory", () => {
  it("sums cost by activity type", () => {
    const rows = costBreakdownByCategory([
      { costGhs: 400, activityType: "seed_planting" },
      { costGhs: 100, activityType: "seed_planting" },
      { costGhs: 600, activityType: "fertilizer" },
    ]);
    expect(rows[0]?.type).toBe("fertilizer");
    expect(rows[0]?.cost).toBe(600);
    expect(rows.find((row) => row.type === "seed_planting")?.cost).toBe(500);
  });
});

describe("unitCostByPlotAndSeason", () => {
  it("compares unit cost across plots and seasons", () => {
    const rows = unitCostByPlotAndSeason([
      {
        plotName: "North maize field",
        cropType: "maize",
        plantingDate: "2026-04-12",
        acreage: 2.4,
        activities: [{ costGhs: 1200 }],
        harvests: [{ quantity: 40, marketPricePerUnit: 80, unitOfMeasure: "bags" }],
      },
      {
        plotName: "River cassava",
        cropType: "cassava",
        plantingDate: "2025-05-01",
        acreage: 1,
        activities: [{ costGhs: 450 }],
        harvests: [{ quantity: 90, marketPricePerUnit: 5, unitOfMeasure: "kg" }],
      },
    ]);

    expect(rows).toHaveLength(2);
    expect(rows.find((row) => row.cropType === "maize")?.unitCost).toBe(30);
    expect(rows.find((row) => row.cropType === "cassava")?.season).toBe("2025");
    expect(rows.find((row) => row.cropType === "cassava")?.unitCost).toBe(5);
  });
});
