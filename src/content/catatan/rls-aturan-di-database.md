---
title: "RLS: aturan akses yang tidak boleh tinggal di aplikasi"
seoTitle: "Row Level Security untuk data per cabang"
description: "Kalau filter cabang hanya ada di kode frontend, satu permintaan langsung ke API sudah cukup untuk membocorkan data cabang lain."
date: 2026-11-30
---

Aplikasi multi-cabang punya satu pertanyaan yang harus dijawab di setiap
permintaan: data ini milik siapa? Kalau jawabannya hanya ada di kode klien,
jawabannya bisa diubah siapa saja yang membuka devtools.

Postgres punya tempat yang benar untuk aturan itu: Row Level Security. Baris
yang tidak lolos kebijakan tidak pernah dikirim, bahkan kalau query-nya lupa
memfilter.

## Nol kebijakan berarti nol baris

Aktifkan RLS, dan sebelum ada kebijakan, tabel itu tertutup untuk semua orang
selain pemiliknya. Ini default yang benar: tolak dulu, buka sedikit demi sedikit.

```sql
alter table stok enable row level security;

create policy stok_baca on stok
  for select
  using (cabang_id = (auth.jwt() -> 'app_metadata' ->> 'cabang')::uuid);

create policy stok_tulis on stok
  for insert
  with check (cabang_id = (auth.jwt() -> 'app_metadata' ->> 'cabang')::uuid);
```

Perhatikan dua kata kunci berbeda. `using` menentukan baris mana yang boleh
dibaca atau diubah. `with check` menentukan baris seperti apa yang boleh
ditulis. Kebijakan update butuh keduanya: baris lama harus terlihat, baris baru
harus tetap di cabang yang sama.

## Ambil klaim dari tempat yang tidak bisa diedit pengguna

`app_metadata` di token hanya bisa diubah lewat jalur administratif. Jangan
memakai field yang bisa diedit sendiri oleh pengguna, karena itu sama saja
memindahkan filter ke klien dengan langkah tambahan.

Ingat juga bahwa token punya masa berlaku. Untuk operasi sensitif, periksa
ulang keanggotaan cabang di database, bukan hanya percaya isi token.

## Indeks adalah bagian dari kebijakan

Kebijakan yang membandingkan `cabang_id` akan memindai seluruh tabel kalau
kolom itu tidak terindeks. RLS yang benar tapi lambat akan dimatikan orang
pertama yang mengeluh. Tambahkan indeks pada kolom yang muncul di `using` dan
`with check`.

## Uji kebijakan seperti menguji kode

Untuk setiap tabel, uji tiga hal: pengguna cabang A hanya melihat data A,
pengguna cabang B tidak melihat data A, dan pengguna anonim tidak melihat apa
pun. Jalankan lewat API dengan token sungguhan, bukan lewat koneksi admin.
Koneksi admin melewati RLS — tes yang memakainya akan selalu hijau dan tidak
membuktikan apa-apa.

Kebijakan adalah bagian dari skema. Perubahannya ikut migrasi, ditinjau seperti
kode, dan tidak pernah disunting langsung di dashboard produksi.

> Filter di klien adalah saran. Kebijakan di database adalah aturan.
