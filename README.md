# MCU Timeline 3D · Menuju Avengers: Doomsday

Proyek pribadi (bukan open source) berupa peta timeline 3D interaktif untuk melacak film dan serial MCU dari *Captain America: The First Avenger* (1943) hingga *Avengers: Doomsday* dan *Avengers: Secret Wars*.

## Fitur Utama

- **Peta Semesta 3D Interaktif:** Navigasi orbit, zoom, dan fokus kamera otomatis ke tiap poster beserta garis *Sacred Timeline*, cabang semesta lain, *red line incursion*, dan genggaman Loki.
- **Mode Timeline & Rilis:** Pergantian mulus antara urutan kronologis cerita dan urutan tahun rilis dengan caching tekstur label dan *time-slicing*.
- **Antarmuka Apple Tahoe Liquid Glass:** Refraksi SVG (`feDisplacementMap`) dengan *chromatic dispersion* di desktop, mode 1-pass ringan di HP, *center-weighted vignette* agar teks mudah dibaca, fallback *frost* untuk Safari/Firefox, serta tab/menu/filter geser berfisika pegas.
- **Tracker & Filter:** Progres tontonan tersimpan otomatis di `localStorage` tanpa login, dilengkapi **Fast Track** (25 judul inti), **Hide Spoiler**, **Hide Watched**, **Movies Only**, **Showing Optional**, dan filter **Benang Cerita**.
- **Recap Terpandu, Kuis, Pencarian Cepat & Coming Soon:** Panduan 4 benang cerita utama, kuis cek paham, pencarian cepat (`/`), dan jadwal Phase 6–7 lengkap dengan poster 3D *Avengers: Secret Wars*.
- **Stabilitas & Mobile (PWA):** Pemulihan `webglcontextlost`, React Error Boundary, *lazy-loading* modal, dan dukungan *Add to Home Screen* (`manifest.webmanifest`).

## Struktur Singkat

```text
client/
  index.html                     Entry HTML, meta SEO/OG, dan PWA
  build.mjs                      Bundler client (Bun.build + Tailwind + manifest/OG assets)
  src/
    main.tsx                     Entry React + AppErrorBoundary
    App.tsx                      State tracker, header, dropdown, strip poster, dan layout responsif
    Scene3D.tsx                  Kanvas 3D Three.js, timeline, branch, poster, dan kamera
    data.ts                      Data judul MCU, karakter, benang cerita, tur recap, kuis, dan Coming Soon
    theme.css                    Token tema dan animasi dasar (Tailwind CSS v4)
    assets/                      Aset poster film/serial dan foto karakter (.webp)
    components/
      NodePanel.tsx              Panel detail judul, karakter, koneksi, dan proteksi spoiler
      SearchModal.tsx            Pencarian cepat judul, karakter, dan rekomendasi lanjutan
      QuizModal.tsx              Kuis cek paham dengan penyimpanan skor terbaik
      ComingSoonModal.tsx        Jadwal Phase 6 dan Phase 7 dengan thumbnail poster
      ui/
        apple-tahoe-liquid-glass-button.tsx   Komponen permukaan & tombol Liquid Glass SVG
        liquid-glass-tab-bar.tsx              Tab bar, menu, dan filter geser berfisika pegas
scripts/                         Server preview lokal
vercel.json                      Konfigurasi build dan routing SPA untuk Vercel
```

## Catatan Pengembangan Pribadi

Runtime menggunakan [Bun](https://bun.sh).

```bash
bun install
bun run dev
```

Perintah utilitas:

```bash
bun run build:client
bun run preview
bun run typecheck
bunx vercel --prod
```

## Hak Cipta & Disclaimer

- **Hak Cipta Kode:** Proyek ini bersifat **pribadi (All Rights Reserved)** dan **bukan perangkat lunak open source**. Seluruh kode sumber tidak untuk disalin, dimodifikasi, atau didistribusikan ulang tanpa izin tertulis dari pemilik proyek.
- **Disclaimer Aset:** Aplikasi ini adalah proyek *fanmade* non-komersial dan tidak berafiliasi dengan Marvel Studios maupun The Walt Disney Company. Seluruh poster, judul, dan nama karakter adalah milik pemegang hak cipta masing-masing.
