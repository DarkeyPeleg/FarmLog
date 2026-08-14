import { describe, expect, it } from "vitest";
import { computeProfit, rollupByCrop } from "./profit-engine";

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
