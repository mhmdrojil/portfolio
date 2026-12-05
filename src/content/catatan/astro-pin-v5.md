---
title: "Kenapa Astro di proyek ini dipin ke versi 5"
seoTitle: "Pin versi build dan alasan yang ditulis"
description: "Build gagal dengan Illegal instruction di satu mesin dan sukses di mesin lain. Jawabannya bukan menaikkan versi, tapi menuliskan batasnya."
date: 2026-11-23
---

Proyek ini memakai Astro 5, dan versi itu dikunci. Bukan karena versi baru
buruk, tapi karena build-nya gagal di mesin yang saya pakai — dengan pesan yang
tidak menyinggung Astro sama sekali.

## Gejalanya

Proses build berhenti dengan `Illegal instruction`. Tidak ada stack trace yang
menunjuk file, tidak ada pesan konfigurasi. Yang berubah hanya versi.

Penyebabnya prosesor: mesin ini generasi lama tanpa instruksi AVX2, sementara
bundler yang dipakai versi baru mengompilasi biner native dengan asumsi
instruksi tersebut tersedia. Di mesin lain, build yang sama berjalan normal.

## Yang saya lakukan

Menurunkan dan mengunci versi, lalu menulis alasannya di dokumentasi proyek.
Tanpa catatan itu, enam bulan lagi seseorang — mungkin saya — akan mencoba
menaikkan versi, melihat build gagal, dan menghabiskan waktu yang sama dari
awal.

Pin tanpa alasan adalah utang yang tidak terlihat. Pin dengan alasan adalah
keputusan.

## Kapan naik versi

Jalan keluarnya bukan menahan selamanya. Ada tiga langkah yang jelas:

- Uji versi baru di mesin lain atau di CI, bukan di mesin yang tidak sanggup
  membangunnya.
- Pastikan build menghasilkan output yang bisa diperiksa, bukan hanya "selesai
  tanpa error".
- Baru pindahkan pin, dengan commit yang menyebut apa yang berubah.

Selama salah satu langkah itu belum bisa dilakukan, pin tetap di tempatnya.
Fitur baru tidak berguna kalau artefaknya tidak bisa dibangun.

## Pelajaran umumnya

Pesan error yang menyebut CPU saat membangun aplikasi web terasa acak, tapi
polanya berulang: alat build makin sering membawa biner native. Di mesin lama,
itu berarti kegagalan yang tidak ada hubungannya dengan kode yang ditulis.

Karena itu, catat dua hal di setiap proyek: versi runtime yang dibutuhkan, dan
batas perangkat keras yang diketahui. Keduanya lebih murah ditulis sekarang
daripada ditemukan ulang nanti.

> Versi yang dipin bukan ketakutan akan kemajuan. Ia catatan tentang mesin yang
> dipakai untuk membangun.
