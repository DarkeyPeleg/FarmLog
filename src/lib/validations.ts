import { z } from "zod";

export const activityTypes = [
  "seed_planting",
  "fertilizer",
  "pesticide_fungicide",
  "weeding",
  "irrigation",
  "labour",
  "transport",
] as const;

export const plotStatuses = ["active", "harvested", "inactive", "archived"] as const;
export const units = ["bags", "kg", "crates"] as const;

export const activityTypeLabels: Record<string, string> = {
  seed: "Seeds and planting",
  seed_planting: "Seeds and planting",
  fertilizer: "Fertilizer",
  pesticide: "Pesticides and fungicides",
  pesticide_fungicide: "Pesticides and fungicides",
  labour: "Labor",
  weeding: "Weeding",
  irrigation: "Irrigation",
  transport: "Transportation",
  other: "Other",
};

export const unitLabels: Record<(typeof units)[number], string> = {
  bags: "bags",
  kg: "kilograms",
  crates: "crates",
};

export const plotStatusLabels: Record<(typeof plotStatuses)[number], string> = {
  active: "Active",
  harvested: "Harvested",
  inactive: "Inactive",
  archived: "Archived",
};

const money = z.coerce
  .number({ invalid_type_error: "Enter a valid amount." })
  .finite()
  .min(0, "Amount cannot be negative.")
  .multipleOf(0.01, "Use at most 2 decimal places.");

const quantity = z.coerce
  .number({ invalid_type_error: "Enter a valid quantity." })
  .finite()
  .positive("Quantity must be greater than 0.")
  .multipleOf(0.01, "Use at most 2 decimal places.");

const latitude = z.coerce
  .number({ invalid_type_error: "Enter latitude." })
  .min(-90, "Latitude must be between -90 and 90.")
  .max(90, "Latitude must be between -90 and 90.");

const longitude = z.coerce
  .number({ invalid_type_error: "Enter longitude." })
  .min(-180, "Longitude must be between -180 and 180.")
  .max(180, "Longitude must be between -180 and 180.");

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Enter a valid email.").toLowerCase(),
  password: z.string().min(8, "Password must be at least 8 characters."),
  phone: z.string().trim().optional(),
  location: z.string().trim().optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email.").toLowerCase(),
  password: z.string().min(1, "Password is required."),
});

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  phone: z.string().trim().optional(),
  location: z.string().trim().optional(),
});

export const plotSchema = z.object({
  plotName: z.string().trim().min(2, "Plot name must be at least 2 characters."),
  cropType: z.string().trim().min(2, "Crop type is required."),
  acreage: z.coerce
    .number({ invalid_type_error: "Enter acreage." })
    .positive("Acreage must be greater than 0.")
    .multipleOf(0.01, "Use at most 2 decimal places."),
  latitude,
  longitude,
  plantingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a planting date."),
  unitOfMeasure: z.enum(units, {
    errorMap: () => ({ message: "Choose bags, kilograms, or crates." }),
  }),
  status: z.enum(plotStatuses).optional(),
});

export const activitySchema = z.object({
  activityType: z.enum(activityTypes, {
    errorMap: () => ({ message: "Choose an activity type." }),
  }),
  description: z.string().trim().min(2, "Add a short description."),
  costGhs: money,
  activityDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date."),
});

export const harvestSchema = z.object({
  quantity,
  unitOfMeasure: z.enum(units, {
    errorMap: () => ({ message: "Choose bags, kilograms, or crates." }),
  }),
  marketPricePerUnit: money,
  harvestDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date."),
});

export const todoSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Write a short task.")
    .max(120, "Keep the task under 120 characters."),
  notes: z
    .string()
    .trim()
    .max(280, "Keep the note under 280 characters.")
    .optional(),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date."),
});

export type ActionState = {
  error?: string;
  success?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export function flattenError(error: z.ZodError): ActionState {
  return {
    error: "Check the form and try again.",
    fieldErrors: error.flatten().fieldErrors,
  };
}

export function activityLabel(type: string): string {
  return activityTypeLabels[type] ?? type;
}
