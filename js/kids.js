/* ur.learning Kids — 2D interactive playbook, no account, no tracking. */
{
const {worlds,icons,hero}=KK.KIDS;
const root=document.getElementById('main'),starEl=document.getElementById('stars'),parentBtn=document.getElementById('parents');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mix=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const modes=[
 {id:'sticker',title:'Sticker Safari',icon:'✦',desc:'Seret stiker ke siluet yang cocok'},
 {id:'trace',title:'Magic Tracing',icon:'✎',desc:'Ikuti garis dengan jari atau mouse',only:['colors','numbers','letters']},
 {id:'learn',title:'Buka playbook',icon:'▤',desc:'Kenalan dengan gambar dan bunyinya'},
 {id:'listen',title:'Dengar & cari',icon:'♫',desc:'Dengar kata, pilih gambarnya'},
 {id:'match',title:'Pasangkan kata',icon:'↔',desc:'Pilih kata untuk gambar'},
 {id:'memory',title:'Memory match',icon:'▦',desc:'Buka kartu dan temukan pasangan'},
 {id:'speak',title:'Ayo bicara',icon:'◉',desc:'Ucapkan kata bersama Buddy'},
 {id:'challenge',title:'Petualangan mini',icon:'★',desc:'Gabungkan tebak gambar dan suara'}
];
const modesFor=w=>modes.filter(m=>!m.only||m.only.includes(w.id));
const maxStars=worlds.reduce((n,w)=>n+modesFor(w).length,0);
const KEY='ur.learning-kids-v1';
const ROT_KEY='ur.learning-kids-rotation-v1';
let rotation={};try{const v=JSON.parse(localStorage.getItem(ROT_KEY)||'{}');if(v&&typeof v==='object'&&!Array.isArray(v))rotation=v}catch(_){}
function saveRotation(){try{localStorage.setItem(ROT_KEY,JSON.stringify(rotation))}catch(_){}}
function takeWords(w,mode,count,pool=w.words){
 const key=w.id+'|'+mode,shared=w.id+'|recent';
 const order=Array.isArray(rotation[key])?rotation[key]:[];
 const recent=Array.isArray(rotation[shared])?rotation[shared]:[];
 const rank=(arr,v)=>arr.indexOf(v.en);
 const selected=mix(pool).sort((a,b)=>rank(order,a)-rank(order,b)||rank(recent,a)-rank(recent,b)).slice(0,count);
 const used=new Set(selected.map(v=>v.en));
 rotation[key]=[...order.filter(v=>!used.has(v)),...selected.map(v=>v.en)].slice(-pool.length);
 rotation[shared]=[...recent.filter(v=>!used.has(v)),...selected.map(v=>v.en)].slice(-w.words.length);
 saveRotation();return mix(selected);
}
function distractors(g,w){
 const pool=world.words.filter(x=>x!==w&&!g.words.includes(x));
 const available=pool.length>=2?pool:world.words.filter(x=>x!==w);
 const last=g.lastDistractors||[],counts=g.distractorCounts||(g.distractorCounts={});
 const next=mix(available).sort((a,b)=>(counts[a.en]||0)-(counts[b.en]||0)||Number(last.includes(a))-Number(last.includes(b))).slice(0,2);
 for(const x of next)counts[x.en]=(counts[x.en]||0)+1;
 g.lastDistractors=next;return next;
}
let saved={};try{const p=JSON.parse(localStorage.getItem(KEY)||'{}');if(p&&typeof p==='object'&&!Array.isArray(p))saved=p}catch(_){}
const done=(w,m)=>saved[w+'|'+m]===true;
const stars=()=>worlds.reduce((n,w)=>n+modesFor(w).filter(m=>done(w.id,m.id)).length,0);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(_){}starEl.textContent=stars()};
let world=null,game=null,view='map',epoch=0,rec=null,voiceOp=0,adultVoice=false,notice='',speechTimer=null,ttsOp=0;
const tts='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
let player=null,utterance=null,audioWatch=null;
const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
const btn=(act,text,cls='primary',attrs='')=>'<button type="button" class="'+cls+'" data-act="'+act+'" '+attrs+'>'+text+'</button>';
const picture=w=>'<div class="picture" role="img" aria-label="'+esc(w.id)+'">'+icons[w.icon]+'</div>';
const title=(tag,text)=>'<'+tag+' tabindex="-1" id="screen-title">'+text+'</'+tag+'>';
const subtitle=text=>'<p class="subtitle">'+text+'</p>';
const feedback=text=>'<div class="status" id="status" role="status" aria-live="polite">'+esc(text||'')+'</div>';
const status=text=>{const el=document.getElementById('status');if(el)el.textContent=text};
const setTint=w=>root.style.setProperty('--tint',w?w.bg:'#f9e4a4');
const focusTitle=()=>{const t=document.getElementById('screen-title');if(t)t.focus({preventScroll:true});window.scrollTo({top:0,behavior:'auto'})};
const stopVoice=()=>{voiceOp++;clearTimeout(speechTimer);if(rec){const old=rec;rec=null;try{old.abort()}catch(_){}}};
const stopAudio=()=>{ttsOp++;if(window.BICARA)BICARA.diam();clearTimeout(audioWatch);if(player){player.pause();player=null}if(tts)try{speechSynthesis.cancel()}catch(_){}utterance=null};
function resetActivity(){epoch++;cancelGesture();stopVoice();stopAudio();notice=''}
function goMap(){resetActivity();game=null;world=null;view='map';renderMap();focusTitle()}
function goWorld(w){if(!w)return;resetActivity();game=null;world=w;view='world';renderWorld();focusTitle()}
let route='home',subjectId=0,play=null;
const activities=[
 ['Gelembung Kata','Dengar dan pecahkan','fish','#bde9f9'],
 ['Kebun Ajaib','Rawat benih sampai mekar','carrot','#d1eaa9'],
 ['Studio Warna','Tuang dan campur cat','blue','#ffcaba'],
 ['Kereta Baca','Rangkai suku kata','train','#ffe099'],
 ['Pasar Buddy','Isi keranjang sesuai pesanan','apple','#e1d6fe'],
 ['Bengkel Ejaan','Lengkapi kata Inggris','book','#b6e6dd']
];
const hubBtn=(id,head,copy,icon,tint,i=0)=>btn(id,icons[icon]+'<span><b>'+head+'</b><small>'+copy+'</small></span><strong>↗</strong>','hubcard','data-i="'+i+'" style="--bg:'+tint+'"');
function homeRoute(next){
 route=next;play=null;goMap();
}
function renderMap(){
 setTint(null);starEl.textContent=stars();
 const back='<div class="crumb">'+btn('portal','← Pilih kelas','back')+'</div>';
 if(route==='home'){
  root.innerHTML='<section class="hero"><div class="herocopy"><span class="eyebrow">ur.learning kids · TK & SD</span>'+title('h1','Mau belajar apa hari ini?')+'<p>Main bersama Buddy atau pilih mata pelajaran sesuai kelasmu.</p></div><div class="heroart">'+hero+'</div></section><div class="hub">'+hubBtn('buddy','Kelas Buddy','Eksperimen, permainan fokus & 8 dunia Inggris','rocket','#ffe19c')+hubBtn('regular','Kelas Reguler Mata Pelajaran','Pilih pelajaran → TK atau SD 1–6','bag','#b8e6dc')+'</div>';return;
 }
 if(route==='regular'){
  root.innerHTML=back+title('h1','Pilih mata pelajaran')+'<div class="hub">'+school.subjects.map(([name,icon,,bg],i)=>hubBtn('subject',name,'Pilih jenjang · TK sampai SD 6',icon,bg,i)).join('')+'</div>';return;
 }
 if(route==='grades'){
  const [name,icon,bank,bg]=school.subjects[subjectId];
  root.innerHTML='<div class="crumb">'+btn('regular','← Mata pelajaran','back')+'</div><section class="chapter" style="--tint:'+bg+'"><div><span class="eyebrow">Kelas Reguler</span>'+title('h1',name)+'<p>Pilih jenjang belajarmu.</p></div>'+icons[icon]+'</section><div class="chooseGrade">'+grades.map((g,i)=>action('grade','<b>'+g+'</b><small>'+completed(subjectId,i)+' / '+bank[i].length+' selesai</small>',i,'grade','aria-pressed="'+(grade===i)+'"')).join('')+'</div>';return;
 }
 root.innerHTML=back+title('h1','Kelas Buddy')+'<div class="hub mini">'+activities.map(([n,d,ic,c],i)=>hubBtn('arcade',n,d+(saved['arc'+i]?' · ★':''),ic,c,i)).join('')+'</div><div class="sect-title"><div><span class="eyebrow">Bahasa Inggris · Semua jenjang</span><h2>8 dunia untuk dijelajahi</h2></div>'+btn('welcome','♫ Dengar sapaan','audio')+'</div>'+feedback('')+'<div class="worlds">'+worlds.map(w=>{
  const n=modesFor(w).filter(m=>done(w.id,m.id)).length,total=modesFor(w).length;
  return '<button type="button" class="world" data-act="world" data-id="'+w.id+'" style="--bg:'+w.bg+';--edge:'+w.edge+'"><div class="world-art">'+icons[w.cover]+'</div><div class="world-copy"><strong>'+esc(w.title)+'</strong><small>'+esc(w.desc)+' · '+w.words.length+' kata</small><div class="tinyprogress"><span class="track" aria-hidden="true"><i style="width:'+n/total*100+'%"></i></span><span>★ '+n+'/'+total+'</span></div></div></button>';
 }).join('')+'</div>';
}
function renderWorld(){
 setTint(world);const w=world;
 root.innerHTML='<div class="crumb">'+btn('map','← Semua dunia','back')+'</div><section class="chapter"><div><span class="eyebrow">English / '+esc(w.desc)+'</span>'+title('h1',esc(w.title))+'<p>'+w.words.length+' kata baru · Main dengan caramu sendiri.</p></div>'+icons[w.cover]+'</section>'+labLink(w)+'<div class="sect-title"><h2>Mau bermain apa?</h2><p>Mulai dengan buka playbook atau pilih permainan.</p></div><div class="modes">'+modesFor(w).map(m=>'<button type="button" class="mode" data-act="start" data-id="'+m.id+'"><span class="mode-icon" aria-hidden="true">'+m.icon+'</span><span><strong>'+m.title+'</strong><small>'+m.desc+'</small>'+(done(w.id,m.id)?'<span class="earned">★ Sudah dimainkan</span>':'')+'</span></button>').join('')+'</div>';
}
function renderParent(){
 resetActivity();game=null;view='parent';setTint(null);
 root.innerHTML='<div class="crumb">'+btn('map','← Kembali','back')+'</div><section class="playpanel parent-panel">'+title('h1','Temani petualangan mereka')+
 '<p>Pilih TK atau kelas 1–6 SD sesuai kebutuhan anak. Permainan Inggris lama tersedia untuk semua jenjang. Untuk anak yang belum bisa membaca, dampingi saat memilih gambar dan mendengar kata. Balita, terutama di bawah 2 tahun, sebaiknya belajar lewat interaksi langsung bersama orang dewasa.</p><div class="tally"><div><b>'+stars()+' / '+maxStars+'</b>Bintang kegiatan</div><div><b>'+worlds.filter(w=>modes.some(m=>done(w.id,m.id))).length+' / '+worlds.length+'</b>Dunia dimainkan</div></div>'+
 classReport()+labReport()+'<h2>Privasi & suara</h2><ul><li>Tidak ada akun, iklan, atau pelacak di Kids. Progres kegiatan disimpan di browser ini saja.</li><li>Suara dibacakan oleh browser, atau MP3 bawaan kalau suara yang enak tidak ada. Untuk suara online, browser mengirim teks soalnya ke penyedia suara seperti Google atau Microsoft, bukan data anak. Tidak ada rekaman suara anak yang disimpan aplikasi.</li><li>Uji bicara otomatis bersifat opsional dan hanya berjalan jika browser mendukung pengenalan suara lokal di perangkat. Orang dewasa harus mengaktifkannya terlebih dahulu. Bila tidak tersedia, dampingi anak dan konfirmasi latihan secara manual.</li><li>Hasil uji bicara adalah kecocokan kata yang dikenali, bukan penilaian aksen atau diagnosis kemampuan berbahasa.</li></ul><p>Gunakan sesi pendek, ulangi kata dengan benda asli, dan berhenti saat anak ingin beristirahat.</p>'+
 btn('reset','Hapus progres Kids','secondary')+'<p id="status" class="subtitle" role="status"></p></section>';
}
function start(mode){
 if(!world||!modesFor(world).some(m=>m.id===mode))return;
 resetActivity();view='game';
 const pool=mode==='trace'?world.words.filter(w=>TRACE[w.icon]):world.words;
 const words=mode==='sticker'?stickerWords(world):takeWords(world,mode,mode==='memory'?3:mode==='trace'?4:6,pool);
 game={mode,words,i:0,ready:false,choices:[],bad:[],heard:false,audioFallback:false,turns:0,open:[],matched:[],lock:false,mem:[],voiceResult:'',fresh:false};
 if(mode==='memory'){const pairs=words;game.mem=mix(pairs.flatMap((w,pair)=>[{w,pair,type:'image'},{w,pair,type:'word'}]));}
 else if(mode==='sticker')prepareSticker();
 else if(mode==='trace')prepareTrace();
 else prepare();
 renderGame();focusTitle();
}
function prepare(){
 if(!game||game.i>=game.words.length)return;
 stopVoice();stopAudio();notice='';game.ready=false;game.bad=[];game.heard=false;game.audioFallback=false;game.voiceResult='';
 const w=game.words[game.i];game.choices=mix([w,...distractors(game,w)]);
}
const current=()=>game.words[game.i];
const actualMode=()=>game.mode==='challenge'?(game.i%2===0?'listen':'match'):game.mode;
function say(text,lang='en-US',onFail=()=>{}){
 stopAudio();const id=ttsOp;
 let fallen=false;
 const fallback=()=>{
  if(id!==ttsOp||fallen)return;fallen=true;clearTimeout(audioWatch);
  if(player){player.pause();player=null}
  if(!tts){onFail();return}
  try{
   const u=new window.SpeechSynthesisUtterance(text);utterance=u;u.lang=lang;u.rate=.8;u.volume=1;
   const synth=window.speechSynthesis,voices=synth.getVoices().filter(v=>/^en[-_]/i.test(v.lang));
   const v=voices.find(v=>v.localService&&v.lang===lang)||voices.find(v=>v.localService)||voices[0];if(v)u.voice=v;
   u.onstart=()=>{if(id===ttsOp)clearTimeout(audioWatch)};
   u.onend=()=>{if(id===ttsOp){clearTimeout(audioWatch);utterance=null}};
   u.onerror=()=>{if(id===ttsOp){clearTimeout(audioWatch);onFail()}};
   audioWatch=setTimeout(()=>{if(id===ttsOp){synth.cancel();onFail()}},4000);
   synth.resume();synth.speak(u);
  }catch(_){onFail()}
 };
 const clip=()=>{
 if(typeof window.Audio!=='function'){fallback();return false}
 try{
  const slug=text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const a=new window.Audio('audio/kids/'+slug+'.mp3?v=1.9.1');player=a;a.preload='auto';a.volume=1;a.muted=false;
  a.onplaying=()=>{if(id===ttsOp)clearTimeout(audioWatch)};
  a.onended=()=>{if(id===ttsOp){clearTimeout(audioWatch);player=null}};
  a.onerror=fallback;
  audioWatch=setTimeout(fallback,5000);
  const pending=a.play();if(pending&&pending.catch)pending.catch(fallback);
  return true;
 }catch(_){fallback();return false}
 };
 /* Suara alami perangkat lebih enak daripada klip lama; klip tetap jadi cadangan, termasuk saat luring dan di APK. */
 if(window.BICARA&&BICARA.bagus(lang))return BICARA.ucap(text,lang,{r:.85,gagal:()=>{if(id===ttsOp)clip()}});
 return clip();
}
function audioTarget(){
 if(!game)return;const g=game,w=current(),mode=actualMode();if(mode==='speak')stopVoice();
 if(mode==='listen'){g.heard=true;g.audioFallback=false;const choices=root.querySelectorAll('.choice');if(!g.ready)choices.forEach((b,j)=>{b.disabled=g.bad.includes(j)});const prompt=document.getElementById('listen-tip');if(prompt)prompt.textContent='Pilih gambar yang sesuai dengan suara.';}
 say(mode==='learn'&&w.example?w.en+' — '+w.example:w.en,'en-US',()=>{
  if(game!==g)return;
  if(mode==='listen'){g.audioFallback=true;const prompt=document.getElementById('listen-tip');if(prompt)prompt.textContent='Audio tidak tersedia. Cari: '+w.en+' ('+w.id+').';}
  else status('Suara belum tersedia. Minta orang dewasa membacakan kata ini.');
 });
}
function renderGame(){
 const g=game;if(!g)return;setTint(world);
 const m=modes.find(x=>x.id===g.mode),memory=g.mode==='memory',w=memory?null:current();
 const count=memory?g.matched.length/2:g.i,total=memory?3:g.words.length;
 const sticker=g.mode==='sticker',trace=g.mode==='trace';
 const limit=sticker?g.words.length/3:total;
 const progress=sticker?g.i/3+Number(g.ready):memory?count:g.i+(trace&&g.ready?1:0);
 let body='';
 if(sticker){body=stickerBody(g)}else if(trace){body=traceBody(g)}else if(memory){
  body=title('h2','Temukan pasangannya!')+subtitle('Buka dua kartu. Pasangkan gambar dan kata yang sama. Kartu kata bisa berbunyi saat dibuka.')+
  '<div class="memory">'+g.mem.map((c,i)=>{
   const open=g.open.includes(i)||g.matched.includes(i),matched=g.matched.includes(i);
   return '<button type="button" class="mem'+(open?' open':'')+(matched?' matched':'')+'" data-act="flip" data-i="'+i+'" aria-label="'+(open?(c.type==='image'?'Gambar '+esc(c.w.id):'Kata '+esc(c.w.en)):'Buka kartu '+(i+1))+'" '+(g.lock||matched||g.open.includes(i)?'disabled':'')+'>'+(!open?'?':c.type==='image'?icons[c.w.icon]:'<small lang="en">'+esc(c.w.en)+'</small>')+'</button>';
  }).join('')+'</div>'+feedback(notice||('Pasangan ditemukan: '+count+' / 3'))+
  (count===3?'<div class="controls">'+btn('finish','Lihat hasil ★')+'</div>':'');
 }else if(actualMode()==='learn'){
  body='<span class="eyebrow">Buka halaman '+(g.i+1)+'</span>'+title('h2','Kenalan dengan kata ini')+picture(w)+'<div class="word" lang="en">'+esc(w.en)+'</div><p class="translation">'+esc(w.id)+'</p>'+
   (w.example?'<div style="display:flex;align-items:center;justify-content:center;gap:10px"><div style="width:70px">'+icons[w.exampleIcon]+'</div><p><b lang="en">'+esc(w.example)+'</b><br>'+esc(w.exampleID)+'</p></div>':'')+
   '<div class="controls">'+btn('hear','♫ Dengar','audio')+btn('next',g.i===total-1?'Selesai ★':'Halaman berikutnya →')+'</div>'+feedback(notice);
 }else if(actualMode()==='listen'){
  body=title('h2','Gambar mana yang benar?')+'<p id="listen-tip" class="subtitle">'+(g.audioFallback?'Audio tidak tersedia. Cari: '+esc(w.en)+' ('+esc(w.id)+').':g.heard?'Pilih gambar yang sesuai dengan suara.':'Ketuk tombol suara terlebih dahulu.')+'</p>'+
   '<div class="controls">'+btn('hear','♫ '+(g.heard?'Dengar lagi':'Dengarkan kata'),'audio')+'</div><div class="choices">'+g.choices.map((x,j)=>'<button type="button" data-act="choose" data-i="'+j+'" class="choice'+(g.ready&&x===w?' good':g.bad.includes(j)?' wrong':'')+'" aria-label="Gambar '+esc(x.id)+'" '+(!g.heard||g.ready||g.bad.includes(j)?'disabled':'')+'>'+icons[x.icon]+'</button>').join('')+'</div>'+feedback(notice)+(g.ready?'<div class="controls">'+btn('next','Lanjut →')+'</div>':'');
 }else if(actualMode()==='match'){
  body=title('h2',world.id==='numbers'?'Ada berapa jumlahnya?':'Apa bahasa Inggrisnya?')+subtitle('Pilih kata yang cocok. Ketuk ♫ untuk mendengar pilihan.')+picture(w)+
   '<div class="choices">'+g.choices.map((x,j)=>'<div class="choice-group"><button type="button" class="choice'+(g.ready&&x===w?' good':g.bad.includes(j)?' wrong':'')+'" data-act="choose" data-i="'+j+'" lang="en" '+(g.ready||g.bad.includes(j)?'disabled':'')+'>'+esc(x.en)+'</button>'+btn('preview','♫ Dengar','preview','data-i="'+j+'" aria-label="Dengar '+esc(x.en)+'"')+'</div>').join('')+'</div>'+feedback(notice)+(g.ready?'<div class="controls">'+btn('next','Lanjut →')+'</div>':'');
 }else if(actualMode()==='speak'){
  body=title('h2','Ucapkan bersama Buddy')+picture(w)+'<div class="word" lang="en">'+esc(w.en)+'</div><p class="translation">'+esc(w.id)+'</p>'+
   '<div class="controls">'+btn('hear','♫ Contoh suara','audio')+(g.ready?btn('next','Lanjut →'):btn('mic','◉ Ucapkan','primary',adultVoice?'':'aria-label="Ucapkan, perlu izin orang tua"'))+'</div>'+feedback(notice)+
   '<details class="notice" '+(!g.ready?'open':'')+'><summary>Untuk pendamping: tes suara & pilihan manual</summary><p>Uji otomatis hanya memakai pengenalan suara di perangkat jika tersedia. Tidak ada rekaman yang disimpan. Hasil menunjukkan apakah kata dikenali, bukan kualitas aksen.</p>'+
   (!g.ready?'<div class="controls" style="justify-content:flex-start">'+btn('adult',adultVoice?'Pendamping: cek/pasang paket lokal':'Saya pendamping, izinkan uji lokal','secondary')+btn('adult-check','Saya pendamping, anak sudah berlatih','secondary')+'</div>':'<p>Latihan dicatat sebagai '+(g.voiceResult==='local'?'kata dikenali secara lokal.':'latihan bersama pendamping.')+'</p>')+'</details>';
 }
 root.innerHTML='<section class="game"><div class="gamebar">'+btn('back-world','← Dunia','back')+'<div class="track" role="progressbar" aria-label="Progres kegiatan" aria-valuemin="0" aria-valuemax="'+limit+'" aria-valuenow="'+progress+'"><i style="width:'+progress/limit*100+'%"></i></div><b>'+(sticker?progress:memory?count:Math.min(g.i+1,total))+' / '+limit+'</b></div><div class="playpanel"><span class="eyebrow">'+esc(world.title)+' · '+m.title+'</span>'+body+'</div></section>';
 if(trace)traceVisual();
}
function choose(i){
 const g=game;if(!g||g.ready||i<0||i>=g.choices.length||g.bad.includes(i))return;
 if(actualMode()==='listen'&&!g.heard)return;
 if(g.choices[i]===current()){
  g.ready=true;notice='Hebat! '+current().en+' — '+current().id+'.';
  say(current().en);renderGame();const next=root.querySelector('[data-act="next"]');if(next)next.focus();
 }else{
  g.bad.push(i);notice=choiceHint(g.choices[i],current());renderGame();
  const next=root.querySelector('.choice:not(:disabled)');if(next)next.focus();
 }
}
function next(){
 const g=game;if(!g)return;if(g.mode!=='learn'&&!g.ready)return;
 if(g.i+1>=g.words.length){finish();return}
 g.i++;if(g.mode==='trace')prepareTrace();else prepare();renderGame();focusTitle();
}
function flip(i){
 const g=game;if(!g||g.mode!=='memory'||g.lock||g.matched.includes(i)||g.open.includes(i)||!g.mem[i])return;
 g.open.push(i);const c=g.mem[i];if(c.type==='word')say(c.w.en);notice='';if(g.open.length===1){renderGame();const next=root.querySelector('.mem:not(:disabled)');if(next)next.focus();return}
 const [a,b]=g.open;
 if(g.mem[a].pair===g.mem[b].pair){g.matched.push(a,b);g.open=[];g.turns++;notice='Cocok! Kamu menemukan satu pasangan.';renderGame();const next=root.querySelector('.mem:not(:disabled),[data-act="finish"]');if(next)next.focus();return}
 g.lock=true;notice='Belum sama. Ingat posisi kartunya!';renderGame();const e=epoch;
 setTimeout(()=>{if(e!==epoch||game!==g)return;g.open=[];g.lock=false;g.turns++;notice='Coba pasangan lainnya.';renderGame();const next=root.querySelector('.mem:not(:disabled)');if(next)next.focus()},1200);
}
function finish(){
 const g=game;if(!g)return;
 if(g.mode==='sticker'){if(g.i+g.placed.length!==g.words.length||!g.ready)return}
 else if(g.mode==='memory'){if(g.matched.length!==6)return}
 else if(g.i!==g.words.length-1||g.mode!=='learn'&&!g.ready)return;
 stopVoice();stopAudio();view='finish';const k=world.id+'|'+g.mode;g.fresh=!done(world.id,g.mode);saved[k]=true;save();
 root.innerHTML='<section class="game"><div class="crumb">'+btn('back-world','← Dunia','back')+'</div><div class="playpanel"><span class="eyebrow">Petualangan selesai</span><div class="finish-art" aria-hidden="true"><span>★</span> ★ <span>★</span></div>'+title('h2','Well done, explorer!')+subtitle(g.fresh?'Kamu mendapat satu bintang baru.':'Kamu sudah punya bintang ini. Mengulang latihan membuatmu makin jago.')+'<p class="translation">Koleksi bintang: '+stars()+' / '+maxStars+'</p><div class="controls">'+btn('again','Main lagi','secondary')+btn('back-world','Pilih permainan →')+'</div>'+btn('map','Jelajahi dunia lain','skip')+'</div></section>';
 focusTitle();
}
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function accepted(w,s){
 const t=norm(s),target=norm(w.en);if(t===target)return true;
 const alt={a:['ay','eh'],b:['bee','be'],c:['see','sea'],d:['dee'],e:['ee'],f:['eff'],g:['gee','je'],h:['aitch','age'],i:['eye','aye'],j:['jay'],k:['kay'],l:['ell','el'],m:['em'],n:['en'],o:['oh'],p:['pee','pea'],q:['cue','queue'],r:['ar','are'],one:['1'],two:['2','to','too'],three:['3'],four:['4','for'],five:['5'],six:['6'],seven:['7'],eight:['8','ate'],nine:['9'],ten:['10'],eleven:['11'],twelve:['12'],thirteen:['13'],fourteen:['14'],fifteen:['15'],sixteen:['16'],seventeen:['17'],eighteen:['18'],goodbye:['good bye'],bike:['bicycle'],plane:['airplane','aeroplane']};
 return (alt[target]||[]).includes(t);
}
async function checkLocal(install=false){
 const g=game,op=++voiceOp,e=epoch,valid=()=>e===epoch&&op===voiceOp&&game===g&&view==='game';
 if(!Recognition||typeof Recognition.available!=='function'){status('Uji suara lokal tidak tersedia di browser ini. Gunakan pilihan pendamping di bawah.');return false}
 let test;
 try{
  test=new Recognition();
  if(!('processLocally' in test)){status('Browser ini tidak mendukung uji suara lokal. Gunakan pilihan pendamping.');return false}
  const options={langs:['en-US'],processLocally:true};
  status(install?'Memasang paket bahasa lokal…':'Memeriksa pengenalan suara lokal…');
  let available=await Recognition.available(options);if(!valid())return false;
  if(available==='downloadable'&&install&&typeof Recognition.install==='function'){
   const ok=await Recognition.install(options);if(!valid())return false;
   available=ok?await Recognition.available(options):'unavailable';if(!valid())return false;
  }
  if(available==='available')return true;
  status(available==='downloadable'?'Paket bahasa lokal belum terpasang. Pendamping dapat memasangnya dengan tombol izin.':'Uji suara lokal belum siap. Gunakan pilihan pendamping atau coba kembali.');
 }catch(_){if(valid())status('Uji suara lokal tidak dapat dimulai. Gunakan pilihan pendamping.')}
 return false;
}
async function grant(){
 if(!game||actualMode()!=='speak'||game.ready)return;
 if(!window.confirm('Aktifkan uji pengenalan kata secara lokal? Browser mungkin mengunduh paket bahasa Inggris. Suara anak tidak dikirim ke layanan pengenalan suara oleh aplikasi ini.'))return;
 stopVoice();const g=game,e=epoch;adultVoice=true;
 const ok=await checkLocal(true);if(epoch!==e||game!==g)return;
 if(ok)status('Uji lokal siap. Ketuk Ucapkan dan izinkan mikrofon jika diminta.');
}
async function mic(){
 const g=game;if(!g||g.ready||actualMode()!=='speak')return;
 if(!adultVoice){status('Minta pendamping menekan tombol izin di bawah terlebih dahulu.');return}
 stopVoice();stopAudio();const e=epoch;
 if(!await checkLocal())return;if(epoch!==e||game!==g||g.ready)return;
 const op=++voiceOp;const valid=()=>epoch===e&&op===voiceOp&&game===g&&view==='game'&&!g.ready;
 try{
  const r=new Recognition();if(!('processLocally' in r))throw Error('No local recognition');
  r.processLocally=true;r.lang='en-US';r.continuous=false;r.interimResults=false;r.maxAlternatives=3;rec=r;
  status('Mendengarkan… ucapkan kata di atas.');
  r.onresult=ev=>{
   if(!valid())return;const results=Array.from(ev.results||[]).flatMap(x=>Array.from(x||[]));
   const ok=results.some(x=>accepted(current(),x.transcript));
   if(ok){stopVoice();g.ready=true;g.voiceResult='local';notice='Bagus! Kata kamu berhasil dikenali.';renderGame();const n=root.querySelector('[data-act="next"]');if(n)n.focus()}
   else status('Belum dikenali. Coba pelan-pelan, atau berlatih dengan pendamping.');
  };
  r.onerror=()=>{if(valid())status('Suara belum dapat dikenali. Periksa izin mikrofon atau gunakan pendamping.')};
  r.onend=()=>{if(rec===r){rec=null;clearTimeout(speechTimer);if(valid()){const s=document.getElementById('status');if(s&&s.textContent==='Mendengarkan… ucapkan kata di atas.')status('Belum ada kata yang dikenali. Ketuk Ucapkan untuk mencoba lagi.')}}};
  r.start();speechTimer=setTimeout(()=>{if(valid()){stopVoice();status('Waktunya habis. Boleh mencoba lagi kapan saja.')}},10000);
 }catch(_){stopVoice();status('Mikrofon atau pengenalan lokal tidak siap. Gunakan pilihan pendamping.')}
}
function adultCheck(){
 if(!game||actualMode()!=='speak'||game.ready)return;
 if(!window.confirm('Pendamping: apakah anak sudah mencoba mengucapkan kata ini?'))return;
 stopVoice();game.ready=true;game.voiceResult='manual';notice='Bagus sudah mencoba! Terus berlatih bersama pendamping.';renderGame();const n=root.querySelector('[data-act="next"]');if(n)n.focus();
}
root.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
 const a=b.dataset.act,i=Number(b.dataset.i);
 if(suppressClick&&a==='sticker-pick'&&e.detail!==0){suppressClick=false;return}
 if(a==='portal')return homeRoute('home');
 if(a==='buddy'||a==='regular')return homeRoute(a);
 if(a==='subject'){subjectId=i;return homeRoute('grades')}
 if(a==='arcade')return playNew(i);
 if(['do','echo','more','check','arc-clear'].includes(a))return arcAction(a,i);
 if(a.startsWith('school-'))return classAction(a,i,b);
 if(a.startsWith('lab-'))return labAction(a,i,b.dataset.id);
 if(a==='map')goMap();
 else if(a==='world')goWorld(worlds.find(w=>w.id===b.dataset.id));
 else if(a==='back-world')goWorld(world);
 else if(a==='start')start(b.dataset.id);
 else if(a==='again'&&game)start(game.mode);
 else if(a==='welcome')say('Hello, little explorer!','en-US',()=>status('Audio belum tersedia di browser ini.'));
 else if(a==='hear')audioTarget();
 else if(a==='preview'&&game&&game.choices[i])say(game.choices[i].en,'en-US',()=>status('Audio belum tersedia.'));
 else if(a==='choose')choose(i);
 else if(a==='sticker-pick')pickSticker(i);
 else if(a==='sticker-drop')dropSticker(i);
 else if(a==='sticker-hear'&&game&&game.slots[i])say(game.slots[i].en);
 else if(a==='sticker-next')nextSticker();
 else if(a==='trace-reset')resetTrace();
 else if(a==='trace-step')stepTrace();
 else if(a==='next')next();
 else if(a==='flip')flip(i);
 else if(a==='finish')finish();
 else if(a==='adult')grant();
 else if(a==='mic')mic();
 else if(a==='adult-check')adultCheck();
 else if(a==='reset'&&view==='parent'&&window.confirm('Hapus semua bintang dan rapor Kids di browser ini? Progres English tidak ikut terhapus.')){saved={};rotation={};grade=0;saveRotation();save();renderParent();focusTitle()}
});
parentBtn.addEventListener('click',()=>{renderParent();focusTitle()});
window.addEventListener('pagehide',()=>{stopVoice();stopAudio()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopVoice();stopAudio()}});

// Original hands-on playbook games. No artwork or text imported from workbooks.
const TRACE={
 letterM:'M34 116 V24 L80 84 L126 24 V116',
 letterN:'M43 116 V24 L117 116 V24',
 letterO:'M80 24 C22 24 22 116 80 116 C138 116 138 24 80 24',
 letterP:'M43 116 V24 H87 Q124 24 124 49 Q124 74 87 74 H43',
 letterQ:'M80 24 C22 24 22 116 80 116 C138 116 138 24 80 24 M91 91 L127 124',
 letterR:'M43 116 V24 H87 Q124 24 124 49 Q124 74 87 74 H43 M80 74 L125 116',
 n13:'M18 42 L39 24 V116 M74 31 Q109 13 133 36 Q151 56 114 69 Q149 76 138 103 Q121 126 74 112',
 n14:'M18 42 L39 24 V116 M120 24 L70 88 H142 M120 24 V116',
 n15:'M18 42 L39 24 V116 M139 24 H78 L74 69 Q106 54 128 69 Q151 89 131 111 Q105 130 75 109',
 n16:'M18 42 L39 24 V116 M136 30 Q111 9 87 42 Q69 69 79 97 Q91 126 120 115 Q149 105 142 79 Q136 56 109 60 Q87 63 79 84',
 n17:'M18 42 L39 24 V116 M73 24 H143 L94 116',
 n18:'M18 42 L39 24 V116 M108 70 C60 70 60 24 108 24 C156 24 156 70 108 70 C60 70 60 116 108 116 C156 116 156 70 108 70',
 heart:'M80 116 C-3 65 34 17 80 45 C126 17 163 65 80 116 Z',
 rectangle:'M21 37 H139 V103 H21 Z',
 oval:'M80 33 A54 36 0 1 1 79.9 33',
 diamond:'M80 15 L134 70 L80 125 L26 70 Z',
 letterG:'M121 37 Q103 20 79 24 Q38 24 38 70 Q38 116 79 116 Q111 116 121 92 V72 H86',
 letterH:'M43 24 V116 M117 24 V116 M43 70 H117',
 letterI:'M48 24 H112 M80 24 V116 M48 116 H112',
 letterJ:'M112 24 V86 Q112 116 80 116 Q48 116 48 90',
 letterK:'M43 24 V116 M117 24 L43 74 L117 116',
 letterL:'M43 24 V116 H117',
 n7:'M40 24 H120 L64 116',
 n8:'M80 70 C25 70 25 24 80 24 C135 24 135 70 80 70 C25 70 25 116 80 116 C135 116 135 70 80 70',
 n9:'M115 58 Q115 24 80 24 Q45 24 45 58 Q45 88 80 88 Q115 88 115 58 V87 Q115 116 68 116',
 n10:'M26 42 L45 24 V116 M105 24 C70 24 70 116 105 116 C140 116 140 24 105 24',
 n11:'M22 42 L43 24 V116 M86 42 L107 24 V116',
 n12:'M18 42 L39 24 V116 M73 43 Q74 24 108 24 Q140 24 140 49 Q140 66 115 85 L74 116 H141',
 circle:'M80 23 A47 47 0 1 1 79.9 23',
 square:'M36 24 H124 V112 H36 Z',
 triangle:'M80 20 L132 110 H28 Z',
 star:'M80 14 L96 49 L135 54 L106 80 L114 119 L80 99 L46 119 L54 80 L25 54 L64 49 Z',
 letterA:'M30 116 L80 24 L130 116 M52 78 H108',
 letterB:'M44 116 V24 H82 Q118 24 118 48 Q118 68 82 68 H44 M82 68 Q126 68 126 92 Q126 116 82 116 H44',
 letterC:'M121 37 Q103 20 79 24 Q38 24 38 70 Q38 116 79 116 Q105 116 121 99',
 letterD:'M43 24 V116 H72 Q125 116 125 70 Q125 24 72 24 H43',
 letterE:'M121 24 H43 V116 H121 M43 70 H105',
 letterF:'M121 24 H43 V116 M43 70 H105',
 n1:'M57 46 L80 24 V116',
 n2:'M42 43 Q44 23 80 23 Q116 23 116 49 Q116 66 88 84 L43 116 H121',
 n3:'M45 31 Q82 13 111 36 Q129 56 91 69 Q126 76 115 103 Q98 126 45 112',
 n4:'M102 24 L36 88 H126 M102 24 V116',
 n5:'M115 24 H48 L43 69 Q76 54 103 69 Q131 89 107 111 Q80 130 44 109',
 n6:'M111 30 Q82 9 54 42 Q35 69 45 97 Q58 126 91 115 Q123 105 117 79 Q110 56 80 60 Q56 63 45 84'
};
function silhouette(w,index){
 let svg=icons[w.icon].replace(/<ellipse cx="80" cy="123" rx="55" ry="8"[^>]*\/>/,'');
 if(w.icon.startsWith('letter'))return '<svg viewBox="0 0 160 140" aria-hidden="true"><text x="80" y="103" text-anchor="middle" font-size="91" font-weight="800" fill="#e5dfce" stroke="#748779" stroke-width="1.6" stroke-dasharray="4 3">'+esc(w.en)+'</text></svg>';
 const id='sil-'+index;
 const body=svg.replace(/^<svg[^>]*>|<\/svg>$/g,'');
 // Alpha mask of the original vector art; an outer contour, not its internal colors.
 return '<svg viewBox="0 0 160 140" aria-hidden="true"><defs><filter id="'+id+'" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.4" result="edge"/><feFlood flood-color="#83968a" result="line"/><feComposite in="line" in2="edge" operator="in" result="outer"/><feFlood flood-color="#e8e4d8" result="tone"/><feComposite in="tone" in2="SourceAlpha" operator="in" result="inner"/><feMerge><feMergeNode in="outer"/><feMergeNode in="inner"/></feMerge></filter></defs><g filter="url(#'+id+')">'+body+'</g></svg>';
}
// Six stages of three distinct stickers. Rotate which words receive visual support.
function stickerWords(w){
 const words=takeWords(w,'sticker',18),key=w.id+'|sticker-assisted';
 const previous=new Set(Array.isArray(rotation[key])?rotation[key]:[]);
 const ordered=mix(words).sort((a,b)=>Number(previous.has(a.en))-Number(previous.has(b.en)));
 const assisted=ordered.slice(0,6),independent=mix(ordered.slice(6));
 rotation[key]=assisted.map(x=>x.en);saveRotation();
 return [...mix(assisted),...independent];
}
function prepareSticker(){
 const g=game;g.slots=g.words.slice(g.i,g.i+3);g.tray=mix(g.slots.map((_,i)=>i));g.placed=[];g.selected=-1;g.ready=false;notice='';g.hints=g.i<6?g.slots.map((_,i)=>i):[];
}
function stickerBody(g){
 return title('h2','Isi papan stiker!')+subtitle(g.i<6?'Seret gambar ke siluet yang cocok. Baca atau dengarkan kata Inggrisnya.':'Sekarang tanpa siluet! Baca atau dengarkan kata, lalu tempel gambar yang tepat.')+
 '<p class="sticker-level">Stage '+(g.i/3+1)+' / 6 · '+(g.i<6?'Dengan bantuan':'Mandiri')+'</p>'+
 '<div class="sticker-board">'+g.slots.map((w,i)=>{
  const filled=g.placed.includes(i),hint=g.hints.includes(i);
  return '<div class="sticker-slot'+(filled?' filled':hint?' hinted':' blank')+'"><button type="button" class="drop-target" data-act="sticker-drop" data-i="'+i+'" aria-label="'+(filled?'Sudah terpasang: ':'Tempel pada ')+esc(w.en)+'" '+(filled?'disabled':'')+'><span class="slot-art">'+(filled?icons[w.icon]:hint?silhouette(w,i):'')+'</span><span class="slot-label" lang="en">'+esc(w.en)+'</span>'+(filled?'<span class="slot-check" aria-label="Benar">✓</span>':'')+'</button>'+btn('sticker-hear','♫ Dengar','preview','data-i="'+i+'" aria-label="Dengar '+esc(w.en)+'"')+'</div>';
 }).join('')+'</div><div class="sticker-tray"><div class="tray-title"><b>Stiker kamu</b><span>'+g.placed.length+' / '+g.slots.length+' terpasang</span></div><div class="sticker-pieces">'+g.tray.map(i=>{
  const w=g.slots[i],used=g.placed.includes(i);
  return '<button type="button" class="sticker-piece'+(g.selected===i?' selected':'')+(used?' used':'')+'" data-act="sticker-pick" data-i="'+i+'" aria-label="Stiker '+esc(w.id)+'" aria-pressed="'+(g.selected===i)+'" '+(used?'disabled':'')+'>'+ (used?'<span aria-hidden="true">✓</span>':icons[w.icon])+'</button>';
 }).join('')+'</div></div>'+feedback(notice||'Pilih satu stiker dari baki di bawah.')+(g.ready?'<div class="controls">'+btn('sticker-next',g.i+g.placed.length===g.words.length?'Selesai ★':'Stage berikutnya →')+'</div>':'');
}
function pickSticker(i){
 const g=game;if(!g||g.mode!=='sticker'||g.ready||!g.slots[i]||g.placed.includes(i))return;
 g.selected=g.selected===i?-1:i;notice=g.selected<0?'Pilih stiker lagi.':'Sekarang ketuk atau seret ke tempat yang cocok.';renderGame();
 if(g.selected>=0){const target=root.querySelector('[data-act="sticker-pick"][data-i="'+i+'"]');if(target)target.focus()}
}
function dropSticker(i,piece){
 const g=game;if(!g||g.mode!=='sticker'||g.ready||!g.slots[i]||g.placed.includes(i))return false;
 const chosen=piece===undefined?g.selected:piece;
 if(chosen<0||!g.slots[chosen]||g.placed.includes(chosen)){status('Ambil satu stiker dari baki dahulu.');return false}
 if(chosen!==i){g.selected=chosen;notice=choiceHint(g.slots[chosen],g.slots[i]);renderGame();return false}
 g.placed.push(i);g.selected=-1;g.ready=g.placed.length===g.slots.length;
 notice=g.ready?'Hebat! Papan stikermu lengkap!':'Great! '+g.slots[i].en+' sudah menemukan tempatnya.';
 say(g.slots[i].en);renderGame();
 const focus=root.querySelector(g.ready?'[data-act="sticker-next"]':'.sticker-piece:not(:disabled)');if(focus)focus.focus({preventScroll:true});return true;
}
function nextSticker(){
 const g=game;if(!g||g.mode!=='sticker'||!g.ready)return;
 if(g.i+g.placed.length===g.words.length){finish();return}
 g.i+=g.slots.length;stopAudio();prepareSticker();renderGame();focusTitle();
}
function prepareTrace(){
 stopAudio();notice='';game.ready=false;game.traceStroke=0;game.tracePos=0;game.traceParts=TRACE[current().icon].match(/M[^M]+/g);
}
function traceBody(g){
 const w=current(),parts=g.traceParts;
 return title('h2','Ikuti jalan ajaib!')+subtitle('Mulai dari titik kuning. Ikuti garis putus-putus perlahan sampai ujung.')+
 '<div class="trace-sheet"><svg id="trace-svg" viewBox="0 0 160 140" aria-label="Jalur latihan '+esc(w.en)+'">'+parts.map((p,i)=>'<path d="'+p+'" fill="none" stroke="#b7b9ac" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 5"/><path id="trace-guide-'+i+'" d="'+p+'" fill="none" stroke="none"/><path id="trace-ink-'+i+'" d="'+p+'" fill="none" stroke="#3c9b76" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="'+(i<g.traceStroke?0:i===g.traceStroke?1-g.tracePos:1)+'"/>').join('')+
 '<circle id="trace-dot" r="5" fill="#e8ad3d" stroke="#fff" stroke-width="2"/></svg></div><div class="word" lang="en">'+esc(w.en)+'</div><div class="controls">'+btn('hear','♫ Dengar','audio')+btn('trace-reset','Ulang garis','secondary')+(g.ready?btn('next',g.i===g.words.length-1?'Selesai ★':'Berikutnya →'):btn('trace-step','Bantu ikuti garis','secondary'))+'</div>'+feedback(notice||'Sentuh titik kuning untuk mulai.');
}
function traceVisual(){
 const g=game;if(!g||g.mode!=='trace')return;
 const dot=document.getElementById('trace-dot');if(!dot||typeof dot.setAttribute!=='function')return;
 g.traceParts.forEach((_,i)=>{const ink=document.getElementById('trace-ink-'+i);if(ink)ink.setAttribute('stroke-dashoffset',i<g.traceStroke?0:i===g.traceStroke?1-g.tracePos:1)});
 if(g.ready){dot.setAttribute('visibility','hidden');return}
 const p=document.getElementById('trace-guide-'+g.traceStroke);if(p&&p.getTotalLength){const pt=p.getPointAtLength(p.getTotalLength()*g.tracePos);dot.setAttribute('cx',pt.x);dot.setAttribute('cy',pt.y);dot.setAttribute('visibility','visible')}
}
function advanceTrace(pos){
 const g=game;if(!g||g.mode!=='trace'||g.ready)return;
 g.tracePos=Math.min(1,Math.max(g.tracePos,pos));if(g.tracePos>=.995){
  g.traceStroke++;g.tracePos=0;
  if(g.traceStroke===g.traceParts.length){g.ready=true;notice='Fantastic! Garis kamu selesai.';say(current().en);renderGame();const next=root.querySelector('[data-act="next"]');if(next)next.focus({preventScroll:true})}
  else{status('Bagus! Mulai dari titik baru.');traceVisual()}
 }else traceVisual();
}
function stepTrace(){const g=game;if(g&&g.mode==='trace'&&!g.ready)advanceTrace(g.tracePos+.2)}
function resetTrace(){if(game&&game.mode==='trace'){cancelGesture();prepareTrace();renderGame()}}
let gesture=null,suppressClick=false;
function cancelGesture(){
 if(!gesture)return;const old=gesture;gesture=null;
 if(old.ghost)old.ghost.remove();if(old.hover)old.hover.classList.remove('hover');
 if(old.source)old.source.classList.remove('dragging');
 try{if(root.hasPointerCapture(old.id))root.releasePointerCapture(old.id)}catch(_){}
}
function hitSlot(e){const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.closest('.drop-target:not(:disabled)')}
function tracePoint(e,first=false){
 const g=game,svg=document.getElementById('trace-svg'),p=g&&document.getElementById('trace-guide-'+g.traceStroke);
 if(!g||g.ready||!svg||!p||!p.getTotalLength)return;
 const box=svg.getBoundingClientRect(),scale=Math.min(box.width/160,box.height/140);
 if(!scale)return;const x=(e.clientX-box.left-(box.width-160*scale)/2)/scale,y=(e.clientY-box.top-(box.height-140*scale)/2)/scale;
 const len=p.getTotalLength(),dist=f=>{const q=p.getPointAtLength(f*len);return Math.hypot(q.x-x,q.y-y)};
 if(first&&dist(g.tracePos)>15){status('Mulai dari titik kuning, ya.');return false}
 // Only look a short distance ahead. Jumping directly to the finish cannot pass.
 let best=g.tracePos,err=Infinity;
 const max=Math.min(1,g.tracePos+Math.min(.22,24/Math.max(len,1)));
 for(let f=g.tracePos;f<=max+.0001;f+=.008){const d=dist(f);if(d<err){err=d;best=f}}
 const end=dist(max);if(end<err){err=end;best=max}
 if(err<12)advanceTrace(best>=.98&&dist(1)<12?1:best);
 return true;
}
root.addEventListener('pointerdown',e=>{
 suppressClick=false;if(!game||view!=='game'||e.button!==0||e.isPrimary===false)return;
 const piece=e.target.closest('.sticker-piece:not(:disabled)');
 if(game.mode==='sticker'&&piece){gesture={type:'sticker',id:e.pointerId,i:+piece.dataset.i,x:e.clientX,y:e.clientY,source:piece};return}
 if(game.mode==='trace'&&!game.ready&&e.target.closest('#trace-svg')){
  if(!tracePoint(e,true))return;gesture={type:'trace',id:e.pointerId};try{root.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();
 }
});
root.addEventListener('pointermove',e=>{
 const d=gesture;if(!d||d.id!==e.pointerId)return;
 if(d.type==='trace'){e.preventDefault();tracePoint(e);return}
 if(!d.ghost&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>7){
  d.ghost=document.createElement('div');d.ghost.className='sticker-ghost';d.ghost.innerHTML=game.slots[d.i]?icons[game.slots[d.i].icon]:'';
  document.body.appendChild(d.ghost);d.source.classList.add('dragging');try{root.setPointerCapture(e.pointerId)}catch(_){}
 }
 if(!d.ghost)return;e.preventDefault();d.ghost.style.left=e.clientX+'px';d.ghost.style.top=e.clientY+'px';
 const hit=hitSlot(e);if(d.hover!==hit){if(d.hover)d.hover.classList.remove('hover');d.hover=hit;if(hit)hit.classList.add('hover')}
});
root.addEventListener('pointerup',e=>{
 const d=gesture;if(!d||d.id!==e.pointerId)return;
 if(d.type==='sticker'&&d.ghost){const hit=hitSlot(e),i=hit?+hit.dataset.i:-1;suppressClick=true;cancelGesture();if(i>=0)dropSticker(i,d.i);else status('Stiker kembali ke baki. Coba lagi!');return}
 cancelGesture();
});
root.addEventListener('pointercancel',cancelGesture);
root.addEventListener('lostpointercapture',cancelGesture);

// Buddy's expedition. Each chapter uses the same trio from discovery through recall.
const journeys = {
 home:'Bantu Buddy menata rumah sebelum teman-temannya datang.',
 animals:'Buddy mendengar suara dari balik daun. Siapa yang bersembunyi?',
 food:'Buddy menyiapkan piknik. Yuk, isi keranjang bekalnya!',
 colors:'Pelangi Buddy mulai pudar. Temukan warna dan bentuk di sekitarmu.',
 city:'Buddy mau keliling kota. Kendaraan apa yang bisa ia naiki?',
 numbers:'Perahu Buddy sampai di pulau. Hitung harta yang ia temukan!',
 letters:'Huruf-huruf tumbuh di kebun Buddy. Yuk, petik satu per satu!',
 talk:'Buddy bertemu teman baru. Bantu dia bercakap-cakap!'
};
const spelling=w=>(w.example||w.en).toUpperCase().replaceAll(' ','');
const levels=['Kenali gambar','Cari huruf','Susun kata'];
const recordFor=w=>saved['lab|'+w.id]||{};
const labGrade=(w,n)=>recordFor(w)[n]?.score||0;
const totalFor=w=>Array.from({length:6},(_,i)=>labGrade(w,i)).reduce((a,b)=>a+b,0);
const labButton=(act,label,i,cls='secondary',attrs='')=>btn('lab-'+act,label,cls,'data-i="'+i+'" '+attrs);
function labLink(w){
 return '<button class="trip" data-act="lab-open"><span class="tripSun">☀</span><span><small>MISI BUDDY · '+totalFor(w)+'/18 ★</small><strong>Jelajah Kata</strong>Kenalan, coba di lab, lalu main kuis.</span><b>→</b></button>';
}
function labReport(){
 return '<h2>Rapor Jelajah Kata</h2><p>Bintang menunjukkan jawaban benar pada percobaan pertama di kuis terbaik tiap bab. Daftar ulang mengikuti kuis terakhir di tiap bab.</p>'+worlds.map(w=>{
  const records=Object.values(recordFor(w));
  const review=records.flatMap(r=>r.review);
  return '<div class="report"><strong>'+esc(w.title)+'</strong> · '+records.length+'/6 bab · '+totalFor(w)+'/18 ★'+
   (review.length?'<p>Ulangi bersama anak — '+review.map(esc).join(', ')+'</p>':'')+
   btn('lab-open',records.length?'Buka rapor & latihan':'Mulai','back','data-id="'+w.id+'"')+'</div>';
 }).join('');
}
let lab;
function openLab(w){
 resetActivity();world=w;game=null;view='lab';setTint(w);
 lab={level:[0,1,2].includes(saved.labLevel)?saved.labLevel:0};
 labMenu();
}
function labMenu(){
 stopAudio();
 const r=recordFor(world);
 root.innerHTML='<div class="crumb">'+btn('back-world','← '+esc(world.title),'back')+'</div><section class="playpanel journey">'+
 '<span class="eyebrow">'+esc(world.title)+' · '+totalFor(world)+'/18 ★</span>'+title('h2','Jelajah Kata')+
 '<p>'+journeys[world.id]+'</p><div class="levels">'+levels.map((name,i)=>labButton('level',name,i,'level','aria-pressed="'+(lab.level===i)+'"')).join('')+'</div>'+
 '<p class="subtitle">'+['PAUD · Cocokkan gambar yang sama.','TK A · Temukan huruf pertama.','TK B · Susun huruf sesuai contoh.'][lab.level]+'</p>'+
 '<div class="trail">'+Array.from({length:6},(_,i)=>{
  const trio=world.words.slice(i*3,i*3+3);
  return labButton('chapter',icons[trio[0].icon]+'<span>Bab '+(i+1)+'<small>'+trio.map(w=>esc(w.en)).join(' · ')+'</small><b>'+(r[i]?'★'.repeat(labGrade(world,i))+'☆'.repeat(3-labGrade(world,i)):'Main →')+'</b>'+(r[i]?.review.length?'<small>Ulangi '+r[i].review.map(esc).join(', ')+'</small>':'')+'</span>',i,'chapterBtn');
 }).join('')+'</div><p class="subtitle">Tiap bab berisi 3 kata. Kumpulkan bintang dengan menjawab kuis sekali coba.</p></section>';
 focusTitle();
}
function enterLab(n){
 stopAudio();
 lab={level:lab.level,n,words:world.words.slice(n*3,n*3+3),phase:0,i:0,review:[]};
 drawLab();
}
function labSheet(){
 const trio=world.words.slice(lab.n*3,lab.n*3+3);
 const rows=trio.map((w,i)=>'<div>'+icons[w.icon]+'<span>'+esc(trio[(i+1)%3].en)+'</span></div>').join('');
 return '<article class="sheet"><b>ur.learning kids / '+esc(world.title)+' / Bab '+(lab.n+1)+'</b><h1>Teman Buddy</h1><p>Nama _____________________ &nbsp; Tanggal __________</p><h2>1. Tarik garis dari gambar ke kata yang sesuai.</h2>'+rows+'<h2>2. Salin kata, lalu ucapkan bersama pendamping.</h2>'+trio.map(w=>'<p class="copyword">'+esc(w.en)+' ____________________</p>').join('')+'</article>';
}
function newRound(){
 const l=lab,w=l.words[l.i];
 l.picked=[];l.bad=[];l.message='';l.ok=false;
 l.spell=l.phase===1&&l.level===2;
 if(l.spell){
  l.options=mix([...spelling(w)]);
  if(l.options.join('')===spelling(w))l.options.push(l.options.shift());
 }else if(l.phase===1&&l.level===1){
  const first=w.en[0].toUpperCase();
  const others=mix([...new Set(world.words.map(v=>v.en[0].toUpperCase()))].filter(a=>a!==first));
  l.options=mix([first,...others.slice(0,2)]);
 }else l.options=mix(l.words);
 drawLab();
 say(l.phase===1&&l.level&&w.example?w.en+' — '+w.example:w.en,'en-US',()=>status('Baca kata bersama pendamping.'));
}
function drawLab(){
 const l=lab,w=l.words[l.i];
 let body='';
 const header='<div class="crumb">'+btn('lab-menu','← Semua bab','back')+btn('lab-print','Cetak / PDF','back')+'</div><section class="playpanel journey"><span class="eyebrow">'+esc(world.title)+' · Bab '+(l.n+1)+'/6</span><div class="steps">'+['Kenalan','Lab','Kuis'].map((name,i)=>'<b class="'+(i<=l.phase?'lit':'')+'">'+name+'</b>').join('')+'</div>';
 if(!l.phase){
  body=title('h2','Kenali tiga kata')+'<p>'+journeys[world.id]+'</p><div class="trio">'+l.words.map((v,i)=>labButton('hear',icons[v.icon]+'<strong>♫ '+esc(v.en)+'</strong><small>'+esc(v.id)+'</small>',i,'flash')).join('')+'</div>'+feedback('Ketuk gambar untuk mendengar kata.')+btn('lab-begin','Coba di lab →');
 }else if(l.phase===3){
  body=title('h2','Bab '+(l.n+1)+' selesai!')+'<div class="medal">'+'★'.repeat(3-l.review.length)+'☆'.repeat(l.review.length)+'</div><p>'+ (l.review.length?'Yuk, dengarkan lagi kata ini.':'Tiga jawaban tepat sekali coba!')+'</p><div class="controls">'+l.words.map((v,i)=>l.review.includes(v.en)?labButton('hear','♫ '+esc(v.en)+' · '+esc(v.id),i,'audio'):'').join('')+'</div>'+feedback('')+'<div class="controls">'+labButton('chapter','Ulangi bab',l.n)+(l.n<5?labButton('chapter','Bab berikutnya →',l.n+1,'primary'):btn('lab-menu','Lihat hasil'))+'</div>';
 }else{
  const quiz=l.phase===2, letters=!quiz&&l.level>0;
  const question=quiz?'Mana gambar yang cocok?':['Cari gambar yang sama','Apa huruf awalnya?','Susun hurufnya'][l.level];
  const tiles=l.options.map((v,i)=>{
   const used=l.picked.includes(i);
   return labButton('pick',letters?v:icons[v.icon],i,'orb'+(used?' used':'')+(l.bad.includes(i)?' dim':''),(used||l.ok||l.bad.includes(i)?'disabled ':'')+(!letters?'aria-label="'+esc(v.id)+'"':''));
  }).join('');
  const slots=l.spell?'<div class="spelling">'+[...spelling(w)].map((_,i)=>'<b>'+(l.options[l.picked[i]]||'·')+'</b>').join('')+'</div>':'';
  body=title('h2',question)+'<p class="subtitle">'+(l.i+1)+' dari 3</p><div class="clue">'+(quiz?'':icons[letters&&w.exampleIcon||w.icon])+labButton('hear','♫ '+esc(letters&&w.example||w.en),l.i,'audio')+'</div>'+slots+'<div class="'+(letters?'bubbles':'trio')+'">'+tiles+'</div>'+feedback(l.message)+(l.ok?btn('lab-next',l.i<2?'Lanjut →':quiz?'Lihat hasil':'Mulai kuis →'):'');
 }
 root.innerHTML=header+body+'</section>'+labSheet();
 if(l.phase!==3&&l.ok)root.querySelector('[data-act="lab-next"]').focus({preventScroll:true});
 else if(!l.message&&!l.picked?.length)focusTitle();
}
function pickLab(i){
 const l=lab,w=l.words[l.i],v=l.options[i];
 if(l.ok||v===undefined||l.bad.includes(i)||l.picked.includes(i))return;
 const letter=typeof v==='string',target=spelling(w);
 const expected=target[l.picked.length];
 if(letter?v!==expected:v!==w){
  if(l.phase===2&&!l.review.includes(w.en))l.review.push(w.en);
  l.bad.push(i);
  l.message=letter?'Kamu pilih '+v+'. Lihat huruf ke-'+(l.picked.length+1)+' pada contoh. Cari '+expected+'.':
   choiceHint(v,w);
 }else{
  l.picked.push(i);l.bad=[];
  l.ok=!l.spell||l.picked.length===target.length;
  l.message=l.ok?(letter&&w.example?'Tepat! '+w.example+' berarti '+w.exampleID+'.':'Tepat! '+w.en+' berarti '+w.id+'.'):'Bagus! Cari huruf berikutnya.';
  if(l.ok)say(letter&&w.example?w.en+' — '+w.example:w.en);
 }
 drawLab();
}
function choiceHint(v,w){
 return v.en+' artinya '+v.id+'. Kita cari '+w.en+' ('+w.id+'). Coba lagi, ya!';
}
function labAction(a,i,id){
 if(a==='lab-open')return openLab(id?worlds.find(w=>w.id===id):world);
 if(view!=='lab')return;
 switch(a){
  case 'lab-level': saved.labLevel=lab.level=i;save();labMenu();break;
  case 'lab-menu': openLab(world);break;
  case 'lab-chapter': enterLab(i);break;
  case 'lab-hear': {const v=lab.words[i];say(lab.phase===1&&lab.level&&v.example?v.en+' — '+v.example:v.en,'en-US',()=>status('Baca kata bersama pendamping.'));break;}
  case 'lab-print': stopAudio();window.print();break;
  case 'lab-begin': lab.phase=1;newRound();break;
  case 'lab-pick': pickLab(i);break;
  case 'lab-next':
   if(!lab.ok)return;
   if(++lab.i===3){lab.i=0;lab.phase++}
   if(lab.phase===2&&lab.i===0)lab.words=mix(lab.words);
   if(lab.phase===3){
    const record=recordFor(world);
    record[lab.n]={score:Math.max(labGrade(world,lab.n),3-lab.review.length),review:lab.review};
    saved['lab|'+world.id]=record;save();stopAudio();drawLab();focusTitle();
   }else newRound();
 }
}

// The school path has independent progress. The original English games stay accessible.
const school=KK.school;
const grades=['TK','SD 1','SD 2','SD 3','SD 4','SD 5','SD 6'];
let grade=grades[saved.grade]?Number(saved.grade):0, lesson;
const progressKey=(subject,level=grade)=>'class|'+level+'|'+subject;
const marks=(subject,level=grade)=>saved[progressKey(subject,level)]||{};
const completed=(subject,level=grade)=>Object.values(marks(subject,level)).filter(Boolean).length;
const action=(name,label,i=0,cls='secondary',attrs='')=>btn('school-'+name,label,cls,'data-i="'+i+'" '+attrs);
const rail=[
 ['book','bu|ku'],['ball','bo|la'],['shoes','se|pa|tu'],['chair','kur|si'],['door','pin|tu'],['cow','sa|pi'],['car','mo|bil'],['apple','a|pel'],['fish','i|kan'],['bag','tas'],['banana','pi|sang'],['pillow','ban|tal'],['rabbit','ke|lin|ci'],['elephant','ga|jah'],['spoon','sen|dok'],['umbrella','pa|yung'],['water','a|ir'],['egg','te|lur'],['table','me|ja'],['plane','pe|sa|wat'],['bike','se|pe|da'],['train','ke|re|ta'],['tomato','to|mat']
].filter(([ic,s])=>icons[ic]&&s.includes('|'));
const palette=['#ea5055','#ffcf33','#368ddd','#fc8b34','#46a669','#9559b4'];
const names=['Merah','Kuning','Biru','Jingga','Hijau','Ungu'];
const arcBtn=(label,i,css='secondary',extra='')=>btn('do',label,css,'data-i="'+i+'" '+extra);
function playNew(id){
 resetActivity();game=null;view='arcade';
 const vocab=worlds.slice(0,5).flatMap(w=>w.words).filter(w=>w.en.length<=(grade<2?5:grade<4?8:14));
 const set=id===0||id===5?mix(vocab):id===3?mix(rail.filter(([,s])=>grade>1||s.split('|').length===2)):mix([0,1,2]);
 play={id,set,n:0};arcRound();focusTitle();
}
function arcRound(){
 const {id,n,set}=play,v=set[n];
 Object.assign(play,{v,parts:[],msg:'',ok:false,amount:0});
 if(id===0)play.opts=mix([v,...set.slice(3+n*5,8+n*5)]);
 if(id===1)play.opts=mix([0,1,2]);
 if(id===2)play.opts=[[0,1],[1,2],[0,2]][v];
 if(id===3||id===5){
  const text=id===3?v[1].split('|'):[...v.en.toUpperCase()];
  play.text=text;play.opts=deck(text,true).map(i=>text[i]);
 }
 if(id===4){
  const a=2+Math.floor(Math.random()*(grade+2)),b=2+Math.floor(Math.random()*(grade+2));
  play.price=grade===0?v+2:grade<3?a+b:grade<5?a*b:a*b+v+1;
  play.problem=grade===0?String(play.price):grade<3?a+' + '+b:a+' × '+b+(grade<5?'':' + '+(v+1));
 }
 drawArc();
}
function drawArc(){
 const {id,n,opts,v,ok,msg,parts,amount,price,problem}=play;
 let scene='',task='',tools='';
 if(id===0){
  task='Pecahkan gelembung “'+v.en+'”';
  scene='<div class="sea">'+opts.map((w,i)=>arcBtn(icons[w.icon],i,'bubble','aria-label="'+esc(w.id)+'" style="animation-delay:-'+i*.6+'s"')).join('')+'</div>';
  tools=btn('echo','♫ '+v.en,'audio');
 }
 if(id===1){
  const step=parts.length;
  task=['Tanam benih di tanah','Beri air untuk berkecambah','Beri cahaya untuk tumbuh','Bungamu mekar!'][step];
  const flower=['🌻','🌷','🌼'][v];
  scene='<div class="meadow"><span class="cloud">☁</span><span class="sun">'+(step===3?'☀':'☁')+'</span><span class="sprout">'+['🪴','🫘','🌱',flower][step]+'</span></div>';
  tools=opts.map(i=>arcBtn(['🫘 Benih','💧 Siram','☀ Cahaya'][i],i,'secondary',parts.includes(i)?'disabled':'')).join('');
 }
 if(id===2){
  task='Buat cat '+names[v+3].toLowerCase()+' dengan dua warna';
  scene='<div class="studio"><div style="background:'+palette[v+3]+'">Target</div><b>→</b><div class="jar" style="--paint:'+(ok?palette[v+3]:palette[parts[0]]||'#fff')+';--height:'+parts.length*45+'%"><strong>'+(!parts.length?'Kosong':ok?names[v+3]:names[parts[0]])+'</strong></div></div>';
  tools=names.slice(0,3).map((s,i)=>arcBtn('<i style="background:'+palette[i]+'"></i>'+s,i,'pigment')).join('')+btn('arc-clear','Bilas','back');
 }
 if(id===3||id===5){
  task=id===3?'Isi gerbong sesuai suku kata':'Susun ejaan bahasa Inggris';
  scene='<div class="station">'+icons[id===3?v[0]:v.icon]+'<div class="rail">'+(id===3?'🚂':'')+play.text.map((s,i)=>'<b>'+(i<parts.length?s:'·')+'</b>').join('')+'</div></div>';
  tools=opts.map((s,i)=>arcBtn(s,i,'audio',parts.includes(i)?'disabled':'')).join('')+(id===5?btn('echo','♫ Dengar','back'):'');
 }
 if(id===4){
  task='Masukkan '+problem+' buah ke keranjang';
  const fruit=['apple','pear','orange'][v];
  scene='<div class="basket"><div>'+Array.from({length:Math.min(amount,20)},()=>icons[fruit]).join('')+'</div><strong>'+amount+'</strong></div>';
  tools=[1,5,10].filter(i=>i<=price).map(i=>arcBtn('+'+i,i,'primary')).join('')+arcBtn('−1',-1,'secondary')+btn('arc-clear','Kosongkan','back')+btn('check','Kirim','audio');
 }
 root.innerHTML='<div class="crumb">'+(route==='buddy'?btn('buddy','← Kelas Buddy','back'):action('menu','← Latihan',subjectId,'back'))+'</div><section class="playpanel arcade"><span class="eyebrow">'+activities[id][0]+' · '+(n+1)+' / 3</span>'+title('h2',task)+scene+'<div class="controls">'+(ok?'':tools)+'</div>'+feedback(msg)+(ok?btn('more',n===2?'Selesai ★':'Lanjut →'):'')+'</section>';
 if(ok)root.querySelector('[data-act="more"]').focus({preventScroll:true});
}
function arcAction(a,i){
 const p=play;if(!p||view!=='arcade')return;
 const {id,opts,parts,v}=p;
 if(a==='more'&&p.ok){
  if(++p.n<3){arcRound();focusTitle();return}
  saved['arc'+id]=true;save();stopAudio();
  root.innerHTML='<section class="playpanel journey">'+title('h2','Tiga misi selesai!')+'<div class="medal">★ ★ ★</div><p>'+activities[id][0]+'</p><div class="controls">'+btn('arcade','Main lagi','primary','data-i="'+id+'"')+(route==='buddy'?btn('buddy','Kelas Buddy','secondary'):action('menu','Kembali',subjectId))+'</div></section>';focusTitle();return;
 }
 if(p.ok)return;
 if(a==='echo'){say(v.en);return}
 if(a==='arc-clear'){p.parts=[];p.amount=0;p.msg='';drawArc();return}
 if(id===0){
  if(opts[i]!==v){status(opts[i].en+' berarti '+opts[i].id+'. Cari '+v.id+'.');say(opts[i].en);return}
  p.ok=true;p.msg=v.en+' · '+v.id;say(v.en);
 }
 if(id===1){
  if(i!==parts.length){status('Coba ikuti petunjuk di atas kebun.');return}
  parts.push(i);p.ok=parts.length===3;p.msg=['','Benih tertanam.','Air membantu benih berkecambah.','Tumbuhan memakai cahaya untuk membuat makanan.'][parts.length];
 }
 if(id===2){
  if(parts.includes(i)){status('Pilih warna lain.');return}
  parts.push(i);if(parts.length===2){
   p.ok=opts.every(x=>parts.includes(x));p.msg=parts.map(x=>names[x]).join(' + ')+' menghasilkan '+names[3+[[0,1],[1,2],[0,2]].findIndex(pair=>pair.every(x=>parts.includes(x)))]+'.';
   if(!p.ok){p.msg+=' Coba campuran lain.';p.parts=[]}
  }
 }
 if(id===3||id===5){
  if(opts[i]!==p.text[parts.length]){status('Cari bagian “'+p.text[parts.length]+'”.');return}
  parts.push(i);p.ok=parts.length===p.text.length;p.msg=p.ok?p.text.join(''):'Pas! Teruskan.';if(p.ok&&id===5)say(v.en);
 }
 if(id===4){
  if(a==='check'){p.ok=p.amount===p.price;p.msg=p.ok?'Pesanan tepat!':p.amount<p.price?'Masih kurang. Tambah lagi.':'Terlalu banyak. Kurangi dulu.'}
  else {p.amount=Math.max(0,Math.min(p.price+10,p.amount+i));p.msg=''}
 }
 drawArc();
}
function classReport(){
 if(!school)return '';
 return '<h2>Rapor Kelas Reguler</h2><p>Nomor soal tetap sama meski urutan bermain berubah. Hasil disimpan per jenjang di browser ini.</p>'+grades.map((name,g)=>{
 const rows=school.subjects.map(([s,,bank],i)=>{
  const scores=marks(i,g);
  if(!Object.keys(scores).length)return '';
  const retry=Object.keys(scores).filter(k=>scores[k]!==2).map(k=>Number(k)+1);
  return '<p>'+s+' · '+completed(i,g)+'/'+bank[g].length+(retry.length?' · Ulangi soal '+retry.join(', '):' · Semua jawaban tercatat tepat sekali coba')+'</p>';
 }).join('');
 return rows?'<div class="report"><b>'+name+'</b>'+rows+'</div>':'';
 }).join('');
}
const display=v=>v.startsWith('@')?icons[v.slice(1)]:esc(v);
function deck(arr,arrange=false){
 const ids=arr.map((_,i)=>i),shuffled=mix(ids);
 if(arrange&&ids.every((n,i)=>n===shuffled[i]))shuffled.push(shuffled.shift());
 return shuffled;
}
// Each stage cycles through nine stable IDs. Save the queue across reloads.
const stageIds=(pool,stage)=>pool.map((_,i)=>i).filter(i=>Math.floor(i/3)%(pool.length/9)===stage);
function deal(subject,level,stage){
 const pool=school.subjects[subject][2][level],ids=stageIds(pool,stage);
 const key='school-v2|'+level+'|'+subject+'|'+stage;
 const last=rotation[key]||{};
 let queue=Array.isArray(last.queue)?last.queue.slice():[];
 if(![3,6].includes(queue.length)||new Set(queue).size!==queue.length||!queue.every(i=>ids.includes(i))){
  const previous=new Set(Array.isArray(last.last)?last.last:[]);
  const fresh=mix(ids.filter(i=>!previous.has(i)));
  // Interleave old and new sets so a reading or theme does not dominate a round.
  const groups=[0,1,2].map(set=>ids.slice(set*3,set*3+3));
  const rounds=[[],[],[]];
  for(const group of groups){
   const first=fresh.find(i=>group.includes(i));
   if(first===undefined){rounds[0]=fresh.slice(0,3);break}
   rounds[0].push(first);
   const rest=mix(group.filter(i=>i!==first));
   rounds[1].push(rest[0]);rounds[2].push(rest[1]);
  }
  queue=rounds[1].length===3?rounds.flatMap(mix):rounds[0].concat(mix(ids.filter(i=>!rounds[0].includes(i))));
 }
 const hand=queue.splice(0,3);
 rotation[key]={queue,last:hand};
 saveRotation();
 return hand;
}
function startClass(subject,index,hand=deal(subject,grade,Math.floor(index/3))){
 resetActivity();game=null;world=null;view='school';
 const [name,icon,rows,bg]=school.subjects[subject],bank=rows[grade],qid=hand[index%3],q=bank[qid];
 setTint({bg});
 lesson={subject,index,qid,hand,name,icon,bank,q,order:q.options?deck(q.options,q.type==='order'):[],right:q.right?deck(q.right):[],chosen:[],left:null,ok:false,miss:false,msg:''};
 if(q.right&&lesson.right.every((id,i)=>id===lesson.order[i]))lesson.right.push(lesson.right.shift());
 drawClass();focusTitle();
}
function classMenu(i){
 resetActivity();game=null;world=null;view='school';lesson=null;
 const [name,icon,rows,bg]=school.subjects[i],qs=rows[grade];
 setTint({bg});
 root.innerHTML='<div class="crumb">'+btn('map','← Pilih jenjang','back')+'</div><section class="playpanel journey"><span class="eyebrow">'+grades[grade]+' · '+completed(i)+'/'+qs.length+' soal selesai</span>'+title('h2',name)+
 '<p>Tiga soal acak per putaran. Main tiga kali untuk menjelajahi kesembilan soal di tiap stage.</p><div class="stageList">'+
 Array.from({length:qs.length/9},(_,j)=>{
 const ids=stageIds(qs,j),done=ids.filter(id=>marks(i)[id]).length;
 return action('stage','<strong>Stage '+(j+1)+'</strong><span><span>3 soal</span><span>Acak</span><span>'+done+'/9 selesai</span></span>',i,'stageCard','data-stage="'+j+'"');
 }).join('')+'</div>'+([0,1,2,3].includes(i)?btn('arcade',activities[[5,4,3,1][i]][0]+' →','primary','data-i="'+[5,4,3,1][i]+'"'):'')+'<details class="outing"><summary>Tantangan tanpa layar</summary><p>'+school.offline[grade]+'</p></details>'+(i===0?action('english','8 dunia Inggris · Sticker Safari & lainnya →',0,'audio'):'')+'</section>';
 focusTitle();
}
function readClass(){
 const {q,subject}=lesson;
 if(!tts){status('Suara belum tersedia. Minta pendamping membacakan soal.');return}
 stopAudio();
 const op=ttsOp;
 const story=q.story&&!q.story.startsWith('@')&&/[a-z]/i.test(q.story)?q.story:'';
 const english=/^(What|By what|Who|Why|How|Which|Find|Buddy|One|My|Yesterday|I have|The bridge)/;
 const parts=[[story,subject===0?'en-US':'id-ID'],[q.prompt,subject===0&&english.test(q.prompt)?'en-US':'id-ID']];
 if(window.BICARA){BICARA.putar(parts.filter(p=>p[0]).map(([line,l])=>({t:line.replaceAll('___',' ... ').replaceAll('×',' kali ').replaceAll('−',' dikurangi '),l,r:l==='id-ID'?.96:.86,n:1.1})),{gagal:()=>{if(op===ttsOp)status('Suara belum tersedia. Minta pendamping membacakan soal.')}});return}
 try{
  for(const [line,lang] of parts){
   if(!line)continue;
   const u=new window.SpeechSynthesisUtterance(line.replaceAll('___',' ... ').replaceAll('×',' kali ').replaceAll('−',' dikurangi '));
   u.lang=lang;u.rate=.84;
   const local=window.speechSynthesis.getVoices().find(v=>v.localService&&v.lang.startsWith(lang.slice(0,2)));
   if(local)u.voice=local;
   u.onerror=()=>{if(op===ttsOp)status('Suara belum tersedia. Minta pendamping membacakan soal.')};
   window.speechSynthesis.speak(u);
  }
 }catch(_){status('Minta pendamping membacakan soal.')}
}
function drawClass(){
 const l=lesson,{q,chosen,ok}=l,labels={pick:'Pilih satu',order:'Ketuk sesuai urutan',pair:'Ketuk kiri, lalu kanan',write:'Isi jawaban'};
 const lock=ok?'disabled':'';
 const tile=(act,val,i,disabled,cls='tile')=>action(act,display(val),i,cls,(disabled||ok?'disabled ':'')+(val.startsWith('@')?'aria-label="'+esc(worlds.flatMap(w=>w.words).find(w=>w.icon===val.slice(1))?.id||val.slice(1))+'"':''));
 let body='';
 if(q.type==='pair'){
  body='<div class="pairs"><div>'+l.order.map(i=>tile('left',q.options[i],i,chosen.includes(i),'tile '+(l.left===i?'active':chosen.includes(i)?'matched':''))).join('')+'</div><div>'+l.right.map(i=>tile('right',q.right[i],i,chosen.includes(i)||l.left===null,'tile '+(chosen.includes(i)?'matched':''))).join('')+'</div></div><p>'+chosen.length+' dari 3 pasangan</p>';
 }else if(q.type==='write'){
  body='<form id="answerForm" class="controls"><input aria-label="Jawaban" autocomplete="off" placeholder="Jawabanmu" maxlength="64" required '+(/^\d+$/.test(q.answer)?'inputmode="numeric" ':'')+lock+' value="'+esc(l.input||'')+'"><button class="primary" '+lock+'>Periksa</button></form>';
 }else{
  if(q.type==='order')body='<div class="sequence">'+[0,1,2].map((_,i)=>'<span>'+(i<chosen.length?display(q.options[chosen[i]]):i+1)+'</span>').join('')+'</div>';
  body+='<div class="answers">'+l.order.map(i=>tile('pick',q.options[i],i,chosen.includes(i))).join('')+'</div>';
  if(!ok&&chosen.length)body+=action('clear','Susun ulang',0,'back');
 }
 root.innerHTML='<div class="crumb">'+action('menu','← '+l.name,l.subject,'back')+'</div><section class="playpanel journey lesson"><span class="eyebrow">'+grades[grade]+' · Stage '+(1+Math.floor(l.index/3))+' · '+(1+l.index%3)+'/3 · Soal #'+(l.qid+1)+'</span>'+
 (q.story?'<div class="story">'+display(q.story)+'</div>':'')+title('h2',esc(q.prompt))+'<p class="subtitle">'+labels[q.type]+'</p>'+action('read','♫ Baca soal',0,'back')+body+feedback(l.msg)+
 (ok?action('next',l.index%3===2?'Hasil stage →':'Lanjut →',0,'primary'):'')+'</section>';
 if(ok)root.querySelector('[data-act="school-next"]').focus({preventScroll:true});
}
function gradeAnswer(correct){
 const l=lesson,key=progressKey(l.subject),r=marks(l.subject);
 l.ok=correct;
 if(!correct)l.miss=true;
 r[l.qid]=correct?(l.miss?1:2):(r[l.qid]?1:0);
 saved[key]=r;save();
 l.msg=correct?'Tepat! '+(l.q.type==='order'?l.q.options.join(' '):'Lanjutkan saat kamu siap.'):'Coba lagi. '+l.q.hint;
 drawClass();
}
root.addEventListener('submit',e=>{
 if(e.target.id!=='answerForm')return;
 e.preventDefault();
 if(view!=='school'||!lesson||lesson.ok)return;
 const input=e.target.querySelector('input').value.trim();
 if(!input)return;
 lesson.input=input;
 gradeAnswer(input.toLowerCase().replace(/\s*\/\s*/g,'/')===lesson.q.answer.toLowerCase());
 if(!lesson.ok){const el=root.querySelector('input');el.focus();el.select()}
});
function classAction(a,i,b){
 if(a==='school-grade'){
  grade=i;saved.grade=i;save();classMenu(subjectId);return;

 }
 if(a==='school-subject'||a==='school-menu')return classMenu(i);
 if(a==='school-stage')return startClass(i,3*Number(b.dataset.stage));
 if(a==='school-english'){homeRoute('buddy');root.querySelector('.worlds').scrollIntoView();return}
 if(!lesson||view!=='school')return;
 const l=lesson,{q,chosen}=l;
 if(a==='school-read')return readClass();
 if(a==='school-next'&&l.ok){
  stopAudio();
  if(l.index%3!==2)return startClass(l.subject,l.index+1,l.hand);
  const stage=Math.floor(l.index/3),again=action('stage','Acak lagi',l.subject,'secondary','data-stage="'+stage+'"');
  const next=l.index+1<l.bank.length/3?action('stage','Stage berikutnya →',l.subject,'primary','data-stage="'+(stage+1)+'"'):action('menu','Lihat semua stage',l.subject,'primary');
  const score=l.hand.filter(n=>marks(l.subject)[n]===2).length;
  root.innerHTML='<div class="crumb">'+btn('map','← Pilih jenjang','back')+'</div><section class="playpanel journey">'+title('h2','Stage '+(stage+1)+' selesai!')+'<div class="medal">★ ★ ★</div><p>'+score+' dari 3 soal tepat sekali coba.</p><div class="controls">'+again+next+'</div></section>';
  focusTitle();return;
 }
 if(l.ok)return;
 if(a==='school-left'){l.left=i;l.msg='Pilih pasangannya di kanan.'}
 if(a==='school-right'){
  if(l.left!==i)return gradeAnswer(false);
  if(l.subject===0&&q.options[i].startsWith('@'))say(q.right[i]);
  chosen.push(i);l.left=null;l.msg='Cocok! Cari pasangan berikutnya.';
  if(chosen.length===3)return gradeAnswer(true);
 }
 if(a==='school-clear'){l.chosen=[];l.msg=''}
 if(a==='school-pick'){
  if(q.type==='pick')return gradeAnswer(i===0);
  if(i!==chosen.length)return gradeAnswer(false);
  chosen.push(i);l.msg='Urutannya sudah pas. Lanjutkan!';
  if(chosen.length===3)return gradeAnswer(true);
 }
 drawClass();
}

starEl.textContent=stars();renderMap();
}
