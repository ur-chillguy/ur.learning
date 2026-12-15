/* ur.learning Kids — 2D interactive playbook, no account, no tracking. */
{
const {worlds,icons,hero}=KK.KIDS;
const root=document.getElementById('main'),starEl=document.getElementById('stars'),parentBtn=document.getElementById('parents');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mix=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const modes=[
 {id:'learn',title:'Buka playbook',icon:'▤',desc:'Kenalan dengan gambar dan bunyinya'},
 {id:'listen',title:'Dengar & cari',icon:'♫',desc:'Dengar kata, pilih gambarnya'},
 {id:'match',title:'Pasangkan kata',icon:'↔',desc:'Pilih kata untuk gambar'},
 {id:'memory',title:'Memory match',icon:'▦',desc:'Buka kartu dan temukan pasangan'},
 {id:'speak',title:'Ayo bicara',icon:'◉',desc:'Ucapkan kata bersama Buddy'},
 {id:'challenge',title:'Petualangan mini',icon:'★',desc:'Gabungkan tebak gambar dan suara'}
];
const KEY='ur.learning-kids-v1';
let saved={};try{const p=JSON.parse(localStorage.getItem(KEY)||'{}');if(p&&typeof p==='object'&&!Array.isArray(p))saved=p}catch(_){}
const done=(w,m)=>saved[w+'|'+m]===true;
const stars=()=>worlds.reduce((n,w)=>n+modes.filter(m=>done(w.id,m.id)).length,0);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(_){}starEl.textContent=stars()};
let world=null,game=null,view='map',epoch=0,rec=null,voiceOp=0,adultVoice=false,notice='',speechTimer=null,ttsOp=0;
const tts='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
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
let player=null,utterance=null,audioTimer=null;
const stopAudio=()=>{
 ttsOp++;clearTimeout(audioTimer);
 if(player){const p=player;player=null;p.onplaying=p.onended=p.onerror=null;try{p.pause();p.removeAttribute('src');p.load()}catch(_){}}
 if(tts)try{window.speechSynthesis.cancel()}catch(_){}
 utterance=null;
};
function resetActivity(){epoch++;stopVoice();stopAudio();notice=''}
function goMap(){resetActivity();game=null;world=null;view='map';renderMap();focusTitle()}
function goWorld(w){if(!w)return;resetActivity();game=null;world=w;view='world';renderWorld();focusTitle()}
function renderMap(){
 setTint(null);starEl.textContent=stars();
 root.innerHTML='<section class="hero"><div class="herocopy"><span class="eyebrow">Playbook 01 · English</span><h1 tabindex="-1" id="screen-title">Halo, little explorer!</h1><p>Buka dunia kecilmu. Dengar, lihat, sentuh, dan ucapkan kata baru bersama Buddy.</p><div class="controls" style="justify-content:flex-start">'+btn('welcome','♫ Dengar sapaan','audio')+'</div><p id="status" class="subtitle" role="status"></p></div><div class="heroart">'+hero+'</div></section>'+
 '<div class="sect-title"><div><span class="eyebrow">Pilih petualangan</span><h2>8 dunia untuk dijelajahi</h2></div><p>Setiap kegiatan membuka satu bintang.</p></div><div class="worlds">'+worlds.map(w=>{
  const n=modes.filter(m=>done(w.id,m.id)).length;
  return '<button type="button" class="world" data-act="world" data-id="'+w.id+'" style="--bg:'+w.bg+';--edge:'+w.edge+'"><div class="world-art">'+icons[w.cover]+'</div><div class="world-copy"><strong>'+esc(w.title)+'</strong><small>'+esc(w.desc)+' · '+w.words.length+' kata</small><div class="tinyprogress"><span class="track" aria-hidden="true"><i style="width:'+n/modes.length*100+'%"></i></span><span>★ '+n+'/'+modes.length+'</span></div></div></button>';
 }).join('')+'</div>';
}
function renderWorld(){
 setTint(world);const w=world;
 root.innerHTML='<div class="crumb">'+btn('map','← Semua dunia','back')+'</div><section class="chapter"><div><span class="eyebrow">English / '+esc(w.desc)+'</span>'+title('h1',esc(w.title))+'<p>'+w.words.length+' kata baru · Main dengan caramu sendiri.</p></div>'+icons[w.cover]+'</section><div class="sect-title"><h2>Mau bermain apa?</h2><p>Mulai dengan buka playbook atau pilih permainan.</p></div><div class="modes">'+modes.map(m=>'<button type="button" class="mode" data-act="start" data-id="'+m.id+'"><span class="mode-icon" aria-hidden="true">'+m.icon+'</span><span><strong>'+m.title+'</strong><small>'+m.desc+'</small>'+(done(w.id,m.id)?'<span class="earned">★ Sudah dimainkan</span>':'')+'</span></button>').join('')+'</div>';
}
function renderParent(){
 resetActivity();game=null;view='parent';setTint(null);
 root.innerHTML='<div class="crumb">'+btn('map','← Kembali','back')+'</div><section class="playpanel parent-panel">'+title('h1','Temani petualangan mereka')+
 '<p>Playbook ini dibuat untuk anak usia dini sampai 7 tahun. Untuk anak yang belum bisa membaca, dampingi saat memilih gambar dan mendengar kata. Balita, terutama di bawah 2 tahun, sebaiknya belajar lewat interaksi langsung bersama orang dewasa.</p><div class="tally"><div><b>'+stars()+' / '+worlds.length*modes.length+'</b>Bintang kegiatan</div><div><b>'+worlds.filter(w=>modes.some(m=>done(w.id,m.id))).length+' / '+worlds.length+'</b>Dunia dimainkan</div></div>'+
 '<h2>Privasi & suara</h2><ul><li>Tidak ada akun, iklan, atau pelacak di Kids. Progres kegiatan disimpan di browser ini saja.</li><li>Suara contoh memakai file MP3 sintetis bahasa Inggris yang disimpan di situs. Pembaca suara browser hanya cadangan. Tidak ada rekaman suara anak yang disimpan aplikasi.</li><li>Uji bicara otomatis bersifat opsional dan hanya berjalan jika browser mendukung pengenalan suara lokal di perangkat. Orang dewasa harus mengaktifkannya terlebih dahulu. Bila tidak tersedia, dampingi anak dan konfirmasi latihan secara manual.</li><li>Hasil uji bicara adalah kecocokan kata yang dikenali, bukan penilaian aksen atau diagnosis kemampuan berbahasa.</li></ul><p>Gunakan sesi pendek, ulangi kata dengan benda asli, dan berhenti saat anak ingin beristirahat.</p>'+
 btn('reset','Hapus progres Kids','secondary')+'<p id="status" class="subtitle" role="status"></p></section>';
}
function start(mode){
 if(!world||!modes.some(m=>m.id===mode))return;
 resetActivity();view='game';
 const words=mode==='learn'?world.words.slice():mix(world.words).slice(0,6);
 game={mode,words,i:0,ready:false,choices:[],bad:[],heard:false,audioFallback:false,turns:0,open:[],matched:[],lock:false,mem:[],voiceResult:'',fresh:false};
 if(mode==='memory'){const pairs=mix(world.words).slice(0,3);game.mem=mix(pairs.flatMap((w,pair)=>[{w,pair,type:'image'},{w,pair,type:'word'}]));}
 else prepare();
 renderGame();focusTitle();
}
function prepare(){
 if(!game||game.i>=game.words.length)return;
 stopVoice();stopAudio();notice='';game.ready=false;game.bad=[];game.heard=false;game.audioFallback=false;game.voiceResult='';
 const w=game.words[game.i];game.choices=mix([w,...mix(world.words.filter(x=>x!==w)).slice(0,2)]);
}
const current=()=>game.words[game.i];
const actualMode=()=>game.mode==='challenge'?(game.i%2===0?'listen':'match'):game.mode;
function say(text,lang='en-US',onFail=()=>{},onPlay=()=>{}){
 stopAudio();const id=ttsOp;let begun=false,fallback=false,failed=false;
 const valid=()=>id===ttsOp&&!failed;
 const fail=()=>{if(!valid())return;failed=true;clearTimeout(audioTimer);onFail()};
 const played=()=>{if(!valid()||begun)return;begun=true;clearTimeout(audioTimer);onPlay()};
 function native(){
  if(!valid()||fallback)return;fallback=true;clearTimeout(audioTimer);
  if(player){const p=player;player=null;p.onplaying=p.onended=p.onerror=null;try{p.pause();p.removeAttribute('src');p.load()}catch(_){}}
  if(!tts){fail();return}
  try{
   const synth=window.speechSynthesis,u=new window.SpeechSynthesisUtterance(text);
   utterance=u;u.lang=lang;u.rate=.77;u.pitch=1.04;
   const voices=synth.getVoices().filter(v=>v.lang.toLowerCase().startsWith(lang.slice(0,2)));
   const v=voices.find(v=>v.localService&&v.lang===lang)||voices.find(v=>v.localService)||voices[0];if(v)u.voice=v;
   u.onstart=played;u.onend=()=>{if(valid()){played();utterance=null}};
   u.onerror=()=>{if(valid())fail()};
   audioTimer=setTimeout(()=>{if(valid()&&!begun){try{synth.cancel()}catch(_){}fail()}},3500);
   synth.resume();synth.speak(u);
  }catch(_){fail()}
 }
 if(typeof window.Audio!=='function'){native();return}
 const slug=text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 try{
  const a=new window.Audio('assets/kids-audio/'+slug+'.mp3');player=a;a.preload='auto';a.volume=1;a.muted=false;
  a.onplaying=()=>{if(valid()&&player===a)played()};
  a.onended=()=>{if(valid()&&player===a){played();player=null}};
  a.onerror=()=>{if(valid()&&player===a)native()};
  audioTimer=setTimeout(()=>{if(valid()&&!begun&&player===a)native()},6000);
  const promise=a.play();
  if(promise&&typeof promise.then==='function')promise.then(()=>{if(valid()&&player===a)played()},()=>{if(valid()&&player===a)native()});
 }catch(_){native()}
}
function audioTarget(){
 if(!game)return;const g=game,w=current(),mode=actualMode(),step=g.i;if(mode==='speak')stopVoice();
 const same=()=>game===g&&g.i===step&&view==='game';
 function enable(fallback){
  if(!same())return;g.heard=true;g.audioFallback=fallback;
  const choices=root.querySelectorAll('.choice');if(!g.ready)choices.forEach((b,j)=>{b.disabled=g.bad.includes(j)});
  const prompt=document.getElementById('listen-tip');if(prompt)prompt.textContent=fallback?'Suara belum tersedia. Cari: '+w.en+' ('+w.id+').':'Pilih gambar yang sesuai dengan suara.';
 }
 if(mode==='listen'){const p=document.getElementById('listen-tip');if(p)p.textContent='Memuat suara…';}
 else status('Memuat suara…');
 say(mode==='learn'&&w.example?w.en+' — '+w.example:w.en,'en-US',()=>{
  if(!same())return;
  if(mode==='listen')enable(true);
  status('Suara gagal diputar. Coba tombol Dengar lagi; cek volume atau mute tab browser.');
 },()=>{if(!same())return;if(mode==='listen')enable(false);else status('♫ Dengarkan pengucapannya.')});
}
function renderGame(){
 const g=game;if(!g)return;setTint(world);
 const m=modes.find(x=>x.id===g.mode),memory=g.mode==='memory',w=memory?null:current();
 const count=memory?g.matched.length/2:g.i,total=memory?3:g.words.length;
 const progress=memory?count:g.i;
 let body='';
 if(memory){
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
  body=title('h2',world.id==='numbers'?'Ada berapa bintang?':'Apa bahasa Inggrisnya?')+subtitle('Pilih kata yang cocok. Ketuk ♫ untuk mendengar pilihan.')+picture(w)+
   '<div class="choices">'+g.choices.map((x,j)=>'<div class="choice-group"><button type="button" class="choice'+(g.ready&&x===w?' good':g.bad.includes(j)?' wrong':'')+'" data-act="choose" data-i="'+j+'" lang="en" '+(g.ready||g.bad.includes(j)?'disabled':'')+'>'+esc(x.en)+'</button>'+btn('preview','♫ Dengar','preview','data-i="'+j+'" aria-label="Dengar '+esc(x.en)+'"')+'</div>').join('')+'</div>'+feedback(notice)+(g.ready?'<div class="controls">'+btn('next','Lanjut →')+'</div>':'');
 }else if(actualMode()==='speak'){
  body=title('h2','Ucapkan bersama Buddy')+picture(w)+'<div class="word" lang="en">'+esc(w.en)+'</div><p class="translation">'+esc(w.id)+'</p>'+
   '<div class="controls">'+btn('hear','♫ Contoh suara','audio')+(g.ready?btn('next','Lanjut →'):btn('mic','◉ Ucapkan','primary',adultVoice?'':'aria-label="Ucapkan, perlu izin orang tua"'))+'</div>'+feedback(notice)+
   '<details class="notice" '+(!g.ready?'open':'')+'><summary>Untuk pendamping: tes suara & pilihan manual</summary><p>Uji otomatis hanya memakai pengenalan suara di perangkat jika tersedia. Tidak ada rekaman yang disimpan. Hasil menunjukkan apakah kata dikenali, bukan kualitas aksen.</p>'+
   (!g.ready?'<div class="controls" style="justify-content:flex-start">'+btn('adult',adultVoice?'Pendamping: cek/pasang paket lokal':'Saya pendamping, izinkan uji lokal','secondary')+btn('adult-check','Saya pendamping, anak sudah berlatih','secondary')+'</div>':'<p>Latihan dicatat sebagai '+(g.voiceResult==='local'?'kata dikenali secara lokal.':'latihan bersama pendamping.')+'</p>')+'</details>';
 }
 root.innerHTML='<section class="game"><div class="gamebar">'+btn('back-world','← Dunia','back')+'<div class="track" role="progressbar" aria-label="Progres kegiatan" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+progress+'"><i style="width:'+progress/total*100+'%"></i></div><b>'+(memory?count:Math.min(g.i+1,total))+' / '+total+'</b></div><div class="playpanel"><span class="eyebrow">'+esc(world.title)+' · '+m.title+'</span>'+body+'</div></section>';
}
function choose(i){
 const g=game;if(!g||g.ready||i<0||i>=g.choices.length||g.bad.includes(i))return;
 if(actualMode()==='listen'&&!g.heard)return;
 if(g.choices[i]===current()){
  g.ready=true;notice='Hebat! '+current().en+' — '+current().id+'.';
  say(current().en);renderGame();const next=root.querySelector('[data-act="next"]');if(next)next.focus();
 }else{
  g.bad.push(i);notice='Hampir! Yuk coba pilihan lain.';renderGame();
  const next=root.querySelector('.choice:not(:disabled)');if(next)next.focus();
 }
}
function next(){
 const g=game;if(!g)return;if(g.mode!=='learn'&&!g.ready)return;
 if(g.i+1>=g.words.length){finish();return}
 g.i++;prepare();renderGame();focusTitle();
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
 const g=game;if(!g||g.mode==='memory'&&g.matched.length!==6||g.mode!=='memory'&&(g.i!==g.words.length-1||g.mode!=='learn'&&!g.ready))return;
 stopVoice();stopAudio();view='finish';const k=world.id+'|'+g.mode;g.fresh=!done(world.id,g.mode);saved[k]=true;save();
 root.innerHTML='<section class="game"><div class="crumb">'+btn('back-world','← Dunia','back')+'</div><div class="playpanel"><span class="eyebrow">Petualangan selesai</span><div class="finish-art" aria-hidden="true"><span>★</span> ★ <span>★</span></div>'+title('h2','Well done, explorer!')+subtitle(g.fresh?'Kamu mendapat satu bintang baru.':'Kamu sudah punya bintang ini. Mengulang latihan membuatmu makin jago.')+'<p class="translation">Koleksi bintang: '+stars()+' / '+worlds.length*modes.length+'</p><div class="controls">'+btn('again','Main lagi','secondary')+btn('back-world','Pilih permainan →')+'</div>'+btn('map','Jelajahi dunia lain','skip')+'</div></section>';
 focusTitle();
}
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function accepted(w,s){
 const t=norm(s),target=norm(w.en);if(t===target)return true;
 const alt={a:['ay','eh'],b:['bee','be'],c:['see','sea'],d:['dee'],e:['ee'],f:['eff'],one:['1'],two:['2','to','too'],three:['3'],four:['4','for'],five:['5'],six:['6'],goodbye:['good bye'],bike:['bicycle'],plane:['airplane','aeroplane']};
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
 if(a==='map')goMap();
 else if(a==='world')goWorld(worlds.find(w=>w.id===b.dataset.id));
 else if(a==='back-world')goWorld(world);
 else if(a==='start')start(b.dataset.id);
 else if(a==='again'&&game)start(game.mode);
 else if(a==='welcome'){status('Memuat suara…');say('Hello, little explorer!','en-US',()=>status('Suara gagal diputar. Cek volume atau mute tab, lalu coba lagi.'),()=>status('♫ Hello, little explorer!'))}
 else if(a==='hear')audioTarget();
 else if(a==='preview'&&game&&game.choices[i]){status('Memuat suara…');say(game.choices[i].en,'en-US',()=>status('Suara gagal diputar. Coba lagi.'),()=>status('♫ Dengarkan kata.'))}
 else if(a==='choose')choose(i);
 else if(a==='next')next();
 else if(a==='flip')flip(i);
 else if(a==='finish')finish();
 else if(a==='adult')grant();
 else if(a==='mic')mic();
 else if(a==='adult-check')adultCheck();
 else if(a==='reset'&&view==='parent'&&window.confirm('Hapus semua bintang Kids di browser ini? Progres English tidak ikut terhapus.')){saved={};save();renderParent();focusTitle()}
});
parentBtn.addEventListener('click',()=>{renderParent();focusTitle()});
window.addEventListener('pagehide',()=>{stopVoice();stopAudio()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopVoice();stopAudio()}});
starEl.textContent=stars();renderMap();
}
