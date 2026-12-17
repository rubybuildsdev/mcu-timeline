// Server statis lokal untuk hasil build di client/dist.
// Jalankan: bun ./scripts/serve-local.mjs  (atau bun run preview)
// Lalu buka http://localhost:5173
import { existsSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "client", "dist");
const PORT = Number(process.env.PORT ?? 5173);

if (!existsSync(join(DIST, "index.html"))) {
  console.error("client/dist belum ada. Jalankan dulu: bun run build:client");
  process.exit(1);
}

Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const pathname = url.pathname === "/" ? "/index.html" : url.pathname;
    const filePath = normalize(join(DIST, pathname));
    if (!filePath.startsWith(DIST)) return new Response("Forbidden", { status: 403 });
    const file = Bun.file(filePath);
    if (await file.exists()) return new Response(file);
    // Fallback SPA: rute tak dikenal balik ke index.html.
    return new Response(Bun.file(join(DIST, "index.html")));
  },
});

console.log(`Ruang 3D Recap Doomsday jalan di http://localhost:${PORT}`);
