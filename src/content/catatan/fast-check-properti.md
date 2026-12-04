---
title: "fast-check dan bug yang tidak terpikir untuk saya tulis"
seoTitle: "Uji properti dengan fast-check"
description: "Tes contoh membuktikan kasus yang saya bayangkan. Tes properti mencari kasus yang tidak saya bayangkan — dan menyusutkannya jadi satu baris."
date: 2026-11-29
---

Tes biasa bekerja dengan contoh: masukkan ini, harapkan itu. Masalahnya jelas —
saya hanya menguji kasus yang sudah terpikir. Bug yang lolos biasanya justru
yang tidak terpikir.

Tes properti membalik arahnya. Saya menulis aturan yang harus selalu benar,
lalu mesin mencoba merusaknya dengan ratusan input yang saya tidak pilih
sendiri. Kalau aturan itu jebol, `fast-check` menyusutkan input yang gagal
menjadi versi terkecil yang masih gagal.

## Mulai dari sifat, bukan nilai

Contoh paling murah: fungsi normalisasi teks harus idempoten. Menormalkan hasil
normalisasi tidak boleh mengubah apa pun lagi.

```ts
import fc from "fast-check";

const normalisasi = (s: string) =>
  s.trim().replace(/\s+/g, " ").toLowerCase();

fc.assert(
  fc.property(fc.string(), (raw) => {
    const once = normalisasi(raw);
    return normalisasi(once) === once;
  }),
  { numRuns: 200 },
);
```

Satu baris aturan, dua ratus input, termasuk string kosong, spasi berlebih, dan
karakter unicode yang tidak akan saya masukkan ke tes manual. Kalau gagal,
laporan menyebut input terkecil penyebabnya, bukan tumpukan acak.

Sifat lain yang sering berguna:

- Bolak-balik: `parse(format(x))` sama dengan `x` untuk data yang valid.
- Urutan: hasil pengurutan selalu tidak menurun, dan isinya sama dengan input.
- Dedupe: hasil dedupe tidak punya duplikat, dan semua elemen asli tetap ada.

## Batasnya

Tes properti tidak menggantikan contoh. Untuk aturan bisnis yang sempit — satu
telat, satu cuti, satu hari libur — contoh eksplisit lebih mudah dibaca dan
lebih tepat sasaran. Tes properti dipakai untuk fungsi murni dengan ruang input
lebar: parser, normalisasi, kalkulasi, pemetaan data.

Jangan menguji implementasi. Kalau sifatnya menyalin isi fungsi, tes akan
berubah setiap kali fungsi berubah dan tidak membuktikan apa-apa.

## Pasangannya: msw

Sebagian besar kode operasional bicara dengan jaringan. Di situ `msw` memotong
di batas yang benar: handler HTTP, bukan modul internal. Handler default
mengembalikan respons sukses, dan tiap tes menimpa satu jalur yang sedang diuji.

Yang paling sering lupa diuji adalah jalur gagal: 500, timeout, body rusak,
token kedaluwarsa. Itu justru kasus yang membuat dashboard kosong di lapangan.

> Tes contoh membuktikan bahwa kode bekerja seperti yang saya bayangkan. Tes
> properti membuktikan bahwa saya belum tahu semua yang perlu dibayangkan.
