import { pgTable, serial, text, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const sessionsTable = pgTable("sessions", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  class: text("class").notNull(),
  surveyTitle: text("survey_title"),
  dataTable: jsonb("data_table").notNull().$type<Array<{ category: string; number: number }>>(),
  barChart: jsonb("bar_chart").notNull().$type<Array<{ category: string; value: number }>>(),
  barChartCorrect: boolean("bar_chart_correct"),
  pictogram: jsonb("pictogram").notNull().$type<Array<{ category: string; count: number; keyValue: number }>>(),
  pictogramKey: integer("pictogram_key"),
  pictogramCorrect: boolean("pictogram_correct"),
  step1Completed: boolean("step1_completed").notNull().default(false),
  step2Completed: boolean("step2_completed").notNull().default(false),
  step3Completed: boolean("step3_completed").notNull().default(false),
  startedAt: text("started_at").notNull(),
  completedAt: text("completed_at"),
  timeTakenSeconds: integer("time_taken_seconds"),
});

export const insertSessionSchema = createInsertSchema(sessionsTable).omit({ id: true });
export type InsertSession = z.infer<typeof insertSessionSchema>;
export type Session = typeof sessionsTable.$inferSelect;
