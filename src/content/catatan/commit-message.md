---
title: "Commit message yang masih bisa dibaca enam bulan lagi"
seoTitle: "Commit message yang berguna"
description: "Riwayat git adalah dokumentasi yang tidak pernah diminta, tapi selalu dibaca saat ada yang rusak. Satu baris yang jelas lebih berharga dari sepuluh yang sopan."
date: 2026-11-22
---

Saat ada yang rusak, hal pertama yang dibuka biasanya bukan dokumentasi. Yang
dibuka adalah riwayat commit, dicari perubahan yang paling mungkin
menyebabkannya. Di momen itu, `update` dan `fix bug` tidak membantu siapa pun.

Commit message yang baik menjawab satu pertanyaan: apa yang berubah, dan kenapa.

## Bentuk yang saya pakai

Satu baris ringkasan dengan awalan tipe, lalu badan singkat kalau alasannya
tidak jelas dari ringkasan.

```
fix: cegah absen ganda saat webhook dikirim ulang

Telegram bisa mengirim update yang sama lebih dari sekali.
Kunci unik pada update_id menolak baris kedua.
```

Tiga hal yang membuatnya bekerja:

- **Tipe** memberi tahu jenis perubahan sebelum detailnya dibaca: `feat`,
  `fix`, `docs`, `chore`.
- **Ringkasan** memakai kalimat perintah dan menyebut hasil, bukan proses.
  "cegah absen ganda", bukan "menambahkan pengecekan".
- **Badan** menjelaskan kenapa. Kode sudah menjelaskan apa; yang hilang saat
  dibaca nanti adalah alasannya.

## Yang dihindari

Satu commit untuk banyak hal. Kalau commit menyentuh tiga topik, tidak ada
ringkasan jujur yang muat di satu baris — dan saat salah satunya perlu
dibatalkan, semuanya ikut.

Pesan yang mengulang diff. `add button` untuk commit yang menambah tombol tidak
memberi informasi baru; diff-nya sudah menunjukkan itu. Yang berguna adalah
alasan tombolnya ada.

Menulis "WIP" lalu lupa. Commit sementara boleh, tapi jangan masuk ke cabang
utama. Riwayat yang bersih lebih murah dirapikan sebelum digabung daripada
setelah.

## Bahasa

Campur boleh, selama konsisten. Di proyek ini, ringkasan memakai bahasa
Indonesia dan nama simbol tetap apa adanya. Yang penting bukan bahasanya, tapi
bahwa satu commit bisa dipahami tanpa membuka diff-nya.

> Commit message adalah surat untuk diri sendiri di masa depan, saat konteksnya
> sudah hilang dan yang tersisa hanya curiga.
