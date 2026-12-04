---
title: "Token di CSS, bukan @apply di komponen"
seoTitle: "Tailwind v4 tanpa @apply"
description: "Utility class adalah kosakata, token adalah ejaan. Mencampur keduanya di tengah komponen membuat perubahan desain harus diburu ke banyak tempat."
date: 2026-11-27
---

Tailwind v4 mengubah cara konfigurasi: token didefinisikan di CSS lewat
`@theme`, bukan di file JavaScript. Perubahan kecil ini mengubah cara saya
menulis komponen — dan menghapus satu lapisan yang sebelumnya tidak pernah
terasa berguna.

```css
@theme {
  --color-paper: #f4efe6;
  --color-ink: #1a1714;
  --color-accent: #b33a22;
}

.btn {
  background: var(--color-ink);
  color: var(--color-paper);
  border-radius: 999px;
  padding: 0.8rem 1.4rem;
}

.btn:hover {
  background: var(--color-accent);
}
```

## Kenapa tidak `@apply`

`@apply` menyalin utility ke dalam komponen, tapi hasilnya masih bergantung
pada nama utility. Ganti `bg-ink` menjadi `bg-neutral-900`, dan setiap komponen
harus ikut diubah. Yang tadinya satu titik perubahan menjadi banyak.

Ia juga menyembunyikan state. Baris `@apply hover:bg-red-600 focus:ring-2`
terbaca jauh lebih lambat daripada `:hover` dan `:focus-visible` yang biasa,
terutama saat ada `:has`, `:disabled`, dan media query.

Untuk situs kecil dengan sedikit komponen, CSS biasa yang membaca token lebih
pendek dan lebih portabel. Kalau nanti dibutuhkan, file CSS itu tetap bisa
dipindah ke proyek lain tanpa build step Tailwind.

## Kapan utility tetap dipakai

Untuk markup sekali pakai: jarak, susunan flex, ukuran teks di satu tempat.
Menulis kelas khusus untuk `mt-6` hanya menambah nama tanpa menambah arti.

Batasnya sederhana: kalau pola muncul tiga kali dan punya perilaku — hover,
fokus, state — jadikan kelas komponen. Kalau hanya satu kemunculan, biarkan
utility. Tailwind v4 menyediakan `@utility` untuk menambah utility sendiri
ketika memang perlu, tanpa kembali ke konfigurasi JavaScript.

## Konsekuensinya

Pendekatan ini menuntut disiplin penamaan. Tidak ada auto-complete desain
system yang menuntun, dan tidak ada yang mencegah menulis `#b33a22` langsung
di tengah aturan. Jawabannya bukan alat baru, tapi satu aturan: warna, radius,
dan font hanya boleh datang dari token. Kalau butuh nilai baru, tambahkan token
dulu.

> Utility class adalah kosakata. Token adalah ejaan. Mencampurnya di tengah
> kalimat membuat setiap perubahan desain jadi pekerjaan menyunting.
