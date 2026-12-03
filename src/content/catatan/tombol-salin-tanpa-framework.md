---
title: "Kenapa tombol salin di halaman ini tetap ditulis tanpa framework"
seoTitle: "Tombol salin tanpa framework"
description: "Satu blok dua puluh baris JavaScript, satu tombol, satu pesan. Yang lebih penting adalah apa yang tidak dijalankan saat halaman dibuka."
date: 2026-12-02
---

Halaman ini sengaja tidak memuat framework apa pun di sisi klien. Bukan karena
ideologi, tapi karena satu-satunya interaksi yang ada di sini adalah tombol
menyalin alamat email. Dua puluh baris JavaScript, tanpa dependensi.

## Yang diukur, bukan dirasa

Yang biasanya saya cek sebelum menambah pustaka:

- Berapa kilobyte yang harus diunduh sebelum tombol bisa ditekan?
- Apa yang terjadi kalau JavaScript gagal dimuat? Apakah alamat email tetap bisa dibaca?
- Apakah teksnya masih terbaca sebelum font selesai dimuat?

Untuk tombol salin, jawabannya: tanpa JS tombolnya disembunyikan, dan
`mailto:` tetap jalan. Alamat emailnya tetap teks biasa, bukan gambar. Tidak
ada yang hilang saat jaringan lambat.

## Kapan tetap pakai pustaka

Kalau suatu halaman membutuhkan state yang bercabang, form dengan validasi, atau
tabel yang bisa diurutkan, tulislah dengan pustaka. Menulis sendiri semua itu
hanya memindahkan biaya ke waktu perawatan.

```js
if (!navigator.clipboard) return;
```

Aturan yang saya pakai sederhana: tiap dependensi harus bisa dijelaskan dalam
satu kalimat, dan kalimat itu tidak boleh berbunyi "supaya modern".

> Yang tidak dibangun tidak bisa rusak.

Itu sebabnya catatan ini ada: tempat menuliskan keputusan kecil seperti ini,
sebelum alasanannya hilang dan yang tersisa hanya kode yang tidak berani dihapus.
