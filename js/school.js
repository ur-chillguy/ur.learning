// Kelas Buddy. Three tasks per stage, with short explanations for retries.
{
const list=s=>s.split('|');
const pick=(prompt,answers,hint,story='')=>({type:'pick',prompt,options:list(answers),hint,story});
const write=(prompt,answer,hint,story='')=>({type:'write',prompt,answer,hint,story});
const order=(prompt,s,hint,story='')=>({type:'order',prompt,options:list(s),hint,story});
const pair=(s,t,hint)=>({type:'pair',prompt:({'besar|tinggi|panas':'Pasangkan lawan kata.','senang|indah|cepat':'Pasangkan persamaan kata.','quick|quiet|brave':'Pasangkan sinonim dalam bahasa Inggris.','24|36|51':'Pasangkan bilangan dengan nilai puluhannya.','214|351|482':'Cari angka puluhan setiap bilangan.'})[s]||'Pasangkan dari kiri ke kanan.',options:list(s),right:list(t),hint});
const chron=(s,h)=>order('Urutkan kejadian dari awal.',s,h);
const sentence=(s,h)=>order('Susun menjadi satu kalimat.',s,h);
const count=(s,a,h)=>write(s,String(a),h);
const english=[
[
pair('@cat|@fish|@bird','cat|fish|bird','Cat itu kucing. Fish itu ikan. Bird itu burung.'),
pick('Mana yang berwarna red?','@red|@yellow|@blue','Red berarti merah.'),
pick('Find the ball.','@ball|@cup|@chair','Ball berarti bola. Cari benda yang bisa menggelinding.'),
pick('C _ T · Huruf mana yang hilang?','A|O|I','Kucing disebut CAT. Lihat huruf di tengah.','@cat'),
order('Susun huruf DOG.','D|O|G','Mulai dari D, lalu O dan G.','@dog'),
pick('Buddy eats an apple. Mana yang dimakan Buddy?','@apple|@carrot|@banana','Apple berarti apel.')],
[
pair('@book|@cup|@door','book|cup|door','Book dibaca, cup untuk minum, door untuk keluar masuk.'),
write('Lengkapi b _ ll. Tulis satu huruf.','a','Bola disebut ball.','@ball'),
sentence('I|like|milk.','Mulai dari I (aku), lalu like (suka), lalu minumannya.'),
pick('What does Leo have?','A kite|A pencil|A boat','Have berarti punya. Cari kata setelah has.','Leo has a kite. It is blue.'),
pick('Pilih lawan kata big.','small|long|tall','Big berarti besar. Cari kata yang berarti kecil.'),
chron('Wake up|Eat breakfast|Go to school','Ikuti urutan kegiatan pagi Lia.','Lia wakes up, eats breakfast and then goes to school.')],
[
pair('sunny|rainy|cloudy','cerah|hujan|berawan','Sun berarti matahari, rain berarti hujan, cloud berarti awan.'),
write('One duck, two ___.','ducks','Untuk lebih dari satu duck, tambahkan s.'),
sentence('We|play|at the beach.','Pakai urutan siapa, kegiatan, lalu tempat.'),
pick('Who went with Rani?','Her aunt|Her sister|Her friend','Aunt berarti bibi. Lihat kata sesudah with.','Rani went to the lake with her aunt. They saw three ducks.'),
write('How many shells? Tulis dalam bahasa Inggris.','five','Tulis nama angka 5 dalam bahasa Inggris.','I found two shells. Sam gave me three more.'),
chron('Pack a bag|Ride the bus|Visit the zoo','Baca kata first, next, dan last.','First we pack a bag. Next we ride the bus. Last we visit the zoo.')],
[
pair('behind|under|between','di belakang|di bawah|di antara','Under mengacu ke posisi bawah. Between perlu dua acuan.'),
write('My brother ___ a red bike. (have / has)','has','My brother sama seperti he. Gunakan has.'),
sentence('Where|is|your pencil?','Letakkan kata tanya tempat sebelum is.'),
pick('Why did Maya take an umbrella?','It was raining.|It was hot.|It was windy.','Cari penyebab tindakan Maya di kalimat pertama.','Rain started to fall. Maya took an umbrella before going outside.'),
write('Tulis lawan kata empty.','full','Botol yang kosong diisi hingga penuh. Kata Inggrisnya dimulai dengan f.'),
chron('Wash the apple|Cut it|Serve the slices','Baca penanda before dan after.','Wash the apple before cutting it. Serve the slices after cutting.')],
[
pair('quick|quiet|brave','fast|silent|bold','Cari sinonim untuk cepat, hening, dan berani.'),
write('Yesterday, we ___ to the park. (go)','went','Yesterday menandakan masa lalu. Go berubah menjadi went.'),
sentence('The train|is faster|than the bus.','Gunakan pola perbandingan faster than.'),
pick('What does “it” refer to?','The wallet|The library|The door','Cari benda yang bisa diserahkan.','Niko found a wallet by the library door. He gave it to the librarian.'),
write('How many minutes did the walk take? Tulis angka.','25','Hitung dari 08.10 ke 08.30, lalu tambah 5 menit.','We left at 8:10 and arrived at 8:35.'),
chron('Buy tickets|Board the boat|Reach the island','Perhatikan after dan before.','We boarded the boat after buying tickets. We sailed for an hour before reaching the island.')],
[
pair('although|because|therefore','meskipun|karena|oleh sebab itu','Bedakan pertentangan, sebab, dan akibat.'),
write('I have ___ this book twice. (read / reading)','read','Have diikuti bentuk ketiga. Ejaan read tetap sama.'),
sentence('If it rains,|we will|stay indoors.','Mulai dari syarat dengan if, lalu akibat dengan will.'),
pick('What can we infer?','The soil was dry.|The pot was broken.|The plant needed less light.','Perubahan terjadi setelah disiram.','The leaves were drooping. An hour after Jo watered the plant, they stood upright again.'),
write('Salin kata yang berarti menggunakan kembali.','reuse','Awalan re- berarti lagi.','We reuse glass jars to store pencils and reduce waste.'),
chron('Collect bottles|Sort by colour|Send to the factory','Tentukan apa yang terjadi sebelum dan sesudah pemilahan.','After collection, volunteers sort the bottles by colour before sending them to the factory.')],
[
pair('however|as a result|for example','contrast|effect|illustration','However menunjukkan perbedaan, as a result menunjukkan akibat.'),
write('The bridge was ___ in 2010. (build)','built','Kalimat pasif memakai was + bentuk ketiga dari build.'),
sentence('Although the path was steep,|the hikers continued|until sunset.','Dahulukan klausa konsesi, lalu tindakan dan batas waktunya.'),
pick('Which claim is supported?','More visits were recorded.|Every student read more.|The library bought new books.','Jumlah kunjungan tidak menunjukkan siapa yang datang atau berapa buku yang dibaca.','After the library extended its hours, weekly visits rose from 80 to 120.'),
write('By what percentage did weekly visits increase? Tulis angka tanpa %.','50','Selisihnya 40. Bagi dengan 80, lalu kali 100.','Weekly visits rose from 80 to 120.'),
chron('Interview students|Test a new timetable|Review attendance','Gunakan petunjuk only after dan before.','The team tested a new timetable only after interviewing students. They completed the trial before reviewing attendance.')]
];
const math=[
[
pick('Ada berapa apel?','3|2|4','Tunjuk dan hitung satu per satu.','🍎 🍎 🍎'),
pair('@circle|@triangle|@square','lingkaran|segitiga|persegi','Hitung sudutnya. Lingkaran tidak punya sudut.'),
order('Susun dari paling sedikit ke paling banyak.','🍃|🍃 🍃|🍃 🍃 🍃','Mulai dari satu daun.'),
pick('Apa yang muncul setelah ini?','🟡|🔵|🟢','Biru dan kuning bergantian.','🔵 🟡 🔵 🟡 🔵 …'),
pick('Pilih kelompok yang paling banyak.','🍐🍐🍐🍐|🍐🍐|🍐','Hitung buah di tiap kelompok.'),
order('Urutkan angka mulai dari 1.','1|2|3','Satu, dua, tiga.')],
[
count('6 + 3 = …',9,'Mulai dari 6. Maju tiga langkah.'),
pick('Bilangan mana yang lebih besar dari 15?','18|12|14','Bandingkan angka satuannya.'),
pair('24|36|51','2 puluhan|3 puluhan|5 puluhan','Angka di kiri menunjukkan puluhan.'),
count('Ada 14 pensil. Empat dipinjam. Berapa yang tersisa?',10,'Kurangi 14 dengan 4.'),
pick('Pukul berapa?','03.00|06.00|12.00','Jarum pendek menunjuk 3.','🕒'),
count('2, 4, 6, …',8,'Tambah 2 setiap langkah.')],
[
count('47 + 28 = …',75,'7 + 8 = 15. Simpan satu puluhan.'),
count('83 − 46 = …',37,'Tukar satu puluhan sehingga 13 − 6 = 7.'),
pair('214|351|482','1 puluhan|5 puluhan|8 puluhan','Periksa angka tengah.'),
count('Ada 5 kantong. Masing-masing berisi 4 kelereng. Berapa semuanya?',20,'Tambah 4 sebanyak 5 kali.'),
count('Rp2.000 + Rp1.000 + Rp500. Tulis jumlah rupiahnya tanpa titik.',3500,'Dua ribu ditambah seribu lalu lima ratus.'),
pick('Jam menunjukkan pukul berapa?','04.30|05.30|06.20','Jarum panjang di 6 berarti 30 menit.','🕟')],
[
count('6 × 8 = …',48,'Hitung 5 × 8 lalu tambah 8.'),
count('56 stiker dibagi rata ke 7 anak. Tiap anak mendapat berapa?',8,'Cari angka yang jika dikali 7 hasilnya 56.'),
order('Urutkan dari terkecil.','1/4|1/3|1/2','Jika pembilang sama, penyebut lebih besar berarti bagian lebih kecil.'),
count('Panjang pita 2 m 35 cm. Berapa cm semuanya?',235,'Satu meter sama dengan 100 cm.'),
count('Keliling persegi dengan sisi 9 cm, dalam cm.',36,'Keempat sisi sama panjang.'),
count('Bayar Rp10.000 untuk roti Rp6.500. Tulis kembalian tanpa titik.',3500,'Hitung selisih antara uang dan harga.')],
[
count('125 × 12 = …',1500,'Kalikan 125 dengan 10 dan 2, lalu jumlahkan.'),
pair('1/2|1/4|3/4','0,5|0,25|0,75','Ubah setiap pecahan menjadi perseratus.'),
count('Luas kebun 12 m × 7 m, dalam m².',84,'Kalikan panjang dengan lebar.'),
count('Perjalanan dari 07.45 hingga 09.10 berlangsung berapa menit?',85,'15 menit ke pukul 8, lalu 70 menit lagi.'),
count('Berapakah faktor persekutuan terbesar dari 12 dan 18?',6,'Cari pembagi terbesar yang dimiliki keduanya.'),
order('Urutkan dari paling pendek.','90 cm|1 m|120 cm','Samakan satuan menjadi cm.')],
[
count('25% dari 240 = …',60,'25% sama dengan seperempat.'),
write('1/2 + 1/3 = … Tulis pecahan a/b.','5/6','Samakan penyebut menjadi 6.'),
count('Volume kubus dengan rusuk 5 cm, dalam cm³.',125,'Kalikan 5 × 5 × 5.'),
count('Rata-rata dari 6, 8, 10 dan 12.',9,'Jumlahkan semua data, lalu bagi 4.'),
count('Jarak di peta 3 cm. Skala 1 : 100.000. Jarak sebenarnya dalam km?',3,'Setiap cm mewakili 100.000 cm atau 1 km.'),
order('Urutkan nilai dari terkecil.','0,2|1/4|30%','Ubah menjadi persen.')],
[
count('−12 + 5 × 4 = …',8,'Kerjakan perkalian dahulu.'),
count('Rasio merah dan biru 3 : 5. Total 64 balon. Berapa balon merah?',24,'Bagilah 64 menjadi 8 bagian, ambil 3 bagian.'),
count('Diskon 15% dari Rp80.000. Tulis harga akhir tanpa titik.',68000,'Kurangi harga awal dengan 12.000.'),
count('Keliling lingkaran berdiameter 14 cm. Pakai π = 22/7. Jawab dalam cm.',44,'Kalikan π dengan diameter.'),
count('Median dari 8, 6, 9, 5, 7.',7,'Urutkan data dan ambil nilai tengah.'),
count('Mobil melaju 60 km/jam selama 90 menit. Jarak dalam km?',90,'90 menit adalah satu setengah jam.')]
];
// Each reading card feeds three different comprehension prompts.
const reading=[
['Dina punya bola merah. Dina bermain di taman bersama Ayah.','Apa mainan Dina?','@ball|@book|@spoon','Cari benda bulat.','Apa warna bolanya?','@red|@green|@yellow','Cari warna merah.','Dengan siapa Dina bermain?','Ayah|Ibu|Kakak','Dengarkan kata setelah bersama.'],
['Dodi membawa topi ke pantai. Angin meniup topinya. Sari menangkap topi itu.','Siapa yang membawa topi?','Dodi|Sari|Iwan','Lihat kalimat pertama.','Ke mana Dodi pergi?','Pantai|Sawah|Kelas','Cari kata setelah ke.','Apa yang menerbangkan topi?','Angin|Air|Pasir','Perhatikan kalimat kedua.'],
['Pagi hari Nia menanam cabai di pot. Setiap sore ia menyiramnya. Seminggu kemudian muncul tunas kecil.','Kapan Nia menyiram tanaman?','Sore|Pagi|Malam','Bedakan waktu menanam dan menyiram.','Kata sifat untuk tunas adalah …','kecil|muncul|pot','Pilih kata yang menjelaskan ukuran.','Apa yang tumbuh setelah seminggu?','Tunas|Buah|Bunga','Baca bagian akhir.'],
['Hujan turun saat Rika hendak pulang. Ia tidak membawa payung. Lani mengajaknya berjalan di bawah satu payung.','Mengapa Rika butuh bantuan?','Tidak membawa payung|Tersesat|Kehilangan tas','Hubungkan hujan dengan benda yang tidak dibawa.','Sifat Lani adalah …','suka menolong|pelupa|sombong','Lani mau berbagi.','Kata “ia” pada kalimat kedua merujuk pada …','Rika|Lani|Ibu','Lihat orang yang sudah disebut sebelumnya.'],
['Pepohonan membuat halaman lebih sejuk. Daunnya menaungi bangku dan mengurangi panas matahari. Saat istirahat, anak-anak senang duduk di sana.','Gagasan utama paragraf ini …','Manfaat pohon di halaman|Cara membuat bangku|Jam istirahat','Cari kalimat yang dijelaskan kalimat lain.','Makna menaungi adalah …','memberi tempat teduh|menyiram|memindahkan','Daun menghalangi cahaya langsung.','Apa akibatnya jika semua pohon ditebang?','Bangku lebih panas|Bangku bertambah|Hari lebih pendek','Hubungkan daun dengan sinar matahari.'],
['Perpustakaan membuka layanan keliling. Tiap Jumat mobil buku mampir di dua desa. Menurut Rafi, mobil itu tempat membaca paling nyaman di dunia.','Mana yang merupakan opini?','Mobil itu paling nyaman|Mobil datang Jumat|Ada dua desa tujuan','Penilaian pribadi bisa berbeda.','Apa arti layanan keliling?','Mendatangi pembaca|Menutup perpustakaan|Membeli buku','Perhatikan siapa yang berpindah tempat.','Judul yang paling tepat …','Buku Datang ke Desa|Rafi Membeli Mobil|Lomba Menggambar','Pilih yang merangkum kegiatan utama.'],
['Sebelum kantin menyediakan isi ulang, kelas VI membuang 60 botol per minggu. Setelah satu bulan, jumlahnya 24. Pada saat yang sama sekolah juga membagikan tumbler.','Kesimpulan yang didukung data …','Sampah botol berkurang|Semua sampah hilang|Kantin tutup','Bandingkan 60 dengan 24.','Mengapa dampak isi ulang saja belum pasti?','Ada pembagian tumbler juga|Tidak ada data awal|Jumlah botol sama','Cari perubahan kedua yang berlangsung bersamaan.','Kalimat ajakan yang sesuai …','Mari bawa botol sendiri!|Berapa harga botol?|Kantin itu luas.','Pilih kalimat yang mengajak bertindak.']
];
const language=[
[pick('Mana huruf awal buku?','B|D|P','Bunyikan bu-ku.','@book'),pair('@cat|@fish|@apple','kucing|ikan|apel','Sebutkan dulu nama setiap gambar.'),order('Susun suku kata untuk gambar ini.','ke|la|pa','Bunyikan ke-la-pa.','🥥')],
[write('B _ ku · isi satu huruf.','u','Bunyikan bu-ku.','@book'),sentence('Sita|makan|roti.','Siapa, melakukan apa, lalu bendanya.'),pair('besar|tinggi|panas','kecil|rendah|dingin','Pasangkan dengan lawan katanya.')],
[pair('senang|indah|cepat','gembira|elok|lekas','Cari kata yang artinya mirip.'),pick('Kalimat mana yang benar?','Di mana Rina tinggal?|di mana Rina tinggal.|Di mana rina tinggal!','Awali kalimat dan nama dengan huruf kapital. Akhiri pertanyaan dengan tanda tanya.'),chron('Mengambil benih|Menanam benih|Memetik buah','Buah tumbuh setelah ditanam.')],
[write('Lengkapi kata kerja dengan awalan me- dari baca.','membaca','Awalan me- menjadi mem- sebelum b.'),sentence('Setiap pagi,|Beni menyapu|halaman rumah.','Awali dengan keterangan waktu.'),pair('siapa|kapan|mengapa','orang|waktu|alasan','Bedakan pelaku, waktu, dan alasan.')],
[pick('Pilih kata baku.','izin|ijin|idzin','Gunakan z, seperti pada perizinan.'),chron('Siapkan gelas|Tuang air|Aduk hingga gula larut','Ikuti urutan membuat air gula.'),write('Gabungkan ber- dan main.','bermain','Tulis imbuhan dan kata dasar tanpa spasi.')],
[pair('akar masalah|buah tangan|rendah hati','penyebab utama|oleh-oleh|tidak sombong','Gunakan makna kiasan.'),sentence('Karena hujan deras,|pertandingan ditunda|hingga besok.','Awali dengan penyebab.'),pick('Pilih kalimat efektif.','Para siswa berbaris.|Para siswa-siswa berbaris.|Semua para siswa berbaris.','Satu penanda jamak sudah cukup.')],
[pair('argumentasi|narasi|deskripsi','pendapat dan alasan|rangkaian peristiwa|gambaran objek','Cermati tujuan tiap jenis teks.'),write('Perbaiki kata tidak baku “resiko”.','risiko','Suku kata pertama adalah ri.'),order('Susun kerangka pidato.','Salam pembuka|Pemaparan gagasan|Salam penutup','Sapa pendengar sebelum memaparkan gagasan.')]
];
reading.forEach(([story,...items],g)=>{
 for(let i=0;i<9;i+=3)language[g].push(pick(...items.slice(i,i+3),story));
});
const science=[
['@fish|@bird|@cat','sirip|sayap|kumis','Cari bagian tubuh yang khas.','Mana buah yang tumbuh di pohon?','@apple|@plate|@chair','Buah tumbuh di pohon.','Tumbuh dari biji','Biji|Tunas|Pohon','@rabbit|@cow|@duck','melompat jauh|melenguh|bersuara kwek','Mana yang dipakai saat hujan?','@umbrella|@spoon|@pillow','Payung menjaga kita tetap kering.','Apa yang kita gunakan untuk mendengar?','Telinga|Mata|Hidung','Coba dengarkan tepukan.'],
['mata|hidung|lidah','melihat|mencium|mengecap','Pasangkan indra dan fungsinya.','Benda yang perlu air untuk tumbuh?','Pohon|Kursi|Buku','Cari makhluk hidup.','Pertumbuhan ayam','Telur|Anak ayam|Ayam dewasa','pagi|siang|malam','matahari terbit|matahari tinggi|langit berbintang','Mana sampah yang mudah membusuk?','Kulit pisang|Botol plastik|Kaca','Sisa buah mudah terurai.','Apa yang dilakukan sebelum makan?','Cuci tangan|Buang makanan|Bermain lumpur','Bersihkan tangan lebih dulu.'],
['akar|batang|daun','menyerap air dari tanah|menopang tumbuhan|tempat utama membuat makanan','Ingat letak setiap bagian.','Es mencair menjadi …','air|batu|pasir','Es adalah air yang membeku.','Pertumbuhan katak','Telur|Berudu|Katak dewasa','ayam|kucing|ikan','kandang unggas|keranjang tidur|akuarium','Mana sumber cahaya alami?','Matahari|Senter|Lampu meja','Pilih yang tidak dibuat manusia.','Mengapa pakaian basah dijemur?','Air menguap|Air membeku|Kain mencair','Panas membantu air menjadi uap.'],
['padat|cair|gas','batu|minyak|udara','Pikirkan bentuk dan cara mengalirnya.','Apa fungsi penggaris?','Mengukur panjang|Menimbang massa|Mengukur suhu','Perhatikan skala cm.','Daur kupu-kupu setelah menetas','Ulat|Kepompong|Kupu-kupu','petani|nelayan|penjahit','padi|ikan tangkapan|pakaian','Mana perubahan akibat gaya?','Bola bergerak saat ditendang|Air menguap|Es meleleh','Gaya berupa dorongan atau tarikan.','Cara menghemat listrik?','Matikan lampu saat terang|Nyalakan TV kosong|Buka kulkas lama','Hentikan pemakaian yang tidak dibutuhkan.'],
['kipas angin|setrika|lampu','gerak|panas|cahaya','Cari hasil utama perubahan energi listrik.','Apa yang dihasilkan daun saat fotosintesis?','Oksigen|Plastik|Pasir','Tumbuhan melepaskan gas yang kita hirup untuk bernapas.','Aliran energi dari produsen','Padi|Tikus|Ular','gunung|sungai|pantai','puncak|aliran air|tepi laut','Apa yang terjadi pada bayangan saat benda mendekati lampu titik dan layar tetap?','Membesar|Mengecil|Selalu hilang','Benda menghalangi bagian berkas cahaya yang lebih lebar.','Benda yang tertarik magnet?','Paku besi|Karet|Kayu','Cari benda dari besi.'],
['paru-paru|jantung|lambung','pertukaran gas|memompa darah|mencerna makanan','Hubungkan dengan pernapasan, peredaran darah, dan pencernaan.','Mengapa bunyi tidak merambat di ruang hampa?','Tidak ada medium|Terlalu terang|Tidak ada warna','Bunyi merambat melalui getaran partikel.','Siklus air mulai dari laut yang dipanaskan','Penguapan|Pengembunan|Hujan','produksi|distribusi|konsumsi','membuat roti|mengantar roti|memakan roti','Jika jumlah ular turun, apa yang mungkin terjadi pada tikus mangsanya?','Bertambah|Pasti punah|Menjadi produsen','Jumlah pemangsa berkurang.','Apa fungsi terasering?','Mengurangi erosi|Mempercepat erosi|Menghilangkan tanah','Undakan memperlambat aliran air.'],
['rotasi Bumi|revolusi Bumi|revolusi Bulan','siang dan malam|dasar satu tahun|perubahan fase Bulan','Bedakan berputar pada poros dengan mengelilingi benda lain.','Mengapa lampu lain tetap hidup saat satu lampu paralel putus?','Ada jalur arus lain|Tidak perlu sumber listrik|Semua kabel putus','Setiap cabang punya jalur sendiri.','Susunan gerhana Matahari dari sumber cahaya','Matahari|Bulan|Bumi','konduksi|konveksi|radiasi','sendok logam menjadi panas|aliran air mendidih|panas Matahari ke Bumi','Dampak hutan bakau di pesisir?','Mengurangi abrasi|Mempercepat abrasi|Menghilangkan pasang','Akar meredam gelombang dan menahan sedimen.','Mengapa hasil percobaan perlu diulang?','Memeriksa konsistensi|Memilih hasil favorit|Menghapus semua data','Bandingkan hasil pada kondisi yang sama.']
].map(([a,b,h,q,v,t,p,s,x,y,u,z,k,f,r,m])=>[
 pair(a,b,h),pick(q,v,t),order(p,s,'Cari tahap atau titik awal, lalu ikuti prosesnya.'),pair(x,y,'Pilih ciri atau fungsi yang paling sesuai.'),pick(u,z,k),pick(f,r,m)
]);
const offline=[
'Cari tiga benda berbentuk lingkaran di rumah. Gambar satu dan sebutkan warnanya.',
'Gambar tiga benda di meja. Tulis huruf awal dan hitung jumlahnya.',
'Buat toko kecil dengan tiga label harga. Ajak pendamping berbelanja memakai uang kertas buatan.',
'Amati satu tanaman selama tiga hari. Gambar perubahan dan tulis satu kalimat per hari.',
'Gambar denah kamar. Ukur panjang dan lebar dua benda, lalu hitung kelilingnya.',
'Catat pemakaian botol minum keluarga selama tiga hari. Buat diagram batang dan jelaskan hasilnya.',
'Bandingkan jumlah sampah plastik selama dua hari. Hitung selisih dan usulkan satu cara menguranginya.'
];
const subjects=[
 ['Bahasa Inggris','book',english,'#ffdd87'],
 ['Matematika','clock',math,'#a6dfd0'],
 ['Bahasa Indonesia','bag',language,'#ffc5ab'],
 ['Alam & Sosial','turtle',science,'#c7dafc']
];
window.KK.school={subjects,offline};
}
{
const topics=[
 ['ا|ب|ت','alif|ba|ta','Mana huruf dengan satu titik di bawah?','ب|ت|ث','Perhatikan bagian bawah huruf.','Bangun tidur|Merapikan tempat tidur|Mulai bermain'],
 ['ج|ح|خ','jim|ha|kha','Berapa kali salat wajib dalam sehari?','5|3|7','Subuh, Zuhur, Asar, Magrib, Isya.','Subuh|Zuhur|Asar'],
 ['د|ذ|ر','dal|zal|ra','Salat wajib saat matahari terbenam?','Magrib|Subuh|Zuhur','Dilakukan setelah Asar dan sebelum Isya.','Asar|Magrib|Isya'],
 ['Subuh|Magrib|Isya','2 rakaat|3 rakaat|4 rakaat','Apa nama makan sebelum mulai berpuasa?','Sahur|Berbuka|Takjil','Dilakukan sebelum terbit fajar.','Sahur|Puasa sejak fajar|Berbuka saat Magrib'],
 ['بَ|بِ|بُ','ba|bi|bu','Apa nama tanda baca berbentuk garis di bawah huruf?','Kasrah|Fathah|Dammah','Bunyinya i.','Berdiri membaca Al-Fatihah|Rukuk|Iktidal'],
 ['amanah|jujur|sabar','menjaga titipan|berkata sesuai fakta|tenang saat menunggu','Menemukan dompet di sekolah. Apa tindakan amanah?','Serahkan kepada guru|Ambil isinya|Sembunyikan','Bantu pemiliknya mendapatkan kembali barangnya.','Menerima titipan|Menjaga titipan|Mengembalikan kepada pemilik'],
 ['Syakban|Ramadan|Syawal','bulan ke-8|bulan ke-9|bulan ke-10','Teman lupa membawa bekal. Bagaimana membantu sambil menjaga perasaannya?','Tawarkan secara pribadi|Umumkan di kelas|Ejek dia','Pilih cara yang menghargai martabat teman.','Mengenali kebutuhan|Menyiapkan bantuan|Menyerahkan dengan santun']
];
KK.school.subjects.push(['Islam · pilihan','star',topics.map(([a,b,p,v,h,s])=>[
 {type:'pair',prompt:'Pasangkan kedua kolom.',options:a.split('|'),right:b.split('|'),hint:'Perhatikan setiap pasangan. Mulai dari yang kamu kenal.'},
 {type:'pick',prompt:p,options:v.split('|'),hint:h},
 {type:'order',prompt:'Urutkan dari yang paling awal.',options:s.split('|'),hint:'Bayangkan urutannya dalam satu hari atau kegiatan.'}
]),'#dfcef7']);
}
// Two additional practice sets for each grade. Each row is a mini-lesson.
{
const bank=window.KK.school.subjects;
const add=(s,g,...questions)=>bank[s][2][g].push(...questions);
const split=s=>s.split('|');
const choose=(prompt,options,hint,story='')=>({type:'pick',prompt,options:split(options),hint,story});
const link=(prompt,a,b,hint)=>({type:'pair',prompt,options:split(a),right:split(b),hint});
const sort=(prompt,s,hint)=>({type:'order',prompt,options:split(s),hint});
const fill=(prompt,answer,hint)=>({type:'write',prompt,answer:String(answer),hint});
const idBlanks=[
 [],
 ['B _ la dimainkan di lapangan.|o|Bunyikan bo-la.','S _ pi makan rumput.|a|Bunyikan sa-pi.'],
 ['Lawan kata malam adalah …|siang|Saat matahari tinggi.','Kata tanya untuk menanyakan orang?|siapa|Jawabannya sebuah nama.'],
 ['Tulis kata dasar dari “menuliskan”.|tulis|Buang imbuhan me- dan -kan, pulihkan t.','Tulis kata dasar dari “pelukis”.|lukis|Hilangkan awalan pe-.'],
 ['Perbaiki kata “apotik” menjadi baku.|apotek|Gunakan e pada suku kata terakhir.','Perbaiki kata “praktek” menjadi baku.|praktik|Gunakan i pada suku kata terakhir.'],
 ['Apa kata dasar dari “pertanyaan”?|tanya|Lepaskan per- dan -an.','Satu kata untuk orang yang memberi informasi dalam wawancara?|narasumber|Dia menjadi sumber informasi.'],
 ['Tulis bentuk baku dari “analisa”.|analisis|Akhiri dengan -sis.','Perbaiki ejaan “tanggungjawab” dengan spasi.|tanggung jawab|Gabungan kata ini ditulis terpisah.']
];
const englishBlanks=[[],[],[],['They are ___ a picture. (draw)|drawing|Setelah are, pakai bentuk -ing.','I wash my hands ___ lunch. (before / during) Pilih kata yang berarti sebelum.|before|Before berarti sebelum.'],['Please walk ___ . (slow / slowly)|slowly|Pakai kata keterangan untuk cara berjalan.','This bag is ___ than mine. (heavy)|heavier|Ubah y menjadi i lalu tambah er.'],['Last week I ___ a hat. (buy)|bought|Gunakan bentuk lampau.','She usually ___ to school. (walk)|walks|Untuk she, tambahkan s.'],['The streets ___ last night. (flood)|flooded|Kata kerja beraturan memakai -ed.','Every visitor must ___ a badge. (wear / wears)|wear|Setelah must gunakan kata kerja dasar.']];
const words=[
['@apple|@milk|@bread','apple|milk|bread','A|P|E','ape','@dog|@rabbit|@fish','dog|rabbit|fish','C|O|W','cow'],
['@bed|@lamp|@door','bed|lamp|door','My|cat|sleeps.','cat','@carrot|@egg|@water','carrot|egg|water','We|drink|water.','water'],
['mother|father|sister','ibu|ayah|saudara perempuan','She|has|a brother.','brother','Monday|Friday|Sunday','Senin|Jumat|Minggu','Today|is|Monday.','Monday'],
['read|draw|sing','membaca|menggambar|bernyanyi','They|are drawing|a house.','drawing','before|after|now','sebelum|setelah|sekarang','I wash|my hands|before lunch.','before'],
['slowly|carefully|loudly','perlahan|dengan hati-hati|dengan keras','Please|close the door|slowly.','slowly','taller|smaller|heavier','lebih tinggi|lebih kecil|lebih berat','A truck|is heavier|than a bike.','heavier'],
['buy|teach|bring','bought|taught|brought','We|bought fruit|yesterday.','bought','rarely|usually|never','jarang|biasanya|tidak pernah','She|usually walks|to school.','usually'],
['pollution|drought|flood','pencemaran|kekeringan|banjir','The streets flooded|because it rained|all night.','flooded','can|must|might','kemampuan|keharusan|kemungkinan','All visitors|must wear|a badge.','visitors']
];
const texts=[
['Lulu sees a bird. It is blue.','Mana yang Lulu lihat?','@bird|@cat|@turtle','Pilih warna burung.','@blue|@green|@red','bird|blue','burung|biru','Tom has a yellow ball.','Apa mainan Tom?','@ball|@bed|@book','Apa warnanya?','@yellow|@red|@green','ball|yellow','bola|kuning'],
['I am Fia. I have two cats.','Who has cats?','Fia|Lina|Sam','How many cats?','Two|One|Three','cats|two','kucing|dua','Ben has a green bag. His book is inside.','What is green?','A bag|A book|A door','What is inside?','A book|A cat|A pen','bag|book','tas|buku'],
['On Sunday, Ali visits Grandpa by bus. They eat soup.','When does Ali visit?','Sunday|Monday|Friday','How does Ali travel?','By bus|By car|On foot','visits|soup','mengunjungi|sup','Mira feeds her fish every morning. Her brother cleans the tank.','Who cleans the tank?','Her brother|Mira|Her dad','When does Mira feed the fish?','In the morning|At noon|At night','feeds|tank','memberi makan|akuarium'],
['The park is behind the library. Tim walks there to fly a kite.','Where is the park?','Behind the library|Inside the library|Next to a bank','Why does Tim go there?','To fly a kite|To read|To swim','behind|kite','di belakang|layang-layang','It is cold today. Lila wears a jacket and walks to the market.','What does Lila wear?','A jacket|A dress|A scarf','Why does she wear it?','It is cold.|It is hot.|It is dark.','cold|market','dingin|pasar'],
['Alya missed the bus because she woke up late. Her dad drove her to school.','Why did she miss the bus?','She woke up late.|It broke down.|She was sick.','Who took her to school?','Her father|A friend|Her teacher','missed|late','ketinggalan|terlambat','Our team practised every day. We lost the match but felt proud of our progress.','How did the team feel?','Proud|Angry|Bored','What happened in the match?','They lost.|They won.|They did not play.','proud|progress','bangga|kemajuan'],
['The museum closes at four. We arrived at three, so we chose just one exhibit about space.','Why only one exhibit?','Time was limited.|It was free.|The others were closed.','How long could they stay?','One hour|Two hours|Four hours','exhibit|space','pameran|luar angkasa','Dina moved the plant closer to the window. Soon new leaves appeared, although she watered it just as often.','What changed?','The location|Watering frequency|The pot','Which result was observed?','New leaves|Fewer windows|Dry roots','closer|leaves','lebih dekat|daun-daun'],
['A survey of 20 cyclists found that 15 wanted a safer route. No pedestrians were interviewed.','Which fraction agreed?','3/4|1/2|1/4','Whose views are missing?','Pedestrians|All cyclists|The 15 supporters','survey|route','survei|rute','The poster promises faster travel by train. It compares journey times but leaves out the walk to the station.','Which information is missing?','Walking time|Train time|Travel method','What is the purpose of the poster?','Promote train travel|Explain walking rules|Teach geography','promises|compares','menjanjikan|membandingkan']
];
for(let g=0;g<7;g++)for(let k=0;k<2;k++){
 const [a,b,s,w]=words[g].slice(4*k),[story,p,o,r,u,eng,id]=texts[g].slice(7*k);
 const hint=split(eng).map((v,i)=>v+' = '+split(id)[i]).join(', ')+'.';
 add(0,g,link(g===5&&!k?'Pasangkan kata kerja dan bentuk lampau.':'Pasangkan kosakata.',a,b,'Mulai dengan '+split(a)[0].replace('@','')+' dan '+split(b)[0]+'.'),
 g>=3?fill(...split(englishBlanks[g][k])):g?fill('Lengkapi '+w[0]+'_'+w.slice(2)+' ('+({cat:'kucing',water:'air',brother:'saudara laki-laki',Monday:'Senin'})[w]+'). Tulis satu huruf.',w[1],'Kata lengkapnya '+w+'.'):choose('Cari huruf awal '+w.toUpperCase()+'.',k?'C|D|B':'A|E|O','Baca dari kiri.'),
 sort(g?'Susun kalimat yang tepat.':'Susun huruf '+w.toUpperCase()+'.',s,'Mulai dengan '+split(s)[0]+'.'),
 choose(p,o,hint,story),choose(r,u,hint,story),
 choose('Apa arti “'+split(eng)[1]+'”?',split(id)[1]+'|'+split(id)[0]+'|'+(g?'sepatu':'hijau'),hint,story));
}
const stories=[
['Rara makan apel merah di teras.','Siapa yang makan?','Rara|Dito|Ibu','Mana makanannya?','@apple|@milk|@bread','Apa warna apel?','@red|@blue|@yellow','Kelinci putih melompat ke rumput.','Hewan apa itu?','@rabbit|@bird|@dog','Apa warnanya?','@white|@red|@blue','Apa gerakannya?','Melompat|Berenang|Terbang'],
['Tio membeli dua buku di toko. Satu buku untuk adiknya.','Apa yang dibeli?','Buku|Baju|Bola','Di mana Tio membeli buku?','Toko|Sekolah|Kebun','Siapa yang mendapat satu buku?','Adik|Ayah|Guru','Wati menyapu halaman pagi tadi. Daun kering masuk ke keranjang.','Apa yang disapu?','Halaman|Kamar|Dapur','Kapan Wati menyapu?','Pagi|Siang|Malam','Ke mana daun dimasukkan?','Keranjang|Laci|Lemari'],
['Damar mengantar sup hangat untuk Nenek yang sakit. Nenek tersenyum.','Bagaimana suhu sup?','Hangat|Dingin|Beku','Mengapa sup diantar?','Nenek sakit|Ada lomba|Damar lapar','Sifat Damar?','Peduli|Acuh|Sombong','Bibi menyimpan mangga matang di kulkas agar tetap segar.','Siapa pelakunya?','Bibi|Mama|Nenek','Apa kata sifat setelah mangga?','Matang|Kulkas|Agar','Tujuan menyimpan mangga?','Menjaga kesegaran|Membuat jus|Mengeringkan buah'],
['Kaki kursi patah. Ari memberi tanda agar tak ada yang duduk di sana. Lalu ia memanggil guru.','Apa masalahnya?','Kursi rusak|Guru pulang|Meja hilang','Mengapa diberi tanda?','Mencegah kecelakaan|Menghias kursi|Menandai milik Ari','Siapa yang dipanggil?','Guru|Teman|Ibu','Nina meminjam komik milik Bima. Setelah selesai, ia membungkusnya supaya sampulnya tetap rapi.','Siapa pemilik komik?','Bima|Nina|Guru','Ia mengacu pada siapa?','Nina|Bima|Penjual','Mengapa dibungkus?','Melindungi sampul|Mengubah isi|Menyembunyikan judul'],
['Setiap Sabtu warga membersihkan selokan. Sejak itu air mengalir lancar meski hujan deras.','Apa kegiatan warga?','Membersihkan selokan|Menanam bibit|Memasang atap','Makna lancar?','Tidak tersumbat|Tidak bergerak|Sangat keruh','Hubungan kedua kalimat?','Sebab akibat|Perbandingan|Pertanyaan','Kupu-kupu hinggap di bunga untuk mengisap nektar. Serbuk sari ikut terbawa ke bunga berikutnya.','Makna hinggap?','Bertengger|Berlari|Menggali','Apa tujuan kupu-kupu?','Mengisap nektar|Mencari daun|Membuat sarang','Apa manfaat bagi bunga?','Terbantu penyerbukannya|Berubah warna|Bertambah besar seketika'],
['Rapat kelas memutuskan piket bergilir. Sinta mengusulkan daftar tugas agar pembagiannya jelas.','Apa keputusan rapat?','Piket bergilir|Libur piket|Piket sukarela','Apa tujuan usulan Sinta?','Memperjelas tanggung jawab|Membatalkan piket|Mengganti ketua','Mana yang masih berupa usulan?','Daftar tugas|Piket bergilir|Rapat telah berlangsung','Pada hari pertama bazar terjual 40 buku. Hari kedua terjual 55. Panitia menilai bazar itu paling meriah.','Pernyataan berupa opini?','Bazar paling meriah|Terjual 40 buku hari pertama|Terjual 55 buku hari kedua','Bagaimana tren penjualan?','Naik|Turun|Tetap','Apa arti meriah?','Ramai dan gembira|Sepi|Tertutup'],
['Dua lahan mendapat jumlah air yang sama. Lahan A diberi kompos dan terkena lebih banyak cahaya. Tanamannya lebih tinggi.','Apa yang dibuat sama?','Volume air|Pencahayaan|Kompos','Apa kesimpulan paling aman?','Tanaman A lebih tinggi|Hanya kompos yang berpengaruh|Cahaya tidak penting','Apa yang perlu disamakan untuk menguji kompos?','Paparan cahaya|Hasil panen|Tinggi akhir','Redaksi menerima 30 surat tentang taman kota. Sebanyak 24 surat mendukung penambahan pohon. Penulis menyimpulkan seluruh warga setuju.','Bukti yang tersedia?','24 surat mendukung|Semua warga setuju|Pohon sudah ditanam','Apa kelemahan kesimpulannya?','Generalisasi berlebihan|Tidak ada angka|Tidak ada topik','Perbaikan yang tepat?','Mayoritas surat mendukung|Semua warga menolak|Dukungan belum pernah ada']
];
const grammar=[
['@book|@ball|@bag','buku|bola|tas','se|pa|tu','sepatu','@bird|@cow|@frog','burung|sapi|katak','ke|re|ta','kereta'],
['mata|tangan|kaki','melihat|memegang|berjalan','Rani|membaca|buku.','buku','pagi|siang|malam','sarapan|makan siang|tidur malam','Budi|menutup|pintu.','pintu'],
['jauh|gelap|berat','dekat|terang|ringan','Ibu|memasak|sup.','sup','pintar|rajin|senang','pandai|tekun|riang','Lani|menulis|surat.','surat'],
['di mana|bagaimana|berapa','tempat|cara|jumlah','Pagi ini,|kami pergi|ke pasar.','pasar','petani|dokter|guru','menanam|mengobati|mengajar','Saat hujan,|Deni memakai|jas hujan.','hujan'],
['apotek|aktivitas|nasihat','obat|kegiatan|saran','Setelah belajar,|Tia merapikan|meja.','meja','hemat|cermat|gigih','tidak boros|teliti|pantang menyerah','Karena rajin,|Tari meraih|prestasi.','prestasi'],
['ringan tangan|buah hati|lapang dada','suka membantu|anak kesayangan|ikhlas menerima','Walaupun lelah,|kami tetap|berlatih.','berlatih','narasumber|pewawancara|pendengar','memberi informasi|mengajukan pertanyaan|menyimak','Sebelum wawancara,|siapkan daftar|pertanyaan.','pertanyaan'],
['hipotesis|data|simpulan','dugaan sementara|hasil pengamatan|hasil penalaran','Berdasarkan data,|penggunaan air|menurun.','menurun','persuasi|eksposisi|prosedur','ajakan|paparan informasi|urutan langkah','Agar hasilnya adil,|setiap kelompok|menerima waktu yang sama.','kelompok']
];
for(let g=0;g<7;g++)for(let k=0;k<2;k++){
 const [a,b,s,w]=grammar[g].slice(4*k),[story,...parts]=stories[g].slice(7*k);
 add(2,g,link(g===2?(k?'Pasangkan sinonim.':'Pasangkan lawan kata.'):'Pasangkan kata atau gambar yang berkaitan.',a,b,split(a)[0].replace('@','')+' berpasangan dengan '+split(b)[0]+'.'),
 sort(g?'Susun menjadi kalimat.':'Susun suku kata '+w+'.',s,'Mulai dari '+split(s)[0]+'.'),
 g?fill(...split(idBlanks[g][k])):choose('Huruf awal '+w+' adalah …',w[0]+'|b|r','Lihat huruf paling kiri.'));
 for(let j=0;j<6;j+=2)add(2,g,choose(parts[j],parts[j+1],'Baca ulang cerita. Cari alasan yang mendukung “'+split(parts[j+1])[0]+'”.',story));
}
for(let k=0;k<2;k++){
 const n=3+k,a=6+k,b=2+k;
 const calc=(p,v,h)=>fill(p+' Jawab dengan angka.',v,h);
 add(1,0,choose('Hitung bintang di bawah.',n+'|1|5','Tunjuk satu per satu.','⭐'.repeat(n)),
 sort('Urutkan kelompok dari sedikit ke banyak.',k?'🍎|🍎🍎|🍎🍎🍎':'🌱|🌱🌱|🌱🌱🌱','Mulai dari satu.'),
 choose('Lanjutkan pola.',k?'🍌|🍓|🍊':'🔴|🟢|🔵','Perhatikan dua benda yang bergantian.',k?'🍓 🍌 🍓 …':'🟢 🔴 🟢 …'),
 link('Pasangkan jumlah dan angka.',k?'●●|●●●|●●●●':'★|★★|★★★',k?'2|3|4':'1|2|3','Hitung setiap simbol.'),
 choose('Mana yang memiliki '+(k?'empat':'tiga')+' sudut?',k?'@square|@oval|@triangle':'@triangle|@square|@heart','Hitung pojok bentuknya.'),
 choose('Jenis mana yang berbeda?',k?'🍊🍊|🍌|🍌🍌🍌':'🐟🐟|🐸|🐸🐸🐸','Cari jenis buah atau hewan yang hanya muncul di satu kotak.'));
 add(1,1,calc('Ada '+a+' burung. Datang '+n+' lagi. Berapa sekarang?',a+n,'Jumlahkan dua kelompok.'),
 calc('18 − '+a+' = …',18-a,'Hitung mundur.'),
 sort('Urutkan dari kecil.',[n,n+5,n+10].join('|'),'Perhatikan puluhannya.'),
 calc('Angka satuan dari '+(40+n)+'?',n,'Baca angka kanan.'),
 calc(n+', '+(n+3)+', '+(n+6)+', …',n+9,'Setiap langkah naik tiga.'),
 choose('Jam berapa sekarang?',k?'08.00|09.00|12.00':'05.00|06.00|07.00','Lihat jarum pendek.',k?'🕗':'🕔'));
 add(1,2,calc((48+k)+' + '+(25+k)+' = …',73+2*k,'Jumlahkan satuan dahulu.'),
 calc('92 − '+(36+k)+' = …',56-k,'Pinjam satu puluhan.'),
 calc(a+' kotak masing-masing memuat 5 pensil. Berapa pensil?',5*a,'Kalikan jumlah kotak dengan lima.'),
 calc('Berapa rupiah nilai '+n+' lembar seribuan dan satu koin 500? Tanpa titik.',n*1000+500,'Kalikan jumlah lembar dengan seribu.'),
 calc('Angka ratusan pada '+(a*100+23)+'?',a,'Baca angka paling kiri.'),
 calc('Pukul '+a+'.00 ditambah 2 jam. Pukul berapa? Tulis jamnya saja.',a+2,'Maju dua jam.'));
 add(1,3,calc(a+' × 9 = …',a*9,'Kalikan dengan sepuluh lalu kurangi satu kelompok.'),
 calc((n*8)+' buah dibagi rata ke '+n+' anak. Berapa per anak?',8,'Gunakan pembagian.'),
 calc('Keliling taman '+a+' m × '+n+' m dalam meter?',2*(a+n),'Jumlahkan keempat sisi.'),
 calc(n+' kg ditambah 250 gram. Berapa gram semuanya? Tanpa titik.',1000*n+250,'1 kg = 1.000 gram.'),
 calc('Berapa menit dalam '+b+' jam?',b*60,'Satu jam berisi 60 menit.'),
 calc('Dari 24 jeruk, 1/'+n+' dibagikan. Berapa yang dibagikan?',24/n,'Bagi 24 dengan penyebut.'));
 add(1,4,calc('KPK dari '+n+' dan 5?',n*5,'Cari kelipatan bersama yang terkecil.'),
 calc('Luas persegi sisi '+a+' cm dalam cm²?',a*a,'Sisi dikali sisi.'),
 calc('Berapa derajat besar '+b+' sudut siku-siku jika dijumlahkan?',90*b,'Setiap sudut siku-siku 90 derajat.'),
 calc('Berapakah '+n+'/8 dari 64?',n*8,'Bagi delapan lalu kalikan pembilang.'),
 calc('Bus berangkat 08.15, tiba 10.'+(k?'45':'30')+'. Berapa menit perjalanan?',135+15*k,'Dua jam sama dengan 120 menit.'),
 calc((125*n)+' ÷ 5 = …',25*n,'Cari angka yang dikali 5 menghasilkan bilangan tadi.'));
 add(1,5,calc('Luas segitiga alas 12 cm dan tinggi '+a+' cm dalam cm²?',6*a,'Setengah alas kali tinggi.'),
 calc('Volume balok 8 × 5 × '+n+' cm dalam cm³?',40*n,'Kalikan ketiga ukuran.'),
 calc((10*b)+'% dari 350?',35*b,'10% sama dengan 35.'),
 calc('Rata-rata '+n+', '+(n+2)+', '+(n+4)+'?',n+2,'Bagi jumlah data dengan tiga.'),
 calc('Skala 1 : 200.000. Jarak '+a+' cm pada peta berarti berapa km?',2*a,'Satu cm mewakili dua km.'),
 calc('Keran mengalirkan 12 liter per menit. Berapa liter selama '+a+' menit?',12*a,'Kalikan debit dengan waktu.'));
 add(1,6,calc('−'+a+' × '+n+' + 40 = …',40-a*n,'Kalikan dulu, lalu tambahkan 40.'),
 calc('Luas lingkaran berjari-jari '+(7*b)+' cm, π = 22/7. Tulis cm² tanpa titik.',154*b*b,'Gunakan π dikali kuadrat jari-jari.'),
 calc('Rasio A : B = '+n+' : 5. Jika B = 40, berapa A?',8*n,'Satu bagian bernilai delapan.'),
 calc('Harga Rp'+(a*10)+'.000 naik 10%. Tulis harga baru tanpa titik.',11000*a,'Tambahkan sepersepuluh harga.'),
 calc('Jarak '+(a*30)+' km ditempuh 3 jam. Berapa km/jam?',10*a,'Jarak dibagi waktu.'),
 calc('Peluang mengambil bola merah dari '+n+' merah dan '+(10-n)+' putih dalam persen? Tanpa tanda %. ',10*n,'Bagi jumlah merah dengan total lalu kali 100.'));
}
// Every concept is asked once directly, once through matching, and once in context.
const facts=[
['mata|kaki|tangan','melihat|berjalan|memegang','Bagian tubuh untuk melihat warna?|Apa yang dipakai saat berjalan?|Apa yang memegang sendok?','ikan|burung|sapi','berenang dengan sirip|terbang dengan sayap|menghasilkan susu sapi','Mana yang punya sirip?|Mana yang punya bulu dan sayap?|Hewan mana yang melenguh?'],
['payung|sapu|sabun','melindungi dari hujan|membersihkan lantai|mencuci tangan','Apa yang dibawa saat hujan?|Apa alat untuk menyapu?|Apa yang dipakai bersama air untuk mencuci tangan?','akar|daun|buah','menyerap air|umumnya berwarna hijau|membungkus biji','Bagian yang biasanya ada di tanah?|Bagian lebar tempat tumbuhan membuat makanan?|Mana yang kita makan saat makan mangga matang?'],
['dokter|petani|guru','merawat pasien|menanam padi|mengajar murid','Siapa yang memeriksa pasien?|Siapa yang mengolah sawah?|Siapa yang membantu anak belajar di kelas?','cair|padat|gas','air minum|kayu|udara','Wujud air di gelas?|Wujud penghapus karet?|Apa wujud udara dalam balon?'],
['mencair|membeku|menguap','es menjadi air|air menjadi es|air menjadi uap','Apa yang terjadi pada mentega saat dipanaskan hingga cair?|Apa proses membuat es batu?|Mengapa genangan mengecil saat terik?','herbivor|karnivor|omnivor','pemakan tumbuhan|pemakan daging|pemakan tumbuhan dan hewan','Sapi termasuk kelompok apa?|Harimau termasuk kelompok apa?|Ayam makan biji dan cacing. Termasuk apa?'],
['gesek|gravitasi|magnet','rem sepeda|buah jatuh|kompas','Gaya apa yang memperlambat sepeda saat direm?|Gaya apa yang menarik bola ke Bumi?|Gaya apa yang menarik klip besi ke kutub magnet?','dataran tinggi|pantai|sungai','kebun teh sejuk|batas darat dan laut|aliran menuju muara','Tempat cocok untuk kebun teh sejuk?|Di mana ombak laut mencapai pasir daratan?|Di mana ada hulu dan hilir?'],
['produsen|konsumen|pengurai','rumput|kelinci|jamur pengurai','Peran tumbuhan hijau dalam rantai makanan?|Peran rusa pemakan daun?|Peran bakteri pembusuk?','pembiasan|pemantulan|penyerapan','pensil tampak bengkok dalam air|bayangan di cermin|kain hitam cepat panas','Cahaya berubah arah saat masuk air secara miring. Peristiwa apa itu?|Bagaimana spion memperlihatkan kendaraan di belakang?|Bagaimana energi cahaya masuk ke benda gelap dan menghangatkannya?'],
['seri|paralel|terbuka','satu jalur tanpa cabang|lebih dari satu jalur|lintasan terputus','Susunan dua lampu tanpa cabang?|Rangkaian agar lampu lain tetap menyala jika satu putus?|Keadaan rangkaian sederhana saat sakelar memutus arus?','adaptasi|migrasi|hibernasi','penyesuaian terhadap lingkungan|perpindahan musiman|tidur panjang saat dingin','Istilah umum penyesuaian diri organisme?|Istilah khusus perpindahan burung antarwilayah mengikuti musim?|Istilah khusus tidur panjang hewan saat musim dingin?']
];
const faith=[
['ث|ج|ح','tsa|jim|ha','خ|د|ذ','kha|dal|zal'],
['س|ش|ص','sin|syin|sad','ف|ق|ك','fa|qaf|kaf'],
['ل|م|ن','lam|mim|nun','و|ه|ي','wau|ha|ya'],
['فَ|فِ|فُ','fa|fi|fu','نَ|نِ|نُ','na|ni|nu'],
['sahur|berbuka|tarawih','makan sebelum fajar|mengakhiri puasa saat Magrib|salat malam Ramadan','sedekah|salam|syukur','memberi secara sukarela|sapaan doa keselamatan|berterima kasih atas nikmat'],
['amanah|tabligh|fatanah','dapat dipercaya|menyampaikan|cerdas','ikhlas|sabar|tawaduk','beramal tanpa pamrih|tabah menghadapi ujian|rendah hati'],
['Muharam|Ramadan|Zulhijah','bulan pertama|bulan kesembilan|bulan kedua belas','musyawarah|toleransi|adil','mencari keputusan bersama|menghormati perbedaan|memberikan hak sesuai semestinya']
];
for(let g=0;g<7;g++)for(let k=0;k<2;k++){
 const [a,b,p]=facts[g].slice(k*3),left=split(a),right=split(b);
 const [x,y]=faith[g].slice(k*2),terms=split(x),defs=split(y);
 const first=(arr,i)=>[arr[i],...arr.filter((_,j)=>j!==i)].join('|');
 add(3,g,link('Pasangkan dengan ciri atau contohnya.',a,b,left[0]+' cocok dengan '+right[0]+'.'));
 for(let j=0;j<3;j++)add(3,g,choose(split(p)[j],first(left,j),'Ingat contohnya — '+right[j]+'.'));
 for(let j=1;j<3;j++)add(3,g,choose('Mana yang sesuai dengan “'+left[j]+'”?',first(right,j),'Petunjuk: '+split(p)[j]));
 add(4,g,link('Pasangkan kedua kolom.',x,y,terms[0]+' cocok dengan '+defs[0]+'.'),
 choose('Pilih pasangan untuk “'+terms[1]+'”.',first(defs,1),'Ingat pasangan '+terms[1]+' dan '+defs[1]+'.'),
 choose('Mana yang cocok dengan “'+defs[2]+'”?',first(terms,2),'Cari '+terms[2]+'.'));
}
}
