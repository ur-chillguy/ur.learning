/* Mesin kursus: teori → latihan → mini-test (lulus 4/5) → materi berikutnya. Dipakai Math, Science, Komputer, Arab, Mandarin, Japanese. */
{
const U=KK.ui,{esc,mix,rnd,pick,sfx}=U;
const st=U.store('ur.learning-course-v1');
KK.C=KK.C||{};
const rec=id=>{const r=st.v[id]=st.v[id]&&typeof st.v[id]==='object'?st.v[id]:{};r.p=r.p||{};r.last=Array.isArray(r.last)?r.last:[];r.ci=r.ci||{};return r};
const PASS=4;
const passed=(c,u)=>(rec(c.id).p[u.id]||0)>=PASS;
/* Tingkat dengan `after` baru terbuka setelah materi terakhir tingkat sebelumnya lulus. */
const prevLv=(c,lv)=>lv.after?c.levels.find(l=>l.id===lv.after):null;
const open=(c,lv,i)=>{const p=prevLv(c,lv);return i>0?passed(c,lv.units[i-1]):!p||passed(c,p.units[p.units.length-1])};
const units=c=>c.levels.flatMap(l=>l.units);
const doneIn=(c,l)=>l.units.filter(u=>passed(c,u)).length;
KK.courseStat=id=>{const c=KK.C[id],r=st.v[id];return {done:r&&r.p?Object.values(r.p).filter(n=>n>=PASS).length:0,total:c?units(c).length:null}};
/* "Soal|benar|salah|salah#penjelasan" */
const parse=s=>{if(typeof s==='object')return s;const [a,e='']=s.split('#'),[q,...o]=a.split('|');return {q,o,e}};
const uniq=(items,key)=>{const s=new Set();return items.filter(x=>{const k=key(x);if(s.has(k))return false;s.add(k);return true})};
const three=(right,pool)=>[right,...mix([...new Set(pool)].filter(x=>x!==right)).slice(0,3)];
const joinT=(c,s)=>c.space===false?s.replace(/ /g,''):s;

/* ---- pembuat soal ---- */
function langEasy(c,u,n){
 const all=u.v,script=u.k==='script',can=!!U.voice(c.lang),out=[];
 for(const [i,w] of mix(all).entries()){
  const [f,r,m]=w,kind=(i+rnd(0,1))%(can?3:2);
  if(script){
   if(kind===1)out.push({q:'Mana yang berbunyi “'+r+'”?',o:three(f,all.map(x=>x[0])),e:f+' dibaca “'+r+'”.',big:1,fl:1});
   else if(kind===2)out.push({q:'Dengar, lalu pilih hurufnya.',say:f,o:three(f,all.map(x=>x[0])),e:f+' dibaca “'+r+'”.',big:1,fl:1});
   else out.push({q:'Bagaimana bunyi huruf ini?',show:f,o:three(r,all.map(x=>x[1])),e:f+' dibaca “'+r+'”.'});
  }else if(kind===1)out.push({q:'Mana yang berarti “'+m+'”?',o:three(f,all.map(x=>x[0])),e:f+' ('+r+') = '+m+'.',fl:1});
  else if(kind===2)out.push({q:'Dengar, lalu pilih artinya.',say:f,o:three(m,all.map(x=>x[2])),e:f+' ('+r+') = '+m+'.'});
  else out.push({q:'Apa artinya?',show:f,sub:r,o:three(m,all.map(x=>x[2])),e:f+' ('+r+') = '+m+'.'});
 }
 return out.slice(0,n);
}
function langHard(c,u){
 const out=[],d=mix(u.d||[]),prev=units(c).flatMap(x=>x.d||[]);
 for(const [f,r,m] of d.slice(0,2)){const tok=f.split(' ');if(tok.length>1)out.push({q:'Susun: “'+m+'”',type:'ord',a:tok,e:joinT(c,f)+' ('+r+')'})}
 for(const [f,r,m] of d.slice(2,3))out.push({q:'Apa maksud kalimat ini?',show:joinT(c,f),o:three(m,[...u.d,...mix(prev).slice(0,6)].map(x=>x[2])),e:r+' = '+m});
 const q=mix((u.q||[]).map(parse));out.push(...q.slice(0,5-out.length));
 if(out.length<5)out.push(...langEasy(c,u,8).filter(x=>x.fl).slice(0,5-out.length));
 if(out.length<5)out.push(...langEasy(c,u,5-out.length));
 return mix(out).slice(0,5);
}
function make(c,u,n,hard){
 if(c.lang)return hard?langHard(c,u):langEasy(c,u,n);
 if(hard&&u.uji)return u.uji();
 if(u.g){const out=[];for(let i=0;i<60&&out.length<n;i++){const q=u.g(hard,out.length);if(!out.some(x=>x.q===q.q&&x.vis===q.vis&&String(x.a??x.o[0])===String(q.a??q.o[0])))out.push(q)}return out}
 const bank=(hard?u.q:u.c).map(parse),r=rec(c.id),key=u.id+(hard?'!':'');r.seen=r.seen||{};
 const seen=r.seen[key]||[];const order=mix(bank).sort((a,b)=>seen.indexOf(a.q)-seen.indexOf(b.q));
 let out=order.slice(0,n);if(out.length<n)out=out.concat(mix((hard?u.c:u.q).map(parse)).slice(0,n-out.length));
 r.seen[key]=[...seen.filter(q=>!out.some(x=>x.q===q)),...out.map(x=>x.q)];return mix(out);
}
function checkin(c){
 const r=rec(c.id),byId=new Map(units(c).map(u=>[u.id,u])),h=r.last.filter(id=>byId.has(id));if(!h.length)return [];
 const total=Math.min(15,10+Math.max(0,h.length-1)),last=byId.get(h[h.length-1]),old=h.slice(0,-1).reverse();
 const focus=old.length?Math.ceil(total*.6):total;let out=[];
 const add=(u,n)=>{for(let k=0;k<6&&n>0;k++){for(const q of make(c,u,n,false)){if(n>0){out.push({...q,from:u.t});n--}}}};
 add(last,focus);
 for(let i=out.length;i<total;i++){const w=old.map((_,j)=>1/(j+1)),sum=w.reduce((a,b)=>a+b,0);let x=Math.random()*sum,j=0;while(j<w.length-1&&(x-=w[j])>0)j++;add(byId.get(old[j]),1)}
 return mix(out).slice(0,total);
}
KK.courseTools={parse,make,checkin,units,open,passed,rec,PASS};

/* ---- tampilan ---- */
let root,C,busy=0;
const go=h=>{location.hash='#/'+h};
const b=(act,label,cls='btn',at='')=>'<button type="button" class="'+cls+'" data-a="'+act+'" '+at+'>'+label+'</button>';
const spk='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
const lock='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="3" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>';
const tick='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 13l5 5L20 6" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const fl=(s,cls='')=>'<bdi class="fl '+cls+'" lang="'+(C.lang||'id')+'" dir="'+(C.rtl?'rtl':'ltr')+'">'+esc(s)+'</bdi>';
/* huruf Arab di tengah kalimat Indonesia diisolasi supaya koma dan urutannya tidak terbalik */
const bi=s=>C.rtl?s.replace(/[\u0600-\u06FF]+(?: [\u0600-\u06FF]+)*/g,'<bdi lang="ar">$&</bdi>'):s;
const top=(back,label)=>'<nav class="crumbs"><a class="pill" href="#/'+back+'">←<span> '+label+'</span></a></nav>';
const note=(m)=>{const e=root.querySelector('#say');if(e)e.textContent=m};
const sayIt=s=>{const ok=U.speak(joinT(C,s),C.lang||'id-ID',()=>note(C.lang?'Suara '+C.name+' belum terpasang di perangkat ini. Pakai cara baca latinnya dulu.':'Suara belum tersedia. Minta pendamping membacakan.'));return ok};

/* tugas praktik (KK.labs) dihentikan saat soal berganti atau halaman ditinggalkan */
let henti=null;KK.labStop=()=>{const f=henti;henti=null;if(f)f()};KK.labJaga=f=>{KK.labStop();henti=f};
KK.renderCourse=(el,id,path)=>{
 KK.labStop();
 root=el;C=KK.C[id];busy++;U.hush();root.onclick=null;root.style.setProperty('--c',C.col);root.style.setProperty('--c2',C.col2);
 const r=rec(id);
 if(path[0]==='cek')return daily();
 if(C.sub&&C.sub[path[0]])return C.sub[path[0]](el,path.slice(1));
 const lv=C.levels.find(l=>l.id===path[0]);
 if(lv){const i=Number(path[1])-1;if(path[1]&&lv.units[i])return unit(lv,i);r.lv=lv.id;st.save()}
 home(lv||C.levels.find(l=>l.id===r.lv)||C.levels[0]);
};
function home(lv){
 const r=rec(C.id),many=C.levels.length>1,next=lv.units.findIndex(u=>!passed(C,u)),d=doneIn(C,lv),ciDone=r.ci.date===U.dkey();
 root.innerHTML='<section class="chead"><div class="wrap">'+(b=>top(b[0],b[1]))(/math|science|komputer/.test(C.id)?/sm[pa]/.test(lv.id)?['sekolah','Sekolah']:['kiddy','Kiddy']:['bahasa','Bahasa'])+'<div class="cheadin"><div><h1 tabindex="-1">'+C.title+'</h1><p>'+C.lead+'</p></div><div class="cglyph" aria-hidden="true">'+C.glyph+'</div></div></div></section><div class="wrap cbody">'+
 (many?'<div class="seg" role="group" aria-label="Pilih jenjang">'+C.levels.map(l=>'<a href="#/'+C.id+'/'+l.id+'" '+(l===lv?'aria-current="true"':'')+'><b>'+l.t+'</b><small>'+doneIn(C,l)+'/'+l.units.length+'</small></a>').join('')+'</div>':'')+
 '<div class="ctop"><div class="nextup">'+(!open(C,lv,0)?'<div><small>'+lv.t+' masih terkunci</small><b>Selesaikan '+prevLv(C,lv).t+' dulu</b><span>Sudah '+doneIn(C,prevLv(C,lv))+' dari '+prevLv(C,lv).units.length+' materi.</span></div><a class="btn" href="#/'+C.id+'/'+prevLv(C,lv).id+'">Ke '+prevLv(C,lv).t+'</a>':next<0?'<div><small>'+lv.t+'</small><b>Semua materi lulus!</b><span>Ulangi kapan pun supaya tetap ingat.</span></div>'+b('open','Ulangi dari awal','btn','data-i="0"'):'<div><small>'+(d?'Lanjutkan':'Mulai dari sini')+'</small><b>'+esc(lv.units[next].t)+'</b><span>'+esc(lv.units[next].s)+'</span></div>'+b('open',d?'Lanjut':'Mulai','btn','data-i="'+next+'"'))+'</div>'+
 '<div class="daily"><div><small>Check-in harian</small><b>'+(!r.last.length?'Buka satu materi dulu':ciDone?'Skor hari ini '+r.ci.score+'/'+r.ci.n:'10–15 soal acak')+'</b><span>'+(r.ci.streak?r.ci.streak+' hari beruntun':'Fokus ke materi terakhirmu')+'</span></div>'+(r.last.length?'<a class="btn alt" href="#/'+C.id+'/cek">'+(ciDone?'Latihan lagi':'Check-in')+'</a>':'')+'</div></div>'+(C.extra?C.extra():'')+
 '<ol class="path">'+lv.units.map((u,i)=>{const ok=passed(C,u),op=open(C,lv,i),s=r.p[u.id];return '<li class="'+(ok?'ok':op?'now':'lk')+'"><a href="#/'+C.id+'/'+lv.id+'/'+(i+1)+'"><i aria-hidden="true">'+(ok?tick:op?i+1:lock)+'</i><span><b>'+esc(u.t)+'</b><small>'+esc(u.s)+'</small></span><em>'+(ok?'Lulus '+s+'/5':op?(s!=null?'Coba lagi, '+s+'/5':'Terbuka'):'Terkunci')+'</em></a></li>'}).join('')+'</ol></div>';
 root.onclick=e=>{const x=e.target.closest('[data-a=open]');if(x)go(C.id+'/'+lv.id+'/'+(Number(x.dataset.i)+1))};
}
function unit(lv,i){
 const u=lv.units[i],r=rec(C.id);
 if(!open(C,lv,i)){
  const pl=i===0||!open(C,lv,0)?prevLv(C,lv):null,L=pl||lv,f=Math.max(0,L.units.findIndex(x=>!passed(C,x)));
  root.innerHTML='<div class="wrap narrow">'+top(C.id+'/'+lv.id,'Semua materi')+'<section class="panel mid"><div class="lockbig">'+lock+'</div><h1 tabindex="-1">'+esc(u.t)+' masih terkunci</h1><p>'+(pl?'Selesaikan dulu semua materi '+pl.t+'.':'Lulus dulu mini-test materi sebelumnya, minimal 4 dari 5 benar.')+'</p><a class="btn" href="#/'+C.id+'/'+L.id+'/'+(f+1)+'">Lanjut ke '+esc(L.units[f].t)+'</a></section></div>';return;
 }
 r.last=[...r.last.filter(x=>x!==u.id),u.id];st.save();
 const ex=u.v?'<h2>'+(u.k==='script'?'Huruf':'Kosakata')+'</h2><div class="vgrid'+(u.k==='script'?' sc':'')+'">'+u.v.map((v,j)=>'<button type="button" class="vc" data-a="say" data-s="'+esc(v[0])+'">'+(u.k!=='script'&&KK.gb?KK.gb.cari(v[2]):'')+fl(v[0])+'<b>'+esc(v[1])+'</b><small>'+esc(v[2]||'')+'</small></button>').join('')+'</div>'+
  (u.k==='script'?'<h2>Coba tulis</h2><div class="padwrap"><canvas id="pad" width="560" height="560" aria-label="Bidang menulis huruf"></canvas><div class="padctl"><div class="glyphs">'+u.v.map((v,j)=>b('glyph',fl(v[0]),'gl','data-i="'+j+'" aria-label="Tulis '+esc(v[1])+'"')).join('')+'</div><p id="padmsg" role="status">Tebalkan hurufnya dengan jari.</p>'+b('wipe','Hapus coretan','btn alt')+'</div></div>':'')+
  (u.d?'<h2>Dalam kalimat</h2><div class="dlg">'+u.d.map((d,j)=>'<button type="button" class="line" data-a="say" data-s="'+esc(d[0])+'">'+spk+'<span>'+fl(joinT(C,d[0]))+'<b>'+esc(d[1])+'</b><small>'+esc(d[2])+'</small></span></button>').join('')+'</div>':''):
  (u.ex?'<h2>Contoh</h2><div class="exs">'+u.ex.map(x=>'<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('')+'</div>':'');
 const g=u.lab&&KK.GAME_NAMES&&KK.GAME_NAMES[u.lab];
 root.innerHTML='<div class="wrap narrow">'+top(C.id+'/'+lv.id,'Semua materi')+'<article class="panel lesson"><p class="where">'+(C.levels.length>1?lv.t+', materi ':'Materi ')+(i+1)+' dari '+lv.units.length+'</p><h1 tabindex="-1">'+esc(u.t)+'</h1><p class="lead">'+esc(u.s)+'</p>'+
 (C.lang?'':b('read',spk+' Bacakan','btn alt sm'))+(KK.gambarkan?KK.gambarkan(u.id,u.pic||KK.PICS[u.id]):u.pic?'<div class="fig">'+(typeof u.pic==='function'?u.pic():u.pic)+'</div>':'')+
 '<div class="theory">'+u.th.map(t=>'<p>'+bi(t)+'</p>').join('')+'</div>'+ex+(g?'<a class="labgo" href="#/main/'+u.lab+'"><b>Coba di Ruang Main: '+g+'</b><span>Pegang langsung konsepnya.</span></a>':'')+
 '<p id="say" role="status" class="saynote"></p><div class="go">'+(u.lat?b('lab','Praktik dulu','btn alt')+b('prac','Latihan soal','btn alt'):b('prac','Latihan dulu','btn alt'))+b('mini','Mini-test, 5 '+(u.uji?'tugas':'soal'),'btn')+'</div><p class="rule">Lulus dengan 4 dari 5 benar untuk membuka materi berikutnya.'+(r.p[u.id]!=null?' Nilai terbaikmu '+r.p[u.id]+'/5.':'')+'</p></article><section id="quiz"></section></div>';
 const q=()=>root.querySelector('#quiz');
 root.onclick=e=>{const x=e.target.closest('[data-a]');if(!x||x.disabled)return;const a=x.dataset.a;
  if(a==='say'){sayIt(x.dataset.s)}
  if(a==='read')U.speak([u.t,u.s,...u.th].join('. ').replace(/<[^>]+>/g,''),'id-ID',()=>note('Suara belum tersedia di perangkat ini.'));
  if(a==='glyph')pad(u.v[x.dataset.i]);if(a==='wipe')pad();
  if(a==='prac')quiz(q(),make(C,u,5,false),{name:'Latihan',done:(s,n)=>({t:s+' dari '+n+' benar',p:s>=n-1?'Sudah siap untuk mini-test.':'Baca lagi teorinya, lalu coba sekali lagi.',btns:b('prac','Latihan lagi','btn alt')+b('mini','Mini-test')})});
  if(a==='lab')quiz(q(),u.lat(),{name:'Praktik',done:(s,n)=>({t:s+' dari '+n+' tugas beres',p:s>=n-1?'Tanganmu sudah siap untuk mini-test.':'Coba sekali lagi pelan-pelan. Tidak ada batas waktu di sini.',btns:b('lab','Praktik lagi','btn alt')+b('mini','Mini-test')})});
  if(a==='mini')quiz(q(),make(C,u,5,true),{name:'Mini-test',done:s=>{
   const was=passed(C,u);r.p[u.id]=Math.max(r.p[u.id]||0,s);st.save();const ok=s>=PASS,nx=i+1<lv.units.length;
   if(ok&&!was)U.confetti();
   return {t:s+' dari 5 benar',p:ok?(nx?'Lulus! '+lv.units[i+1].t+' sekarang terbuka.':'Lulus! Semua materi '+lv.t+' selesai.'):'Butuh 4 benar untuk lulus. Soalnya akan berganti saat kamu mencoba lagi.',btns:b('mini','Ulangi','btn '+(ok?'alt':''))+(ok?'<a class="btn" href="#/'+C.id+'/'+lv.id+(nx?'/'+(i+2):'')+'">'+(nx?'Materi berikutnya':'Lihat semua materi')+'</a>':'')};
  }});
 };
 if(u.k==='script')pad(u.v[0]);
}
/* Papan tulis: seberapa penuh huruf tertutup coretan, dan seberapa banyak yang keluar garis. */
let padNow=null;
function pad(v){
 const c=root.querySelector('#pad');if(!c)return;if(v)padNow=v;const g=c.getContext('2d',{willReadFrequently:true}),W=c.width,m=root.querySelector('#padmsg');
 const mask=document.createElement('canvas');mask.width=mask.height=W;const k=mask.getContext('2d',{willReadFrequently:true});
 const chars=[...padNow[0]].length;k.font='600 '+(chars>1?230:C.rtl?330:380)+'px "Noto Naskh Arabic","Noto Sans JP","Noto Sans SC","Yu Gothic","Microsoft YaHei","Segoe UI",sans-serif';k.textAlign='center';k.textBaseline='alphabetic';
 const bx=k.measureText(padNow[0]),hh=bx.actualBoundingBoxAscent+bx.actualBoundingBoxDescent;k.fillText(padNow[0],W/2,W/2+hh/2-bx.actualBoundingBoxDescent);
 g.clearRect(0,0,W,W);g.globalAlpha=.16;g.drawImage(mask,0,0);g.globalAlpha=1;
 const md=k.getImageData(0,0,W,W).data,ink=document.createElement('canvas');ink.width=ink.height=W;const n=ink.getContext('2d',{willReadFrequently:true});
 n.lineCap=n.lineJoin='round';n.lineWidth=40;n.strokeStyle=C.col;g.lineCap=g.lineJoin='round';g.lineWidth=40;g.strokeStyle=C.col;
 let p=null,won=false;m.textContent='Tebalkan '+padNow[0]+' ('+padNow[1]+') dengan jari.';
 const at=e=>{const q=c.getBoundingClientRect();return [(e.clientX-q.left)*W/q.width,(e.clientY-q.top)*W/q.height]};
 c.onpointerdown=e=>{e.preventDefault();p=at(e);try{c.setPointerCapture(e.pointerId)}catch(_){}};
 c.onpointermove=e=>{if(!p)return;const q=at(e);for(const x of [g,n]){x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke()}p=q};
 c.onpointerup=c.onpointercancel=()=>{if(!p)return;p=null;if(won)return;const id=n.getImageData(0,0,W,W).data;let a=0,h=0,o=0;for(let i=3;i<md.length;i+=16){const t=md[i]>90,d=id[i]>90;if(t)a++;if(t&&d)h++;if(!t&&d)o++}
  if(h/a>.82&&o<a*2.4){won=true;sfx.ok();m.textContent='Rapi! '+padNow[0]+' dibaca “'+padNow[1]+'”.';sayIt(padNow[0])}else if(o>=a*2.4)m.textContent='Coretannya banyak keluar garis. Hapus, lalu coba pelan-pelan.';else m.textContent='Lanjutkan, '+Math.round(h/a*100)+'% tertutup.'};
}
function daily(){
 const r=rec(C.id),items=checkin(C);
 if(!items.length){go(C.id);return}
 root.innerHTML='<div class="wrap narrow">'+top(C.id,'Semua materi')+'<h1 class="dh" tabindex="-1">Check-in harian</h1><p class="lead">'+items.length+' soal. Paling banyak dari materi terakhir, sisanya mengulang yang lama.</p><p id="say" role="status" class="saynote"></p><section id="quiz"></section></div>';
 quiz(root.querySelector('#quiz'),items,{name:'Check-in',still:1,done:(s,n)=>{
  const t=U.dkey(),y=new Date();y.setDate(y.getDate()-1);
  if(r.ci.date!==t){r.ci={date:t,score:s,n,streak:r.ci.date===U.dkey(y)?(r.ci.streak||0)+1:1};st.save();U.confetti()}
  return {t:s+' dari '+n+' benar',p:r.ci.streak+' hari beruntun. Sampai ketemu besok!',btns:'<a class="btn" href="#/'+C.id+'">Kembali belajar</a>'};
 }});
}
/* ---- kuis ---- */
function quiz(el,items,opt){
 const token=++busy;let i=0,score=0;U.hush();KK.labStop();
 const show=()=>{
  KK.labStop();const it=items[i],type=it.type||(it.a!=null?'num':'o');let ord=[],val='',locked=false;
  const opts=type==='o'?mix(it.o.map((_,j)=>j)):type==='ord'?mix(it.a.map((_,j)=>j)):[];
  if(type==='ord'&&opts.length>1&&opts.every((x,j)=>x===j))opts.push(opts.shift());
  el.innerHTML='<div class="panel qz"><div class="qtop"><b>'+opt.name+'</b><div class="dots" aria-label="Soal '+(i+1)+' dari '+items.length+'">'+items.map((_,j)=>'<i class="'+(j<i?'d':j===i?'n':'')+'"></i>').join('')+'</div></div>'+(it.from?'<p class="from">'+esc(it.from)+'</p>':'')+
  (it.vis?'<div class="fig">'+it.vis+'</div>':'')+(it.show?'<div class="show">'+fl(it.show)+(it.sub?'<small>'+esc(it.sub)+'</small>':'')+'</div>':'')+'<h2 class="qq" tabindex="-1">'+(it.html?it.q:bi(esc(it.q)))+'</h2>'+(it.say?b('hear',spk+' Putar suara','btn alt sm'):'')+
  (type==='o'?'<div class="opts'+(it.big?' big':'')+(it.o.every(x=>String(x).length<9)?' short':'')+'">'+opts.map(j=>b('o',it.fl?fl(it.o[j]):(it.html?it.o[j]:bi(esc(it.o[j]))),'opt','data-i="'+j+'"')).join('')+'</div>':
  type==='num'?'<output class="num" id="num">&nbsp;</output><div class="keys">'+['1','2','3','4','5','6','7','8','9','−','0','⌫'].map(k=>b('k',k,'key','data-k="'+k+'"'+(k==='⌫'?' aria-label="Hapus angka"':''))).join('')+'</div>'+b('chk','Periksa','btn wide'):type==='lab'?'<div class="kx-t"></div>':
  '<div class="slot" id="slot" dir="'+(C.rtl?'rtl':'ltr')+'"></div><div class="toks" dir="'+(C.rtl?'rtl':'ltr')+'">'+opts.map(j=>b('t',fl(it.a[j]),'tok','data-i="'+j+'"')).join('')+'</div>'+b('undo','Batalkan satu','btn alt sm'))+
  '<div class="fb" role="status"></div></div>';
  const $=s=>el.querySelector(s),end=(ok,m)=>{
   if(locked)return;locked=true;if(ok){score++;sfx.ok()}else{sfx.no();U.buzz(40)}
   el.querySelectorAll('.opt,.key,.tok,[data-a=chk],[data-a=undo]').forEach(x=>x.disabled=true);
   const ans=type==='lab'?'':type==='o'?(it.html?String(it.o[0]).replace(/<[^>]+>/g,''):it.o[0]):type==='num'?String(it.a).replace('-','−'):joinT(C,it.a.join(' '));
   $('.fb').innerHTML='<div class="'+(ok?'yes':'nope')+'"><p><b>'+(ok?pick(['Tepat!','Betul!','Mantap!','Yes, benar!']):(type==='lab'?'Belum berhasil.':'Belum tepat.'))+'</b> '+(ok||type==='lab'?'':'Jawabannya '+(type==='ord'||it.fl?fl(ans):bi(esc(ans)))+'. ')+(m?esc(m):it.e?(it.html?it.e:bi(esc(it.e))):'')+'</p>'+b('nx',i+1<items.length?'Soal berikutnya':'Lihat hasil')+'</div>';
   const n=$('[data-a=nx]');if(type==='lab'){n.disabled=true;setTimeout(()=>{n.disabled=false;if(n.isConnected)n.focus({preventScroll:true})},600)}else n.focus({preventScroll:true});$('.fb').scrollIntoView({block:'nearest',behavior:U.calm()?'auto':'smooth'});
  };
  const paint=()=>{if(type==='num')$('#num').textContent=val.replace('-','−')||'\u00a0';if(type==='ord'){$('#slot').innerHTML=ord.map(j=>fl(it.a[j])).join('');el.querySelectorAll('.tok').forEach(x=>x.disabled=ord.includes(+x.dataset.i))}};
  el.onclick=e=>{const x=e.target.closest('[data-a]');if(!x||x.disabled||token!==busy&&!el.isConnected)return;const a=x.dataset.a;
   if(['prac','mini','lab'].includes(a))return;e.stopPropagation();
   if(a==='hear')U.speak(joinT(C,it.say),C.lang||'id-ID',()=>{$('.fb').textContent='Suara tidak tersedia. Kata tadi: '+joinT(C,it.say)});
   if(a==='o'){const j=+x.dataset.i;x.classList.add(j===0?'good':'bad');if(j)el.querySelector('.opt[data-i="0"]').classList.add('good');end(j===0)}
   if(a==='k'){sfx.tap();const k=x.dataset.k;if(k==='⌫')val=val.slice(0,-1);else if(k==='−')val=val[0]==='-'?val.slice(1):'-'+val;else if(val.length<8)val+=k;paint()}
   if(a==='chk'&&/\d/.test(val))end(Number(val)===Number(it.a));
   if(a==='t'){sfx.pop();ord.push(+x.dataset.i);paint();if(ord.length===it.a.length)end(ord.map(j=>it.a[j]).join(' ')===it.a.join(' '))}
   if(a==='undo'){ord.pop();paint()}
   if(a==='nx'){if(++i<items.length){show();return}const z=opt.done(score,items.length);st.save();if(score===items.length)sfx.win();
    el.innerHTML='<div class="panel mid result"><div class="score" style="--p:'+score/items.length+'"><b>'+score+'</b><small>/'+items.length+'</small></div><h2 tabindex="-1">'+z.t+'</h2><p>'+esc(z.p)+'</p><div class="go">'+z.btns+'</div></div>';el.querySelector('h2').focus({preventScroll:true})}
  };
  /* alat praktik dipasang dulu supaya halaman sudah setinggi isinya sebelum digulir */
  if(type==='lab')henti=KK.labPasang($('.kx-t'),it,end);
  if(!(opt.still&&i===0)){el.querySelector('.qq').focus({preventScroll:true});el.scrollIntoView({block:'start',behavior:i||U.calm()?'auto':'smooth'})}
  if(it.say)U.speak(joinT(C,it.say),C.lang||'id-ID');
 };
 show();
}
}
