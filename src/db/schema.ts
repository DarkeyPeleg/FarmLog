import { relations } from "drizzle-orm";
import {
  boolean,
  date,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", ["farmer", "admin"]);
export const plotStatusEnum = pgEnum("plot_status", [
  "active",
  "harvested",
  "archived",
  "inactive",
]);
export const unitOfMeasureEnum = pgEnum("unit_of_measure", [
  "bags",
  "kg",
  "crates",
]);
export const activityTypeEnum = pgEnum("activity_type", [
  "seed",
  "seed_planting",
  "fertilizer",
  "pesticide",
  "pesticide_fungicide",
  "labour",
  "weeding",
  "irrigation",
  "transport",
  "other",
]);

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  phone: text("phone"),
  location: text("location"),
  role: userRoleEnum("role").notNull().default("farmer"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const plots = pgTable("plots", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  plotName: text("plot_name").notNull(),
  cropType: text("crop_type").notNull(),
  acreage: numeric("acreage", { precision: 10, scale: 2 }).notNull(),
  latitude: numeric("latitude", { precision: 9, scale: 6 }).notNull(),
  longitude: numeric("longitude", { precision: 9, scale: 6 }).notNull(),
  plantingDate: date("planting_date").notNull(),
  unitOfMeasure: unitOfMeasureEnum("unit_of_measure").notNull(),
  status: plotStatusEnum("status").notNull().default("active"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const farmActivities = pgTable("farm_activities", {
  id: uuid("id").defaultRandom().primaryKey(),
  plotId: uuid("plot_id")
    .notNull()
    .references(() => plots.id, { onDelete: "cascade" }),
  activityType: activityTypeEnum("activity_type").notNull(),
  description: text("description").notNull(),
  costGhs: numeric("cost_ghs", { precision: 12, scale: 2 }).notNull(),
  activityDate: date("activity_date").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const harvestLogs = pgTable("harvest_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  plotId: uuid("plot_id")
    .notNull()
    .references(() => plots.id, { onDelete: "cascade" }),
  quantity: numeric("quantity", { precision: 12, scale: 2 }).notNull(),
  unitOfMeasure: unitOfMeasureEnum("unit_of_measure").notNull(),
  marketPricePerUnit: numeric("market_price_per_unit", {
    precision: 12,
    scale: 2,
  }).notNull(),
  harvestDate: date("harvest_date").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const todos = pgTable("todos", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  notes: text("notes"),
  dueDate: date("due_date").notNull(),
  done: boolean("done").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const usersRelations = relations(users, ({ many }) => ({
  plots: many(plots),
  todos: many(todos),
}));

export const plotsRelations = relations(plots, ({ one, many }) => ({
  owner: one(users, {
    fields: [plots.userId],
    references: [users.id],
  }),
  activities: many(farmActivities),
  harvests: many(harvestLogs),
}));

export const farmActivitiesRelations = relations(farmActivities, ({ one }) => ({
  plot: one(plots, {
    fields: [farmActivities.plotId],
    references: [plots.id],
  }),
}));

export const harvestLogsRelations = relations(harvestLogs, ({ one }) => ({
  plot: one(plots, {
    fields: [harvestLogs.plotId],
    references: [plots.id],
  }),
}));

export const todosRelations = relations(todos, ({ one }) => ({
  owner: one(users, {
    fields: [todos.userId],
    references: [users.id],
  }),
}));

export type User = typeof users.$inferSelect;
export type Plot = typeof plots.$inferSelect;
export type FarmActivity = typeof farmActivities.$inferSelect;
export type HarvestLog = typeof harvestLogs.$inferSelect;
export type Todo = typeof todos.$inferSelect;
export type ActivityType = (typeof activityTypeEnum.enumValues)[number];
export type PlotStatus = (typeof plotStatusEnum.enumValues)[number];
export type UnitOfMeasure = (typeof unitOfMeasureEnum.enumValues)[number];
export type UserRole = (typeof userRoleEnum.enumValues)[number];
