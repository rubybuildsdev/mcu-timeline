# Ruang 3D Recap Doomsday

Ruang web interaktif 3D (React + Three.js) yang merangkum seluruh film dan
serial Marvel sampai Avengers: Doomsday dalam satu peta timeline kronologis:
78 node poster, foto karakter, recap terpandu 4 benang cerita, legenda logika
benang (Loki memegang semua cabang, red line incursion, sub-branch reset),
kuis cek paham, dan progres baca yang tersimpan.

Paket ZIP ini berisi source code lengkapnya: frontend, backend/actions,
data recap, poster, dan foto karakter. Tanpa `node_modules`, tanpa database
progres, tanpa rahasia/kredensial apa pun.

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

## Menjalankan lokal

Butuh [Bun](https://bun.sh) (runtime + package manager yang dipakai proyek
ini). Dari folder hasil ekstrak ZIP:

```bash
bun install     # install dependensi dari npm + stub lokal di vendor/
bun run dev     # build client lalu serve di http://localhost:5173
```

Perintah lain:

```bash
bun run build       # build server actions + client ke client/dist
bun run preview     # serve hasil build yang sudah ada (port 5173)
bun run typecheck   # cek tipe TypeScript client + server
bun run zip         # buat ulang paket ZIP source ini (butuh python3)
```

Catatan: `bun run dev` membuild sekali di awal, bukan watch mode. Habis
mengubah kode, jalankan ulang perintahnya lalu refresh browser. Font Archivo
dimuat dari Google Fonts, jadi tampilan paling pas kalau ada internet;
tanpa internet font-nya jatuh ke font sistem.

## Catatan soal @hatch/space-sdk

Aslinya ruang ini jalan di dalam Muse, dan `@hatch/space-sdk` adalah SDK
runtime Muse yang tidak diterbitkan ke npm. Supaya paket ini tetap bisa
dijalankan di komputer sendiri, `package.json` di paket ini mengarah ke stub
lokal di `vendor/space-sdk/`:

- `defineAction` di stub hanya mengembalikan konfigurasi action apa adanya.
  Source actions aslinya tetap lengkap di `server/src/actions.ts`.
- `createActionClient` di stub menjalankan logika progres yang sama persis
  (node dibuka, posisi tur, skor kuis terbaik), tapi disimpan di
  `localStorage` browser, bukan SQLite. Jadi progres lokal dan progres di
  Muse tidak saling terhubung.
- `buildClient` di stub membundel client dengan Bun.build + plugin Tailwind.

Di dalam Muse, SDK aslinya yang dipakai dan progres tersimpan di database
artifact lewat actions + Drizzle/SQLite (`server/src/schema.ts`,
`drizzle/`).

## Soal tombol "Unduh ZIP Source"

Di dalam ruang ada tombol **Menu → Unduh ZIP Source** yang mengunduh paket
ini. File ZIP yang tertanam di `client/src/assets/` di dalam paket ini
sengaja hanya placeholder kecil (ZIP tidak bisa berisi dirinya sendiri
secara persis), supaya build lokal tetap jalan. Paket lengkapnya adalah
file ZIP yang sedang kamu buka ini; untuk membuat ulang paket lengkap dari
source, jalankan `bun run zip`.

## Kredit gambar

Poster film/serial dan foto karakter adalah milik Marvel/Disney dan studio
terkait, dipakai di sini untuk recap pribadi non-komersial. Jangan dipakai
ulang untuk keperluan komersial.
