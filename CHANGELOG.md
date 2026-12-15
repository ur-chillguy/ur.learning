# Log update ur.learning

Semua perubahan dicatat dari yang terbaru. Tanggal memakai format tahun-bulan-hari.

## v1.9.1 · 2026-12-15 · Hotfix audio Kids
- Suara contoh Kids kini memakai 58 file MP3 statis (kata, huruf, contoh alfabet, sapaan) dengan suara sintetis US English. Tidak lagi bergantung pada voice bahasa Inggris yang terpasang di perangkat.
- Pembaca suara browser menjadi fallback; status pemutaran dan kegagalan terlihat. Pada listening, pilihan gambar terbuka setelah playback dimulai atau fallback teks ditampilkan.
- Audio dihentikan saat pindah kegiatan atau mulai memakai mikrofon. Progres Kids dan English tidak berubah.
- Tambah generator aset audio dan pengujian ketersediaan serta pemutaran MP3 di Chromium.

## v1.9 · 2026-12-15 · Dua dunia belajar + ur.learning Kids
- Beranda baru menjadi hub untuk ur.learning English (remaja/dewasa) dan ur.learning Kids (usia dini hingga 7 tahun, dengan pendamping untuk anak yang belum bisa membaca). Struktur siap ditambah mata pelajaran lain.
- Kelas English pindah ke `english.html`; tautan lama dengan hash belajar/kota/ujian diarahkan ke halaman baru. Kunci progres `kotakata-v1`, check-in, kota, ujian, dan aturan kelulusan tetap dipertahankan.
- Kids: 8 dunia, 51 entri kosakata/huruf/angka dengan ilustrasi SVG 2D orisinal, 6 jenis kegiatan per dunia (playbook, listening, matching, memory, speaking, petualangan campuran).
- Audio contoh bahasa Inggris, 48 bintang kegiatan unik, progres lokal terpisah, panel pendamping, tampilan responsif dan dukungan pengurangan animasi.
- Uji speaking opsional menggunakan pengenalan kata secara lokal di perangkat jika browser mendukung dan pendamping memberi izin; tersedia konfirmasi latihan manual. Tidak menyimpan rekaman suara. Bukan penilaian aksen.
- Mini-test di semua 80 pelajaran kini mengambil 5 soal dari template terkurasi dan bank sulit lama, dengan 6.257 variasi kandidat; menghindari soal dari percobaan langsung sebelumnya, termasuk setelah reload. Tetap minimal 4/5, tanpa mengubah 5 soal asli untuk check-in maupun 5 soal sulit asli per pelajaran.
- Tambah tes regresi tanpa dependency (`node tests/smoke.js`) dan skenario smoke browser di GitHub Actions. Aplikasi tetap HTML/CSS/JS tanpa npm, backend, atau build step.

## v1.8 · 2026-12-15 · Rilis di GitHub Pages
- Nama aplikasi diganti dari Kota Kata menjadi **ur.learning**. Mode jalan-jalan tetap bernama Kota.
- Label sumber materi dihapus dari peta cakupan.
- Kode dipindah ke repo GitHub dan dipublikasikan lewat GitHub Pages.

## v1.7 · 2026-12-15 · Kunci urutan belajar + topik English in Mind
- Pelajaran berikutnya baru terbuka setelah mini-test pelajaran sebelumnya lulus (minimal 4 dari 5 benar).
- Ujian akhir level baru bisa diikuti setelah semua mini-test di level itu lulus.
- Level terbuka berurutan:
  - Elementary terbuka setelah lulus ujian akhir Beginner (minimal 15 dari 20 benar).
  - Intermediate terbuka setelah lulus ujian akhir Elementary.
  - Advanced dan Strategi Ujian terbuka setelah lulus ujian akhir Intermediate.
- Kartu terkunci menjelaskan syaratnya dan punya tombol ke pelajaran yang sedang berjalan.
- 8 pelajaran baru dari silabus seri English in Mind: imperative; this/that/these/those; possessive 's; reflexive pronouns; pertanyaan subjek & objek; make/let/be allowed to; substitusi & elipsis; hedging.
- Pelajaran used to kini juga membahas would untuk kebiasaan masa lalu.
- Total 80 pelajaran. Peta cakupan memetakan 120 topik.

## v1.6 · 2026-12-15 · Teori lengkap sesuai silabus
- 15 pelajaran grammar baru, antara lain have/have got, past perfect, subject-verb agreement, noun clause, parallel structure, question tags, negasi, dan preposisi setelah kata kerja/sifat.
- Level baru **Strategi Ujian** (14 pelajaran):
  - TOEFL Listening & Reading
  - IELTS Listening, Reading, Writing Task 1 & 2, surat, dan Speaking
- Peta cakupan materi di halaman Belajar. Setiap topik dari silabus 30 hari (Basic Grammar, TOEFL ITP, TOEIC, IELTS) terhubung ke pelajarannya.
- Daftar irregular verbs dan stative verbs masuk ke rumus pelajaran.
- Ujian akhir mengambil 20 soal acak dari bank soal yang lebih besar.

## v1.5 · 2026-12-15 · Check-in harian & mini-test lebih sulit
- Check-in harian berisi 10–15 soal:
  - Sekitar 60% soal fokus ke teori terakhir yang dipelajari.
  - Sisanya mengulang teori sebelumnya; yang lebih baru lebih sering muncul.
- Ada streak harian, latihan tambahan, dan tombol ke teori yang jawabannya masih salah.
- Soal mini-test lama menjadi bank check-in. Semua mini-test diganti soal yang lebih menantang dengan 4 pilihan.
- Pelajaran baru Present simple vs present continuous, plus ejaan -s/-es/-ies dan jawaban singkat.
- Footer sumber dihapus.

## v1.4 · 2026-12-15 · Teori semua level
- Teori, mini-test, dan ujian akhir untuk Elementary (A2), Intermediate (B1), dan Advanced (B2–C1).
- Pilihan level di halaman Belajar.

## v1.3 · 2026-12-15 · Tiga mode + kota 3D
- Mode **Belajar**: 12 pelajaran Beginner berisi rumus, contoh dengan audio, kesalahan umum, mini-test, dan ujian akhir.
- Mode **Ujian**: latihan gaya TOEFL ITP, TOEIC, IELTS Academic, dan tes penempatan CEFR. Dilengkapi timer, audio, skor perkiraan, dan pembahasan.
- Mode **Kota** memakai three.js: kota low-poly dengan bayangan, mobil, dan NPC. Gedung yang menghalangi karakter jadi transparan.

## v1.2 · 2026-12-15 · Tambah soal
- Soal percakapan di kota menjadi 192 (8 per tempat per level).
- Tiap kunjungan mengambil 5 soal acak.

## v1.1 · 2026-12-15 · Rilis pertama
- Game 2D jalan-jalan di kota: rumah, halte bus, kantor, warung kopi, pasar, dan klinik.
- Ada 4 level, dari Beginner sampai Advanced, dengan 96 soal.
