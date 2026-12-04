---
title: "Keystore Android: kunci yang tidak boleh hilang"
seoTitle: "Keystore dan rilis Play Store"
description: "Satu file kecil menentukan apakah aplikasi bisa diperbarui. Simpan di tempat yang benar sebelum rilis pertama, bukan setelah panik."
date: 2026-11-26
---

Sebelum aplikasi pertama naik ke Play Store, ada satu file yang harus diputuskan
nasibnya: keystore. Bukan kode, bukan desain, bukan nama paket. Kalau file ini
hilang, aplikasi yang sudah terpasang tidak bisa diperbarui dengan tanda tangan
yang sama.

## Dua kunci, bukan satu

Sejak Play App Signing aktif, ada dua kunci dengan peran berbeda:

- **Upload key** — milik saya, dipakai menandatangani bundle sebelum diunggah.
- **App signing key** — dipegang Google, dipakai menandatangani APK yang
  dikirim ke perangkat.

Upload key masih bisa diganti lewat dukungan Google kalau hilang. App signing
key tidak. Karena itu, daftarkan Play App Signing sejak awal, bukan setelah
beberapa rilis berjalan.

## Jangan pernah masuk repo

File `.jks` dan kata sandinya tidak boleh ada di git, termasuk di commit lama
yang "sudah dihapus". Riwayat git menyimpan segalanya.

Yang benar: keystore di penyimpanan terenkripsi, kata sandi di pengelola
sandi, dan salinan cadangan di dua tempat berbeda. Untuk proyek kecil, satu
pengelola sandi dengan catatan pemulihan sudah cukup — asalkan bukan folder
`Documents` tanpa cadangan.

## Ambil dari environment, bukan dari file

Konfigurasi rilis membaca variabel lingkungan, sehingga file build tidak
menyimpan rahasia dan CI bisa memakai nilai yang sama:

```kotlin
signingConfigs {
    create("release") {
        storeFile = file(System.getenv("KEYSTORE_PATH") ?: "release.jks")
        storePassword = System.getenv("KEYSTORE_PASS")
        keyAlias = System.getenv("KEY_ALIAS")
        keyPassword = System.getenv("KEY_PASS")
    }
}
```

Di mesin lokal, variabel itu diisi dari skrip yang tidak di-commit. Di CI, dari
secret repository. Nilainya sama, jalurnya beda.

## Naikkan versionCode, jangan pernah menurunkannya

Play Store menolak bundle dengan `versionCode` yang sudah dipakai. Aturan
sederhananya: setiap unggahan, angka naik satu. `versionName` bebas mengikuti
versi manusia — `1.2.0` — tapi `versionCode` adalah urutan yang tidak boleh
mundur.

Untuk aplikasi Capacitor, satu hal lagi: semua pembaruan harus memakai keystore
yang sama dengan rilis pertama. Memasang build debug di atas build rilis akan
gagal dengan pesan tanda tangan berbeda, dan itu bukan bug aplikasi.

> Keystore bukan file konfigurasi. Ia identitas aplikasi yang tidak bisa
> diterbitkan ulang.
