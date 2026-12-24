# ur.learning

Aplikasi web untuk belajar sambil main, dalam bahasa Indonesia. Tidak perlu build, cukup buka `index.html` lewat server statis.

## Isi

- **Ruang Main**: 20 game sentuh untuk Math, Science, logika, dan bahasa.
- **Math** dan **Science**: TK, SD, SMP, dan SMA. 91 materi dengan teori, latihan, dan mini-test.
- **Arab, Mandarin, Jepang**: masing-masing 14 materi dasar dengan kanvas untuk menebalkan huruf.
- **English**: 80 pelajaran grammar A1–C1 dan strategi ujian, kota 3D untuk latihan percakapan, serta latihan gaya TOEFL ITP, TOEIC, IELTS, dan CEFR.
- **Korean**: 12 unit dasar.
- **Kids**: Kelas Buddy dan mata pelajaran TK sampai SD 6.

Materi terbuka berurutan setelah mini-test lulus, minimal 4 dari 5 benar. Check-in harian berisi 10–15 soal yang fokus ke materi terakhir.

## Struktur

| File | Isi |
|---|---|
| `index.html`, `js/home.js` | Beranda, alamat `#/...`, dan pemuatan modul seperlunya |
| `js/play.js`, `js/play-1.js` sampai `play-3.js` | Mesin Ruang Main dan 20 game |
| `js/course.js` | Mesin materi: teori, latihan, mini-test, kunci, check-in |
| `js/math.js`, `js/sains-a.js`, `js/sains-b.js` | Materi Math dan Science |
| `js/lang-ar.js`, `js/lang-zh.js`, `js/lang-ja.js` | Materi Arab, Mandarin, Jepang |
| `js/ui.js`, `js/theme.js` | Suara, efek, dan tampilan bersama |
| `english.html`, `js/app.js`, `js/lessons*.js`, `js/exams.js`, `js/town*.js` | English |
| `korean.html` | Korean |
| `kids.html`, `js/kids*.js`, `js/school.js` | Kids |
| `android/` | Pembungkus APK Offline dan Sync |

## Tes

```
node tests/smoke.js
node tests/courses.js
node tests/games.js
```

`tests/browser-smoke.js` dan `tests/browser-play.js` dijalankan di browser oleh GitHub Actions.

Progres disimpan di `localStorage` browser masing-masing pengguna.

## Catatan

Semua teori dan soal ditulis baru. Skor ujian hanya perkiraan dan tidak resmi. TOEFL dan TOEIC adalah merek dagang ETS; IELTS dimiliki British Council, IDP, dan Cambridge University Press & Assessment. Proyek ini tidak berafiliasi dengan lembaga-lembaga tersebut.

Riwayat perubahan ada di [CHANGELOG.md](CHANGELOG.md).
