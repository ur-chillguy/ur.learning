/* Mini-test v1.9 — template terkurasi, tanpa API atau perubahan bank check-in. */
{
const raw = `
be~@ and I ___ ready for the meeting.~are~am~is~be~Subjek gabungan setara dengan we.
be~___ @ at # yesterday?~Was~Were~Did~Are~Yesterday menunjukkan masa lalu; subjek tunggal memakai was.
be~@, ___ your classmates in # now?~are~is~am~do~Classmates jamak memakai are.
have~@ ___ got two copies of the %.~has~have~is~does~Has got untuk subjek tunggal orang ketiga.
have~Does @ ___ a copy of the %?~have~has~has got~having~Sesudah does gunakan have.
have~@ ___ breakfast at seven every weekday.~has~is~does~having~Have breakfast adalah kolokasi; orang ketiga has.
pro~@ and I finished the %. The teacher thanked ___.~us~we~our~ours~Us adalah kata ganti objek untuk we.
pro~@ owns this %. It is ___. (miliknya, perempuan)~hers~her~she~her's~Hers berdiri sendiri sebagai possessive pronoun.
pro~Please give @ and ___ the %. (saya)~me~I~my~mine~Setelah give, gunakan kata ganti objek.
poss~@ is the only owner. This is ___ %.~@'s~@s'~@s~@ is~Nama tunggal diikuti apostrof dan s.
poss~The two teachers share a room at #. It is the ___ room.~teachers'~teacher's~teachers~teacher~Benda milik dua guru memakai apostrof setelah s.
poss~The children left their bags at #. These are the ___ bags.~children's~childrens'~childrens~childrens's~Children jamak tak berakhiran s, jadi tambahkan 's.
art~@ needs ___ hour to finish the %.~an~a~the~—~Hour dimulai dengan bunyi vokal; an.
art~@ is ___ university student.~a~an~—~some~University diawali bunyi /y/, jadi a.
art~@ bought a new %. ___ % was expensive.~The~A~An~Some~Benda telah dikenalkan, gunakan the.
dem~@ is holding one % in their hand. ___ is heavy.~This~These~Those~They~This untuk satu benda dekat.
dem~@ points to two bags across the room. ___ are mine.~Those~That~This~It~Those untuk benda jamak jauh.
dem~@ holds several photos nearby. ___ photos are new.~These~This~That~It~These untuk benda jamak dekat.
plu~@ bought two ___ for the kitchen.~knives~knifes~knife~knivies~Knife berubah menjadi knives.
plu~@ needs three pieces of ___ for the project.~equipment~equipments~an equipment~many equipments~Equipment tidak dapat dihitung satuan langsung.
plu~@ saw three ___ in the garden.~mice~mouses~mouse~mices~Mouse memiliki jamak tak beraturan: mice.
ps~@ ___ the % every Friday.~checks~check~checking~is check~Present simple orang ketiga memakai -s.
ps~Does @ ___ to # on Mondays?~go~goes~going~went~Setelah does gunakan bentuk dasar.
ps~@ rarely ___ TV before breakfast.~watches~watch~watchs~is watch~Kata kerja berakhiran -ch mendapat -es.
there~At #, ___ several empty chairs.~there are~there is~it is~there has~Several chairs jamak.
there~___ any milk in the fridge at #?~Is there~Are there~Does there~Have there~Milk tak terhitung, pakai is.
there~@ says ___ no reason to panic.~there is~there are~there have~it has~A reason tunggal; there is no reason.
place~@ lives ___ the second floor.~on~in~at~into~Lantai gedung memakai on.
place~@ waits ___ the entrance, not inside.~at~into~onto~between~At untuk titik lokasi tertentu.
place~The % is completely surrounded by papers inside a box. It is ___ the box.~in~on~above~beside~In menunjukkan di dalam.
time~@ was born ___ July.~in~on~at~by~Bulan memakai in.
time~@ will arrive ___ Monday morning.~on~in~at~into~Hari tertentu memakai on.
time~@ starts work ___ exactly 8 a.m.~at~on~in~during~Jam spesifik memakai at.
can~@ can ___ the % without help.~finish~finishes~finished~to finish~Modal diikuti kata kerja dasar.
can~___ @ swim when they were five? (kemampuan lampau)~Could~Can~Does~Is~Could menyatakan kemampuan lampau.
can~@ is unable to lift the box. @ ___ lift it.~can't~can~doesn't can~isn't can~Can't menyatakan ketidakmampuan.
imp~@, please ___ the door before leaving.~close~closes~closed~to close~Perintah memakai bentuk dasar.
imp~@, ___ touch that hot pan!~Don't~Not~Doesn't~No to~Larangan memakai don't + kata kerja dasar.
imp~Pilih ajakan untuk pergi ke # bersama.~Let's go to #.~Let we go to #.~Let's going to #.~Let's to go to #.~Let's + kata kerja dasar.
wh~___ did @ leave? — Because it was late.~Why~When~Where~Who~Because menjawab pertanyaan alasan.
wh~___ % did @ choose, the red one or the blue one?~Which~Who~Where~How many~Which untuk pilihan terbatas.
wh~___ does @ visit #? — Twice a week.~How often~How long~How far~How much~How often menanyakan frekuensi.
pc~Look! @ ___ the % right now.~is reading~reads~read~is read~Kegiatan sedang berlangsung memakai is + -ing.
pc~@ and I ___ for the bus at the moment.~are waiting~am waiting~is waiting~waits~Subjek jamak memakai are + -ing.
pc~Why ___ @ laughing right now?~is~are~does~has~Pertanyaan continuous memakai be sebelum subjek.
psvpc~@ usually walks to #, but today @ ___ the bus.~is taking~takes~take~has take~Today kontras dengan rutinitas; aksi sementara.
psvpc~@ ___ the answer, so no explanation is needed.~knows~is knowing~know~has knowing~Know adalah stative verb.
psvpc~Listen! @ ___ a song; normally @ sings quietly.~is singing~sings~sing~is sing~Listen menunjukkan aksi berlangsung.
past~@ ___ the % yesterday.~wrote~writes~write~written~Yesterday memerlukan past simple; write menjadi wrote.
past~Did @ ___ to # last night?~go~went~gone~going~Did diikuti bentuk dasar.
past~@ ___ the % last week. (tidak menyelesaikan)~didn't finish~didn't finished~doesn't finish~not finished~Did not + bentuk dasar.
pastc~@ ___ the % when the lights went out.~was reading~is reading~has read~reads~Aksi sedang berlangsung di masa lalu dipotong kejadian singkat.
pastc~While @ was cooking, the phone ___.~rang~rings~has rung~ring~Kejadian singkat lampau memakai past simple.
pastc~At 9 last night, @ and I ___ home when it began to rain.~were walking~was walking~are walking~walk~Subjek jamak dan aksi sedang berlangsung lampau.
comp~@ says this % is ___ than the old one.~more useful~most useful~usefuller~as useful~Than membutuhkan comparative; useful memakai more.
comp~Of all the routes to #, this is the ___.~shortest~shorter~most short~more short~Of all menunjukkan superlative.
comp~@ did much ___ on the second test than the first.~better~best~gooder~more good~Comparative good/well adalah better.
adj~@ found the lecture ___. It made everyone yawn.~boring~bored~boringly~bore~Boring menjelaskan penyebab rasa bosan.
adj~@ felt ___ after hearing the news.~relieved~relieving~relieve~relief~Perasaan orang memakai -ed.
adj~Pilih urutan alami: @ bought a ___ bag.~small brown leather~leather brown small~brown leather small~leather small brown~Ukuran, warna, lalu bahan.
quant~@ has ___ money left, but enough for a ticket.~a little~a few~many~several~Money tidak terhitung; a little berarti masih ada.
quant~How ___ pages did @ read?~many~much~little~any~Pages jamak terhitung.
quant~@ needs ___ more information before deciding.~some~a few~many~an~Information tak terhitung; some cocok.
indef~@ checked every room, but found ___ inside. (tak seorang pun)~nobody~anybody~everybody~somebody~Nobody berarti tak seorang pun.
indef~@ has ___ important to tell you. (sesuatu)~something~anything~nothing~everything~Something berarti sesuatu.
indef~@ didn't see ___ at #. (tak seorang pun)~anyone~no one~everyone~someone~Konteks negatif biasa memakai anyone, tanpa negasi ganda.
refl~@ repaired the % without help. @ did it ___. (perempuan)~herself~her~hers~she~Herself menekankan tindakan sendiri.
refl~@ and I introduced ___ to the new teacher.~ourselves~ourself~usself~themselves~Subjek we memakai ourselves.
refl~The children at # dressed ___.~themselves~themself~theirselves~them~Reflexive jamak untuk they adalah themselves.
fut~The phone is ringing. @ says, 'I ___ answer it.' (keputusan spontan)~will~am going~would to~will to~Will untuk keputusan saat bicara.
fut~Look at those dark clouds over #. It ___ rain.~is going to~will to~is going~is~Going to untuk prediksi berbukti.
fut~@ has decided to study tonight. @ ___ study after dinner.~is going to~is going~will to~going to~Rencana yang sudah diputuskan memakai be going to.
futp~The train to # ___ at 7 tomorrow, according to the timetable.~leaves~leave~leaving~is leave~Present simple untuk jadwal.
futp~@ has arranged a meeting for tomorrow. @ ___ the manager at ten.~is meeting~meet~is meet~met~Present continuous untuk pengaturan masa depan.
futp~When @ ___ at # tomorrow, call me.~arrives~will arrive~arrive~arrived~Klausa waktu masa depan memakai present simple.
pp1~@ ___ already finished the %.~has~have~did~is~Present perfect subjek tunggal: has + V3.
pp1~@ has lived near # ___ 2020.~since~for~during~from ago~Since untuk titik awal.
pp1~Have you ever ___ to #?~been~went~go~going~Present perfect memakai past participle.
mod1~@ says helmets are compulsory. You ___ wear one.~must~might~could~would~Must untuk kewajiban.
mod1~@ says attendance is optional. You ___ attend.~don't have to~mustn't~must~have to~Don't have to berarti tidak wajib, bukan dilarang.
mod1~@ has a headache. You advise a rest: You ___ rest.~should~mustn't~can't~would to~Should menyatakan saran.
req~Pilih permintaan sopan kepada @ untuk membuka pintu.~Could you open the door, please?~You could to open the door?~Could you opened the door?~Do you could open the door?~Could you + V1 adalah permintaan sopan.
req~@ offers help with the %. Which is correct?~Shall I help you?~Shall I to help you?~Do I shall help you?~Shall I helping you?~Shall I + V1 untuk tawaran.
req~@ wants permission to leave #. Choose the correct request.~May I leave now?~May I to leave now?~May I leaving now?~Do I may leave now?~May I + V1 meminta izin.
allow~The coach made @ ___ the exercise again.~do~to do~doing~did~Make + objek + V1 aktif.
allow~@ was allowed ___ the room early.~to leave~leave~leaving~left~Be allowed + to-infinitive.
allow~Please let @ ___ the % first.~read~to read~reading~reads~Let + objek + bentuk dasar.
adv~@ ___ checks the %. (hampir tidak pernah)~hardly ever~ever hardly~always hardly~hard ever~Hardly ever berarti hampir tidak pernah.
adv~@ explained the % very ___. (dengan jelas)~clearly~clear~clearness~more clear~Adverb menjelaskan kata kerja.
adv~@ ___ late for work. Choose correct placement.~is often~often is being~is being often~often be~Adverb frekuensi umumnya setelah be.
ving1~@ avoided ___ the % during lunch.~discussing~to discuss~discuss~discussed~Avoid diikuti gerund.
ving1~@ promised ___ the % tonight.~to finish~finishing~finish~finished~Promise diikuti to-infinitive.
ving1~@ enjoys ___ at #.~working~to working~work~worked~Enjoy diikuti gerund.
move~@ walked ___ the bridge to reach the other side.~across~along~towards~above~Across berarti menyeberang.
move~@ stepped ___ the room from the hallway.~into~in~on~above~Into menunjukkan gerak masuk.
move~@ ran ___ the stairs to reach the upper floor.~up~under~down~out of~Up menunjukkan gerak ke atas.
conj~@ stayed at # ___ the rain was heavy.~because~so~but~or~Because memperkenalkan alasan.
conj~@ was tired, ___ finished the % anyway.~but~because~or~so that~But menunjukkan kontras.
conj~@ missed the bus, ___ took a taxi instead.~so~because~although~unless~So memperkenalkan akibat.
aux~@ hasn't sent the %, ___?~have they~haven't they~do they~didn't they~Klausa negatif, tag positif; singular they netral.
aux~@ and I are early, ___?~aren't we~are we~don't we~isn't it~Klausa positif memakai tag negatif.
aux~@ likes tea, ___?~don't they~aren't they~do they~haven't they~Present simple positif: tag negatif dengan do.
subjq~___ broke the window at #? — @ did.~Who~Who did~Whom did~Who does~Pertanyaan subjek tidak perlu do.
subjq~Who did @ ___ at #?~meet~met~meets~meeting~Pertanyaan objek memakai did + V1.
subjq~___ called @ last night? — The manager did.~Who~Who did~Whom did~Who does~Who sebagai subjek langsung diikuti kata kerja.
sv~The list of items for @ ___ on the desk.~is~are~have~were~Inti subjek tunggal list.
sv~The students in the room at # ___ ready.~are~is~has~was~Inti subjek students jamak.
sv~Identify the subject: 'The owner of the shop at # smiled.'~The owner of the shop at #~The shop~Smiled~At #~Frasa subjek mencakup inti owner dan penjelasnya.
ppps~@ ___ the % yesterday.~sent~has sent~has send~sends~Waktu selesai spesifik memakai past simple.
ppps~@ ___ the % yet. (belum mengirim)~hasn't sent~didn't sent~hasn't send~doesn't sent~Yet dengan hasil sampai sekarang cocok present perfect.
ppps~@ has worked at # ___ five years and still works there.~for~since~ago~last~For untuk durasi sampai sekarang.
ppc~@ ___ three pages so far today. (fokus jumlah selesai)~has written~has been write~is wrote~has writing~Present perfect simple untuk hasil terukur.
ppc~@ is exhausted because @ ___ all morning. (fokus durasi)~has been running~has runned~has running~is run~Present perfect continuous untuk kegiatan berdurasi.
ppc~@ ___ the answer since Monday.~has known~has been knowing~knows since~is knowing~Know adalah stative verb; gunakan perfect simple.
pperf~By the time @ arrived, the train ___.~had left~has left~leaves~had leave~Past perfect untuk kejadian sebelum waktu lampau lain.
pperf~@ was tired because @ ___ for hours before the break.~had been working~has been working~had working~was worked~Past perfect continuous menunjukkan durasi sebelum masa lampau.
pperf~@ realized the % was missing after @ ___ the room.~had left~has leave~had leaving~leaves~Had + V3 untuk tindakan lebih awal.
cond12~If @ finishes the %, we ___ it tomorrow. (kemungkinan nyata)~will review~would reviewed~will reviewed~reviewed~Conditional 1: if present, will + V1.
cond12~If @ had more free time, @ ___ to # more often. (khayalan sekarang)~would go~will go~would went~had gone~Conditional 2: if past, would + V1.
cond12~If I were @, I ___ that offer. (saran hipotetis)~would accept~will accepted~had accept~would accepted~If I were ... would + V1.
pas1~The % was ___ by @ yesterday.~written~wrote~writing~write~Pasif memakai be + V3.
pas1~The % will ___ by @ tomorrow.~be checked~checked~be checking~been checked~Pasif future: will be + V3.
pas1~These rooms at # ___ every morning.~are cleaned~is cleaned~are cleaning by staff~cleaned are~Pasif present jamak: are + V3.
vform~@ has ___ the % already.~written~wrote~write~writing~Have/has + V3.
vform~@ might ___ the % tomorrow.~send~sends~sent~to send~Modal + V1.
vform~The % is being ___ by @.~reviewed~review~reviewing~reviews~Continuous passive: being + V3.
rel~The person ___ helped @ works at #.~who~where~whose~when~Who menggantikan subjek orang.
rel~@ visited the town ___ the festival takes place.~where~who~whose~whom~Where merujuk tempat.
rel~@ met a woman ___ daughter studies at #.~whose~who~whom~which~Whose menyatakan kepemilikan.
rep1~@ said, 'I am tired.' Report later with backshift.~@ said they were tired.~@ said they are be tired.~@ said they was tired.~@ said they were tiring.~Am berubah menjadi was/were sesuai subjek.
rep1~@ asked, 'Where do you live?' Choose reported question.~@ asked where I lived.~@ asked where did I live.~@ asked where do I live.~@ asked where I live did.~Reported question memakai urutan pernyataan.
rep1~@ said, 'I will call you.' Report later with backshift.~@ said they would call me.~@ said they will called me.~@ said they would called me.~@ said they had call me.~Will berubah menjadi would.
gi~@ stopped ___ the % because it was too late. (berhenti mengerjakan)~writing~to write~write~written~Stop + gerund berarti berhenti melakukan.
gi~On the way to #, @ stopped ___ some water. (berhenti untuk minum)~to drink~drinking~drink~drank~Stop + infinitive menyatakan tujuan.
gi~@ regrets ___ the % without checking it. (menyesali tindakan lampau)~sending~to send~send~sent~Regret + gerund merujuk tindakan yang disesali.
phr~@ ran ___ of time before finishing the %.~out~off~up~away~Run out of berarti kehabisan.
phr~@ will look ___ the children this afternoon. (menjaga)~after~up~into~over~Look after berarti menjaga.
phr~@ put ___ the meeting until Friday. (menunda)~off~on~up~away~Put off berarti menunda.
ded~The lights are on and @'s coat is here. @ ___ be inside. (dugaan kuat)~must~can't~mustn't~would to~Must untuk deduksi kuat.
ded~@ is in another country today. That person ___ be @.~can't~must~has to~should to~Can't untuk deduksi mustahil.
ded~@ is not answering. @ ___ be busy, but I'm not sure.~might~mustn't~can't~would to~Might menunjukkan kemungkinan tidak pasti.
used~@ ___ live near #, but moved away. (kebiasaan lampau)~used to~is used to~uses to~used~Used to + V1 untuk kondisi/kebiasaan lampau.
used~@ is used to ___ early.~getting up~get up~got up~gets up~Be used to + gerund.
used~@ is still getting used to ___ at #.~working~work~worked~works~Get used to + gerund/noun.
svagr~Neither of the two answers that @ gave ___ correct. (formal)~is~are~have~were~Neither of umumnya tunggal dalam ragam formal.
svagr~The number of visitors to # ___ increasing.~is~are~have~were~The number merupakan subjek tunggal.
svagr~A number of students at # ___ absent today.~are~is~has~was~A number of + nomina jamak memakai verba jamak.
nclause~@ wants to know where the % ___.~is~is it~does it be~it is it~Klausa setelah where memakai urutan pernyataan; subjek sudah ada.
nclause~I wonder ___ @ will attend. (apakah)~whether~that~what~whose~Whether memperkenalkan pertanyaan ya/tidak.
nclause~What @ said about the % ___ important.~was~were~have~be~Noun clause sebagai satu subjek memakai verba tunggal.
word~The % was ___ complicated for @ to finish alone.~too~enough~such~very much~Too + adjective + to menunjukkan berlebihan.
word~@ is old ___ to travel alone.~enough~too~such~so much~Enough mengikuti adjective.
word~It was ___ a difficult task that @ asked for help.~such~so~too~enough~Such + a + adjective + noun + that.
deppre~@ is responsible ___ checking the %.~for~of~to~at~Responsible for.
deppre~@ apologized ___ arriving late at #.~for~of~to~with~Apologize for + gerund.
deppre~Success depends ___ careful planning.~on~of~at~for~Depend on.
neg~@ has ___ idea where the % is.~no~not~none~neither~No langsung sebelum noun.
neg~@ offered two options, but ___ was suitable. (keduanya tidak)~neither~either~none of~not~Neither untuk dua pilihan yang sama-sama tidak cocok.
neg~@ didn't receive ___ of the messages.~any~none~no~neither~Any dipakai dalam klausa negatif; hindari negasi ganda.
cond3~If @ had left earlier, @ ___ the train. (masa lampau yang tak terjadi)~would have caught~would catch~will have caught~had caught~Third conditional: if had + V3, would have + V3.
cond3~If @ had studied medicine, @ ___ a doctor now.~would be~would have been yesterday~will be~had been~Mixed conditional: kondisi lampau, hasil sekarang.
cond3~If @ were more organized, @ ___ the % yesterday. (sifat sekarang, hasil lampau)~would have finished~will finish~would finish now~had finished~Mixed conditional: if past, would have + V3.
pas2~@ had the % ___ by a specialist.~checked~check~checking~to check~Have + objek + V3 untuk kausatif.
pas2~The % is believed ___ been lost.~to have~having~to be~have~Pasif reporting untuk kejadian lebih awal: to have + V3.
pas2~@ got the broken window at # ___ yesterday.~repaired~repair~repairing~to repair~Get + objek + V3 menunjukkan jasa/tindakan.
inv~Never before ___ such a difficult %. (subjek @)~has @ seen~@ has seen~@ saw has~has seen @~Adverb negatif di awal memicu inversi.
inv~Only after the meeting ___ the problem. (subjek @)~did @ understand~@ did understand~@ understood did~did @ understood~Only after memicu did + subjek + V1.
inv~Not until Friday ___ the %. (subjek @)~did @ receive~@ received~did @ received~@ receive did~Not until di awal memicu inversi.
wish~@ wishes @ ___ more free time now.~had~has~will have~would had~Wish + past untuk keadaan kini yang berbeda.
wish~@ wishes @ ___ the % yesterday. (menyesal tidak mengirim)~had sent~sent now~would send tomorrow~has sent~Wish + past perfect untuk penyesalan lampau.
wish~It's time @ ___ home.~went~goes~will go~has gone~It's time + subjek + past.
ded2~@'s car is gone and @ is not home. @ ___ left already. (dugaan kuat lampau)~must have~must had~must has~must be~Must have + V3 untuk deduksi lampau.
ded2~@ missed the deadline. @ ___ started earlier. (kritik lampau)~should have~should had~should be~should to~Should have + V3 untuk saran lampau yang tidak dilakukan.
ded2~@ was abroad yesterday. @ ___ attended the local meeting. (mustahil)~can't have~must have~should have~can't had~Can't have + V3 untuk deduksi mustahil lampau.
rep2~@ denied ___ the %.~taking~to take~take~took~Deny + gerund.
rep2~@ warned me not ___ the % publicly.~to share~share~sharing~shared~Warn + objek + not to + V1.
rep2~@ suggested ___ at # before noon.~meeting~to meet~meet~met~Suggest + gerund.
fut2~At this time tomorrow, @ ___ to #.~will be travelling~will have travelled yesterday~will travelling~will be travel~Future continuous: will be + -ing.
fut2~By Friday, @ ___ the %. (selesai sebelum tenggat)~will have finished~will be finish~will have finish~will finished~Future perfect: will have + V3.
fut2~By next June, @ ___ here for ten years. (fokus durasi)~will have been working~will been working~will have working~will be worked~Future perfect continuous: will have been + -ing.
part~___ the %, @ went home. (setelah menyelesaikan)~Having finished~Having finish~Have finished~To finished~Having + V3 menunjukkan aksi lebih dulu.
part~___ in 1920, the building at # is historic.~Built~Building~Having build~To built~Past participle menyatakan makna pasif.
part~___ tired, @ decided to rest.~Feeling~Felt~Feel~Having feel~Present participle untuk kondisi subjek yang sama.
cleft~It was @ ___ sent the %. (penekanan subjek orang)~who~where~whose~when~It-cleft untuk orang dapat memakai who.
cleft~What @ needs ___ more time.~is~are~have~be~What-clause sebagai satu subjek, diikuti is.
cleft~It was yesterday ___ @ received the %.~that~who~whose~which~It-cleft menekankan waktu dengan that.
link~The % was expensive; ___, @ bought it. (kontras)~nevertheless~therefore~consequently~for example~Nevertheless menunjukkan kontras.
link~@ missed the deadline; ___, the application was rejected. (akibat)~consequently~however~whereas~nevertheless~Consequently menunjukkan hasil.
link~___ the delay, @ completed the %.~Despite~Although~Even though~Because~Despite diikuti noun phrase.
parallel~@ enjoys reading, writing, and ___.~drawing~to draw~draw~drew~Daftar paralel memakai bentuk -ing.
parallel~@ wants to plan, to organize, and ___ the event.~to lead~leading~led~leader~Daftar paralel memakai to + V1.
parallel~The % should be clear, concise, and ___.~accurate~accuracy~accurately~to be accurate~Daftar adjective harus paralel.
ellip~@ likes the blue %, but I prefer the red ___.~one~ones~so~do~One menggantikan nomina tunggal.
ellip~@ didn't attend, and neither ___ I.~did~do~was~had~Neither + auxiliary yang sesuai + subjek.
ellip~'Will @ come?' 'I hope ___.' (berharap iya)~so~it~one~do~Hope so menggantikan klausa positif.
hedge~Pilih versi klaim paling hati-hati tentang %.~The % may contain errors.~The % certainly contains errors.~The % is always wrong.~The % cannot be correct.~May menandai kemungkinan, bukan kepastian.
hedge~Which is most appropriate when @ has limited evidence?~The findings appear to support the claim.~The findings prove the claim forever.~There is no possible doubt.~Everyone must agree.~Appear to menunjukkan keterbatasan bukti.
hedge~@ has preliminary results. Which phrase avoids overclaiming?~The results suggest a possible link.~The results guarantee a link.~The results prove causation.~The results are absolutely conclusive.~Suggest a possible link menghindari klaim kausal pasti.
tl1~@ says: 'The % wasn't nearly as hard as I expected.' Meaning?~It was easier than expected.~It was impossible.~It was harder than expected.~It was not attempted.~Wasn't nearly as hard berarti lebih mudah.
tl1~@ says: 'I barely made it to # on time.' Meaning?~They arrived just in time.~They arrived very early.~They missed it completely.~They stayed home.~Barely menandai hampir gagal.
tl1~@ says: 'The % could have been clearer.' Meaning?~It was not as clear as desired.~It was perfectly clear.~It was never written.~It was too short to exist.~Could have been clearer menyiratkan kekurangan.
tl2~@ says: 'Why don't you check the % again?' Function?~Giving advice.~Refusing permission.~Reporting an accident.~Asking for a location.~Why don't you memberi saran.
tl2~At a pharmacy, @ says: 'Your prescription is ready.' Most likely speaker?~A pharmacist.~A pilot.~A musician.~A carpenter.~Prescription mengarah pada apoteker.
tl2~@ hears: 'The % was signed by the director.' Who signed it?~The director.~The person listening.~Nobody.~The receptionist.~By menunjukkan pelaku pasif.
tl3~@ says: 'I couldn't agree more.' Meaning?~Complete agreement.~Strong disagreement.~Uncertainty about the topic.~A request to leave.~Couldn't agree more berarti sangat setuju.
tl3~@ gives a talk: 'First we'll discuss the problem, then two solutions.' What should you track?~The sequence of problem and solutions.~Every spelling detail.~Only the speaker's name.~Unrelated background noise.~Penanda urutan menunjukkan struktur.
tl3~@ says: 'Actually, the session at # starts later.' What matters?~The corrected start time.~Only the first time mentioned.~The speaker's accent.~The venue's color.~Actually sering menandai koreksi.
tr1~Passage: At #, volunteers collect books and lend them to families. The service is free. Main idea?~A free community book-lending service.~A shop that sells expensive books.~A competition between families.~A new transport service.~Gagasan utama mencakup keseluruhan teks.
tr1~Passage: @ stores the % in a locked cabinet every evening. Where is it kept?~In a locked cabinet.~Under a chair.~At the entrance.~Outside the building.~Detail eksplisit berada di kalimat.
tr1~Passage: @ planted trees to provide shade and reduce summer heat at #. Purpose?~To make the area cooler.~To increase traffic.~To sell furniture.~To remove shade.~Tujuan disebut langsung.
tr2~Passage: @ arrived at # drenched and carrying a broken umbrella. What is likely?~It was raining.~It was snowing indoors.~They forgot all their clothes.~The sun was certainly shining.~Inferensi berdasarkan drenched dan umbrella.
tr2~Passage: The % was concise, containing only essential details. Concise means?~Brief and clear.~Very lengthy.~Completely false.~Impossible to read.~Konteks only essential details menjelaskan makna.
tr2~Where would you expect to find @'s definition of a new term in an article?~Near its first use.~Always in the final sentence.~Only in the page number.~Never near the term.~Definisi biasanya dekat kemunculan pertama.
il1~You hear @ say: 'Not Monday—Tuesday, at #.' Which day is correct?~Tuesday~Monday~Wednesday~Friday~Koreksi setelah not menentukan jawaban.
il1~@ says: 'Go past the library and turn left.' Which action follows passing the library?~Turn left.~Turn right.~Stop before it.~Go back home.~Ikuti urutan arah.
il1~The form asks for a surname. The speaker says: 'My first name is @, my surname is Lee.' Answer?~Lee~@~@ Lee~First~Surname berarti nama keluarga.
il2~@ says: 'I expected problems, but the project worked surprisingly well.' Attitude?~Pleasantly surprised.~Completely indifferent.~Very disappointed.~Certain it failed.~But dan surprisingly menunjukkan perubahan sikap.
il2~@ explains: 'Wash the samples, then dry them, then label them.' What follows washing?~Drying.~Labeling.~Discarding.~Mixing.~Then menandai urutan proses.
il2~@ says: 'Unlike last year, demand at # is falling.' What changed?~Demand is now falling.~Demand is now guaranteed to rise.~There was no change.~The location vanished.~Unlike menunjukkan kontras waktu.
ir1~Passage: At #, a garden provides shade, reduces noise, and attracts birds. Best heading?~Benefits of a community garden.~How to repair roads.~A list of bird names only.~Problems with airline tickets.~Heading merangkum seluruh ide.
ir1~You need the year @ opened a shop at #. Best initial technique?~Scan for dates and the shop name.~Translate every sentence first.~Read only the conclusion regardless.~Guess without reading.~Scanning mencari informasi spesifik.
ir1~Passage: @ created a % for new employees. Statement: It was designed for new employees. Answer?~True~False~Not Given~Cannot be a statement.~Informasi dinyatakan langsung.
ir2~Passage: @ argues that remote work can reduce commuting time. Claim: Remote work always improves health. Answer?~Not Given~True~False~Both True and False~Klaim kesehatan tidak dibahas.
ir2~Passage: @ supports extending library hours at #. Claim: @ opposes longer opening hours. Answer?~No~Yes~Not Given~Both Yes and No~Klaim bertentangan dengan pendapat.
ir2~Passage: Entry to # is free on Sunday only. Claim: Entry is free on Monday. Answer?~False~True~Not Given~Both True and False~Only Sunday secara eksplisit mengecualikan Monday.
iw1~Chart: @ records sales of {base} in May and {double} in June. Accurate summary?~Sales doubled.~Sales fell by half.~Sales were unchanged.~Sales tripled.~{double} adalah dua kali {base}.
iw1~Chart: At #, category A has {double} units, B has {base}. Accurate comparison?~A has twice as many units as B.~B has twice as many as A.~Both have equal units.~A has three times as many.~{double}/{base} = 2.
iw1~For a Task 1 report on a chart, what belongs in an overview?~The major trends and contrasts.~An unsupported personal opinion.~Every number in random order.~A fictional cause.~Overview menyoroti pola besar.
iw2~Process at #: collect, filter, then heat water. Correct description?~After filtration, the water is heated.~The water is heated before collection.~Water is never filtered.~The process has no order.~Proses mengikuti urutan yang diberikan.
iw2~Map: A park at # becomes a car park. Accurate sentence?~The park was replaced by a car park.~The park doubled in size.~The car park was removed before the park.~Nothing changed.~Was replaced by menjelaskan penggantian.
iw2~Which sentence uses suitable process-report language for the %?~The % is inspected before packaging.~I think the % is lovely.~You must love the %.~The % probably feels happy.~Pasif cocok untuk proses tanpa pelaku spesifik.
iw3~@ writes to an unknown manager to complain about a service. Appropriate greeting?~Dear Sir or Madam,~Hey buddy!~Hello my best friend,~Dear darling,~Formal jika nama penerima tidak diketahui.
iw3~@ writes an informal letter to a close friend. Appropriate ending?~Best wishes,~Yours faithfully, Sir.~To whom it may concern,~Dear Sir or Madam,~Best wishes cocok untuk teman.
iw3~@ writes to request a refund for the %. Best opening?~I am writing to request a refund.~Give me everything now!~The sky looks blue today.~I have no reason for writing.~Nyatakan tujuan surat dengan jelas.
iw4~Prompt: Should cities invest more in public transport? Which thesis is clearest?~Cities should invest more because it can reduce congestion.~Transport is a thing.~There are opinions everywhere.~I will write some words.~Thesis menyatakan posisi dan alasan.
iw4~@ must discuss both views and give an opinion. What is essential?~Address both views and state a position.~Describe only one view.~Copy the prompt as the essay.~Avoid stating any opinion.~Penuhi semua bagian instruksi.
iw4~Which sentence best links a claim to an example about #?~For example, longer opening hours can help shift workers.~Anyway, I like many things.~The paragraph is a paragraph.~In conclusion, no example exists.~For example menghubungkan bukti pendukung.
is1~Speaking prompt: Describe a place you enjoy. @ gives one sentence only. Best improvement?~Add details, reasons and a personal example.~Repeat the same sentence endlessly.~Memorize unrelated words.~Stop before answering.~Kembangkan jawaban dengan detail relevan.
is1~@ cannot recall one word during speaking. Best response?~Paraphrase the idea and continue.~Stay silent for the rest of the test.~Invent a completely unrelated answer.~Switch all answers to another language.~Paraphrase membantu kelancaran.
is1~Examiner asks why people travel to #. Best response strategy?~Give a reason and explain it with an example.~Only say yes or no.~Recite a memorized unrelated speech.~Ask to skip every question.~Alasan dan contoh mengembangkan jawaban abstrak.
`;
const variables = {
 '@':['Maya','Leo','Nina','Rafi','Ari','Dina','Sam','Tara'],
 '#':['the library','the station','the museum','the community center','the school','the office'],
 '%':['report','letter','document','message','article','form']
};
const rows={};
for(const line of raw.trim().split('\n')){
 const [id,q,a,b,c,d,w]=line.split('~');
 if(!id||!q||!a||!b||!c||!d||!w||new Set([a,b,c,d]).size!==4)throw Error('Template invalid: '+line);
 (rows[id]||=[]).push({q,o:[a,b,c,d],w});
}
const mix=(a,r=Math.random)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const key=q=>JSON.stringify([q.q||'',q.s||'',q.o||[]]);
const expanded=(row)=>{
 let list=[row];
 for(const [symbol,values] of Object.entries(variables)){
  if(!JSON.stringify(row).includes(symbol))continue;
  list=list.flatMap(q=>values.map(v=>{const sub=s=>s.split(symbol).join(v);return {q:sub(q.q),o:q.o.map(sub),w:sub(q.w)}}));
 }
 if(JSON.stringify(row).includes('{base}')){
  list=list.flatMap(q=>[12,15,20,25,30,40,50,75].map(n=>{const sub=s=>s.replaceAll('{base}',String(n)).replaceAll('{double}',String(n*2));return {q:sub(q.q),o:q.o.map(sub),w:sub(q.w)}}));
 }
 return list;
};
const groups={};
for(const course of KK.COURSE)for(const l of course.les){
 const templates=rows[l.id];if(!templates||templates.length<3)throw Error('Mini-test belum lengkap: '+l.id);
 groups[l.id]=templates.map(expanded);
}
const storage='ur.learning-mini-history-v1';
let last={};try{last=JSON.parse(localStorage.getItem(storage)||'{}')||{}}catch(_){}
KK.miniPool=l=>[...l.q,...groups[l.id].flat()];
KK.buildMini=(l,r=Math.random)=>{
 const previous=new Set(Array.isArray(last[l.id])?last[l.id]:[]);
 const used=new Set(),picked=[];
 const add=(pool,allowOld=false)=>{const options=pool.filter(q=>!used.has(key(q))&&(allowOld||!previous.has(key(q))));if(!options.length)return false;const q=mix(options,r)[0];used.add(key(q));picked.push(q);return true};
 // Tiga jenis template baru, lalu dua soal sulit asli; hindari soal dari percobaan sebelumnya.
 for(const g of mix(groups[l.id],r))add(g);
 while(picked.length<5&&add(l.q)){}
 const full=KK.miniPool(l);
 while(picked.length<5&&add(full)){}
 while(picked.length<5&&add(full,true)){}
 last[l.id]=picked.map(key);try{localStorage.setItem(storage,JSON.stringify(last))}catch(_){}
 return mix(picked,r);
};
}
