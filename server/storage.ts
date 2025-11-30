import { type User, type UpsertUser, type Scenario, type InsertScenario, type AnalyticsEvent, type InsertAnalyticsEvent, type AnalyticsSummary, users, scenarios, analyticsEvents } from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql, count } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  getScenarios(userId?: string): Promise<Scenario[]>;
  getScenario(id: string): Promise<Scenario | undefined>;
  createScenario(scenario: InsertScenario): Promise<Scenario>;
  deleteScenario(id: string): Promise<boolean>;
  
  trackEvent(event: InsertAnalyticsEvent): Promise<AnalyticsEvent>;
  getAnalyticsSummary(userId?: string): Promise<AnalyticsSummary>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getScenarios(userId?: string): Promise<Scenario[]> {
    if (userId) {
      return db.select().from(scenarios).where(eq(scenarios.userId, userId)).orderBy(desc(scenarios.createdAt));
    }
    return db.select().from(scenarios).orderBy(desc(scenarios.createdAt));
  }

  async getScenario(id: string): Promise<Scenario | undefined> {
    const [scenario] = await db.select().from(scenarios).where(eq(scenarios.id, id));
    return scenario || undefined;
  }

  async createScenario(insertScenario: InsertScenario): Promise<Scenario> {
    const [scenario] = await db
      .insert(scenarios)
      .values(insertScenario)
      .returning();
    return scenario;
  }

  async deleteScenario(id: string): Promise<boolean> {
    const result = await db.delete(scenarios).where(eq(scenarios.id, id)).returning();
    return result.length > 0;
  }

  async trackEvent(event: InsertAnalyticsEvent): Promise<AnalyticsEvent> {
    const [analyticsEvent] = await db
      .insert(analyticsEvents)
      .values(event)
      .returning();
    return analyticsEvent;
  }

  async getAnalyticsSummary(userId?: string): Promise<AnalyticsSummary> {
    const baseQuery = userId 
      ? db.select({ eventType: analyticsEvents.eventType, count: count() })
          .from(analyticsEvents)
          .where(eq(analyticsEvents.userId, userId))
          .groupBy(analyticsEvents.eventType)
      : db.select({ eventType: analyticsEvents.eventType, count: count() })
          .from(analyticsEvents)
          .groupBy(analyticsEvents.eventType);
    
    const counts = await baseQuery;
    
    const recentEventsQuery = userId
      ? db.select().from(analyticsEvents).where(eq(analyticsEvents.userId, userId)).orderBy(desc(analyticsEvents.createdAt)).limit(10)
      : db.select().from(analyticsEvents).orderBy(desc(analyticsEvents.createdAt)).limit(10);
    
    const recentEvents = await recentEventsQuery;
    
    const getCount = (type: string) => {
      const found = counts.find(c => c.eventType === type);
      return found ? Number(found.count) : 0;
    };

    return {
      totalCalculations: getCount('calculation'),
      totalScenariosSaved: getCount('scenario_saved'),
      totalPdfExports: getCount('pdf_export'),
      recentEvents,
    };
  }
}

export const storage = new DatabaseStorage();
