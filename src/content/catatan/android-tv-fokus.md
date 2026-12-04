---
title: "Android TV: remote adalah satu-satunya input"
seoTitle: "Desain fokus untuk Android TV"
description: "Tanpa layar sentuh, fokus adalah kursor. Kalau pengguna tidak bisa melihat di mana ia berada, aplikasinya tidak bisa dipakai."
date: 2026-11-28
---

Aplikasi Android TV sering diperlakukan sebagai aplikasi ponsel yang diperbesar.
Hasilnya bisa ditebak: tidak ada yang bisa diklik, tidak ada yang terlihat
sedang dipilih, dan pengguna tersesat dengan remote di tangan.

Di layar sepuluh kaki, tidak ada sentuhan, tidak ada hover, tidak ada scroll
jari. Yang ada hanya empat tombol arah, OK, dan Back. Fokus adalah kursor.

## Aturan yang tidak bisa ditawar

Semua yang penting harus bisa dicapai dengan tombol arah. Kalau sebuah aksi hanya
muncul saat disentuh atau di-hover, aksi itu tidak ada di TV.

Fokus harus selalu terlihat, dan bukan hanya lewat warna. Perbesaran tipis,
garis tepi, atau pergeseran — pilih satu, konsisten. Pengguna harus tahu di mana
ia berada tanpa menebak.

Urutan fokus harus mengikuti urutan baca. Saat grid lebih dari satu baris,
tentukan sendiri ke mana tombol bawah membawa fokus; jangan biarkan tata letak
menebak.

Setelah dialog ditutup, fokus kembali ke tempat semula. Ini detail kecil yang
membuat aplikasi terasa rusak kalau hilang.

## Safe area dan ukuran teks

Tepi layar TV bisa terpotong oleh bezel fisik. Sisakan sekitar lima persen di
setiap sisi untuk semua elemen penting. Teks minimal 24sp, judul jauh lebih
besar. Kontras tinggi, karena layar TV ditonton dari jauh dan sering di ruangan
terang.

## Sedikit kode

Di Compose, kendali fokus dimulai dari `FocusRequester` dan `onFocusChanged`.
Untuk memastikan layar selalu dibuka dengan fokus yang jelas:

```kotlin
val first = remember { FocusRequester() }

LaunchedEffect(Unit) { first.requestFocus() }

Button(
  onClick = { play() },
  modifier = Modifier
    .focusRequester(first)
    .onFocusChanged { state -> if (state.isFocused) terpilih = id },
) {
  Text("Putar")
}
```

Untuk aplikasi XML lama, padanannya `android:nextFocusDown` dan
`android:descendantFocusability`. Prinsipnya sama: tentukan tujuan fokus secara
eksplisit di tempat tata letak tidak lagi jelas.

## Cara menguji

Cabut mouse. Kalau pengujian masih terasa nyaman, berarti ada jalur yang belum
benar-benar diuji. Coba juga menekan Back dari setiap layar dan memastikan
aplikasi tidak keluar tanpa peringatan.

> Di layar sentuh, jari adalah kursor. Di TV, fokus adalah kursor — dan kursor
> yang tidak terlihat berarti aplikasi yang tidak bisa dipakai.
