# AGENTS.md

Landing page statis untuk `mhmdrojil.com`. Satu halaman. `DESIGN.md` adalah kontrak desain — baca sebelum mengubah tampilan.

## Stack

- HTML + CSS. **Tanpa framework, tanpa bundler.**
- Tailwind v4 lewat CLI, hanya untuk preflight + token.
- JS di halaman: satu blok inline ~10 baris untuk tombol salin. Jangan tambah library.
- Font self-host: `public/fonts/*.woff2` (Inter Tight variable, IBM Plex Mono 400/500).

## Perintah

```bash
npm install          # sekali
npm run build        # src/in.css -> public/style.css (minify)
npm run dev          # watch
python3 -m http.server 8099 -d public   # preview di :8099
```

## Deploy

Cloudflare, connect repo GitHub `mhmdrojil/portfolio`. Dua jalur, pilih satu:

**Pages** — Build command `npm run build`, Output directory `public`, Deploy command **kosong**.

**Workers Static Assets** — Build command `npm run build`, Deploy command `npx wrangler deploy` (pakai `wrangler.jsonc`, assets `./public`).

`public/style.css` di-*gitignore* — selalu dibangun saat deploy. Jangan commit hasil build.

Node dipin lewat `.node-version` (`24`). Tidak perlu `NODE_VERSION` di dashboard.

## Aturan keras

- **Jangan pernah `kill` / `pkill` proses 9router.** Proses itu jalur model provider; mematikannya memutus sesi.
- Jangan `pkill -f node` atau `kill -9` massal. Kalau perlu hentikan server preview, matikan PID spesifik yang kamu jalankan sendiri.
- Jangan jalankan headless browser / screenshot berulang di mesin ini — berat dan pernah membuat sesi crash. Satu capture, satu inspect, lalu berhenti.
- Jangan commit `node_modules/`, `public/style.css`, atau artefak build lain.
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
