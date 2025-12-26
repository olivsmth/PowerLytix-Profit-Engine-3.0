import { sql } from 'drizzle-orm';
import { pgTable, text, varchar, integer, real, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

export const scenarios = pgTable("scenarios", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  name: text("name").notNull(),
  sellingPrice: real("selling_price").notNull(),
  variableCost: real("variable_cost").notNull(),
  fixedCosts: real("fixed_costs").notNull(),
  currentVolume: integer("current_volume").notNull(),
  contributionMargin: real("contribution_margin").notNull(),
  contributionMarginPercent: real("contribution_margin_percent").notNull(),
  breakEvenUnits: integer("break_even_units").notNull(),
  breakEvenDollars: real("break_even_dollars").notNull(),
  currentProfit: real("current_profit").notNull(),
  profitMargin: real("profit_margin").notNull(),
  safetyMargin: real("safety_margin").notNull(),
  safetyMarginUnits: integer("safety_margin_units").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertScenarioSchema = createInsertSchema(scenarios).omit({
  createdAt: true,
});

export type InsertScenario = z.infer<typeof insertScenarioSchema>;
export type Scenario = typeof scenarios.$inferSelect;

export const cvpInputSchema = z.object({
  sellingPrice: z.number().positive("Selling price must be positive"),
  variableCost: z.number().min(0, "Variable cost cannot be negative"),
  fixedCosts: z.number().min(0, "Fixed costs cannot be negative"),
  currentVolume: z.number().int().min(0, "Volume cannot be negative"),
});

export type CVPInput = z.infer<typeof cvpInputSchema>;

export interface CVPResults {
  contributionMargin: number;
  contributionMarginPercent: number;
  breakEvenUnits: number;
  breakEvenDollars: number;
  currentProfit: number;
  profitMargin: number;
  safetyMargin: number;
  safetyMarginUnits: number;
  revenue: number;
  totalVariableCosts: number;
  totalCosts: number;
}

export interface Recommendation {
  id: string;
  priority: "high" | "medium";
  category: "price" | "cost" | "volume" | "margin";
  title: string;
  description: string;
  impact: string;
  icon: string;
}

export interface ScenarioComparison {
  id: string;
  name: string;
  inputs: CVPInput;
  results: CVPResults;
  color: string;
}

export const cacInputSchema = z.object({
  marketingCosts: z.number().min(0, "Marketing costs cannot be negative"),
  salesCommissions: z.number().min(0, "Sales commissions cannot be negative"),
  softwareCosts: z.number().min(0, "Software costs cannot be negative"),
  otherAcquisitionCosts: z.number().min(0, "Other costs cannot be negative"),
  customersAcquired: z.number().int().positive("Must acquire at least one customer"),
});

export type CACInput = z.infer<typeof cacInputSchema>;

export interface CACResults {
  marketingCAC: number;
  salesCAC: number;
  totalCAC: number;
  totalAcquisitionCost: number;
}

export const rpeInputSchema = z.object({
  totalRevenue: z.number().min(0, "Total revenue cannot be negative"),
  fullTimeEmployees: z.number().min(0, "FTE count cannot be negative"),
  partTimeEmployees: z.number().min(0, "PTE count cannot be negative"),
  contractors: z.number().min(0, "Contractor count cannot be negative"),
});

export type RPEInput = z.infer<typeof rpeInputSchema>;

export interface RPEResults {
  totalFTE: number;
  revenuePerFTE: number;
  revenuePerEmployee: number;
}

export const analyticsEvents = pgTable("analytics_events", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  eventType: varchar("event_type", { length: 50 }).notNull(),
  eventData: jsonb("event_data"),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [index("IDX_analytics_event_type").on(table.eventType)]);

export const insertAnalyticsEventSchema = createInsertSchema(analyticsEvents).omit({
  createdAt: true,
});

export type InsertAnalyticsEvent = z.infer<typeof insertAnalyticsEventSchema>;
export type AnalyticsEvent = typeof analyticsEvents.$inferSelect;

export interface AnalyticsSummary {
  totalCalculations: number;
  totalScenariosSaved: number;
  totalPdfExports: number;
  recentEvents: AnalyticsEvent[];
}
