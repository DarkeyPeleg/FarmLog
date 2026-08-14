import { z } from "zod";

export const activityTypes = [
  "seed",
  "fertilizer",
  "pesticide",
  "labour",
  "weeding",
  "irrigation",
  "transport",
  "other",
] as const;

export const plotStatuses = ["active", "harvested", "archived"] as const;
export const units = ["bags", "kg"] as const;

export const activityTypeLabels: Record<(typeof activityTypes)[number], string> =
  {
    seed: "Seed",
    fertilizer: "Fertiliser",
    pesticide: "Pesticide",
    labour: "Labour",
    weeding: "Weeding",
    irrigation: "Irrigation",
    transport: "Transport",
    other: "Other",
  };

export const plotStatusLabels: Record<(typeof plotStatuses)[number], string> = {
  active: "Active",
  harvested: "Harvested",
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

export const plotSchema = z.object({
  plotName: z.string().trim().min(2, "Plot name must be at least 2 characters."),
  cropType: z.string().trim().min(2, "Crop type is required."),
  acreage: z.coerce
    .number({ invalid_type_error: "Enter acreage." })
    .positive("Acreage must be greater than 0.")
    .multipleOf(0.01, "Use at most 2 decimal places."),
  plantingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a planting date."),
  unitOfMeasure: z.enum(units, {
    errorMap: () => ({ message: "Choose bags or kg." }),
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
  marketPricePerUnit: money,
  harvestDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date."),
});

export type ActionState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export function flattenError(error: z.ZodError): ActionState {
  return {
    error: "Check the form and try again.",
    fieldErrors: error.flatten().fieldErrors,
  };
}
