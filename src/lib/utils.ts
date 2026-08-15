import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function toNumber(value: string | number): number {
  return typeof value === "number" ? value : Number(value);
}

export function formatGhs(value: number | null): string {
  if (value === null || Number.isNaN(value)) {
    return "n/a";
  }
  const formatted = value.toLocaleString("en-GH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `GH₵\u202F${formatted}`;
}

export function formatSignedGhs(value: number): string {
  const prefix = value > 0 ? "+" : value < 0 ? "-" : "";
  return `${prefix}${formatGhs(Math.abs(value))}`;
}

export function formatPct(value: number | null): string {
  if (value === null || Number.isNaN(value)) {
    return "n/a";
  }
  return `${value.toLocaleString("en-GH", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })}%`;
}

export function formatAcres(value: number): string {
  return `${value.toLocaleString("en-GH", {
    maximumFractionDigits: 2,
  })} acres`;
}

export function formatDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function displayCrop(crop: string): string {
  if (!crop) {
    return crop;
  }
  return crop.charAt(0).toUpperCase() + crop.slice(1);
}

export function formatGps(latitude: number, longitude: number): string {
  return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
}
