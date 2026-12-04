---
title: "Fuzzy Mamdani: ketika sensor tidak bisa dipercaya delapan puluh persen"
seoTitle: "Fuzzy Mamdani di ESP32"
description: "Ambang batas tegas bergetar saat sensor berisik. Logika fuzzy menggantinya dengan derajat keanggotaan — hitungannya tetap bisa jalan di mikrokontroler."
date: 2026-11-25
---

Sensor murah jarang memberi angka yang rapi. Jarak yang sama bisa terbaca 41,
39, 44, lalu 37. Kalau keputusan diambil dengan ambang tegas — di bawah 40
nyala, di atas 40 mati — aktuator akan bergetar sepanjang hari.

Logika fuzzy tidak menghilangkan derau itu. Ia menerjemahkannya menjadi derajat
keanggotaan, lalu mengambil keputusan di antaranya.

## Tiga langkah, satu contoh

Misalkan dua variabel: jarak dan kelembapan. Masing-masing dibagi menjadi tiga
himpunan — dekat, sedang, jauh; kering, lembap, basah. Fungsi keanggotaan
segitiga sudah cukup; kurva yang lebih rumit jarang sepadan dengan kualitas
sensor.

Aturannya ditulis seperti kalimat: kalau dekat dan basah, kipas cepat. Kalau
jauh dan kering, kipas mati. Sembilan aturan untuk dua variabel tiga himpunan.

Mamdani mengambil nilai minimum dari anteseden, memotong fungsi konsekuen,
menggabungkan semua potongan, lalu menghitung titik berat (centroid). Angka
keluaran berupa derajat, bukan tombol on/off.

## Tuning di laptop, jalan di perangkat

Bagian yang mahal adalah memilih bentuk dan batas himpunan. Itu dikerjakan di
Python, dengan data rekaman sensor, bukan di perangkat.

```python
import numpy as np
import skfuzzy as fuzz
from skfuzzy import control as ctrl

jarak = ctrl.Antecedent(np.arange(0, 101, 1), "jarak")
kipas = ctrl.Consequent(np.arange(0, 101, 1), "kipas")

jarak["dekat"] = fuzz.trimf(jarak.universe, [0, 0, 40])
kipas["cepat"] = fuzz.trimf(kipas.universe, [60, 100, 100])
```

Setelah bentuknya masuk akal, parameternya dipindah ke firmware. Di ESP32,
evaluasi aturan hanyalah beberapa perbandingan dan satu perulangan kecil. Tidak
perlu pustaka besar, tidak perlu model yang diunduh.

## Yang sering salah

Pertama, memperbaiki sensor dengan fuzzy. Kalau pembacaannya acak karena
kabelnya longgar, tidak ada himpunan yang menyelamatkan. Kalibrasi dan
perbaiki perangkat kerasnya dulu.

Kedua, menambah variabel tanpa batas. Jumlah aturan tumbuh cepat, dan aturan
yang saling bertabrakan sulit dilacak. Dua sampai tiga variabel dengan tiga
himpunan masing-masing biasanya sudah cukup untuk aktuator sederhana.

Ketiga, lupa bahwa keluaran fuzzy tetap harus diuji. Bandingkan dengan ambang
tegas pada data rekaman yang sama. Kalau hasilnya tidak lebih tenang, fuzzy
hanya menambah kode.

> Ambang tegas bertanya "ya atau tidak". Fuzzy bertanya "seberapa" — dan sensor
> murah jarang bisa menjawab pertanyaan pertama dengan jujur.
