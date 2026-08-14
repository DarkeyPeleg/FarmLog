"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatGhs } from "@/lib/utils";

const FOREST = "#1F6B3A";
const INK = "#4F5D54";
const SLICES = [
  "#1F6B3A",
  "#4F5D54",
  "#8A6A12",
  "#185830",
  "#3D9A5F",
  "#1A241C",
  "#9F2D20",
];

function monthLabel(month: string) {
  const [year, mm] = month.split("-");
  const date = new Date(Number(year), Number(mm) - 1, 1);
  return date.toLocaleDateString("en-GB", { month: "short", year: "2-digit" });
}

export function AnalyticsCharts({
  monthly,
  breakdown,
  unitCosts,
}: {
  monthly: Array<{ month: string; spend: number; revenue: number }>;
  breakdown: Array<{ type: string; label: string; cost: number }>;
  unitCosts: Array<{
    label: string;
    cropType: string;
    season: string;
    unitCost: number;
    unit: string;
  }>;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="rounded-md border border-border bg-card p-4 lg:col-span-2">
        <h2 className="text-lg font-semibold">Monthly spend and revenue</h2>
        {monthly.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            Log activities and harvests to see the month-by-month picture.
          </p>
        ) : (
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={monthly.map((row) => ({
                  ...row,
                  label: monthLabel(row.month),
                }))}
              >
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(value) => formatGhs(Number(value ?? 0))}
                />
                <Legend />
                <Bar dataKey="spend" name="Expenditure" fill={INK} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  name="Harvest revenue"
                  stroke={FOREST}
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      <section className="rounded-md border border-border bg-card p-4">
        <h2 className="text-lg font-semibold">Cost by activity</h2>
        {breakdown.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            No costs logged yet.
          </p>
        ) : (
          <>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={breakdown}
                    dataKey="cost"
                    nameKey="label"
                    innerRadius={48}
                    outerRadius={80}
                    paddingAngle={2}
                  >
                    {breakdown.map((row, index) => (
                      <Cell
                        key={row.type}
                        fill={SLICES[index % SLICES.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatGhs(Number(value ?? 0))} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="mt-2 space-y-1 text-sm">
              {breakdown.map((row, index) => (
                <li key={row.type} className="flex justify-between gap-3">
                  <span className="flex items-center gap-2">
                    <span
                      className="inline-block size-2.5 rounded-xs"
                      style={{ background: SLICES[index % SLICES.length] }}
                      aria-hidden
                    />
                    {row.label}
                  </span>
                  <span className="font-mono tabular-nums">
                    {formatGhs(row.cost)}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="rounded-md border border-border bg-card p-4">
        <h2 className="text-lg font-semibold">Unit cost by plot and season</h2>
        {unitCosts.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            Unit cost appears after a harvest is logged.
          </p>
        ) : (
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={unitCosts.map((row) => ({
                  ...row,
                  barLabel: `${row.cropType} · ${row.season}`,
                }))}
                layout="vertical"
                margin={{ left: 16 }}
              >
                <CartesianGrid stroke="var(--border)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis
                  type="category"
                  dataKey="label"
                  width={120}
                  tick={{ fontSize: 11 }}
                />
                <Tooltip
                  formatter={(value, _name, item) => {
                    const unit = (item?.payload as { unit?: string })?.unit;
                    return `${formatGhs(Number(value ?? 0))} / ${unit ?? ""}`;
                  }}
                />
                <Bar dataKey="unitCost" name="Unit cost" fill={FOREST} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>
    </div>
  );
}
