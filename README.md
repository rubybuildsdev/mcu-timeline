# Ruang 3D Recap Doomsday

Peta timeline interaktif 3D (React + Three.js) yang merangkum film dan serial Marvel hingga *Avengers: Doomsday* dalam satu tampilan kronologis. Di dalamnya ada 78 node poster, foto karakter, recap terpandu untuk 4 benang cerita, legenda garis waktu (Loki memegang cabang, red line incursion, sub-branch reset), kuis cek paham, serta progres baca yang tersimpan.

## Struktur

```
client/                 Frontend React + Three.js
  index.html            Entry HTML
  build.mjs             Build client (Bun.build + Tailwind)
  src/App.tsx           UI: dropdown Menu/Benang, panel detail, tur, kuis
  src/Scene3D.tsx       Peta 3D: sungai energi timeline, branch, angkasa
  src/data.ts           Data recap 78 judul, karakter, benang, kuis, tur
  src/assets/           177 poster + foto karakter (.webp) dan index-nya
  src/api.ts            Klien RPC ke server actions
  src/theme.css         Token warna dan gaya dasar (Tailwind CSS v4)
server/src/actions.ts   Actions: progres baca, posisi tur, skor kuis
server/src/schema.ts    Skema tabel progres (Drizzle + SQLite)
drizzle/                Migrasi SQL database progres
vendor/space-sdk/       Stub lokal @hatch/space-sdk (lihat catatan di bawah)
scripts/                Server lokal dan pembuat ZIP source
export/                 Berkas overlay paket ekspor (package.json bersih dll.)
space.json              Metadata artifact Muse
```

## Menjalankan secara lokal

Proyek ini memakai [Bun](https://bun.sh) sebagai runtime dan package manager (bukan Node.js/npm). Setelah Bun terpasang, buka terminal baru lalu jalankan:

```bash
bun install     # install dependensi + stub lokal di vendor/
bun run dev     # build client lalu jalankan server di http://localhost:5173
```

Perintah lainnya:

```bash
bun run build       # build server actions + client ke client/dist
bun run preview     # jalankan server dari hasil build yang sudah ada (port 5173)
bun run typecheck   # cek tipe TypeScript client + server
bun run zip         # buat ulang paket ZIP source (butuh python3)
```

`bun run dev` hanya membuild sekali di awal, bukan watch mode. Kalau ada perubahan kode, jalankan ulang perintahnya lalu refresh browser. Font Archivo dimuat dari Google Fonts, jadi tanpa koneksi internet tampilannya akan jatuh ke font sistem.

## Catatan soal `@hatch/space-sdk`

Aslinya aplikasi ini berjalan di dalam Muse, dan `@hatch/space-sdk` adalah SDK runtime Muse yang tidak diterbitkan ke npm. Agar tetap bisa dijalankan di komputer sendiri, `package.json` diarahkan ke stub lokal di `vendor/space-sdk/`:

- `defineAction` di stub hanya mengembalikan konfigurasi action apa adanya (source asli tetap ada di `server/src/actions.ts`).
- `createActionClient` di stub menjalankan logika progres yang sama (node dibuka, posisi tur, skor kuis terbaik), tapi menyimpannya di `localStorage` browser, bukan SQLite.
- `buildClient` di stub membundel client menggunakan `Bun.build` + plugin Tailwind.

## Tombol "Unduh ZIP Source"

Di dalam aplikasi ada tombol **Menu → Unduh ZIP Source**. File ZIP yang tertanam di `client/src/assets/` sengaja dibuat sebagai placeholder kecil agar build lokal tetap berjalan. Untuk membuat ulang paket ZIP lengkap dari source, jalankan `bun run zip`.

## Kredit gambar

Poster film/serial dan foto karakter adalah milik Marvel/Disney dan studio terkait, digunakan di sini untuk keperluan recap pribadi non-komersial.
