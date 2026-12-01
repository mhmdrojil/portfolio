# AGENTS.md

Landing page statis untuk `mhmdrojil.com`. Satu halaman. `DESIGN.md` adalah kontrak desain — baca sebelum mengubah tampilan.

## Stack

- Astro 5 statis, output `dist/`. Tanpa integrasi UI, tanpa adapter.
- CSS di `src/in.css`. Tailwind v4 lewat `@tailwindcss/vite` — bukan CLI, bukan `@apply`.
- Konten catatan: `src/content/catatan/*.md` lewat content collection (glob loader).
- JS di halaman: satu blok `<script is:inline>` untuk tombol salin. Jangan tambah library.
- Font self-host: `public/fonts/*.woff2` (Inter Tight variable, IBM Plex Mono 400/500).

**astro dipin ke v5.** Mesin ini (i5-2520M, tanpa AVX2) kena `Illegal instruction` saat build astro 7 (rolldown). Jangan upgrade ke astro 6/7 untuk build lokal.

## Perintah

```bash
npm install          # sekali
npm run build        # astro build -> dist/
npm run dev          # astro dev, hot reload
npm run preview      # serve dist/
```

## Deploy

Cloudflare, connect repo GitHub `mhmdrojil/portfolio`. Dua jalur, pilih satu:

**Pages** — Build command `npm run build`, Output directory `dist`, Deploy command **kosong**.

**Workers Static Assets** — Build command `npm run build`, Deploy command `npx wrangler deploy` (pakai `wrangler.jsonc`, assets `./dist`).

`dist/` di-*gitignore* — selalu dibangun saat deploy. Jangan commit hasil build.

Node dipin lewat `.node-version` (`24`). Tidak perlu `NODE_VERSION` di dashboard.

## Aturan keras

- **Jangan pernah `kill` / `pkill` proses 9router.** Proses itu jalur model provider; mematikannya memutus sesi.
- Jangan `pkill -f node` atau `kill -9` massal. Kalau perlu hentikan server preview, matikan PID spesifik yang kamu jalankan sendiri.
- Jangan jalankan headless browser / screenshot berulang di mesin ini — berat dan pernah membuat sesi crash. Satu capture, satu inspect, lalu berhenti.
- Jangan commit `node_modules/`, `dist/`, atau artefak build lain.
- **Jangan `git push`.** Commit lokal saja; minta izin dulu sebelum push.
- **Jangan jalankan `wrangler` di repo ini** — `deploy`, `dev`, `--dry-run`, semuanya. Deploy lewat Cloudflare/CI, bukan dari mesin sesi.
- Jangan menambah dependency tanpa alasan yang bisa dijelaskan dalam satu baris.

## Aturan desain

- Satu aksen: `#b33a22`. Satu keluarga abu (hangat). Tanpa gradient, glassmorphism, emoji di chrome.
- Radius: kartu `4px`, tombol `pill`. Tidak ada radius lain.
- Body teks selalu `--ink` / `--ink-2`; aksen hanya untuk teks besar, caret, focus ring.
- Konten harus jujur: angka ledger dikunci stempel tanggal di header kartu. Jangan mengarang metrik, testimoni, atau klaim performa.
- **Jangan tampilkan uang atau transaksi**: nominal, saldo, harga, gaji, jumlah transaksi, dan nama pelanggan dilarang di teks, angka contoh, screenshot, maupun `alt`.
- **Atribusi karya pihak lain**: sebut pemilik asli, lingkup kerja, dan siapa pemakainya. Contoh: web portal = penyegaran UI `webportalku.com` (IRS) untuk internal Permata Tech. Jangan mendokumentasikan metode akses data.
- **Nama jangan tertukar**: Permata Tech = perusahaan, Konterku = sistem, Bavovoa = portal internal.
- Semua teks asli (bukan gambar teks), `alt` deskriptif, hormati `prefers-reduced-motion`.

## Konvensi commit

`tipe: ringkasan` — `feat`, `fix`, `docs`, `chore`. Bahasa Indonesia boleh.
