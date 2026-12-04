---
title: "Bot absen yang tidak mencatat dua kali"
seoTitle: "Idempotensi webhook bot absen"
description: "Webhook bukan exactly-once. Satu update yang tiba dua kali bisa jadi dua baris absen — kecuali skemanya menolak."
date: 2026-12-03
---

Bot absen terlihat sederhana: staf mengetik `absen`, bot membalas "tercatat".
Yang sering terlewat adalah pertanyaan kedua: apa yang terjadi kalau pesan itu
diproses dua kali?

Jawabannya bukan "tidak akan". Webhook menerima update paling tidak sekali.
Pengirim bisa mengulang karena timeout, jaringan bisa menggandakan, dan endpoint
yang lambat membalas non-200 mengundang percobaan berikutnya. Sistem yang benar
tidak mengasumsikan kebalikannya — ia mengasumsikan duplikat akan datang.

## Kunci pertama: identitas update

Telegram memberi tiap update sebuah `update_id` yang naik dan unik. Itu kunci
idempotensi yang gratis, tidak perlu dibuat sendiri.

Alurnya: catat kejadian sebelum melakukan apa pun. Kalau insert gagal karena
`update_id` sudah ada, hentikan diam-diam dan tetap balas 200. Pengirim puas,
data tidak bertambah.

```sql
create table absen_events (
  update_id bigint primary key,
  staff_id  uuid not null,
  checked_at timestamptz not null default now()
);

create unique index absen_sekali_per_hari
  on absen_events (staff_id, ((checked_at at time zone 'Asia/Makassar')::date));
```

Kolom `update_id` sebagai primary key menangani duplikat transport. Indeks unik
kedua menangani hal yang lebih penting: aturan bisnisnya. Satu orang, satu absen
per hari. Bahkan update yang berbeda — misalnya pesan dikirim ulang dengan
`update_id` baru karena bot di-restart — tetap ditolak oleh aturan ini.

## Kenapa bukan cek dulu, baru tulis

Pola `select` lalu `insert` punya celah di antara keduanya. Dua permintaan yang
tiba hampir bersamaan sama-sama melihat "belum ada", lalu sama-sama menulis.
Database sudah menyediakan operasi atomik untuk ini; pakai itu, bukan dua
perjalanan bolak-balik yang bisa disela.

Yang sama berlaku untuk balasan. Bot sebaiknya membalas setelah baris benar-benar
tersimpan, bukan sebelum. Balasan "tercatat" untuk data yang gagal ditulis adalah
kebohongan kecil yang mahal saat staf mempercayainya.

## Duplikat tetap harus terasa wajar

Menolak duplikat bukan berarti membalas error. Kalau staf menekan tombol dua kali
karena jaringan lambat, pengalaman yang benar adalah satu balasan tenang:
"Sudah tercatat tadi." Bukan pesan merah, bukan dua baris.

Di luar absen, pola ini dipakai di semua jalur tulis: rekap, stok, jadwal. Satu
kunci unik per aturan bisnis, satu primary key per kejadian transport. Sisanya
adalah pekerjaan menulis pesan yang jujur.

> Kirim ulang bukan kesalahan. Menganggapnya mustahil itu kesalahan.
