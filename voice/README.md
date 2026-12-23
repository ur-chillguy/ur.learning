# Suara ur.learning 1.16

Pratinjau nonkomersial ini memakai modul OmniVoice dari VoiceStudio. Aplikasi memutar MP3 lokal. Model, antarmuka desktop, server sintesis, dan kredensial tidak diperlukan oleh pemain. Lihat [atribusi](NOTICE.txt).

## Cakupan pemeriksaan

[Revisi sumber](https://github.com/debpalash/VoiceStudio/tree/931e08afbb056e78fe8412e67551fc63ba47e1c5) dipilih secara eksplisit. [Pemindaian](https://github.com/ur-chillguy/ur.learning/actions/runs/51273290063) membaca 276 berkas dokumentasi sebagai teks. Sebanyak 26 berkas memuat contoh perintah yang menjalankan unduhan secara langsung. README Belanda baris 463 dan Portugis baris 109 masing-masing memuat dua spasi U+200B di dalam prosa. Tidak ada perintah yang dijalankan dari dokumen. Pemeriksaan pola ini tidak mendeteksi semua jenis malware.

Skrip instalasi dan arahan agen dilewati. Delapan berkas Python diperiksa dengan SHA-256 sebelum dipakai. Berkas model safetensors dan konfigurasi memakai revisi Hugging Face tertentu. Pada saat inferensi, proses berjalan tanpa jaringan, tanpa hak root, dengan sistem berkas hanya baca kecuali direktori sementara dan hasil. Citra dasar dan dependensi transitif belum diaudit seluruhnya. Jangan memasukkan rekaman anak atau data pribadi.

## Alur pembuatan

1. Jalankan `node voice/lines.cjs` dari akar repositori. Daftar ini memuat teks statis. Hanya rentang terpilih yang dibuat audionya.
2. Alur Voice preview menghasilkan arsip WAV sementara. Periksa hash arsip yang diunduh dari Actions dan jalankan `python3 voice/pack.py --inspect /tmp/speech-*.zip`. Hanya audio PCM mono 24 kHz yang cocok dengan ID teks lokal yang diproses.
3. Tinjau pelafalan. Simpan pasangan ID dan SHA-256 terpilih di bagian `clips` dalam `voice/preview.json` serta ID dan SHA-256 arsip di `archives`. Periksa perubahan sebelum mengaktifkan pembangunan paket. Arsip Actions ini berumur dua hari. Generasi baru memerlukan pemeriksaan dan hash baru.
4. Jalankan `python3 voice/pack.py /tmp/speech-*.zip` dengan FFmpeg untuk menyiapkan indeks dan MP3 lokal. Uji dengan `node tests/voice.cjs` dan `node tests/smoke.js`. File MP3 dan indeks yang sudah jadi juga bisa diambil dari direktori assets dalam APK pratinjau.
5. Jalankan `bash android/build.sh Voice` di lingkungan Android SDK. APK pratinjau memiliki ID berbeda dan ditandatangani kunci uji sementara. Versi Offline dan Sync produksi tetap terpisah.

Versi tanpa paket suara memakai indeks kosong. Jika klip gagal, Kids mencoba MP3 lama untuk kosakata Inggris lalu suara perangkat. Korean mencoba suara Korea perangkat. Dialog panjang Inggris dewasa masih memakai pembaca bawaan. Teks latihan baru atau dinamis tetap memerlukan dukungan bahasa perangkat.
