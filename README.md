# ur.learning

Aplikasi web untuk belajar bahasa Inggris dalam bahasa Indonesia. Tidak perlu build, cukup buka `index.html` di browser.

## Mode

- **Belajar**:
  - 80 pelajaran grammar dari Beginner (A1) sampai Advanced (B2–C1), plus strategi ujian TOEFL dan IELTS.
  - Tiap pelajaran berisi rumus, contoh dengan audio, kesalahan umum, mini-test, dan ujian akhir per level.
  - Pelajaran dan level terbuka berurutan.
  - Ada check-in harian 10–15 soal yang fokus ke teori terakhir dan mengulang teori sebelumnya.
- **Kota**: kota 3D (three.js) untuk latihan percakapan sehari-hari di enam tempat, empat level.
- **Ujian**: latihan gaya TOEFL ITP, TOEIC, IELTS Academic, dan tes penempatan CEFR, dengan timer dan pembahasan.

## Struktur

| File | Isi |
|---|---|
| `index.html` | Halaman, gaya, dan urutan skrip |
| `js/app.js` | Navigasi, kuis, check-in, kunci urutan, runner ujian |
| `js/town3d.js`, `js/town-data.js` | Kota 3D dan soal percakapan |
| `js/lessons*.js` | Teori, bank check-in, mini-test, ujian akhir, peta cakupan |
| `js/exams.js` | Soal latihan ujian |

Progres disimpan di `localStorage` browser masing-masing pengguna.

## Catatan

Semua teori dan soal ditulis baru. Skor ujian hanya perkiraan dan tidak resmi. TOEFL dan TOEIC adalah merek dagang ETS; IELTS dimiliki British Council, IDP, dan Cambridge University Press & Assessment. Proyek ini tidak berafiliasi dengan lembaga-lembaga tersebut.

Riwayat perubahan ada di [CHANGELOG.md](CHANGELOG.md).
