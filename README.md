# MCU Timeline 3D · Menuju Avengers: Doomsday

Peta timeline 3D interaktif buatan penggemar (React 19 + Three.js + Tailwind CSS v4) untuk melacak film dan serial MCU dari *Captain America: The First Avenger* (1943) hingga *Avengers: Doomsday* dan *Avengers: Secret Wars*.

## Fitur Utama

- **Peta Semesta 3D Interaktif:** Navigasi bebas dengan orbit, zoom, dan fokus kamera otomatis ke tiap poster film/serial beserta garis cabang *Sacred Timeline*, cabang semesta lain, *red line incursion*, dan genggaman Loki.
- **Mode Timeline & Rilis:** Berpindah mulus antara urutan kronologis cerita dan urutan tahun rilis dengan caching tekstur label dan *time-slicing* agar bebas lag.
- **Antarmuka Apple Tahoe Liquid Glass:** Permukaan kaca berbasis refraksi SVG (`feDisplacementMap`) dengan *chromatic dispersion* di desktop, mode 1-pass ringan untuk GPU HP, *center-weighted vignette* untuk keterbacaan teks, fallback *frost* khusus Safari/Firefox, serta tab/menu/filter geser (*slideable*) dengan fisika pegas.
- **Tracker & Filter Lengkap:** Centang progres tontonan yang tersimpan otomatis di `localStorage` browser tanpa login, lengkap dengan filter **Fast Track** (25 judul inti menuju *Doomsday*), **Hide Spoiler**, **Hide Watched**, **Movies Only**, **Showing Optional**, dan filter per **Benang Cerita**.
- **Recap Terpandu, Kuis, Pencarian Cepat & Coming Soon:** Panduan 4 benang cerita utama, kuis cek paham, pencarian cepat judul/karakter (`/`), dan jadwal resmi Phase 6–7 lengkap dengan poster 3D *Avengers: Secret Wars*.
- **Stabil & Siap Mobile (PWA):** Penanganan pemulihan `webglcontextlost`, React Error Boundary, *lazy-loading* modal, serta dukungan *Add to Home Screen* (`manifest.webmanifest`).

## Struktur Proyek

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
      ComingSoonModal.tsx        Jadwal Phase 6 dan Phase 7 lengkap dengan thumbnail poster
      ui/
        apple-tahoe-liquid-glass-button.tsx   Komponen permukaan & tombol Liquid Glass SVG
        liquid-glass-tab-bar.tsx              Tab bar, menu, dan filter geser berfisika pegas
scripts/                         Server preview lokal
vercel.json                      Konfigurasi build dan routing SPA untuk Vercel
```

## Menjalankan Secara Lokal

Proyek ini memakai [Bun](https://bun.sh) sebagai runtime dan package manager.

```bash
bun install
bun run dev
```

Buka `http://localhost:5173` di browser.

Perintah lain yang tersedia:

```bash
bun run build:client
bun run preview
bun run typecheck
```

## Deploy ke Vercel

Konfigurasi `vercel.json` sudah disiapkan dengan output `client/dist`:

```bash
bunx vercel --prod
```

Atau hubungkan repositori GitHub langsung ke proyek Vercel untuk auto-deploy pada setiap push ke branch `main`.

## Disclaimer

Proyek ini adalah aplikasi *fanmade* non-komersial dan tidak berafiliasi dengan Marvel Studios atau The Walt Disney Company. Seluruh poster, nama karakter, dan materi terkait adalah milik pemegang hak cipta masing-masing.
