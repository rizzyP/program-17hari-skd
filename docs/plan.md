# Design Doc: Program 17 Hari Lulus SKD CPNS — Metode A.P.S.

**Tanggal dibuat:** 2026-05-25  
**Terakhir diupdate:** 2026-05-26  
**Status:** 🟡 IN PROGRESS — Siap Handover ke Agent di Repo Baru  
**Author:** Antigravity (AI)  
**Stakeholder:** Rizqi Radiyatama  
**Repo baru:** `~/Documents/program-17hari-skd/`

---

## 1. Overview

Webapp baru yang berdiri sendiri (repo terpisah) untuk produk **"Program 17 Hari Lulus Tes SKD CPNS"** dengan metode **A.P.S. (Amati – Pola – Sikat)**.

Webapp ini adalah evolusi dari program 14 hari lama yang ada di `aplikasi-fokus-cpns/public/tmp/Program Fast Track Lulus CPNS`, dengan perubahan utama:
- Kurikulum diperluas dari 14 → **17 hari**
- Setiap fase sekarang punya **Hari ke-4 khusus A.P.S.** (trik & strategi per kategori soal)
- Konten di-hardcode sebagai **TypeScript strings** dalam `src/data/curriculum.ts` — tidak butuh extract PDF atau file `.md`
- Stack: **React + TypeScript + Vite + TailwindCSS** (sama seperti `aplikasi-fokus-cpns`)

---

## 2. Target Pengguna

Calon peserta CPNS (fresh graduate & experienced) yang:
- Ingin belajar mandiri tanpa bimbel mahal
- Butuh panduan terstruktur 17 hari hingga hari tes
- Memprioritaskan metode yang proven dan efisien

---

## 3. Kurikulum 17 Hari

### Fase 1 — TWK (Hari 1–4)
| Hari | Tipe | Konten | Status |
|------|------|--------|--------|
| 1 | Belajar | Materi TWK (Pancasila, UUD, NKRI, Bhinneka) | ✅ Konten tersedia di `curriculum.ts` |
| 2 | Praktik | Contoh soal latihan TWK | ✅ Konten tersedia di `curriculum.ts` |
| 3 | Evaluasi | Review + kunci jawaban + framework evaluasi | ✅ Konten tersedia di `curriculum.ts` |
| 4 | A.P.S. Trik | Analisis soal, pola, strategi skor maksimal TWK | ✅ Konten baru tersedia di `curriculum.ts` |

### Fase 2 — TIU (Hari 5–8)
| Hari | Tipe | Konten | Status |
|------|------|--------|--------|
| 5 | Belajar | Materi TIU: verbal, numerik, figural | ✅ Konten tersedia di `curriculum.ts` |
| 6 | Praktik | Contoh soal latihan TIU | ✅ Konten tersedia di `curriculum.ts` |
| 7 | Evaluasi | Analisis pola soal + tabel tracking | ✅ Konten tersedia di `curriculum.ts` |
| 8 | A.P.S. Trik | Eliminasi cepat, manajemen waktu, cheatsheet rumus | ✅ Konten baru tersedia di `curriculum.ts` |

### Fase 3 — TKP (Hari 9–12)
| Hari | Tipe | Konten | Status |
|------|------|--------|--------|
| 9 | Belajar | Materi TKP: 5 aspek, logika ASN ideal | ✅ Konten tersedia di `curriculum.ts` |
| 10 | Praktik | Contoh soal latihan TKP + analisis pilihan | ✅ Konten tersedia di `curriculum.ts` |
| 11 | Evaluasi | Review + panduan eskalasi + tabel tracking | ✅ Konten tersedia di `curriculum.ts` |
| 12 | A.P.S. Trik | Mindset ASN, jebakan umum, cheatsheet skenario | ✅ Konten baru tersedia di `curriculum.ts` |

### Fase 4 — Tryout & Simulasi (Hari 13–16)
| Hari | Tipe | Konten | Status |
|------|------|--------|--------|
| 13 | Tryout | Instruksi simulasi + form tracking waktu | ✅ Konten tersedia di `curriculum.ts` |
| 14 | Evaluasi | Koreksi + analisis mendalam + action plan | ✅ Konten tersedia di `curriculum.ts` |
| 15 | Tryout | Instruksi tryout 2 + target peningkatan | ✅ Konten tersedia di `curriculum.ts` |
| 16 | Evaluasi | Perbandingan skor + penilaian kesiapan final | ✅ Konten tersedia di `curriculum.ts` |

### Fase 5 — Strategi Final (Hari 17)
| Hari | Tipe | Konten | Status |
|------|------|--------|--------|
| 17 | Strategi | Mental prep, manajemen waktu H-1 & hari-H, checklist | ✅ Konten baru tersedia di `curriculum.ts` |

---

## 4. Arsitektur Webapp

### Tech Stack
- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite (latest)
- **Styling:** TailwindCSS 3 + custom design system
- **Routing:** React Router v6/v7
- **State:** `useProgress` hook + localStorage
- **Font:** Syne (display) + DM Sans (body) via Google Fonts
- **Icons:** lucide-react
- **Utilities:** clsx + tailwind-merge

### Tidak Ada (by design)
- Supabase / database
- Autentikasi / login
- Payment gateway
- File `.md` eksternal (konten inline di TypeScript)
- react-markdown (renderer custom buatan sendiri di `DayDetail.tsx`)

### Design Direction
- **Tema:** Dark navy (`#0F1B2D`) dengan aksen **oranye bara api** (`#FF5C1A`)
- **Aesthetic:** Editorial/structured-militant — tegas tapi motivational
- **Font:** Syne (display) + DM Sans (body)
- **Special:** Hari A.P.S. punya shimmer animation khusus
- **Progress:** SVG progress ring + slim animated progress bar

---

## 5. Status File di Repo Baru (`~/Documents/program-17hari-skd/`)

### ✅ Sudah Selesai

| File | Keterangan |
|------|------------|
| `package.json` | Dependencies terinstall: clsx, lucide-react, react-router-dom, tailwind-merge, tailwindcss, @tailwindcss/typography |
| `tailwind.config.js` | Konfigurasi lengkap: Syne + DM Sans font, brand orange palette, custom animations (fade-up, shimmer, pulse-slow) |
| `index.html` | SEO meta tags, Google Fonts (Syne + DM Sans), favicon emoji |
| `src/index.css` | Global CSS: dark theme variables, glassmorphism, APS shimmer animation, progress bar animation, dark prose overrides |
| `src/main.tsx` | Entry point React dengan StrictMode |
| `src/App.tsx` | Router setup: `/` → Home, `/day/:dayId` → DayDetail, max-width 430px mobile-first |
| `src/data/curriculum.ts` | **Data layer lengkap**: semua 17 hari konten sebagai TypeScript strings, type definitions, 5 phases data, helper functions |
| `src/hooks/useProgress.ts` | Progress tracking dengan localStorage persistence |
| `src/lib/utils.ts` | `cn()` utility + color maps (PHASE_ACCENT, PHASE_BORDER, PHASE_TEXT, PHASE_BG, TYPE_COLOR) |
| `src/components/ProgressIndicators.tsx` | SVG ProgressRing + animated ProgressBar |
| `src/components/DayCard.tsx` | Card hari dengan glassmorphism, APS shimmer, completion state, stagger animation |
| `src/components/PhaseHeader.tsx` | Header fase dengan glow effect, progress bar, done badge |
| `src/pages/Home.tsx` | Halaman utama: dark hero, grid background, progress ring, phase legend, 17-day timeline |
| `src/pages/DayDetail.tsx` | Halaman konten hari: custom MD renderer, sticky nav, hero header, prev/next navigation |

### ❌ Belum Selesai / Masalah yang Harus Diselesaikan Agent

#### 🔴 Masalah Kritis (Webapp Belum Bisa Run)

1. **React & React DOM belum terinstall**
   - `package.json` tidak punya `react` dan `react-dom` sebagai dependencies
   - Penyebab: saat scaffold, template vanilla TS dipakai, bukan `react-ts`
   - **Fix:** `npm install react react-dom @vitejs/plugin-react-swc`
   - **Fix:** Tambah `@types/react` dan `@types/react-dom` ke devDependencies

2. **`tsconfig.json` tidak punya JSX config**
   - Tidak ada `"jsx": "react-jsx"` sehingga TSX files tidak bisa dikompilasi
   - **Fix:** Tambah ke `compilerOptions`: `"jsx": "react-jsx"`, `"lib": ["ES2023", "DOM", "DOM.Iterable"]`

3. **`vite.config.ts` tidak ada / tidak punya React plugin**
   - Tidak ada file `vite.config.ts` — Vite tidak tahu cara handle `.tsx` dengan React
   - **Fix:** Buat `vite.config.ts` dengan `@vitejs/plugin-react-swc` atau `@vitejs/plugin-react`

4. **File sampah dari vanilla template masih ada di `src/`**
   - `src/counter.ts` — file default template, tidak digunakan
   - `src/main.ts` — file entry lama (vanilla TS), konflik dengan `src/main.tsx`
   - `src/style.css` — CSS default template, tidak digunakan
   - **Fix:** Hapus ketiga file ini

5. **`src/index.css` perlu di-update path Tailwind directives**
   - Pastikan `@tailwind base/components/utilities` ada dan benar

#### 🟡 Perlu Diverifikasi Setelah Build Berjalan

6. **TypeScript strict mode** — `tsconfig.json` punya `noUnusedLocals: true` dan `noUnusedParameters: true` yang ketat. Beberapa import di komponen perlu dicek tidak ada yang unused.

7. **Import `getDaysByPhase` di `Home.tsx`** — fungsi ini diimport dari `curriculum.ts` tapi perlu dipastikan ada di export list `curriculum.ts`.

8. **`PhaseHeader.tsx`** — mengimport `getDaysByPhase` tapi tidak menggunakannya (hanya `phase.days.length`). Perlu hapus import ini untuk pass strict mode.

9. **Markdown rendering di `DayDetail.tsx`** — custom renderer (tanpa library) harus diverifikasi menampilkan tabel, blockquote, dan code block dengan benar pada semua konten.

#### 🟢 Enhancement Opsional (Bisa Ditambah Nanti)

10. **`vite.config.ts` path alias** — tambahkan `@` alias ke `src/` agar import lebih rapi (opsional tapi best practice)

11. **README.md** — belum ada. Perlu dibuat untuk dokumentasi cara setup dan run project.

12. **Git initialization** — belum ada `.git` di repo baru. Perlu `git init && git add . && git commit -m "init"`.

13. **`tsconfig.app.json` dan `tsconfig.node.json`** — project aplikasi-fokus-cpns memisahkan tsconfig untuk app dan node. Pertimbangkan struktur yang sama untuk konsistensi.

---

## 6. Instruksi Handover untuk Agent Baru

### Lokasi Project
```
~/Documents/program-17hari-skd/
```

### Langkah Pertama — Fix Critical Issues

```bash
cd ~/Documents/program-17hari-skd

# 1. Install React
npm install react react-dom
npm install -D @types/react @types/react-dom @vitejs/plugin-react-swc

# 2. Hapus file sampah
rm src/counter.ts src/main.ts src/style.css

# 3. Verifikasi tsconfig.json sudah punya jsx config (lihat Section 7 di bawah)
# 4. Buat vite.config.ts (lihat Section 7 di bawah)

# 5. Coba jalankan
npm run dev
```

### File yang Perlu Dibuat/Diedit oleh Agent

#### `vite.config.ts` (BUAT BARU)
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

#### `tsconfig.json` (UPDATE — tambah jsx dan perbaiki lib)
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "jsx": "react-jsx",

    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,

    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

#### `tsconfig.node.json` (BUAT BARU)
```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

### Verifikasi Setelah Fix

Jalankan `npm run dev` dan pastikan:
- [ ] Tidak ada error di terminal
- [ ] `http://localhost:5173` terbuka menampilkan halaman dark navy dengan 17 hari
- [ ] Klik hari → DayDetail terbuka dengan konten
- [ ] Tombol "Tandai Selesai" bekerja dan tersimpan setelah refresh
- [ ] Navigasi prev/next hari bekerja
- [ ] Hari 4, 8, 12 punya shimmer animation yang terlihat
- [ ] Hari 17 menampilkan pesan "Program Selesai" di nav-bottom

---

## 7. Pemetaan PDF → Konten TypeScript

Semua konten dari PDF program 14 hari lama telah di-inline ke `src/data/curriculum.ts`:

| PDF Sumber (Program 14 Hari) | Hari Baru | Variabel di curriculum.ts |
|-------------------------------|-----------|--------------------------|
| Day 1/Buku Materi SAKTI TWK | Hari 1 | `TWK_MATERI_CONTENT` |
| Day 2/Bank Soal SAKTI TWK | Hari 2 | `TWK_SOAL_CONTENT` |
| Day 3/Kunci Jawaban TWK | Hari 3 | `TWK_EVALUASI_CONTENT` |
| *(baru)* | Hari 4 | `TWK_APS_CONTENT` |
| Day 4/Buku Materi SAKTI TIU | Hari 5 | `TIU_MATERI_CONTENT` |
| Day 5/Bank Soal SAKTI TIU | Hari 6 | `TIU_SOAL_CONTENT` |
| Day 6/Kunci Jawaban TIU | Hari 7 | `TIU_EVALUASI_CONTENT` |
| *(baru)* | Hari 8 | `TIU_APS_CONTENT` |
| Day 7/Buku Materi SAKTI TKP | Hari 9 | `TKP_MATERI_CONTENT` |
| Day 8/Bank Soal SAKTI TKP | Hari 10 | `TKP_SOAL_CONTENT` |
| Day 9/Kunci Jawaban TKP | Hari 11 | `TKP_EVALUASI_CONTENT` |
| *(baru)* | Hari 12 | `TKP_APS_CONTENT` |
| Day 10/Tryout Chapter 1 | Hari 13 | `TRYOUT1_CONTENT` |
| Day 11/Kunci Jawaban Tryout 1 | Hari 14 | `EVALUASI1_CONTENT` |
| Day 12/Tryout Chapter 2 | Hari 15 | `TRYOUT2_CONTENT` |
| Day 13/Kunci Jawaban Tryout 2 | Hari 16 | `EVALUASI2_CONTENT` |
| *(baru)* | Hari 17 | `STRATEGI_FINAL_CONTENT` |

> **Catatan:** Konten di `curriculum.ts` adalah versi ringkas/panduan dari PDF. Konten PDF asli tidak diekstrak kata per kata — melainkan dibuat ulang sebagai panduan belajar yang terstruktur dan actionable.

---

## 8. Struktur File Final (Target)

```
program-17hari-skd/
├── index.html                         ✅ Done
├── vite.config.ts                     ❌ Belum ada — agent harus buat
├── tsconfig.json                      ⚠️  Perlu diupdate (tambah jsx)
├── tsconfig.node.json                 ❌ Belum ada — agent harus buat
├── tailwind.config.js                 ✅ Done
├── postcss.config.js                  ✅ Done (auto-generated)
├── package.json                       ⚠️  Perlu tambah react, react-dom
├── README.md                          ❌ Belum ada — opsional
└── src/
    ├── main.tsx                       ✅ Done
    ├── App.tsx                        ✅ Done
    ├── index.css                      ✅ Done
    ├── data/
    │   └── curriculum.ts              ✅ Done — 55KB, 17 hari konten lengkap
    ├── hooks/
    │   └── useProgress.ts             ✅ Done
    ├── lib/
    │   └── utils.ts                   ✅ Done
    ├── components/
    │   ├── DayCard.tsx                ✅ Done
    │   ├── PhaseHeader.tsx            ✅ Done
    │   └── ProgressIndicators.tsx     ✅ Done
    ├── pages/
    │   ├── Home.tsx                   ✅ Done
    │   └── DayDetail.tsx              ✅ Done
    └── [file sampah — HAPUS]
        ├── counter.ts                 ❌ Hapus
        ├── main.ts                    ❌ Hapus (konflik dengan main.tsx)
        └── style.css                  ❌ Hapus
```

---

## 9. Design System Ringkas

### Warna
| Token | Nilai | Kegunaan |
|-------|-------|----------|
| `--color-bg` | `#0f1b2d` | Background utama |
| `--color-surface` | `#152236` | Card/panel |
| `--color-brand` | `#ff5c1a` | Aksen oranye, CTA |
| TWK accent | `#3b82f6` | Fase 1 — biru |
| TIU accent | `#10b981` | Fase 2 — emerald |
| TKP accent | `#8b5cf6` | Fase 3 — violet |
| Tryout accent | `#f43f5e` | Fase 4 — rose |
| Final accent | `#ff5c1a` | Fase 5 — orange |

### Typography
- Display: **Syne** 700/800 — heading, hari, label penting
- Body: **DM Sans** 400/500/600 — teks konten
