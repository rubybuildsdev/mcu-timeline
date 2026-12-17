// Tipe stub lokal @hatch/space-sdk (bukan SDK resmi Muse).
import { z } from "zod";

export { z };

export interface Ctx {
  // Di Muse ini akses Drizzle ke SQLite artifact; di lokal tidak dipakai
  // karena stub client menjalankan logika progres di localStorage.
  db<T = unknown>(): any;
  invalidateQueries(): void;
}

export interface ActionConfig<Req extends z.ZodTypeAny, Res extends z.ZodTypeAny> {
  description?: string;
  request: Req;
  response: Res;
  handler: (ctx: Ctx, args: z.infer<Req>) => Promise<z.infer<Res>>;
}

export declare function defineAction<Req extends z.ZodTypeAny, Res extends z.ZodTypeAny>(
  config: ActionConfig<Req, Res>,
): ActionConfig<Req, Res>;

export type ActionsModule = Record<string, ActionConfig<any, any>>;
