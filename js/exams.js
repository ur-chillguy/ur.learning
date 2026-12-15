/* ur.learning: latihan ujian gaya internasional. Semua soal ditulis baru, bukan soal resmi.
   Format item: o = pilihan (pertama benar, diacak) atau a = indeks benar (urutan tetap)
   e = kalimat cari-kesalahan {A|..}, g = jawaban isian, au = audio sendiri, ak = audio bersama,
   p = bacaan bersama, ao = pilihan hanya diperdengarkan, t = 'write' / 'speak' (tidak dinilai) */
window.KK=window.KK||{};
{
const TF=["True","False","Not Given"];
KK.EX=[
{id:'cefr',name:'Tes penempatan CEFR',tag:'Standar Eropa (CEFR), dipakai Cambridge',score:'cefr',
 desc:'Mulai dari sini kalau belum tahu levelmu. Soal makin sulit dari A1 sampai C1, dan hasilnya menyarankan level yang cocok di Kota.',
 real:[['Skala','A1, A2, B1, B2, C1, C2'],['Dipakai oleh','Cambridge English, sekolah dan kampus di banyak negara'],['Contoh ujian resmi','A2 Key, B1 Preliminary, B2 First, C1 Advanced']],
 sections:[{name:'Tata bahasa bertingkat',time:1200,desc:'20 soal. Kerjakan semampunya, tidak apa-apa kalau soal akhir terasa sulit.',items:[
  {q:"I ___ from Indonesia.",o:["am","is","are"],w:"A1: I + am."},
  {q:"___ is that? — It's my bag.",o:["What","Who","Where"],w:"A1: menanyakan benda pakai What."},
  {q:"She ___ two brothers.",o:["has","have","is"],w:"A1: she + has."},
  {q:"We go to school ___ Monday to Friday.",o:["from","in","at"],w:"A1: from ... to ..."},
  {q:"I ___ TV when the phone rang.",o:["was watching","watched","am watching"],w:"A2: past continuous untuk kegiatan yang terpotong kejadian lain."},
  {q:"This is the ___ restaurant in town.",o:["cheapest","cheaper","most cheap"],w:"A2: superlatif kata pendek: -est."},
  {q:"You ___ smoke here. It's not allowed.",o:["mustn't","don't have to","needn't"],w:"A2: mustn't = dilarang. Don't have to = tidak harus."},
  {q:"I've lived here ___ 2018.",o:["since","for","from"],w:"A2: since + titik waktu."},
  {q:"If I ___ more time, I would learn Japanese.",o:["had","have","will have"],w:"B1: conditional tipe 2: if + past simple."},
  {q:"The letter ___ yesterday.",o:["was sent","sent","is sent"],w:"B1: pasif lampau: was + V3."},
  {q:"She asked me where ___.",o:["I lived","did I live","I do live"],w:"B1: pertanyaan tidak langsung memakai susunan biasa."},
  {q:"I'm not used to ___ up so early.",o:["getting","get","got"],w:"B1: be used to + V-ing = terbiasa."},
  {q:"By next year, they ___ the new bridge.",o:["will have finished","will finish","finished"],w:"B2: future perfect."},
  {q:"He denied ___ the money.",o:["taking","to take","take"],w:"B2: deny + V-ing."},
  {q:"I'd rather you ___ tell anyone.",o:["didn't","don't","won't"],w:"B2: I'd rather + subjek + past simple."},
  {q:"___ the bad weather, the event was a success.",o:["Despite","Although","However"],w:"B2: despite + kata benda."},
  {q:"Scarcely ___ the room when the lights went out.",o:["had she entered","she had entered","she entered"],w:"C1: inversi setelah scarcely."},
  {q:"The proposal was rejected, ___ surprised no one.",o:["which","that","what"],w:"C1: ', which' merujuk ke seluruh klausa sebelumnya."},
  {q:"Little ___ that the decision would change her life.",o:["did she know","she knew","she did know"],w:"C1: inversi setelah little."},
  {q:"It's high time we ___ action on climate change.",o:["took","take","will take"],w:"C1: it's high time + past simple."}]}]},

{id:'toefl',name:'Latihan gaya TOEFL ITP',tag:'Format mengikuti TOEFL ITP (ETS)',score:'toefl',plays:2,
 desc:'Tiga bagian seperti TOEFL ITP: Listening, Structure & Written Expression, dan Reading. Bahasanya akademik, latarnya kampus.',
 real:[['Listening','50 soal, sekitar 35 menit'],['Structure & Written Expression','40 soal, 25 menit'],['Reading','50 soal, 55 menit'],['Skor','310 sampai 677']],
 passages:{mangrove:"Mangrove forests grow in the shallow, salty waters along tropical coastlines. Unlike most trees, mangroves can survive in water that is many times saltier than ordinary river water. Some species filter salt through their roots, while others push excess salt out through their leaves.\n\nMangroves are important for both nature and people. Their thick, tangled roots slow down waves and reduce the damage caused by storms. The roots also trap mud, which helps protect the coastline from erosion. In addition, the calm water between the roots provides a safe place for young fish, crabs, and shrimp to grow before they move to the open sea.\n\nIndonesia has more mangrove forest than any other country in the world. However, large areas have been cleared to build shrimp ponds, ports, and housing. In recent years, many coastal communities have started replanting programs. These programs not only restore the forests but also increase local fish catches, which shows that protecting nature can also support the economy."},
 sections:[
 {name:'Listening: percakapan pendek',time:420,desc:'Dengarkan percakapan pendek, lalu pilih jawaban yang paling tepat. Di ujian asli audio hanya diputar sekali; di sini boleh dua kali.',items:[
  {au:[['M',"Are you coming to the study group tonight?"],['W',"I'd love to, but I've got a lab report due tomorrow morning."],['N',"What does the woman mean?"]],q:"What does the woman mean?",o:["She has to work on an assignment.","She will join the study group.","She already finished her report.","She doesn't like studying in groups."],w:"'I've got a lab report due tomorrow' = dia harus menyelesaikan tugas."},
  {au:[['W',"This printer is out of paper again."],['M',"There's a box of it in the cabinet next to the door."],['N',"What does the man imply?"]],q:"What does the man imply?",o:["The woman can find paper in the cabinet.","The printer is broken.","He will buy more paper.","The door is locked."],w:"Si pria memberi tahu letak kertas."},
  {au:[['M',"I can't believe how crowded the library is today."],['W',"Well, final exams start next week."],['N',"What can be inferred from the conversation?"]],q:"What can be inferred from the conversation?",o:["Many students are preparing for exams.","The library is closing early.","The exams have already finished.","The woman dislikes the library."],w:"Ujian minggu depan menjelaskan kenapa perpustakaan penuh."},
  {au:[['W',"Did you understand Professor Lee's lecture?"],['M',"Not really. I'll have to go over my notes again."],['N',"What will the man probably do?"]],q:"What will the man probably do?",o:["Review his notes.","Ask for a new professor.","Skip the next lecture.","Lend the woman his notes."],w:"'Go over' = meninjau ulang."},
  {au:[['M',"Should I take the bus or walk to the stadium?"],['W',"It's only ten minutes on foot."],['N',"What does the woman suggest?"]],q:"What does the woman suggest?",o:["Walking to the stadium.","Taking the bus.","Leaving ten minutes early.","Staying at home."],w:"'On foot' = jalan kaki. Dekat, jadi dia menyarankan jalan kaki."}]},
 {name:'Structure & Written Expression',time:720,desc:'Soal 1 sampai 8: lengkapi kalimat. Soal 9 sampai 15: pilih bagian bergaris yang salah.',items:[
  {q:"___ in our solar system, Jupiter has dozens of moons.",o:["The largest planet","It is the largest planet","Because the largest planet","The largest planet is"],w:"Frasa aposisi (penjelas) sebelum subjek, tanpa kata kerja."},
  {q:"Coffee plants grow best in regions ___ rainfall is plentiful.",o:["where","which","what","when"],w:"'Where' untuk keterangan tempat (regions)."},
  {q:"Not until the late nineteenth century ___ widely used in homes.",o:["was electricity","electricity was","electricity is","it was electricity"],w:"Setelah 'Not until ...' di awal kalimat, susunannya dibalik."},
  {q:"The museum, ___ in 1925, attracts thousands of visitors each year.",o:["founded","was founded","it was founded","founding"],w:"Klausa relatif ringkas: (which was) founded."},
  {q:"Bees communicate ___ performing a special dance.",o:["by","for","with","in"],w:"By + V-ing = dengan cara."},
  {q:"___ more people used public transport, traffic in cities would decrease.",o:["If","Unless","Despite","Although"],w:"Conditional tipe 2: If + past, would + kata kerja."},
  {q:"The novel was so popular ___ it was translated into thirty languages.",o:["that","which","as","than"],w:"Pola so + adjektif + that."},
  {q:"Rarely ___ such heavy rain in the dry season.",o:["does the city see","the city sees","the city does see","sees the city"],w:"Inversi setelah 'Rarely' di awal kalimat."},
  {e:"The {A|children} in the village {B|walks} two kilometers {C|to} school {D|every} day.",a:1,w:"Subjek jamak (children), jadi 'walk'."},
  {e:"{A|Each} of the students {B|have} submitted {C|their} assignment {D|on time}.",a:1,w:"'Each of' dianggap tunggal: has submitted."},
  {e:"Mount Bromo is one of the {A|most} famous {B|volcano} {C|in} East Java, {D|attracting} many tourists.",a:1,w:"'One of the ...' diikuti kata benda jamak: volcanoes."},
  {e:"The scientist {A|has worked} on the project {B|since} {C|five years} and {D|plans} to finish it soon.",a:1,w:"Lama waktu memakai 'for': for five years."},
  {e:"{A|Although} it was raining, {B|but} the match {C|continued} {D|as planned}.",a:1,w:"'Although' dan 'but' tidak dipakai bersamaan."},
  {e:"Rice is {A|the} main food for {B|much} people {C|in} Asia, {D|where} it has been grown for centuries.",a:1,w:"People terhitung: many people."},
  {e:"She {A|suggested} that he {B|to apply} for the scholarship {C|before} the deadline {D|passed}.",a:1,w:"Suggest that + subjek + kata kerja dasar: he apply."}]},
 {name:'Reading Comprehension',time:600,desc:'Baca teks, lalu jawab 5 soal.',items:[
  {p:'mangrove',q:"What is the passage mainly about?",o:["The importance of mangrove forests and efforts to protect them","How shrimp ponds are built","The history of Indonesian ports","Why river water is salty"],w:"Paragraf 1 sampai 3 membahas mangrove, manfaatnya, dan upaya melindunginya."},
  {p:'mangrove',q:"According to the passage, how do some mangroves deal with salt?",o:["They push it out through their leaves.","They store it in their trunks.","They avoid salty water completely.","They turn it into sugar."],w:"Paragraf 1: 'others push excess salt out through their leaves'."},
  {p:'mangrove',q:"The word \"tangled\" in paragraph 2 is closest in meaning to",o:["twisted together","very short","completely dry","brightly colored"],w:"Tangled roots = akar yang saling membelit."},
  {p:'mangrove',q:"Which of the following is NOT mentioned as a benefit of mangroves?",o:["They provide wood for furniture.","They reduce storm damage.","They help prevent erosion.","They shelter young sea animals."],w:"Kayu untuk mebel tidak disebut di teks."},
  {p:'mangrove',q:"What can be inferred about the replanting programs?",o:["They can benefit local fishermen.","They have failed in most areas.","They are run only by the government.","They destroy shrimp ponds."],w:"Teks bilang program ini menambah tangkapan ikan lokal."}]}]},

{id:'toeic',name:'Latihan gaya TOEIC',tag:'Format mengikuti TOEIC Listening & Reading (ETS)',score:'toeic',plays:2,
 desc:'Bahasa Inggris dunia kerja: telepon, email, pengumuman, iklan. Cocok untuk persiapan melamar kerja.',
 real:[['Listening','100 soal, 45 menit (Part 1 sampai 4)'],['Reading','100 soal, 75 menit (Part 5 sampai 7)'],['Skor','10 sampai 990']],
 audio:{call:[['W',"Hi, I'm calling about the printer we ordered last week. It still hasn't arrived."],['M',"I'm sorry about that. Let me check. It looks like it was sent to your old office address."],['W',"Oh no. We moved to the Riverside building at the start of the month."],['M',"I'll update the address and send a new one today. You should get it by Friday, at no extra cost."]]},
 passages:{memo:"To: All staff\nSubject: Office renovation\n\nStarting next Monday, the third floor will be closed (1) ___ renovation. During this time, employees on that floor will work (2) ___ the meeting rooms on the second floor. We (3) ___ for any inconvenience this may cause. (4) ___\n\nFacilities Team",
  ad:"GREENLINE COWORKING: GRAND OPENING\n\nFlexible desks from Rp75.000 per day. Monthly members get free coffee, a personal locker, and 10 hours of meeting-room use.\n\nOpen Monday to Saturday, 7 a.m. to 10 p.m.\n\nSign up before 31 January and get your first week free. Call 021-555-0142 or ask at the front desk."},
 sections:[
 {name:'Listening: Part 2 & Part 3',time:480,desc:'Part 2: dengarkan satu pertanyaan dan tiga jawaban, lalu pilih respons yang paling tepat (teksnya tidak ditampilkan). Part 3: dengarkan percakapan, lalu jawab 3 soal.',items:[
  {ao:1,q:"Where should I put these boxes?",o:["In the storage room, please.","Yes, they are heavy.","Around three o'clock."],w:"Pertanyaan 'where' dijawab dengan tempat."},
  {ao:1,q:"When is the client meeting?",o:["It's been moved to Thursday.","In the conference room.","Mr. Tan is the client."],w:"Pertanyaan 'when' dijawab dengan waktu."},
  {ao:1,q:"Would you like me to print the agenda?",o:["That would be great, thanks.","The printer is new.","I liked it very much."],w:"Tawaran bantuan dijawab menerima atau menolak."},
  {ao:1,q:"Who's in charge of the new project?",o:["Ms. Wong from marketing.","It's free of charge.","Next month, I think."],w:"Pertanyaan 'who' dijawab dengan orang. Jebakan: kata 'charge' diulang."},
  {ao:1,q:"Why was the flight delayed?",o:["Because of bad weather.","Gate twelve.","About two hours ago."],w:"Pertanyaan 'why' dijawab dengan alasan."},
  {ak:'call',q:"Why is the woman calling?",o:["An order has not arrived.","She wants to cancel an order.","Her printer is broken.","She needs a new office."],w:"'It still hasn't arrived.'"},
  {ak:'call',q:"What caused the problem?",o:["The item was sent to the wrong address.","The item was out of stock.","The payment failed.","The driver was sick."],w:"Barangnya dikirim ke alamat kantor yang lama."},
  {ak:'call',q:"What does the man offer to do?",o:["Send a replacement at no extra cost","Give a discount on the next order","Visit the office on Friday","Repair the old printer"],w:"'Send a new one today ... at no extra cost.'"}]},
 {name:'Reading: Part 5, 6 & 7',time:900,desc:'Part 5: lengkapi kalimat. Part 6: lengkapi email. Part 7: baca iklan lalu jawab soal.',items:[
  {q:"Please submit your expense reports ___ Friday.",o:["by","until","at","since"],w:"By = paling lambat."},
  {q:"The new manager is very ___ about the project's success.",o:["confident","confidence","confidently","confide"],w:"Setelah 'very' dan to be diperlukan kata sifat."},
  {q:"All employees must wear ___ ID badges at all times.",o:["their","they","them","theirs"],w:"Sebelum kata benda: their."},
  {q:"The conference room is available ___ 2 p.m. and 4 p.m.",o:["between","among","from","during"],w:"Between ... and ..."},
  {q:"Ms. Patel ___ the sales department since 2019.",o:["has led","leads","is leading","led"],w:"Since + present perfect."},
  {q:"Customers who ___ before June 30 will receive a 10% discount.",o:["register","registering","registers","to register"],w:"Customers (jamak) who register."},
  {q:"The report was ___ detailed that it took two days to read.",o:["so","such","very","too"],w:"So + adjektif + that."},
  {q:"___ the heavy traffic, the delivery arrived on time.",o:["Despite","Although","Because","However"],w:"Despite + kata benda."},
  {p:'memo',q:"Isian (1)",o:["for","by","with","at"],w:"Closed for renovation = ditutup untuk renovasi."},
  {p:'memo',q:"Isian (2)",o:["in","on","to","of"],w:"Work in the meeting rooms."},
  {p:'memo',q:"Isian (3)",o:["apologize","apology","apologizing","apologized"],w:"We + kata kerja: apologize."},
  {p:'memo',q:"Isian (4): pilih kalimat yang paling cocok.",o:["The work is expected to finish by the end of the month.","The cafeteria serves lunch from noon.","Please remember to water the plants.","Our sales grew last year."],w:"Kalimat penutup yang nyambung dengan renovasi."},
  {p:'ad',q:"What is being advertised?",o:["A shared workspace","A coffee shop","A furniture store","A language school"],w:"Coworking = ruang kerja bersama."},
  {p:'ad',q:"What do monthly members receive?",o:["A personal locker","Free parking","A private office","Weekend-only access"],w:"'Monthly members get ... a personal locker.'"},
  {p:'ad',q:"When is the space closed?",o:["On Sundays","On Saturdays","After 7 p.m.","In January"],w:"Buka Senin sampai Sabtu, jadi tutup hari Minggu."},
  {p:'ad',q:"How can new members get a free week?",o:["By signing up before 31 January","By bringing a friend","By paying for a full year","By calling after 10 p.m."],w:"'Sign up before 31 January and get your first week free.'"}]}]},

{id:'ielts',name:'Latihan gaya IELTS Academic',tag:'Format mengikuti IELTS (British Council, IDP, Cambridge)',score:'ielts',plays:2,
 desc:'Empat keterampilan seperti IELTS: Listening isian, Reading True/False/Not Given, Writing Task 2, dan latihan Speaking Part 2.',
 real:[['Listening','40 soal, sekitar 30 menit'],['Reading','40 soal, 60 menit'],['Writing','2 tugas, 60 menit'],['Speaking','11 sampai 14 menit'],['Skor','Band 0 sampai 9']],
 audio:{gym:[['W',"Good morning, Sunrise Fitness Centre. How can I help you?"],['M',"Hi, I'd like to join the gym."],['W',"Of course. Can I have your surname, please?"],['M',"It's Harlow. H, A, R, L, O, W."],['W',"Thank you. Would you like a standard or a premium membership?"],['M',"Premium, please. Does that include the swimming pool?"],['W',"Yes, it does. Premium is forty-five pounds a month."],['M',"Great. When can I start?"],['W',"From next Monday. Please bring a photo for your membership card."]]},
 passages:{heat:"Cities are often several degrees warmer than the countryside around them, a pattern known as the urban heat island effect. The main cause is the replacement of plants and soil with materials such as concrete and asphalt, which absorb sunlight during the day and release heat slowly at night. Heat from cars, air conditioners and factories adds to the problem.\n\nHigher temperatures are not just uncomfortable. They increase the demand for electricity, worsen air quality and can be dangerous for elderly people during heatwaves.\n\nSeveral solutions have been tested. 'Cool roofs', painted white or covered with reflective material, can lower the temperature inside a building on a sunny day. Planting trees along streets provides shade and cools the air through a process called evapotranspiration, in which plants release water vapour from their leaves. Some cities have also created 'green roofs', where grass and small plants are grown on top of buildings. Although green roofs are more expensive to install than cool roofs, supporters argue that they also reduce flooding by absorbing rainwater."},
 sections:[
 {name:'Listening: Section 1',time:480,desc:'Dengarkan percakapan di pusat kebugaran. Isi formulir dengan SATU KATA DAN/ATAU SEBUAH ANGKA untuk tiap jawaban.',items:[
  {ak:'gym',q:"Surname: ________",g:["harlow"],w:"Nama dieja: H-A-R-L-O-W."},
  {ak:'gym',q:"Type of membership: ________",g:["premium"],w:"Dia memilih premium."},
  {ak:'gym',q:"Membership includes use of the swimming ________",g:["pool"],w:"'Does that include the swimming pool?' 'Yes, it does.'"},
  {ak:'gym',q:"Cost per month: £ ________",g:["45","forty-five","forty five"],w:"Forty-five pounds = £45."},
  {ak:'gym',q:"Must bring a ________ for the membership card",g:["photo","photograph"],w:"'Please bring a photo.'"}]},
 {name:'Reading: Passage 1',time:900,desc:'Soal 1 sampai 5: True, False, atau Not Given. Soal 6 sampai 7: jawab dengan TIDAK LEBIH DARI DUA KATA dari teks.',items:[
  {p:'heat',q:"Cities usually have lower temperatures than the surrounding countryside.",o:TF,a:1,w:"False: kota justru lebih hangat beberapa derajat."},
  {p:'heat',q:"Asphalt releases heat slowly during the night.",o:TF,a:0,w:"True: 'release heat slowly at night'."},
  {p:'heat',q:"Heatwaves happen more often in Asian cities than in European cities.",o:TF,a:2,w:"Not Given: teks tidak membandingkan Asia dan Eropa."},
  {p:'heat',q:"Cool roofs cost less to install than green roofs.",o:TF,a:0,w:"True: green roofs 'more expensive to install than cool roofs'."},
  {p:'heat',q:"Most cities have already replaced their roofs with green roofs.",o:TF,a:2,w:"Not Given: teks hanya bilang 'some cities'."},
  {p:'heat',q:"What process do trees use to cool the air?",g:["evapotranspiration"],w:"'a process called evapotranspiration'."},
  {p:'heat',q:"According to supporters, which problem do green roofs also reduce?",g:["flooding","floods","flood"],w:"'they also reduce flooding'."}]},
 {name:'Writing: Task 2',time:2400,desc:'Tulis esai minimal 250 kata. Bagian ini tidak dinilai otomatis; pakai daftar periksa di akhir untuk menilai sendiri.',items:[
  {t:'write',q:"Some people believe that cities should spend more money on public parks and green spaces, while others think this money should be used to build more housing. Discuss both views and give your own opinion.",min:250,w:"Struktur aman: pendahuluan (parafrase + posisi), paragraf pandangan 1, paragraf pandangan 2, kesimpulan."}]},
 {name:'Speaking: Part 2',time:300,desc:'Latihan mandiri. Siapkan jawaban 1 menit, lalu bicara 2 menit. Rekam pakai aplikasi perekam di HP supaya bisa didengar ulang.',items:[
  {t:'speak',q:"Describe a place in your town that you like to visit.",cue:["where it is","how often you go there","what you do there","and explain why you like it"],w:"Penguji menilai kelancaran, kosakata, tata bahasa, dan pelafalan."}]}]}
];
}
