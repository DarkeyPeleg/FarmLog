const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;
const ISO_MONTH = /^\d{4}-\d{2}$/;

export const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;

export type CalendarCell = {
  iso: string;
  day: number;
  inMonth: boolean;
};

export function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

export function toIsoDate(year: number, month: number, day: number): string {
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

export function localTodayIso(): string {
  const now = new Date();
  return toIsoDate(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

export function isIsoDay(value: string): boolean {
  if (!ISO_DAY.test(value)) {
    return false;
  }
  const year = Number(value.slice(0, 4));
  const month = Number(value.slice(5, 7));
  const day = Number(value.slice(8, 10));
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export function isIsoMonth(value: string): boolean {
  if (!ISO_MONTH.test(value)) {
    return false;
  }
  const month = Number(value.slice(5));
  return month >= 1 && month <= 12;
}

export function monthFromDay(isoDay: string): string {
  return isoDay.slice(0, 7);
}

export function shiftMonth(ym: string, delta: number): string {
  const year = Number(ym.slice(0, 4));
  const month = Number(ym.slice(5, 7));
  const date = new Date(year, month - 1 + delta, 1);
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}`;
}

export function formatMonthTitle(ym: string): string {
  const year = Number(ym.slice(0, 4));
  const month = Number(ym.slice(5, 7));
  return new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, 1));
}

export function monthGrid(ym: string): CalendarCell[] {
  const year = Number(ym.slice(0, 4));
  const monthIndex = Number(ym.slice(5, 7)) - 1;
  const first = new Date(year, monthIndex, 1);
  const mondayOffset = (first.getDay() + 6) % 7;
  const cells: CalendarCell[] = [];

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(year, monthIndex, 1 - mondayOffset + index);
    cells.push({
      iso: toIsoDate(date.getFullYear(), date.getMonth() + 1, date.getDate()),
      day: date.getDate(),
      inMonth: date.getMonth() === monthIndex,
    });
  }

  return cells;
}

export function resolveCalendarParams(input: {
  month?: string;
  day?: string;
}): { month: string; day: string } {
  const today = localTodayIso();
  if (input.day && isIsoDay(input.day)) {
    return {
      month: monthFromDay(input.day),
      day: input.day,
    };
  }
  const month =
    input.month && isIsoMonth(input.month) ? input.month : monthFromDay(today);
  const day = monthFromDay(today) === month ? today : `${month}-01`;
  return { month, day };
}
