import { defineAction, z, type ActionsModule, type Ctx } from "@hatch/space-sdk";
import { eq } from "drizzle-orm";
import * as schema from "./schema";

const progressShape = z.object({
  visited: z.array(z.string()),
  tourStep: z.number(),
  tourDone: z.boolean(),
  quizBest: z.number().nullable(),
  quizTotal: z.number().nullable(),
});

type ProgressOut = z.infer<typeof progressShape>;

async function loadProgress(ctx: Ctx): Promise<ProgressOut> {
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.progress).where(eq(schema.progress.id, 1));
  const row = rows[0];
  if (!row) {
    return { visited: [], tourStep: 0, tourDone: false, quizBest: null, quizTotal: null };
  }
  let visited: string[] = [];
  try {
    const parsed: unknown = JSON.parse(row.visited);
    if (Array.isArray(parsed)) visited = parsed.filter((v): v is string => typeof v === "string");
  } catch {
    visited = [];
  }
  return {
    visited,
    tourStep: row.tourStep,
    tourDone: row.tourDone === 1,
    quizBest: row.quizBest,
    quizTotal: row.quizTotal,
  };
}

async function storeProgress(ctx: Ctx, next: ProgressOut): Promise<ProgressOut> {
  const db = ctx.db<typeof schema>();
  const values = {
    id: 1,
    visited: JSON.stringify(next.visited),
    tourStep: next.tourStep,
    tourDone: next.tourDone ? 1 : 0,
    quizBest: next.quizBest,
    quizTotal: next.quizTotal,
    updatedAt: new Date(),
  };
  await db
    .insert(schema.progress)
    .values(values)
    .onConflictDoUpdate({ target: schema.progress.id, set: values });
  ctx.invalidateQueries();
  return next;
}

export const Actions = {
  getProgress: defineAction({
    description: "Mengambil progres baca recap: node yang sudah dibuka, posisi tur terpandu, dan skor kuis terbaik.",
    request: z.object({}),
    response: progressShape,
    async handler(ctx): Promise<ProgressOut> {
      return loadProgress(ctx);
    },
  }),

  markVisited: defineAction({
    description: "Menandai satu node film/serial sebagai sudah dibuka di peta recap.",
    request: z.object({ nodeId: z.string().min(1).max(64) }),
    response: progressShape,
    async handler(ctx, args): Promise<ProgressOut> {
      const current = await loadProgress(ctx);
      if (!current.visited.includes(args.nodeId)) current.visited.push(args.nodeId);
      return storeProgress(ctx, current);
    },
  }),

  saveTour: defineAction({
    description: "Menyimpan posisi tur recap terpandu supaya bisa dilanjutkan lain waktu.",
    request: z.object({
      step: z.number().int().min(0).max(100),
      done: z.boolean(),
    }),
    response: progressShape,
    async handler(ctx, args): Promise<ProgressOut> {
      const current = await loadProgress(ctx);
      current.tourStep = args.step;
      current.tourDone = args.done;
      return storeProgress(ctx, current);
    },
  }),

  saveQuiz: defineAction({
    description: "Menyimpan skor kuis cek paham, hanya mengganti kalau lebih baik dari sebelumnya.",
    request: z.object({
      score: z.number().int().min(0).max(100),
      total: z.number().int().min(1).max(100),
    }),
    response: progressShape,
    async handler(ctx, args): Promise<ProgressOut> {
      const current = await loadProgress(ctx);
      if (current.quizBest === null || args.score > current.quizBest) {
        current.quizBest = args.score;
        current.quizTotal = args.total;
      }
      return storeProgress(ctx, current);
    },
  }),

  resetProgress: defineAction({
    description: "Menghapus semua progres baca dan skor kuis recap.",
    request: z.object({}),
    response: progressShape,
    async handler(ctx): Promise<ProgressOut> {
      return storeProgress(ctx, {
        visited: [],
        tourStep: 0,
        tourDone: false,
        quizBest: null,
        quizTotal: null,
      });
    },
  }),
} satisfies ActionsModule;
