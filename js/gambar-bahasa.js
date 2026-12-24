/* Ilustrasi untuk setiap materi Arab, Mandarin, dan Jepang. */
if(window.KK&&KK.gb){
const {INK,R,Y,B,G,P,U,esc,ci,rc,at,svg,T,L,A,K,blok,waktu,skala,kolom,adegan,one,has}=KK.gb,AB='#5a6188';
const BHS={ar:['ar',1,0],zh:['zh-CN',0,1],ja:['ja',0,1]};
const lg=id=>BHS[id.slice(0,2)];
/* adegan: id, tempat, orang kiri, orang kanan, kalimat kiri|arti, kalimat kanan|arti */
const S=(id,t,a,b,x,y,cap,ob)=>{const [l,rtl,rapat]=lg(id);KK.PICS[id]=()=>[adegan({t,a,b,lang:l,rtl,rapat,cap:'',k:[[...x.split('|'),0],...(y?[[...y.split('|'),1]]:[])]}),cap]};
const D=(id,rows,cap)=>{const [l,rtl]=lg(id);KK.PICS[id]=()=>[blok(rows.map(r=>r==='v'?'v':r.map(x=>x.split('|'))),{lang:l,rtl}),cap]};
/* huruf di dalam kata: huruf|kata|baca|ikon|arti */
const H=(id,a,cap)=>{const [l,rtl]=lg(id);KK.PICS[id]=()=>['<div class="klm hrf">'+a.map(s=>{const [h,k,b,i,m]=s.split('|');return '<div><b class="fl hbs" lang="'+l+'">'+esc(h)+'</b>'+(i&&has(i)?one(i):'')+'<b class="fl" lang="'+l+'"'+(rtl?' dir="rtl"':'')+'>'+esc(k)+'</b><small>'+esc(b)+', '+esc(m)+'</small></div>'}).join('')+'</div>',cap]};
/* gambar menjadi aksara */
const Z=(id,a,cap)=>{const [l]=lg(id);KK.PICS[id]=()=>[svg(480,Math.ceil(a.length/3)*112,a.map((s,i)=>{const [k,h,m]=s.split('|'),x=80+(i%3)*160,y=46+Math.floor(i/3)*112;return at(k,x-40,y,62)+A(x-4,y,x+14,y,R,4)+'<text x="'+(x+46)+'" y="'+(y+19)+'" font-size="52" text-anchor="middle" fill="'+INK+'" lang="'+l+'" class="fl">'+h+'</text>'+T(x,y+54,m,16,AB)}).join('')),cap]};
const W=(id,ev,o,cap)=>{KK.PICS[id]=()=>[waktu(ev,o),cap]};
const F=(id,f,cap)=>{KK.PICS[id]=()=>[f(),cap]};
const denah=(o)=>svg(480,210,rc(0,84,480,46,0,'#c9d2ea')+rc(210,0,60,210,0,'#c9d2ea')+L(10,107,200,107,'#fff',4,'16 12')+L(280,107,470,107,'#fff',4,'16 12')+at(o.a||'stasiun',400,44,74)+at('rumah',84,42,70)+at('toko',90,172,66)+at('pohon',390,172,66)+KK.gb.orangDi(KK.gb.ORG.ani,240,206,56)+'<path d="M240 148V107H330" fill="none" stroke="'+R+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M328 94L350 107L328 120Z" fill="'+R+'"/>');
const letak=(a)=>svg(480,200,rc(130,96,220,16,6,'#a8683a')+rc(146,112,14,76,2,'#8a5230')+rc(320,112,14,76,2,'#8a5230')+at('buku',240,70,60)+at('kucing',240,152,66)+at('bola',66,160,54)+a.map(([t,x,y,c])=>K(x,y,t,c||B,'#fff',18)).join(''));
/* ---- Arab ---- */
H('ar1',['ب|بَاب|bāb|pintu|pintu','ت|تُفَّاح|tuffāh|apel|apel','ج|جَبَل|jabal|gunung|gunung','ح|حَقِيبَة|haqībah|tas|tas','خ|خُبْز|khubz|roti|roti'],'Bahasa Arab dibaca dari kanan ke kiri. Cari hurufnya di dalam setiap kata.');
H('ar2',['د|دَجَاجَة|dajājah|ayam|ayam','ز|زَهْرَة|zahrah|bunga|bunga','س|سَمَك|samak|ikan|ikan','ش|شَمْس|syams|matahari|matahari','ر|رُزّ|ruzz|nasi|nasi'],'Jumlah titik membedakan س dan ش, juga ر dan ز.');
H('ar3',['ط|طَائِر|thā’ir|burung|burung','ع|عَيْن|‘ain|mata|mata','غ|غَيْمَة|ghaimah|awan|awan','ف|فِيل|fīl|gajah|gajah','ق|قَمَر|qamar|bulan|bulan'],'Satu titik mengubah ع menjadi غ. ف bertitik satu, ق bertitik dua.');
H('ar4',['ك|كِتَاب|kitāb|buku|buku','ل|لَيْمُون|laimūn|jeruk|lemon','م|مِفْتَاح|miftāh|kunci|kunci','ن|نَجْمَة|najmah|bintang|bintang','ي|يَد|yad|tangan|tangan'],'Bentuk huruf berubah di awal, tengah, dan akhir kata, tetapi titiknya tetap.');
F('ar5',()=>svg(480,190,[['بَ','ba','fathah: garis di atas',R],['بِ','bi','kasrah: garis di bawah',B],['بُ','bu','dhammah: seperti و',G]].map((x,i)=>rc(14+i*156,6,140,176,22,'#fff')+'<text x="'+(84+i*156)+'" y="92" font-size="72" text-anchor="middle" class="fl" lang="ar" fill="'+x[3]+'">'+x[0]+'</text>'+T(84+i*156,134,x[1],24)+x[2].split(': ').map((t,j)=>T(84+i*156,156+j*18,t,15,AB)).join('')).join('')),'Huruf yang sama, harakatnya beda, bunyinya ikut beda.');
S('ar6','taman','ani','ibu','كَيْفَ حَالُكِ ؟|Apa kabarmu?','أَنَا بِخَيْرٍ ، شُكْرًا|Baik, terima kasih','Kepada perempuan dipakai حَالُكِ, kepada laki-laki حَالُكَ.');
S('ar7','sekolah','rina','budi','اِسْمِي سَارَة|Nama saya Sarah','أَنَا طَالِبٌ|Saya pelajar','Bahasa Arab tidak butuh kata "adalah" di kalimat sederhana.');
D('ar8',[['هٰذَا|ini (benda laki-laki)|S','كِتَابٌ|buku|N'],['هٰذِهِ|ini (benda perempuan)|V','سَيَّارَةٌ|mobil|N']],'Benda yang berakhir ة biasanya perempuan, jadi memakai هٰذِهِ.');
F('ar9',()=>svg(480,150,'١٢٣٤٥٦٧٨٩'.split('').map((d,i)=>rc(8+i*52,20,46,110,14,'#fff')+'<text x="'+(31+i*52)+'" y="76" font-size="38" text-anchor="middle" fill="'+[R,B,G,U][i%4]+'" class="fl" lang="ar">'+d+'</text>'+T(31+i*52,116,i+1,20)).join('')),'Angka Arab Timur. ٥ mirip lingkaran kosong, ٦ mirip angka tujuh.');
F('ar10',()=>svg(480,220,[['jaddun','kakek',120,58],['jaddah','nenek',360,58],['ab','ayah',180,150],['umm','ibu',300,150]].map(x=>KK.gb.orangDi(KK.gb.ORG[x[1]],x[2],x[3]+4,84)+T(x[2],x[3]+26,{kakek:'جَدٌّ',nenek:'جَدَّةٌ',ayah:'أَبٌ',ibu:'أُمٌّ'}[x[1]],22)).join('')+T(120,104,'',1)+K(60,150,'أَخٌ',B,'#fff',20)+K(420,150,'أُخْتٌ',R,'#fff',20)+T(60,186,'saudara',16,AB)+T(420,186,'saudari',16,AB)),'Tambahkan ي untuk "ku": أَبِي ayahku, أُمِّي ibuku.');
F('ar11',()=>letak([['عَلَى',300,54,B],['تَحْتَ',318,150,R],['أَيْنَ ؟',70,70,G]]),'عَلَى di atas, تَحْتَ di bawah, أَيْنَ menanyakan tempat.');
S('ar12','kafe','budi','koki','أُرِيدُ قَهْوَةً مِنْ فَضْلِكَ|Saya mau kopi, tolong','تَفَضَّلْ|Silakan','مِنْ فَضْلِكَ membuat permintaanmu sopan.');
D('ar13',[['أَ|saya|S','ذْهَبُ|pergi|V'],['يَ|dia (lk)|S','ذْهَبُ|pergi|V'],['نَ|kami|S','ذْهَبُ|pergi|V']],'Pelakunya ada di depan kata kerja, jadi tidak perlu ditulis lagi.');
W('ar14',[['p',20,'ذَهَبْتُ',R],['p',55,'أَذْهَبُ',B]],{n:55,now:'الْيَوْمَ',l:'أَمْسِ'},'Lampau: akhirannya berubah. Sekarang: awalannya yang berubah.');
F('ar15',()=>svg(480,150,[['عِشْرُونَ',20],['ثَلَاثُونَ',30],['أَرْبَعُونَ',40],['خَمْسُونَ',50]].map((x,i)=>rc(10+i*118,16,108,118,18,'#fff')+T(64+i*118,68,x[1],34,[R,B,G,U][i])+T(64+i*118,108,x[0],20)).join('')),'Puluhan berakhiran ـُونَ. Satuan disebut dulu, baru puluhan.');
F('ar16',()=>svg(480,190,KK.gb.dinding(120,94,82,3,0)+T(330,60,'السَّاعَةُ الثَّالِثَةُ',30)+T(330,100,'pukul tiga',18,AB)+at('kalender',330,146,60)),'Jam memakai angka urutan: ketiga, keempat, kelima.');
F('ar17',()=>kolom([['gajah','كَبِيرٌ','besar'],['semut','صَغِيرٌ','kecil'],['bunga','جَمِيلٌ','indah'],['kunci','جَدِيدٌ','baru']]),'Kata sifat diletakkan setelah bendanya.');
D('ar18',[['مِفْتَاحُ|kunci (yang dimiliki)|O','الْغُرْفَةِ|kamar (pemiliknya)|K']],'Benda dulu, pemilik kemudian. Hanya kata kedua yang memakai ال.');
S('ar19','sekolah','guru','anak','اِقْرَأْ مِنْ فَضْلِكَ|Tolong bacalah','نَعَمْ يَا أُسْتَاذَة|Baik, Bu Guru','Larangan memakai لَا di depannya: لَا تَجْلِسْ, jangan duduk.');
W('ar20',[['p',82,'سَأُسَافِرُ',G]],{n:40,now:'الْيَوْمَ',r:'غَدًا'},'سَـ di depan kata kerja berarti akan.');
F('ar21',()=>kolom([['matahari','حَارٌّ','panas'],['dingin','بَارِدٌ','dingin'],['hujan','مَطَرٌ','hujan'],['senang','سَعِيدٌ','senang'],['sedih','حَزِينٌ','sedih']]),'Tanyakan cuaca dengan كَيْفَ الْجَوُّ؟');
F('ar22',()=>svg(480,180,at('gajah',110,88,150)+at('kucing',380,114,84)+T(248,80,'أَكْبَرُ مِنْ',34,R)+T(248,112,'lebih besar dari',17,AB)),'Pola أَفْعَل + مِنْ untuk membandingkan.');
S('ar23','hotel','rina','bos','لَدَيَّ حَجْزٌ|Saya punya reservasi','أَهْلًا ، جَوَازُ السَّفَرِ ؟|Selamat datang, paspornya?','Di meja resepsionis: sebutkan reservasi, lalu tunjukkan paspor.');
S('ar24','toko','ibu','kasir','بِكَمْ هٰذَا ؟|Ini berapa?','بِخَمْسِينَ|Lima puluh','بِكَمْ menanyakan harga, jawabannya memakai بِـ.');
S('ar25','klinik','budi','dokter','عِنْدِي أَلَمٌ فِي الْبَطْنِ|Saya sakit perut','مُنْذُ مَتَى ؟|Sejak kapan?','Dokter akan menanyakan bagian yang sakit dan lamanya.');
S('ar26','kantor','bos','rina','الِاجْتِمَاعُ فِي التَّاسِعَةِ|Rapatnya jam sembilan','حَسَنًا|Baik','Janji kerja: sebutkan acara, lalu jamnya.');
F('ar27',()=>denah({}),'اِذْهَبْ مُسْتَقِيمًا ثُمَّ يَمِينًا: lurus, lalu ke kanan.');
S('ar28','rumah','ani','leo','أَلُو ، مَنْ مَعِي ؟|Halo, dengan siapa?','أَنَا يُوسُف|Saya Yusuf','Sebutkan nama dulu sebelum menyampaikan keperluan.');
/* ---- Mandarin ---- */
F('zh1',()=>svg(480,200,[['mā','妈','ibu',[[0,20],[70,20]],R],['má','麻','rami',[[0,60],[70,14]],G],['mǎ','马','kuda',[[0,40],[32,80],[70,24]],B],['mà','骂','memarahi',[[0,14],[70,80]],U]].map((x,i)=>{const X=24+i*116;return rc(X-14,6,104,188,18,'#fff')+'<path d="M'+x[3].map(p=>(X+3+p[0])+' '+(18+p[1])).join('L')+'" fill="none" stroke="'+x[4]+'" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'+'<text x="'+(X+38)+'" y="146" font-size="32" text-anchor="middle" class="fl" lang="zh-CN" fill="'+INK+'">'+x[1]+'</text>'+T(X+38,166,x[0],17,x[4])+T(X+38,185,x[2],14,AB)}).join('')),'Garisnya menunjukkan arah suara: datar, naik, turun lalu naik, turun tegas.');
F('zh2',()=>svg(480,190,[['一',1],['二',2],['三',3],['四',4],['五',5]].map((x,i)=>rc(6+i*95,8,88,174,18,'#fff')+'<text x="'+(50+i*95)+'" y="72" font-size="52" text-anchor="middle" class="fl" lang="zh-CN" fill="'+[R,B,G,U,INK][i]+'">'+x[0]+'</text>'+Array.from({length:x[1]},(_,j)=>at('bakpao',50+i*95+((j%3)-(Math.min(3,x[1]-Math.floor(j/3)*3)-1)/2)*26,112+Math.floor(j/3)*30,26)).join('')+T(50+i*95,172,x[1],16,AB)).join('')),'Tiga angka pertama tinggal menghitung garisnya.');
Z('zh3',['gunung|山|gunung','air|水|air','api|火|api','pohon|木|pohon','matahari|日|matahari','bulan|月|bulan'],'Banyak aksara berawal dari gambar bendanya.');
S('zh4','taman','rina','leo','你 好 吗 ？|Apa kabar?','我 很 好 ， 谢谢|Baik, terima kasih','吗 di akhir kalimat mengubahnya menjadi pertanyaan.');
D('zh5',[['我|saya|S','是|adalah|V','印尼人|orang Indonesia|K']],'Urutannya sama dengan bahasa Indonesia: pelaku, 是, keterangan.');
D('zh6',[['我|saya|S','有|punya|V','一个|satu|Q','弟弟|adik laki-laki|O'],'v',['我|saya|S','没有|tidak punya|V','弟弟|adik laki-laki|O']],'有 disangkal dengan 没, bukan 不.');
S('zh7','sekolah','ani','leo','这 是 谁 的 书 ？|Ini buku siapa?','是 我 的|Punya saya','的 menandai pemilik: 我的书, buku saya.');
S('zh8','kafe','budi','kasir','我 要 一 杯 咖啡|Saya mau secangkir kopi','好 的|Baik','Setelah angka selalu ada kata bantu: 一杯, secangkir.');
F('zh9',()=>svg(480,170,KK.gb.dinding(90,84,76,7,30)+T(300,56,'七点半',44)+T(300,92,'jam tujuh lewat setengah',17,AB)+T(300,130,'= 07.30',24,R)),'半 berarti lewat setengah jam, jadi 七点半 adalah 07.30.');
F('zh10',()=>letak([['桌子上',330,54,B],['桌子下',330,150,R],['在哪儿？',70,70,G]]),'Tempat ditulis setelah bendanya: 桌子上, di atas meja.');
S('zh11','pasar','ibu','kakek','这 个 多少 钱 ？|Ini berapa?','二十 块|Dua puluh kuai','太贵了! dipakai untuk mulai menawar.');
D('zh12',[['我|saya|S','坐|naik|V','地铁|kereta bawah tanah|A','去|ke|V','学校|sekolah|K']],'Sebutkan kendaraannya dulu, baru tujuannya.');
W('zh13',[['p',22,'看了电影',R]],{n:58,now:'现在',l:'昨天'},'了 menandai kejadian yang sudah selesai. Sangkalannya 没, tanpa 了.');
F('zh14',()=>kolom([['pintar','会','bisa karena belajar'],['lari','能','mampu, keadaan memungkinkan'],['ya','可以','boleh, diizinkan'],['hati','想','ingin']]),'Empat kata yang sering tertukar.');
D('zh15',[['今天|hari ini|A','我|saya|S','很|sangat|Q','忙|sibuk|K']],'Kata sifat memakai 很, bukan 是.');
F('zh16',()=>svg(480,180,KK.gb.orangDi(KK.gb.ORG.budi,110,170,150)+KK.gb.orangDi(KK.gb.ORG.anak,380,170,96)+T(246,72,'哥哥 比 弟弟 高',26)+T(246,104,'kakak lebih tinggi dari adik',15,AB)),'A 比 B + sifat. Jangan memakai 很 di sini.');
F('zh17',()=>KK.gb.alur([['jam','起床/bangun'],['mandi','洗澡/mandi'],['bekerja','上班/kerja'],['rumah','回家/pulang']]),'Keterangan waktu diletakkan sebelum kata kerja.');
S('zh18','dapur','leo','ibu','你 在 做 什么 ？|Kamu sedang apa?','我 正在 做饭|Saya sedang memasak','正在 di depan kata kerja berarti sedang.');
S('zh19','bandara','rina','sopir','你 去 过 北京 吗 ？|Pernah ke Beijing?','去 过 两 次|Pernah dua kali','过 menandai pengalaman, bukan waktu kejadiannya.');
F('zh20',()=>kolom([['buku','两本书','dua buku'],['kucing','一只猫','seekor kucing'],['baju','三件衣服','tiga potong baju'],['teh','一杯茶','secangkir teh'],['meja','一张桌子','sebuah meja']]),'Bentuk bendanya menentukan kata bantu bilangannya.');
D('zh21',[['因为|karena|Q','下雨|hujan|K'],'v',['所以|jadi|Q','我|saya|S','迟到了|terlambat|V']],'Sebab dulu, lalu akibat.');
D('zh22',[['如果|kalau|Q','下雨|hujan|K'],'v',['我|saya|S','就|maka|X','不去|tidak pergi|V']],'就 selalu diletakkan setelah pelakunya.');
S('zh23','hotel','leo','bos','我 订 了 房间|Saya sudah pesan kamar','请 给 我 看 护照|Tolong paspornya','订 dipakai untuk memesan kamar, tiket, dan meja.');
S('zh24','restoran','budi','kasir','不 要 辣|Jangan pedas','好 的 ， 没 问题|Baik, tidak masalah','Setelah makan, panggil pelayan dan katakan 买单.');
S('zh25','klinik','rina','dokter','我 头 疼|Kepala saya sakit','多 喝 水|Banyak minum air','Sebut bagian tubuhnya, lalu 疼.');
S('zh26','kantor','bos','leo','我们 九 点 开会|Kita rapat jam sembilan','好 ， 知道 了|Baik, mengerti','Waktu disebut sebelum kegiatannya.');
F('zh27',()=>denah({}),'一直走，然后往右拐: lurus, lalu belok kanan.');
S('zh28','rumah','ani','budi','喂 ， 你 明天 有 空 吗 ？|Halo, besok ada waktu?','有 空 ！|Ada!','喂 hanya dipakai di telepon.');
/* ---- Jepang ---- */
H('ja1',['あ|あめ|ame|hujan|hujan','い|いぬ|inu|anjing|anjing','え|えき|eki|stasiun|stasiun','か|かさ|kasa|payung|payung','き|き|ki|pohon|pohon'],'Satu huruf hiragana mewakili satu suku kata.');
H('ja2',['さ|さかな|sakana|ikan|ikan','す|すいか|suika|semangka|semangka','た|たまご|tamago|telur|telur','つ|つき|tsuki|bulan|bulan','て|て|te|tangan|tangan'],'し dibaca shi, ち dibaca chi, つ dibaca tsu.');
H('ja3',['ね|ねこ|neko|kucing|kucing','は|はな|hana|bunga|bunga','ひ|ひ|hi|matahari|matahari','ふ|ふね|fune|perahu|kapal','ほ|ほし|hoshi|bintang|bintang'],'ね, れ, dan わ mirip. Perhatikan ekornya.');
H('ja4',['み|みず|mizu|air|air','め|め|me|mata|mata','や|やま|yama|gunung|gunung','ゆ|ゆき|yuki|dingin|salju','り|りんご|ringo|apel|apel'],'ん selalu ada di tengah atau akhir kata, tidak pernah di awal.');
F('ja5',()=>svg(480,190,[['か','が','ka jadi ga'],['は','ば','ha jadi ba'],['は','ぱ','ha jadi pa']].map((x,i)=>rc(10+i*158,10,144,168,20,'#fff')+[0,1].map(j=>'<text x="'+(48+i*158+j*70)+'" y="86" font-size="50" text-anchor="middle" class="fl" lang="ja" fill="'+(j?R:INK)+'">'+x[j]+'</text>').join('')+A(76+i*158,68,90+i*158,68,AB,3)+T(82+i*158,130,x[2],17)+T(82+i*158,154,i<2?'dua garis':'lingkaran kecil',14,AB)).join('')),'Dua garis atau lingkaran kecil mengubah bunyinya.');
H('ja6',['カ|カメラ|kamera|kamera|kamera','ケ|ケーキ|kēki|kuetar|kue','タ|タクシー|takushī|mobil|taksi','コ|コーヒー|kōhī|kopi|kopi','ト|トマト|tomato|tomat|tomat'],'Katakana dipakai untuk kata serapan. Garis panjang ー memanjangkan vokal.');
H('ja7',['バ|バナナ|banana|pisang|pisang','パ|パン|pan|roti|roti','テ|テレビ|terebi|tv|televisi','ミ|ミルク|miruku|susu|susu','ホ|ホテル|hoteru|kunci|hotel'],'シ dan ツ, ソ dan ン dibedakan dari arah goresannya.');
S('ja8','jalan','rina','leo','おげんき です か ？|Apa kabar?','はい 、 げんき です|Ya, saya sehat','か di akhir kalimat adalah tanda tanya yang diucapkan.');
D('ja9',[['わたし|saya|S','は|topik|X','がくせい|pelajar|K','です|adalah|V']],'は sebagai penanda topik dibaca wa.');
F('ja10',()=>svg(480,180,KK.gb.orangDi(KK.gb.ORG.ani,70,170,110)+KK.gb.orangDi(KK.gb.ORG.leo,290,170,110)+at('buku',140,120,46)+at('tas',228,120,46)+at('gunung',420,70,90)+T(140,76,'これ',24,R)+T(222,76,'それ',24,B)+T(420,142,'あれ',24,G)),'これ dekat saya, それ dekat kamu, あれ jauh dari kita berdua.');
S('ja11','toko','ani','kasir','いくら です か ？|Berapa harganya?','ごひゃく えん です|Lima ratus yen','えん adalah yen, mata uang Jepang.');
D('ja12',[['わたし|saya|S','は|topik|X','みず|air|O','を|objek|X','のみます|minum|V']],'Kata kerja selalu paling akhir. を menandai objek.');
D('ja13',[['でんしゃ|kereta|A','で|dengan|X','がっこう|sekolah|K','に|ke|X','いきます|pergi|V']],'で untuk alat, に untuk tujuan.');
W('ja14',[['p',20,'みました',R],['p',56,'みます',B],['p',84,'みたいです',G]],{n:56,now:'きょう',l:'きのう',r:'あした'},'〜ました sudah, 〜たい です ingin.');
Z('ja15',['matahari|日|matahari','bulan|月|bulan','api|火|api','air|水|air','pohon|木|pohon','koin|金|emas, uang'],'Kanji ini juga dipakai untuk nama hari.');
D('ja16',[['おいしい|sifat い|K','りんご|apel|N'],['しずかな|sifat な|K','へや|kamar|N']],'Sifat い langsung menempel, sifat な butuh な.');
F('ja17',()=>letak([['うえ',320,54,B],['した',318,150,R],['となり',66,106,G]]),'Benda memakai あります, makhluk hidup memakai います.');
S('ja18','bioskop','leo','rina','すわって も いい です か ？|Boleh saya duduk?','どうぞ|Silakan','Bentuk て + も いい です か untuk meminta izin.');
S('ja19','kamar','ibu','anak','なに を して います か ？|Sedang apa?','ほん を よんで います|Sedang membaca buku','Bentuk て + います berarti sedang.');
D('ja20',[['ねこ|kucing|O','が|penanda|X','すき|suka|V','です|sopan|X']],'Yang disukai ditandai が, bukan を.');
F('ja21',()=>svg(480,170,at('kereta',110,72,130)+at('bus',380,82,100)+T(246,60,'はやい です',26,R)+T(246,92,'lebih cepat',16,AB)+T(240,154,'でんしゃ は バス より はやい です',22)),'より diletakkan setelah yang kalah.');
D('ja22',[['いそがしい です|sibuk|K','から|karena|Q'],'v',['いきません|tidak pergi|V']],'Alasan dulu, から di belakangnya, lalu akibat.');
S('ja23','hotel','budi','bos','よやく しました|Saya sudah memesan','パスポート を おねがいします|Tolong paspornya','おねがいします dipakai untuk meminta dengan sopan.');
S('ja24','restoran','rina','koki','ラーメン を ふたつ ください|Tolong dua ramen','はい 、 わかりました|Baik, mengerti','Benda dulu, lalu を, jumlah, dan ください.');
S('ja25','klinik','leo','dokter','あたま が いたい です|Kepala saya sakit','いつ から です か ？|Sejak kapan?','Bagian tubuh + が いたい です.');
S('ja26','kantor','wira','leo','おさき に しつれいします|Saya pulang duluan','おつかれさまです|Terima kasih atas kerjanya','Dua ucapan yang terdengar setiap hari di kantor Jepang.');
F('ja27',()=>denah({}),'まっすぐ いって、みぎ に まがって ください: lurus, lalu belok kanan.');
S('ja28','kamar','rina','budi','もしもし 、 リナ です|Halo, ini Rina','あした さんじ は どう ？|Besok jam tiga bagaimana?','もしもし hanya dipakai di telepon.');
if(document.head&&document.createElement){const c=document.createElement('style');c.textContent='.hrf .hbs{font-size:44px;line-height:1.2;margin:0 0 4px;color:#e8432c}.hrf b.fl{font-size:23px}.hrf .gb1{width:54px;height:54px}.gambar .fl{font-family:"Noto Sans SC","Noto Sans JP","Noto Naskh Arabic","Yu Gothic","Microsoft YaHei","Segoe UI",sans-serif}';document.head.appendChild(c)}
}
