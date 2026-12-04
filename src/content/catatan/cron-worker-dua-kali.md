---
title: "Cron Worker yang aman kalau dijalankan dua kali"
seoTitle: "Cron Worker idempoten"
description: "Penjadwal tidak menjanjikan satu eksekusi. Rekap harian yang terkirim dua kali lebih mahal daripada satu baris kunci unik."
date: 2026-12-04
---

Job terjadwal terasa seperti jam: satu waktu, satu eksekusi. Kenyataannya
penjadwal adalah sistem terdistribusi juga. Eksekusi bisa diulang saat deploy,
saat retry, atau saat dua invocation berjalan nyaris bersamaan. Kalau job-mu
mengirim rekap harian, duplikat berarti dua pesan ke grup yang sama.

Solusinya bukan lock yang rumit. Solusinya satu baris unik per periode.

## Klaim dulu, baru bekerja

Setiap job punya periode yang jelas — untuk rekap harian, tanggal. Jadikan
pasangan `(job, periode)` primary key. Invocation pertama berhasil mengklaim;
yang kedua ditolak database dan langsung berhenti.

```js
const runFor = new Date().toISOString().slice(0, 10);

const claim = await db
  .prepare(
    "insert into job_runs (job, run_for) values (?, ?) on conflict do nothing returning id",
  )
  .bind("rekap-harian", runFor)
  .first();

if (!claim) return new Response("sudah dikerjakan");
```

`on conflict do nothing returning id` adalah inti idempotensinya. Tidak perlu
`select` sebelumnya, tidak perlu menghitung, tidak ada jendela balapan.

## Gagal setelah klaim

Klaim yang berhasil lalu proses yang mati meninggalkan baris tanpa hasil. Job
besoknya tidak terpengaruh karena periodenya beda, tapi job hari ini tidak akan
pernah selesai.

Dua jalan keluar, pilih sesuai kebutuhan:

- Tambahkan `claimed_at` dan izinkan klaim ulang setelah lewat batas waktu.
  Cocok untuk job yang murah diulang.
- Simpan hasil antara dan lanjutkan dari titik terakhir. Cocok untuk job panjang
  yang tidak boleh mengulang dari awal.

Untuk rekap yang hanya membaca dan mengirim, klaim ulang setelah sepuluh menit
sudah cukup. Batas waktunya pendek, kerugian mengulangnya kecil.

## Kirim atau edit, jangan kirim lagi

Mengklaim periode menghindari dua invocation paralel, tapi tidak menghindari
pengiriman ganda kalau proses mati tepat setelah pesan terkirim dan sebelum
status tersimpan. Untuk itu, simpan `message_id` hasil kiriman.

Pada percobaan berikutnya, jangan kirim pesan baru — edit pesan yang sudah ada
dengan isi yang sama. Telegram tidak punya kunci idempotensi untuk `sendMessage`,
tapi `editMessageText` memberimu hasil akhir yang sama tanpa pesan kedua.

## Yang tidak perlu

Queue, worker terpisah, dan tabel status berlapis sering ditambahkan sebelum
ada masalahnya. Untuk job harian dengan satu penulis, satu primary key dan satu
`message_id` sudah menutup hampir semua celah. Tambahkan sisanya ketika volume
atau durasi job benar-benar menuntutnya.

> Lebih murah menulis satu kunci unik daripada menjelaskan ke staf kenapa
> rekapnya masuk dua kali.
