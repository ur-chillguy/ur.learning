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
order('Susun dari paling sedikit ke paling banyak.','●|● ●|● ● ●','Mulai dari satu titik.'),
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
count('Rasio merah dan biru 3 : 5. Total 64 bola. Berapa bola merah?',24,'Bagilah 64 menjadi 8 bagian, ambil 3 bagian.'),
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
