// Stub lokal @hatch/space-sdk/build (bukan SDK resmi Muse).
// Membundel client/index.html ke client/dist memakai Bun.build +
// plugin Tailwind, meniru hasil build di dalam Muse secukupnya untuk
// dijalankan lokal.
import { rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindPlugin from "bun-plugin-tailwind";

// File ini ada di vendor/space-sdk/, root proyek dua tingkat di atasnya.
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const ENTRY = join(ROOT, "client", "index.html");
const OUTDIR = join(ROOT, "client", "dist");

export async function buildClient() {
  await rm(OUTDIR, { recursive: true, force: true });
  const result = await Bun.build({
    entrypoints: [ENTRY],
    outdir: OUTDIR,
    target: "browser",
    minify: true,
    define: { "process.env.NODE_ENV": '"production"' },
    naming: {
      asset: "assets/[name]-[hash].[ext]",
      chunk: "assets/[name]-[hash].[ext]",
      entry: "[name].[ext]",
    },
    plugins: [tailwindPlugin],
  });
  if (!result.success) {
    for (const log of result.logs) console.error(log);
    throw new Error("Build client gagal, lihat log di atas.");
  }
  console.log(`Build client selesai -> ${OUTDIR}`);
  return result;
}
