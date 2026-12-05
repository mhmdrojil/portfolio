---
title: "Indexer kecil untuk kode yang tidak lagi saya ingat"
seoTitle: "Indexer build-time tanpa layanan pencarian"
description: "Kalau kode sudah lebih besar dari ingatan, pencarian yang berguna bukan pencarian teks biasa — tapi daftar simbol, judul, dan tautan yang dibuat sekali saat build."
date: 2026-11-24
---

Ada titik ketika proyek kecil menjadi proyek yang tidak bisa diingat. Bukan
karena barisnya banyak, tapi karena hubungan antar file tidak lagi terlihat:
fungsi mana dipanggil siapa, halaman mana memakai komponen apa, catatan mana
membahas bagian mana.

Pencarian teks biasa menjawab "di mana kata ini muncul". Ia tidak menjawab "apa
saja yang ada di proyek ini". Untuk pertanyaan kedua, saya membuat indexer
kecil yang jalan sekali saat build.

## Yang diindeks

Bukan seluruh isi file. Yang berguna adalah hal yang bisa diberi nama:

- Judul dan heading dari catatan.
- Nama fungsi dan ekspor dari kode.
- Tautan keluar dan tautan antar halaman.
- Path file, dengan ekstraksi yang disesuaikan per jenis.

Untuk tiap entri: jenis, nama, path, dan baris. Empat field itu cukup untuk
menjawab sebagian besar pertanyaan "di mana" dan "apa".

Sumbernya alat yang sudah ada di mesin, bukan dependensi baru. `rg --json`
mengeluarkan hasil grep sebagai baris JSON, dan satu skrip kecil mengubahnya
menjadi satu file index.

## Dibuat saat build, bukan saat dibuka

Index dibangun sekali, disimpan sebagai file statis, dan dimuat hanya di
halaman yang membutuhkannya. Tidak ada server yang harus bangun, tidak ada
kuota pencarian, dan hasilnya identik di setiap mesin.

Konsekuensinya: index bisa basi. Karena itu ia selalu diturunkan saat build,
tidak pernah disunting tangan. Kalau file sumber berubah, index ikut berubah di
build berikutnya — sama seperti halaman lain.

## Batasnya

Ini bukan pengganti pencarian penuh. Tidak ada peringkat, tidak ada pencocokan
fuzzy, tidak ada tokenisasi bahasa. Untuk seratus sampai beberapa ribu entri,
filter sederhana di sisi klien sudah cukup dan tidak terasa lambat.

Kalau nanti jumlahnya membengkak, jalan naiknya jelas: tambahkan bobot per
jenis, atau pindahkan pencarian ke worker dengan indeks yang sama. Yang tidak
perlu dilakukan sekarang: memasang mesin pencari untuk masalah yang belum ada.

> Proyek yang tidak bisa diingat bukan proyek yang terlalu besar. Itu proyek
> yang tidak punya peta.
