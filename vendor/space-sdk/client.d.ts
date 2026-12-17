// Tipe stub lokal @hatch/space-sdk/client (bukan SDK resmi Muse).
import type { QueryClient } from "@tanstack/react-query";
import type { z } from "zod";
import type { ActionConfig } from "./index";

export declare const spaceQueryClient: QueryClient;

type ActionClient<T> = {
  [K in keyof T]: T[K] extends ActionConfig<infer Req, infer Res>
    ? (args: z.infer<Req>) => Promise<z.infer<Res>>
    : never;
};

export declare function createActionClient<T>(): ActionClient<T>;

export type ApiResponse<T, K extends keyof T> =
  T[K] extends ActionConfig<any, infer Res> ? z.infer<Res> : never;

export type ApiRequest<T, K extends keyof T> =
  T[K] extends ActionConfig<infer Req, any> ? z.infer<Req> : never;
