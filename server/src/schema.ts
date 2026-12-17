import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// Satu baris state progres baca Ruby: node yang sudah dibuka, posisi tur
// terpandu, dan skor kuis terbaik.
export const progress = sqliteTable("progress", {
  id: integer("id").primaryKey(),
  visited: text("visited").notNull().default("[]"),
  tourStep: integer("tour_step").notNull().default(0),
  tourDone: integer("tour_done").notNull().default(0),
  quizBest: integer("quiz_best"),
  quizTotal: integer("quiz_total"),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});
