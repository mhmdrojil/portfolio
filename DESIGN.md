# DESIGN.md — Portfolio Rojil

Status: draft, belum dibangun. **Tidak ada target image** — generate gagal (`Invalid credential` pada `opencode/grok-imagine-image-2.0`). Spesifikasi di bawah adalah kontrak teks; kecocokan visual belum terverifikasi.
Authority: **Create**. Produk baru, tak ada sistem visual sebelumnya. Direction dipilih dari produk + audiens, bukan template SaaS.

## Kontrak arah

**Thesis.** Portfolio ini buku catatan operasional, bukan poster personal branding. Yang dijual adalah software yang menjalankan rutinitas harian: absen, stok, jadwal, laporan. Jadi halamannya sendiri berperilaku seperti ledger/receipt — angka mono, garis rambut, entri bertanggal, satu cap tinta. Menghindari dua default AI: hero gradien ungu + mockup HP, dan "indie hacker" hitam-terminal. **Nol nominal uang, nol jumlah transaksi, nol data pelanggan** — di teks, angka, screenshot, maupun alt.

**Audiens.** Pemilik konter pulsa / usaha multi-cabang yang butuh sistem, dan orang teknis yang menilai cara kerja. Dua-duanya percaya pada bukti, bukan pada adjektiva.

**Story.** Dalam 5 detik: orang ini membangun sistem yang dipakai tiap hari. Bukti: angka nyata + transkrip bot nyata, bukan testimoni karangan. Aksi: kirim pesan.

**Primary action.** `Kirim pesan` (email/WhatsApp). Satu label untuk satu intent, dipakai di semua tempat. Sekunder: `Lihat Permata Tech`.

## Dunia visual

| Token | Nilai | Peran |
|---|---|---|
| `--paper` | `#F4EFE6` | ground, cream hangat |
| `--paper-card` | `#FBF7EF` | kartu ledger, blok chat |
| `--ink` | `#1A1714` | teks utama, tombol solid |
| `--ink-2` | `#57504A` | body sekunder |
| `--ink-3` | `#6E665E` | label mono, caption (4.92:1 di paper) |
| `--hairline` | `#D9CFC1` | garis 1px, dotted di baris ledger |
| `--accent` | `#B33A22` | SATU aksen: frasa kunci, caret, dot status, focus ring |

Aturan keras:
- Satu keluarga abu: hangat. Tak ada abu kebiruan.
- Satu aksen. Aksen hanya untuk: frasa kunci di H1, caret, dot status, focus ring. Bukan untuk semua link.
- Radius: kartu **4px**, tombol **pill**, input **4px**. Tak ada radius lain.
- Tanpa gradient. Tanpa glassmorphism. Tanpa shadow bertumpuk (maks satu hairline border).
- Tanpa emoji di chrome. Panah `↗` dan `·` boleh (karakter, bukan ikon).
- Font: **Inter Tight** (display + body, 400/600) dan **IBM Plex Mono** (label, angka, command). Dua keluarga saja. Self-host woff2 subset, `font-display: swap`.

## First viewport (1440×900)

Grid 12 kolom, margin 80px, maks 1280px.

- **Top bar** — wordmark `mhmdrojil` mono 13px lowercase, tracking `0.02em`; kanan: `GitHub ↗` · `Email` · dot aksen + `tersedia untuk proyek`. H1 tidak memuat nama; nama hanya di wordmark dan title tag.
- **Kiri, 7 kolom**
  - Eyebrow mono 12px: `GORONTALO, ID — FULL-STACK SYSTEMS`
  - H1 Inter Tight `clamp(56px, 5.6vw, 80px)` / 0.95 / `-0.045em` / weight 500 (4 baris di 1440, 57px di 1024):
    `Sistem operasional yang jalan di tempat staf kamu sudah bekerja.`
    Frasa `sudah bekerja.` warna aksen.
  - Body 19px `--ink-2`: `Dashboard, bot Telegram, aplikasi Android, dan pipeline data — dari Cloudflare Workers sampai Kotlin.`
  - CTA: pill ink `Kirim pesan` + link underline `Lihat Permata Tech`.
- **Kanan, 5 kolom** — kartu receipt, border 1px ink, radius 4px, padding 28px:
  - Header mono 11px: `LEDGER — 5 DES 2026`. Tanggal = baris `_Updated_` dari blok STATS README, bukan tanggal build. Angka dan stempel sama-sama diambil saat build dari blok `<!-- STATS:START/END -->` di `mhmdrojil/mhmdrojil/README.md`; fetch gagal = fallback konstanta. Tanpa JS/`fetch` runtime.
  - 4 baris dotted: `Repo publik 12` · `Total repo 16` · `Commit 2.394` · `Streak 3 hari` (streak dari `assets/stats-streak.svg` README)
  - Pembatas, lalu blok transkrip `#EFE8DB`:
    ```
    > absen                              (mono, aksen)
    Tercatat. Ringkasan dikirim otomatis.
    tanpa buka aplikasi                   (mono 11px)
    ```
  - Caret berkedip di dasar blok.
- **Batas bawah** — hairline + label mono `01 / BUKTI KERJA`.

**Signature interaction.** Caret `blink` CSS 1s, plus hover pada sel grid ber-hairline: latar `--paper`→`--color-chat`, judul jadi aksen, panah `↗` bergeser 2px, 200ms. Count-up angka ditolak: gerak pada data yang sedang dibaca, dan tiap animasi tambahan harus membela dirinya. `prefers-reduced-motion` mematikan blink dan transisi.

## Bagian halaman

**01 / Bukti kerja.** Empat sel dalam grid dua kolom ber-hairline (satu kolom di mobile), tanpa tangkapan layar. Judul sel = kapabilitas (`Rekap & absensi staf`, `Portal operasional agen`, `Dasbor performa agen`, `Situs perusahaan`), nama sistem di deskripsi — halaman menjual kerja, bukan brand. Seluruh sel adalah tautan; URL tujuan tampil mono di kaki sel. Hierarki nama: **Permata Tech** = perusahaan, **Konterku** = sistem, **Bavovoa** = portal internal. Diagram arsitektur sebagai teks mono di akhir section, bukan gambar:
`rekap-bot · absen-bot · backend-api · tail-worker → Supabase (27 tabel) → dashboard`. Diagram milik Konterku, bukan milik empat entri.

Atribusi: karya di atas produk pihak lain wajib menyebut pemilik asli dan lingkup. Web portal = penyegaran UI dari portal lama `webportalku.com` (IRS), dipakai internal Permata Tech dan agen di bawahnya. Metode integrasi data tidak didokumentasikan. Situs perusahaan `permatatech.com` dibangun sendiri; ling­kupnya seluruh situs, dan gayanya tidak diklaim sama dengan portfolio ini.

**02 / Yang kukerjakan.** Tujuh baris bernomor, dipisah hairline, tanpa kartu, tanpa ikon, tanpa logo. Tiap baris: satu kalimat manusia + ekor tech mono (`--ink-3`, 13px). Tujuannya menunjukkan lebar stack, bukan menonjolkan satu perusahaan:
`01 Web` — Next.js, React, Vite, TypeScript, Tailwind, shadcn/Radix, TanStack Query, Zustand.
`02 Edge & API` — Workers, Hono, service bindings, cron, wrangler, jose, Zod.
`03 Data & auth` — Supabase, RLS, migrasi SQL, Supabase Auth.
`04 Android` — Capacitor, Kotlin (Android TV), ML Kit, Play Store, keystore.
`05 Bot & log` — Telegram Bot API, webhook, tail consumer.
`06 Uji & alat` — Vitest, msw, fast-check, ESLint, Turbo, pnpm, indexer sendiri.
`07 Riset & hardware` — Python, pandas, XGBoost, ESP32, Arduino, Fuzzy Mamdani.
Tidak ada skill bar, persentase, atau badge — angka tanpa bukti ditolak.

**03 / Jejak.** Tiga repo pilihan dalam grid tiga kolom ber-hairline, hover sama seperti section 01 + satu baris deskripsi, lalu link `semua repo`. Tanpa badge, tanpa kartu bergambar.

**04 / Kirim pesan.** Blok inversi (ink ground, teks cream), `h2` `clamp(36px, 5vw, 68px)`, alamat email besar mono, tombol salin. Satu CTA `Kirim pesan` (label sama).

**Footer.** Baris sosial mono 11px — hanya yang terverifikasi hidup: `GitHub · LinkedIn · Instagram · X · Threads · Facebook · TikTok · YouTube · WhatsApp`, plus `Discord @mhmdrojil` sebagai teks (bukan link, tak ada URL). Lalu baris mono 11px: `Astro + Tailwind · Cloudflare Pages` · tahun. Tanpa ikon sosial, tanpa badge logo.

## States

Tak ada form. Kontak = `mailto:` + tombol salin email. State yang wajib ada dan nyata:
- Link: default / hover / focus-visible / active / visited.
- Tombol salin: idle → `Tersalin` (2 detik, inline, `aria-live="polite"`).
- Tanpa JS: tombol salin disembunyikan, `mailto:` tetap jalan.
- Halaman render penuh tanpa JS dan tanpa font kustom (fallback: system-ui / ui-monospace).

Kalau nanti butuh form kontak: Cloudflare Worker + Turnstile, di luar scope ini.

## Responsif (struktural)

- `≥1024`: dua kolom seperti di atas.
- `768–1023`: H1 `clamp(56px, 5.6vw, 80px)`, kartu ledger turun ke bawah CTA, lebar penuh.
- `<768`: margin 20px, H1 `clamp(40px, 9vw, 50px)`, grid jadi satu kolom, kartu ledger di bawah CTA, baris ledger turun ke 24px, transkrip tetap mono dan boleh scroll horizontal.
- Urutan mobile: wordmark → H1 → body → CTA → ledger → bukti kerja. Angka bisa lebih rendah di mobile; H1 dan CTA tidak.

## Aksesibilitas

- Kontras: ink/paper ≈ 15:1; aksen hanya untuk teks besar atau non-teks (≈ 4.7:1), body kecil selalu `--ink`/`--ink-2`.
- Landmark: `header`, `main`, `section[aria-labelledby]`, `footer`; skip link.
- Focus ring 2px aksen, offset 2px, tak pernah `outline: none` tanpa pengganti.
- Zoom 200% dan lebar 320px tak boleh ada teks terpotong.
- Semua teks asli, bukan gambar teks.

## Stack & deploy

Astro 5 statis + Tailwind v4 lewat `@tailwindcss/vite`. Output `dist/`. Nol JS di klien kecuali tombol salin (`<script is:inline>`), nol integrasi UI, nol adapter.

```
src/pages/index.astro        beranda
src/pages/catatan/index.astro
src/pages/catatan/[...slug].astro
src/content/catatan/*.md     content collection (glob loader)
src/layouts/Base.astro       head, meta, JSON-LD slot
src/components/              Header, Footer
src/in.css                   token + komponen + prose
public/                      fonts, favicon, og.png, _headers
```

Cloudflare Pages: build command `npm run build`, output `dist`. Node dipin lewat `.node-version` = `24` (Pages build image: default 22.23.4, `NODE_VERSION` "Any version"). `public/_headers`: `/fonts/*` dan `/_astro/*` immutable, `/style.css` sudah tidak ada — nama file CSS ber-hash.

astro dipin ke v5 karena mesin lokal (i5-2520M, tanpa AVX2) gagal build astro 7 (`Illegal instruction` di rolldown).

**Aturan halaman catatan.** Daftar memakai baris bernomor + hairline, tanggal mono 11px, tanpa kartu dan tanpa thumbnail. Halaman detail maksimal 42rem, `h1` sama seperti beranda, prose ditulis tangan di `src/in.css` (tanpa `@tailwindcss/typography`). Tanggal tampil di label atas (`Catatan — 02 Des 2026`). Tidak ada komentar, tidak ada hitungan pembaca, tidak ada estimasi waktu baca.

**Domain `mhmdrojil.com`.** Zona sudah di Cloudflare → Pages → Custom domains → `mhmdrojil.com` + `www` (redirect 301 dari `www` ke apex). Nameserver pakai Cloudflare, DNSSEC aktifkan setelah propagasi.

**Email.** Cloudflare Email Routing (gratis): `dev@mhmdrojil.com` untuk komunikasi proyek, `me@mhmdrojil.com` untuk hal pribadi. Semua CTA `Kirim pesan` pakai `dev@`, bukan Gmail, supaya domainnya terlihat dipakai serius. `mailto:dev@mhmdrojil.com?subject=Proyek%20baru`.

**Metadata.** `<title>mhmdrojil — landing, bot, sistem otomatis</title>`, canonical `https://mhmdrojil.com/`, OG image statis 1200×630 dengan lockup yang sama (cream, ink, mono). Tanpa analytics pihak ketiga; kalau perlu, Cloudflare Web Analytics (tanpa cookie).

> ponytail: Astro 5 statis, empat halaman, nol JS framework. Tingkatkan ke SSR (adapter Cloudflare + D1) saat butuh data yang berubah tanpa rebuild — misalnya agregator berita.

## Verifikasi

Belum ada hasil build, jadi belum ada bukti visual.
- Render dan capture: 1440×900, 1024×768, 390×844, 360×740.
- Cek keyboard: tab order, focus terlihat, skip link.
- Cek tanpa JS, tanpa font kustom.
- Bandingkan dengan target 1440×900 di atas; selisih yang terlihat dicatat, bukan diklaim 1:1.
- Lighthouse: perf ≥ 98, a11y 100.

## Keputusan

1. Nama tampil: **`mhmdrojil`** (lowercase mono di wordmark; H1 tetap kalimat produk).
2. Domain: **`mhmdrojil.com`**, email **`me@mhmdrojil.com`** via Cloudflare Email Routing.
3. Screenshot: **tidak dipakai**. Section 01 murni teks + diagram; tangkapan layar Konterku dan portal web sudah dihapus dari repo.
4. Angka ledger: **dipakai**, dikunci oleh stempel tanggal di header. Bukan data live.
5. Link sosial: sumber isian `profil.md` (gitignored, diisi pemilik). Halaman hanya menautkan yang terisi — tanpa ikon, teks mono di top bar dan footer.

## Build order

1. `src/in.css` (token + komponen + prose), `src/layouts/Base.astro`, `src/pages/index.astro`.
2. Self-host `Inter Tight` + `IBM Plex Mono` (woff2 subset, latin + latin-ext).
3. Hero + kartu ledger + caret.
4. Section 01–04 + footer.
5. Content collection `catatan` + halaman daftar/detail + `404.astro`.
6. `_headers`, OG image, favicon (mono wordmark di cream).
7. Deploy Pages, custom domain, capture 4 viewport, perbaiki selisih.
