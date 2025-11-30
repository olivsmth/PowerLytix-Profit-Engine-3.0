import { pgTable, text, varchar, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const scenarios = pgTable("scenarios", {
  id: varchar("id", { length: 36 }).primaryKey(),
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

export const users = pgTable("users", {
  id: varchar("id", { length: 36 }).primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
