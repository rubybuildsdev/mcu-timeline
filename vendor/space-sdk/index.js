// Stub lokal @hatch/space-sdk (bukan SDK resmi Muse).
// Di dalam Muse, defineAction mendaftarkan action ke runtime dan ctx.db
// diisi database SQLite artifact. Di lokal, defineAction hanya mengembalikan
// konfigurasinya apa adanya; logika progres dijalankan stub client
// (client.js) memakai localStorage.
export { z } from "zod";

export function defineAction(config) {
  return config;
}
