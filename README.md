# ur.learning

Aplikasi web untuk belajar sambil main, dalam bahasa Indonesia. Tidak perlu build, cukup buka `index.html` lewat server statis.

## Isi

- **Lobi**: lima pintu menuju ruang Pre-school, Kiddy, Sekolah, Bahasa, dan Jelajah 3D.
- **Pre-school**: 270 kegiatan baca, tulis, dan hitung untuk umur 4 sampai 6 tahun.
- **Ruang Main**: 46 game sentuh untuk Math, Science, logika, dan bahasa.
- **Jelajah 3D**: tata surya, laut, hutan, kota, tubuh manusia, dunia mikroskopis, budaya, negara, dan musim dalam three.js. 220 benda bisa dilihat dari dekat, dan setiap benda menampilkan foto aslinya. Musik dan suara alam mengikuti tempatnya.
- **Math** dan **Science**: TK, SD, SMP, dan SMA. 163 materi dengan ilustrasi, teori, latihan, dan mini-test.
- **Komputer** (SD): 36 materi mouse, touchpad, mengetik, file, internet, robot, dan kecerdasan buatan, dengan tugas praktik dan Balap ketik.
- **Arab, Mandarin, Jepang**: masing-masing 14 materi dasar, 8 lanjut, dan 6 terapan, dengan kanvas untuk menebalkan huruf. Tiap tingkat terbuka setelah tingkat sebelumnya selesai.
- **English**: 80 pelajaran grammar A1–C1 dan strategi ujian, kota 3D untuk latihan percakapan, serta latihan gaya TOEFL ITP, TOEIC, IELTS, dan CEFR.
- **Korean**: 20 unit.
- **Kids**: Kelas Buddy dan mata pelajaran TK sampai SD 6.

Materi terbuka berurutan setelah mini-test lulus, minimal 4 dari 5 benar. Check-in harian berisi 10–15 soal yang fokus ke materi terakhir.

## Struktur

| File | Isi |
|---|---|
| `index.html`, `js/home.js` | Lobi, alamat `#/...`, dan pemuatan modul seperlunya |
| `js/lobi.js` | Ruang Kiddy, Sekolah, Bahasa, dan daftar tempat Jelajah 3D |
| `js/pra.js`, `js/pra-taman.js`, `js/pra-data.js` | Mesin, taman, dan isi Pre-school |
| `js/gambar.js`, `js/gambar-*.js` | Pustaka ikon dan ilustrasi tiap materi |
| `js/suara.js` | Musik dan suara alam Jelajah 3D |
| `js/bicara.js`, `js/rekaman*.js`, `audio/kids/` | Pemutar suara baca, rekaman suara AI (Supertonic 3) untuk Pre-school dan Kelas Buddy, dan berkas MP3 aslinya. Setelah mengganti MP3, jalankan `node tests/rekaman-pak.js` |
| `js/play.js`, `js/play-1.js` sampai `play-7.js` | Mesin Ruang Main dan 46 game |
| `js/jelajah.js` | Mesin Jelajah 3D: kamera, sentuhan, pembuat bentuk, daftar, tantangan |
| `js/jelajah-*.js` | Tempat dan benda Jelajah 3D. `jelajah-foto.js` berisi gambar ubin tempat |
| `js/anatomi-*.js` | Data 3D tubuh manusia dari BodyParts3D, © The Database Center for Life Science, CC BY 4.0, disederhanakan |
| `js/potret.js`, `js/potret-*.js` | Foto benda dari Wikimedia Commons beserta pembuat dan lisensinya. Dimuat hanya saat bendanya diketuk |
| `js/course.js` | Mesin materi: teori, latihan, mini-test, kunci, check-in |
| `js/math.js`, `js/math-b.js`, `js/sains-a.js` sampai `sains-d.js` | Materi Math dan Science |
| `js/komputer.js`, `js/komputer-b.js` | Materi Komputer kelas 1–4 dan 5–6 |
| `js/komputer-lab.js`, `js/komputer-ketik.js` | Alat praktik Komputer, mesin mengetik, dan Balap ketik |
| `js/lang-ar.js`, `js/lang-zh.js`, `js/lang-ja.js`, `js/langplus.js` | Materi Arab, Mandarin, Jepang |
| `js/ui.js`, `js/theme.js` | Suara, efek, dan tampilan bersama |
| `english.html`, `js/app.js`, `js/lessons*.js`, `js/exams.js`, `js/town*.js` | English |
| `korean.html` | Korean |
| `kids.html`, `js/kids*.js`, `js/school.js` | Kids |
| `js/mundur.js` | Aturan tombol kembali di APK: naik satu tingkat, dan keluar dari lobi |
| `android/` | Pembungkus APK. `bash android/build.sh` membuat `out/ur.learning-<versi>.apk`; pakai `UR_KUNCI` supaya APK berikutnya bisa memperbarui yang sudah terpasang |

## Tes

```
node tests/smoke.js
node tests/courses.js   # sekaligus menjalankan tests/komputer.js
node tests/games.js
node tests/jelajah.js
node tests/pra.js
```

`tests/browser-smoke.js` dan `tests/browser-play.js` dijalankan di browser oleh GitHub Actions. `tests/browser-mundur.js` memastikan tombol kembali selalu sampai keluar, `tests/browser-pra.js` memainkan 270 kegiatan Pre-school di browser, dan `tests/browser-komputer.js` memainkan semua tugas praktik Komputer.

Progres disimpan di `localStorage` browser masing-masing pengguna.

## Catatan

Semua teori dan soal ditulis baru. Skor ujian hanya perkiraan dan tidak resmi. TOEFL dan TOEIC adalah merek dagang ETS; IELTS dimiliki British Council, IDP, dan Cambridge University Press & Assessment. Proyek ini tidak berafiliasi dengan lembaga-lembaga tersebut.

Riwayat perubahan ada di [CHANGELOG.md](CHANGELOG.md).
