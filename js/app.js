/* ur.learning: aplikasi utama */
{
const {LV,P,Q,COURSE,EX}=KK;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const starTxt=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const L4='ABCD';
const KEY='kotakata-v1';
const S={lvl:0,cl:0,coins:0,stars:{},les:{},fins:{},ex:{},hist:[],ci:{}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const starsOf=(l,id)=>S.stars[l+'-'+id]||0;
const starsFor=l=>P.reduce((a,p)=>a+starsOf(l,p.id),0);
const lesDone=l=>COURSE[l].les.filter(x=>(S.les[x.id]||0)>=4).length;
const modal=$('modal'),sheet=$('sheet');
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const today=()=>{const d=new Date();return d.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})};
const SPK='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

/* ---------- suara ---------- */
const tts='speechSynthesis' in window;
let voices=[];const live=[];
const loadV=()=>{try{voices=speechSynthesis.getVoices().filter(v=>/^en[-_]/i.test(v.lang))}catch(e){}};
if(tts){loadV();try{speechSynthesis.onvoiceschanged=loadV}catch(e){}}
function speak(lines,done){
 if(!tts){done&&done();return}
 if(typeof lines==='string')lines=[['N',lines]];
 if(window.BICARA){const f=()=>done&&done();BICARA.putar(lines.map(([s,t])=>({t:String(t).replace(/_{2,}/g,'blank').replace(/[()]/g,''),l:'en-US',r:.92,pria:s==='M'})),{selesai:f,gagal:f,putus:f});return}
 try{speechSynthesis.cancel()}catch(e){}
 const vm=voices.find(v=>/david|daniel|alex|fred|guy|male/i.test(v.name)&&!/female/i.test(v.name))||voices[0];
 const vw=voices.find(v=>/zira|samantha|susan|karen|aria|jenny|female/i.test(v.name))||voices[1]||voices[0];
 live.length=0;
 lines.forEach(([s,t],i)=>{const u=new SpeechSynthesisUtterance(String(t).replace(/_{2,}/g,'blank').replace(/[()]/g,''));u.lang='en-US';u.rate=.92;
  if(s==='M'){u.pitch=.85;if(vm)u.voice=vm}else if(s==='W'){u.pitch=1.15;if(vw)u.voice=vw}else if(voices[0])u.voice=voices[0];
  if(i===lines.length-1&&done){u.onend=done;u.onerror=done}live.push(u);speechSynthesis.speak(u)})}
let AC=null;
function beep(ok){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const now=AC.currentTime;(ok?[523,784]:[233,185]).forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t0=now+i*.12;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.16,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+.25);o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+.3)})}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say)});

/* ---------- navigasi ---------- */
const VIEWS=['belajar','kota','ujian'];
let view='belajar',town=null;
function go(v){
 if(!VIEWS.includes(v))v='belajar';view=v;
 VIEWS.forEach(n=>{$('v-'+n).hidden=n!==v;const t=document.querySelector(`.tab[data-v="${n}"]`);if(n===v)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current')});
 if(location.hash!=='#'+v)history.replaceState(null,'','#'+v);
 if(v==='kota'){if(!town)initTown();town.setActive(true)}else if(town)town.setActive(false);
 if(v==='belajar')renderLearn();if(v==='ujian')renderExams();if(v==='kota')renderTown()}
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>go(t.dataset.v));
addEventListener('hashchange',()=>go(location.hash.slice(1)));
function hud(){$('hCoin').textContent=S.coins+' koin';renderCI()}

/* ---------- komponen soal ---------- */
const kind=it=>it.t||(it.s?'order':it.e?'err':it.g?'gap':'mc');
const taskOf=it=>it.q||(it.s?'Susun kata jadi kalimat yang benar.':'Pilih jawaban yang paling tepat.');
function errHtml(e){return esc(e).replace(/\{([A-D])\|([^}]*)\}/g,(m,l,t)=>`<span class="u">${t}<sub>${l}</sub></span>`)}
// mode langsung (latihan): jawab sekali, langsung ada penjelasan
function interact(box,it,cb){
 if(it.s){
  const w=it.s.split(' ');let ord=shuffle(w.map((_,j)=>j));if(w.length>1)while(ord.every((v,j)=>w[v]===w[j]))ord=shuffle(ord);
  let ans=[],done=false;
  const draw=()=>{
   box.innerHTML=`<div class="ans" lang="en">${ans.map((j,k)=>`<button class="chip" data-k="${k}">${esc(w[j])}</button>`).join('')}</div>
   <div class="pool" lang="en">${ord.map(j=>`<button class="chip${ans.includes(j)?' used':''}" data-j="${j}"${ans.includes(j)?' tabindex="-1" aria-hidden="true"':''}>${esc(w[j])}</button>`).join('')}</div>
   <div class="acts"><button class="sec" data-r>Ulang</button><button class="btn" data-c${ans.length<w.length?' disabled':''}>Cek jawaban</button></div>`;
   if(done){box.querySelectorAll('button').forEach(b=>b.disabled=true);return}
   box.querySelectorAll('.ans .chip').forEach(b=>b.onclick=()=>{ans.splice(+b.dataset.k,1);draw()});
   box.querySelectorAll('.pool .chip:not(.used)').forEach(b=>b.onclick=()=>{ans.push(+b.dataset.j);draw();(box.querySelector('.pool .chip:not(.used)')||box.querySelector('[data-c]')).focus()});
   box.querySelector('[data-r]').onclick=()=>{ans=[];draw()};
   box.querySelector('[data-c]').onclick=()=>{done=true;const ok=ans.map(j=>w[j]).join(' ')===it.s;draw();cb(ok,it.s)}};
  draw();const f=box.querySelector('.pool .chip');if(f)f.focus();return}
 const o=shuffle(it.o.map((t,j)=>({t,j})));
 box.innerHTML=`<div class="opts">${o.map((v,k)=>`<button class="opt" data-j="${v.j}" lang="en"><b>${k+1}</b>${esc(v.t)}</button>`).join('')}</div>`;
 const bs=[...box.querySelectorAll('.opt')];
 bs.forEach(b=>b.onclick=()=>{const ok=b.dataset.j==='0';bs.forEach(c=>{c.disabled=true;if(c.dataset.j==='0')c.classList.add('ok')});if(!ok)b.classList.add('no');cb(ok,it.o[0])});
 bs[0].focus()}
function quickQuiz(el,items,o){
 let i=0,ok=0;
 const step=()=>{const it=items[i];
  el.innerHTML=`${o.head?o.head(it):''}<p class="task">${esc(taskOf(it))}</p><div class="qb"></div><div class="fb" aria-live="polite"></div>
  <div class="foot"><div class="dots" aria-label="Soal ${i+1} dari ${items.length}">${items.map((_,j)=>`<i class="${j<i?'d':j===i?'c':''}"></i>`).join('')}</div><button class="btn nx" hidden>Lanjut</button></div>`;
  const fb=el.querySelector('.fb'),nx=el.querySelector('.nx');
  interact(el.querySelector('.qb'),it,(good,right)=>{
   if(good){ok++;S.coins+=10;save();hud()}beep(good);if(o.onAnswer)o.onAnswer(it,good);
   fb.innerHTML=`<div class="fbx ${good?'ok':'no'}"><b>${good?'Benar!':'Belum tepat.'}</b> ${good?'':`Jawaban yang benar: <b lang="en">${esc(right)}</b>${/[.?!,]$/.test(right)?'':'.'} `}${esc(it.w)}</div>`;
   nx.hidden=false;nx.textContent=i===items.length-1?'Lihat hasil':'Lanjut';nx.focus()});
  nx.onclick=()=>{i++;i<items.length?step():o.onDone(ok,items.length)};
  if(o.bind)o.bind(el,it)};
 step()}

/* ---------- BELAJAR ---------- */
let cur=-1;
const CL=()=>COURSE[S.cl];
// kunci: pelajaran terbuka kalau pelajaran sebelumnya lulus (mini-test >= 4/5),
// level terbuka kalau ujian akhir level prasyaratnya lulus (>= 15/20)
const REQ=[null,0,1,2,2];
const passed=id=>(S.les[id]||0)>=4;
const finPassed=ci=>(S.fins[ci]||0)>=15;
const lvOpen=ci=>REQ[ci]==null||finPassed(REQ[ci]);
const lesOpen=(ci,i)=>lvOpen(ci)&&(i===0||passed(COURSE[ci].les[i-1].id));
const finOpen=ci=>lvOpen(ci)&&COURSE[ci].les.every(l=>passed(l.id));
const LOCK='<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h1zm2 0h6V7a3 3 0 0 0-6 0v3z"/></svg>';
const segTxt=(c,i)=>lvOpen(i)?`${c.c} · ${lesDone(i)}/${c.les.length} lulus`:`${LOCK} Terkunci`;
function renderLearn(){
 const C=CL();
 if(cur<0){cur=C.les.findIndex((l,i)=>!passed(l.id)&&lesOpen(S.cl,i));if(cur<0)cur=Math.max(0,C.les.findIndex((l,i)=>!lesOpen(S.cl,i))-1);if(cur<0)cur=0}
 $('cSeg').innerHTML=COURSE.map((c,i)=>`<button class="seg${lvOpen(i)?'':' lk'}" data-i="${i}" aria-pressed="${i===S.cl}"><b>${c.n}</b><small>${segTxt(c,i)}</small></button>`).join('');
 $('cSeg').querySelectorAll('.seg').forEach(b=>b.onclick=()=>{S.cl=+b.dataset.i;cur=-1;save();renderLearn()});
 renderCI();renderSide();renderLesson();renderCov()}
function renderSide(){
 const C=CL(),n=lesDone(S.cl),fb=S.fins[S.cl]||0,fo=finOpen(S.cl);
 $('lProg').innerHTML=`<div class="pbar"><i style="width:${n/C.les.length*100}%"></i></div><span>${C.n}: ${n} dari ${C.les.length} pelajaran lulus${fb?` · Ujian akhir terbaik ${fb}/20`:''}</span>`;
 $('lesList').innerHTML=C.les.map((l,i)=>{const sc=S.les[l.id],op=lesOpen(S.cl,i);return `<button class="lesb${op?'':' lk'}" data-i="${i}"${i===cur?' aria-current="true"':''}><span class="n">${i+1}</span><span>${esc(l.t)}</span><span class="${sc>=4?'okk':'st'}">${!op?LOCK:sc==null?'':sc>=4?'Lulus':sc+'/5'}</span></button>`}).join('')+
  `<button class="lesb fin${fo?'':' lk'}" id="finGo"><span class="n">★</span><span>Ujian akhir ${C.n}<small>20 soal · 15 menit · lulus minimal 15</small></span><span class="${fb>=15?'okk':'st'}">${!fo&&!fb?LOCK:fb?fb+'/20':''}</span></button>`;
 $('lesList').querySelectorAll('.lesb[data-i]').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;if(lesOpen(S.cl,cur))markStudied(CL().les[cur].id);renderLearn();$('lesson').scrollIntoView({block:'start',behavior:'smooth'})});
 $('finGo').onclick=startFinal}
function lockCard(title,msg,btn,go){
 $('lesson').innerHTML=`<div class="lock"><p class="lkic">${LOCK.replace(/14/g,'40')}</p><h2>${esc(title)}</h2><p class="lead">${esc(msg)}</p>${btn?`<div class="acts"><button class="btn" id="lkGo">${esc(btn)}</button></div>`:''}</div>`;
 const g=$('lkGo');if(g)g.onclick=go}
function renderLesson(){
 const C=CL(),l=C.les[cur];
 if(!lvOpen(S.cl)){const P=COURSE[REQ[S.cl]];return lockCard(`Level ${C.n} masih terkunci`,`Lulus ujian akhir ${P.n} dulu (minimal 15 dari 20 benar) untuk membuka level ini.`,`Buka teori ${P.n}`,()=>{S.cl=REQ[S.cl];cur=-1;save();renderLearn()})}
 if(!lesOpen(S.cl,cur)){const pv=C.les[cur-1],fi=C.les.findIndex((x,i)=>!passed(x.id)&&lesOpen(S.cl,i)),fr=C.les[fi];return lockCard(`${l.t} masih terkunci`,`Lulus mini-test "${pv.t}" dulu (minimal 4 dari 5 benar) untuk membuka pelajaran ini.${fr&&fr!==pv?` Kamu sekarang ada di pelajaran "${fr.t}".`:''}`,fr?`Lanjutkan: ${fr.t}`:'',()=>{cur=fi;markStudied(fr.id);renderLearn()})}
 $('lesson').innerHTML=`<p class="kick">Pelajaran ${cur+1} dari ${C.les.length} · ${C.n} (${C.c})</p><h2>${esc(l.t)}</h2><p class="lead">${esc(l.s)}</p>
 ${KK.gambarkan?KK.gambarkan(l.id):''}
 <h3>Rumus</h3><ul class="fx">${l.f.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 <h3>Contoh</h3><div class="exs">${l.ex.map(([en,id])=>`<div class="exr"><div><b lang="en">${esc(en)}</b><span>${esc(id)}</span></div>${tts?`<button class="say" data-say="${esc(en)}" aria-label="Dengar: ${esc(en)}">${SPK}Dengar</button>`:''}</div>`).join('')}</div>
 <h3>Kesalahan umum</h3><div class="mis">${l.mis.map(([a,b,c])=>`<div class="mr"><s lang="en">${esc(a)}</s><span aria-hidden="true">→</span><b lang="en">${esc(b)}</b>${c?`<small>${esc(c)}</small>`:''}</div>`).join('')}</div>
 <div class="mt" id="mt"><div class="mth"><div><h3>Mini-test</h3><p>5 soal dari variasi acak materi ini. Setiap percobaan mendapat paket berbeda; soalnya lebih menantang daripada check-in harian. Lulus kalau benar minimal 4${C.les[cur+1]?', dan pelajaran berikutnya baru terbuka setelah lulus':''}.${S.les[l.id]!=null?` Nilai terbaikmu: ${S.les[l.id]}/5.`:''}</p></div><button class="btn" id="mtGo">${S.les[l.id]!=null?'Ulangi mini-test':'Mulai mini-test'}</button></div></div>`;
 $('lesson').querySelectorAll('.adg [data-a=say]').forEach(x=>x.onclick=()=>tts&&speak?speak(x.dataset.s):0);
 $('mtGo').onclick=()=>runMini(cur)}
function runMini(i){
 const C=CL(),l=C.les[i],el=$('mt');if(!lesOpen(S.cl,i))return;markStudied(l.id);
 quickQuiz(el,KK.buildMini(l),{onDone:(ok,n)=>{
  S.les[l.id]=Math.max(S.les[l.id]||0,ok);save();
  const pass=ok>=4,nx=C.les[i+1],fo=finOpen(S.cl);
  el.innerHTML=`<div class="res"><p class="big">${ok}/${n}</p><p><b>${pass?'Lulus!':'Belum lulus.'}</b> ${pass?(nx?'Pelajaran berikutnya sudah terbuka.':'Semua pelajaran di level ini selesai.'):'Butuh minimal 4 benar untuk membuka pelajaran berikutnya. Baca lagi rumus dan contohnya, lalu coba lagi.'}</p>
  <div class="acts">${pass&&nx?`<button class="btn" id="mNext">Lanjut: ${esc(nx.t)}</button>`:''}${!nx&&fo?`<button class="btn" id="mFin">Ikut ujian akhir ${C.n}</button>`:''}<button class="sec" id="mAgain">Ulangi mini-test</button>${pass?'':'<button class="sec" id="mTop">Baca teori lagi</button>'}</div></div>`;
  const b=$('mNext');if(b)b.onclick=()=>{cur=i+1;markStudied(nx.id);renderLearn();$('lesson').scrollIntoView({block:'start',behavior:'smooth'})};
  const f=$('mFin');if(f)f.onclick=startFinal;
  $('mAgain').onclick=()=>runMini(i);const t=$('mTop');if(t)t.onclick=()=>$('lesson').scrollIntoView({block:'start',behavior:'smooth'});
  renderLearnHead();renderSide();(b||f||$('mAgain')).focus()}})}
function renderLearnHead(){$('cSeg').querySelectorAll('.seg').forEach((b,i)=>{b.querySelector('small').innerHTML=segTxt(COURSE[i],i);b.classList.toggle('lk',!lvOpen(i))})}
function startFinal(){
 const C=CL();
 if(!finOpen(S.cl)){const left=C.les.filter(l=>!passed(l.id)).length;
  if(!lvOpen(S.cl))return renderLesson();
  return lockCard(`Ujian akhir ${C.n} masih terkunci`,`Selesaikan dulu semua mini-test di level ini. Masih ada ${left} pelajaran yang belum lulus.`,'Buka pelajaran yang belum lulus',()=>{cur=-1;renderLearn()})}
 runExam({id:'final',lv:S.cl,name:'Ujian akhir '+C.n,score:'final',sections:[{name:`Tata bahasa ${C.n} (${C.c})`,time:900,desc:`20 soal dari semua pelajaran ${C.n}. Lulus kalau benar minimal 15${S.cl<COURSE.length-1?', dan level berikutnya baru terbuka setelah lulus':''}. Penjelasan muncul di akhir.`,items:shuffle(C.fin).slice(0,20)}]})}


/* ---------- CHECK-IN HARIAN ---------- */
const LID={};COURSE.forEach((c,ci)=>c.les.forEach((l,i)=>{LID[l.id]={l,ci,i}}));
const dkey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const yday=()=>{const d=new Date();d.setDate(d.getDate()-1);return dkey(d)};
function markStudied(id){S.hist=S.hist.filter(x=>x!==id&&LID[x]);S.hist.push(id);if(S.hist.length>80)S.hist.shift();save();renderCI()}
function rngOf(seed){let h=2166136261;for(const ch of seed)h=Math.imul(h^ch.charCodeAt(0),16777619);return()=>{h=h+0x6D2B79F5|0;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const shufR=(a,r)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
// bank soal check-in: soal dasar + kalimat contoh disusun ulang + arti kalimat + pilih bentuk yang benar
function ciPool(l){
 const out=l.c.map(q=>({...q}));
 const exs=l.ex.map(([en,id])=>[en.includes('→')?en.split('→')[1].trim():en,id]).filter(([en])=>!/"/.test(en));
 exs.forEach(([en,id],i)=>{
  const s=en.replace(/[.,!?]/g,'').replace(/\s+/g,' ').trim();
  if(s.split(' ').length<=10)out.push({q:`Susun: '${id}'`,s,w:`Contoh dari pelajaran ${l.t}: ${en}`});
  const others=exs.filter((_,j)=>j!==i).map(e=>e[1]);
  if(others.length>=2)out.push({q:`Apa arti kalimat ini? "${en}"`,o:[id,...others.slice(0,2)],w:`"${en}" artinya: ${id}`})});
 l.mis.filter(m=>!m[1].includes('/')).forEach(m=>{const wr=l.mis.filter(x=>x!==m&&!x[0].includes('/')).map(x=>x[0]).slice(0,1);out.push({q:'Pilih yang benar.',o:[m[1],m[0],...wr],w:m[2]||`Bentuk yang benar: ${m[1]}`})});
 return out}
function ciPlan(){const h=S.hist.filter(x=>LID[x]);if(!h.length)return null;return{last:h[h.length-1],prev:h.slice(0,-1).reverse()}}
const ciSize=p=>p.prev.length?Math.min(15,10+p.prev.length):10;
function buildCI(seed){
 const p=ciPlan();if(!p)return null;
 const r=rngOf(seed),total=ciSize(p),focusN=p.prev.length?Math.round(total*.6):total;
 const items=shufR(ciPool(LID[p.last].l),r).slice(0,focusN).map(q=>({...q,_l:p.last,_f:1}));
 // teori sebelumnya: makin baru dipelajari, makin sering muncul
 const pools={},ws=p.prev.map((_,i)=>1/(i+1)),sum=ws.reduce((a,b)=>a+b,0);let need=total-items.length,guard=0;
 while(need>0&&p.prev.length&&guard++<300){let x=r()*sum,k=0;while(k<ws.length-1&&x>ws[k]){x-=ws[k];k++}
  const id=p.prev[k];pools[id]=pools[id]||shufR(ciPool(LID[id].l),r);const q=pools[id].shift();if(!q)continue;items.push({...q,_l:id});need--}
 return shufR(items,r)}
function renderCI(){
 const el=$('ciCard');if(!el)return;
 const p=ciPlan(),t=dkey(),done=S.ci.date===t,st=(S.ci.date===t||S.ci.date===yday())?(S.ci.streak||0):0;
 $('hStreak').textContent=`Streak ${st} hari`;
 if(!p){el.innerHTML=`<div><h3>Check-in harian</h3><p>Buka satu pelajaran atau kerjakan mini-test-nya dulu. Setelah itu check-in akan menanyakan teori terakhirmu setiap hari.</p></div>`;return}
 const L=LID[p.last].l;
 el.innerHTML=`<div><h3>Check-in harian</h3><p>${done?`Sudah check-in hari ini: <b>${S.ci.score}/${S.ci.n} benar</b>.`:`${ciSize(p)} soal singkat untuk hari ini.`} Fokus: <b>${esc(L.t)}</b>${p.prev.length?', ditambah pengulangan teori yang sudah lewat':''}.</p><p class="meta2">Streak ${st} hari</p></div><button class="btn" id="ciGo">${done?'Latihan tambahan':'Mulai check-in'}</button>`;
 $('ciGo').onclick=()=>startCI(done)}
function startCI(extra){
 const items=buildCI(extra?String(Math.random()):dkey()+'|'+S.hist[S.hist.length-1]);if(!items)return;
 show();
 sheet.innerHTML=`<div class="sh"><div><h2 id="mTitle">Check-in harian</h2><p class="meta">${extra?'Latihan tambahan, tidak mengubah streak':'Hari ini'} · ${items.length} soal</p></div><button class="x" id="mx" aria-label="Tutup">×</button></div><div id="sq"></div>`;
 $('mx').onclick=hide;const res=[];
 quickQuiz($('sq'),items,{head:it=>`<p class="ctag${it._f?' f':''}">${it._f?'Fokus':'Ulang'}: ${esc(LID[it._l].l.t)}</p>`,onAnswer:(it,g)=>res.push([it._l,g]),onDone:(ok,n)=>finishCI(ok,n,res,extra)})}
function finishCI(ok,n,res,extra){
 if(!extra){const t=dkey();if(S.ci.date!==t){S.ci.streak=S.ci.date===yday()?(S.ci.streak||0)+1:1;S.ci.date=t}S.ci.score=ok;S.ci.n=n;save()}
 const miss={};res.forEach(([id,g])=>{if(!g)miss[id]=(miss[id]||0)+1});
 const ids=Object.keys(miss),pct=ok/n;
 sheet.innerHTML=`<div class="sh"><div><h2 id="mTitle">Check-in selesai</h2><p class="meta">${ok} dari ${n} benar · +${ok*10} koin</p></div><button class="x" id="mx" aria-label="Tutup">×</button></div>
 <p class="big">${ok}/${n}</p><p>${pct>=.9?'Mantap, ingatanmu kuat!':pct>=.7?'Bagus. Sedikit lagi sempurna.':'Masih ada yang lupa. Coba baca ulang teorinya.'}${extra?'':` Streak kamu sekarang <b>${S.ci.streak} hari</b>.`}</p>
 ${ids.length?`<h3 class="h3s">Perlu dibaca ulang</h3><div class="acts">${ids.map(id=>`<button class="sec" data-les="${id}">${esc(LID[id].l.t)} · ${miss[id]} salah</button>`).join('')}</div>`:''}
 <div class="acts"><button class="btn" id="ciEnd">Selesai</button></div>`;
 $('mx').onclick=hide;$('ciEnd').onclick=hide;
 sheet.querySelectorAll('[data-les]').forEach(b=>b.onclick=()=>{const x=LID[b.dataset.les];S.cl=x.ci;cur=x.i;save();hide();go('belajar');$('lesson').scrollIntoView({block:'start',behavior:'smooth'})});
 $('ciEnd').focus()}

function renderCov(){
 const el=$('cov');if(!el||el.dataset.done)return;el.dataset.done=1;
 const tot=KK.MAP.reduce((a,m)=>a+m.items.length,0);
 el.innerHTML=`<summary>Peta cakupan materi · ${tot} topik, semuanya sudah ada pelajarannya</summary>`+KK.MAP.map(m=>`<h3>${esc(m.src)}</h3><div class="covt">${m.items.map(([name,ids])=>`<div class="covr"><span>${esc(name)}</span><span class="covl">${ids.map(id=>LID[id]?`<button class="chipl" data-les="${id}">${esc(LID[id].l.t)}</button>`:'').join('')}</span></div>`).join('')}</div>`).join('');
 el.addEventListener('click',e=>{const b=e.target.closest('[data-les]');if(!b)return;const x=LID[b.dataset.les];S.cl=x.ci;cur=x.i;if(lesOpen(x.ci,x.i))markStudied(x.l.id);save();renderLearn();$('lesson').scrollIntoView({block:'start',behavior:'smooth'})})}

/* ---------- KOTA ---------- */
function initTown(){
 town=KK.makeTown($('stage'),P,{
  label:p=>{const n=starsOf(S.lvl,p.id);return `${esc(p.name)}${n?`<s>${starTxt(n)}</s>`:''}`},
  canMove:()=>modal.hidden&&view==='kota',
  onNear:p=>{const b=$('bEnter');if(p){b.hidden=false;b.textContent='Masuk ke '+p.name;$('hint').textContent='Tekan Spasi atau Enter untuk masuk.'}else{b.hidden=true;$('hint').textContent='Jalan pakai panah / WASD, atau ketuk gedung yang mau didatangi.'}},
  onEnter:p=>{if(view==='kota'&&modal.hidden)openScene(p)}})}
function renderTown(){
 $('lvSeg').innerHTML=LV.map((l,i)=>`<button class="seg" data-i="${i}"${i===S.lvl?' aria-pressed="true"':' aria-pressed="false"'}><b>${l.n}</b><small>${l.c} · ${starsFor(i)}/18</small></button>`).join('');
 $('lvSeg').querySelectorAll('.seg').forEach(b=>b.onclick=()=>{S.lvl=+b.dataset.i;save();renderTown()});
 const C=COURSE[S.lvl],dn=lesDone(S.lvl),need=dn<C.les.length;
 $('tNote').hidden=!need;
 if(need)$('tNote').innerHTML=`<p>Kamu baru lulus ${dn} dari ${C.les.length} pelajaran teori ${C.n}. Paling enak belajar teorinya dulu, baru latihan ngobrol di kota.</p><button class="sec" id="toLearn">Buka teori ${C.n}</button>`;
 const tl=$('toLearn');if(tl)tl.onclick=()=>{S.cl=S.lvl;cur=-1;save();go('belajar')};
 $('list').innerHTML=P.map((p,i)=>{const n=starsOf(S.lvl,p.id);return `<button class="row" data-i="${i}"><span class="t">${p.time}</span><span><b>${esc(p.name)}</b><small>${esc(p.topic)} · ${esc(p.npc)}</small></span><span class="st" aria-label="${n} dari 3 bintang">${starTxt(n)}</span></button>`}).join('');
 if(town)town.labels()}
$('list').onclick=e=>{const b=e.target.closest('.row');if(b&&town){town.walkTo(P[+b.dataset.i]);$('stage').scrollIntoView({block:'center',behavior:'smooth'})}};
$('bEnter').onclick=()=>{if(town&&town.near)openScene(town.near)};

function portrait(L){
 let s=`<svg viewBox="0 0 120 120" class="pt" aria-hidden="true"><circle cx="60" cy="60" r="60" fill="${L.bg}"/>`;
 if(L.long)s+=`<path d="M34 50 Q30 100 46 104 L74 104 Q90 100 86 50Z" fill="${L.hair}"/>`;
 if(L.hijab)s+=`<path d="M28 58 Q26 104 60 108 Q94 104 92 58 Q92 22 60 22 Q28 22 28 58Z" fill="${L.hijab}"/>`;
 s+=`<path d="M14 120 Q16 90 60 88 Q104 90 106 120Z" fill="${L.coat?'#f8f9fa':L.jacket||L.shirt}"/>`;
 if(L.jacket)s+=`<path d="M48 89 L60 114 L72 89Z" fill="${L.shirt}"/><path d="M57 92 L63 92 L62 112 L58 112Z" fill="${L.tie}"/>`;
 if(L.coat)s+=`<path d="M50 89 L60 104 L70 89Z" fill="#8ecae6"/><path d="M44 92 L56 120 M76 92 L64 120" stroke="#cfd8dc" stroke-width="2" fill="none"/>`;
 if(L.apron)s+=`<path d="M44 98 L76 98 L80 120 L40 120Z" fill="${L.apron}"/>`;
 if(L.steth)s+=`<path d="M47 90 Q45 108 60 110 Q75 108 73 90" stroke="#264653" stroke-width="2.5" fill="none"/><circle cx="60" cy="111" r="3.5" fill="#264653"/>`;
 if(!L.hijab)s+=`<rect x="53" y="72" width="14" height="18" rx="4" fill="${L.skin}"/>`;
 s+=`<ellipse cx="60" cy="56" rx="${L.hijab?18:21}" ry="${L.hijab?21:24}" fill="${L.skin}"/>`;
 if(L.hijab)s+=`<path d="M40 52 Q42 30 60 30 Q78 30 80 52 Q72 39 60 39 Q48 39 40 52Z" fill="${L.hijab}"/>`;
 else{s+=`<path d="M38 54 Q36 28 60 28 Q84 28 82 54 Q78 40 64 38 Q52 42 40 54Z" fill="${L.hair}"/>`;
  if(L.bun)s+=`<circle cx="60" cy="26" r="9" fill="${L.hair}"/>`;
  if(L.cap)s+=`<path d="M37 44 Q38 25 60 25 Q82 25 83 44Z" fill="${L.cap}"/><rect x="60" y="40" width="34" height="6" rx="3" fill="${L.cap}"/>`}
 s+=`<circle cx="52" cy="57" r="2.8" fill="#1d1d1d"/><circle cx="68" cy="57" r="2.8" fill="#1d1d1d"/><path d="M52 68 Q60 74 68 68" stroke="#7a3b2e" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="45" cy="65" r="4" fill="#e76f51" opacity=".25"/><circle cx="75" cy="65" r="4" fill="#e76f51" opacity=".25"/>`;
 if(L.glasses)s+=`<g stroke="#1d1d1d" stroke-width="2" fill="none"><circle cx="52" cy="57" r="7"/><circle cx="68" cy="57" r="7"/><path d="M59 57 L61 57"/></g>`;
 if(L.mous)s+=`<path d="M51 65 Q60 61 69 65 Q60 67 51 65Z" fill="${L.hair}"/>`;
 return s+'</svg>'}

function show(wide){modal.hidden=false;sheet.className='sheet'+(wide?' wide':'');if(town)town.keys.clear()}
function hide(){modal.hidden=true;sheet.innerHTML='';if(window.BICARA)BICARA.diam();if(tts)try{speechSynthesis.cancel()}catch(e){}clearInterval(EXR.tid);EXR.on=false;renderTown();hud();if(view==='belajar')renderLearn();if(view==='ujian')renderExams()}
function openScene(p){
 const pool=Q[p.id][S.lvl],items=shuffle(shuffle(pool.filter(q=>q.o)).slice(0,4)).concat(shuffle(pool.filter(q=>q.s))[0]);
 show();
 sheet.innerHTML=`<div class="sh"><div><h2 id="mTitle">${esc(p.name)}</h2><p class="meta">Pukul ${p.time} · ${esc(p.topic)} · ${LV[S.lvl].n}</p></div><button class="x" id="mx" aria-label="Kembali ke kota">×</button></div><div id="sq"></div>`;
 $('mx').onclick=hide;
 quickQuiz($('sq'),items,{
  head:it=>`<div class="who">${portrait(p.L)}<div><p class="nm">${esc(p.npc)}</p><div class="bub"><p lang="en">${esc(it.n)}</p>${tts?`<button class="say" data-say="${esc(it.n)}">${SPK}Dengar</button>`:''}</div></div></div>`,
  onDone:(ok,n)=>finishScene(p,ok,n)})}
function finishScene(p,ok,n){
 const st=ok===n?3:ok===n-1?2:ok>0?1:0,key=S.lvl+'-'+p.id;
 S.stars[key]=Math.max(S.stars[key]||0,st);save();
 const nx=P.find(q=>q!==p&&starsOf(S.lvl,q.id)<3);
 const msg=st===3?'Sempurna! Semua jawaban benar.':st===2?'Bagus, tinggal sedikit lagi.':st===1?'Lumayan. Coba ulangi biar dapat 3 bintang.':'Belum ada yang benar. Baca penjelasannya lalu coba lagi.';
 sheet.innerHTML=`<div class="sh"><div><h2 id="mTitle">Selesai di ${esc(p.name)}</h2><p class="meta">${LV[S.lvl].n} · ${ok} dari ${n} benar · +${ok*10} koin</p></div><button class="x" id="mx" aria-label="Kembali ke kota">×</button></div>
 <p class="big stars" aria-label="${st} dari 3 bintang">${starTxt(st)}</p><p>${msg}</p>
 <div class="acts"><button class="btn" id="goN">${nx?'Lanjut ke '+esc(nx.name):'Kembali ke kota'}</button><button class="sec" id="again">Ulangi tempat ini</button>${!nx&&S.lvl<3?`<button class="sec" id="up">Naik ke ${LV[S.lvl+1].n}</button>`:''}</div>`;
 $('mx').onclick=hide;$('again').onclick=()=>openScene(p);
 $('goN').onclick=()=>{hide();if(nx&&town)town.walkTo(nx)};
 const up=$('up');if(up)up.onclick=()=>{S.lvl++;save();hide()};
 $('goN').focus()}

/* ---------- UJIAN ---------- */
function renderExams(){
 $('exGrid').innerHTML=EX.map(x=>{const r=S.ex[x.id],n=x.sections.reduce((a,s)=>a+s.items.length,0),m=Math.round(x.sections.reduce((a,s)=>a+s.time,0)/60);
  return `<article class="exc"><p class="tag">${esc(x.tag)}</p><h3>${esc(x.name)}</h3><p>${esc(x.desc)}</p>
  <dl>${x.real.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
  <p class="mini">Versi mini di sini: ${x.sections.map(s=>esc(s.name.split(':')[0])).join(', ')} · ${n} soal · sekitar ${m} menit</p>
  <div class="exf">${r?`<span>Terakhir: <b>${esc(r.last)}</b> · ${esc(r.when)}</span>`:'<span>Belum pernah dicoba</span>'}<button class="btn" data-x="${x.id}">Mulai</button></div></article>`}).join('');
 $('exGrid').querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>runExam(EX.find(x=>x.id===b.dataset.x)))}

const EXR={on:false,tid:0};
function runExam(ex){
 const secs=ex.sections.map((s,si)=>({...s,items:s.items.map((it,qi)=>{const k=kind(it),c={...it,k};
  if(k==='mc'){c.ord=it.a!=null?it.o.map((_,j)=>j):shuffle(it.o.map((_,j)=>j));c.cor=c.ord.indexOf(it.a!=null?it.a:0)}
  if(it.au)c.ak='i'+si+'-'+qi;
  return c})}));
 const audio=Object.assign({},ex.audio||{});
 secs.forEach(s=>s.items.forEach(c=>{if(c.au)audio[c.ak]=c.au;if(c.ao){c.ak='o'+Math.random();audio[c.ak]=[['W',c.q]].concat(c.ord.map((j,k)=>['M',L4[k]+'. '+c.o[j]]))}}));
 Object.assign(EXR,{on:true,ex,secs,audio,si:0,qi:0,ans:secs.map(s=>s.items.map(()=>null)),plays:{},left:0,phase:'intro',armed:false});
 show(true);exIntro()}
function exHead(sub){return `<div class="sh"><div><h2 id="mTitle">${esc(EXR.ex.name)}</h2><p class="meta">${sub}</p></div>${EXR.phase==='q'?`<span class="tm" id="tm">${fmt(EXR.left)}</span>`:''}<button class="x" id="eX" aria-label="Keluar dari ujian">×</button></div><div id="eQuit"></div>`}
function bindQuit(){$('eX').onclick=()=>{if(EXR.phase==='done')return hide();$('eQuit').innerHTML=`<div class="warn"><span>Keluar dari ujian? Jawabanmu tidak akan disimpan.</span><button class="sec" id="qY">Keluar</button><button class="btn" id="qN">Lanjut ujian</button></div>`;$('qY').onclick=hide;$('qN').onclick=()=>{$('eQuit').innerHTML=''};$('qN').focus()}}
function exIntro(){
 const s=EXR.secs[EXR.si];EXR.phase='intro';
 sheet.innerHTML=exHead(`Bagian ${EXR.si+1} dari ${EXR.secs.length}`)+`<div class="intro"><h3>${esc(s.name)}</h3><p>${esc(s.desc||'')}</p><p class="meta">${s.items.length} soal · waktu ${Math.round(s.time/60)} menit. Waktu habis, bagian ini otomatis selesai.</p><button class="btn" id="eGo">Mulai bagian ini</button></div>`;
 bindQuit();$('eGo').onclick=()=>{EXR.phase='q';EXR.qi=0;EXR.left=s.time;clearInterval(EXR.tid);
  EXR.tid=setInterval(()=>{EXR.left--;const t=$('tm');if(t){t.textContent=fmt(Math.max(0,EXR.left));t.classList.toggle('low',EXR.left<60)}if(EXR.left<=0){clearInterval(EXR.tid);endSec()}},1000);exQ()};
 $('eGo').focus()}
function exQ(){
 const s=EXR.secs[EXR.si],it=s.items[EXR.qi],a=EXR.ans[EXR.si],n=s.items.length,k=it.k;EXR.armed=false;
 let body='';
 if(it.p)body+=`<div class="psg" lang="en" tabindex="0" aria-label="Teks bacaan">${esc(EXR.ex.passages[it.p]).split('\n').map(x=>x?`<p>${x}</p>`:'').join('')}</div>`;
 if(it.ak){const used=EXR.plays[it.ak]||0,max=EXR.ex.plays||2;body+=`<div class="aud"><button class="sec" id="play"${used>=max||!tts?' disabled':''}>${SPK} Putar audio</button><span>${tts?`${max-used} kali putar tersisa`:'Audio tidak didukung di browser ini; transkrip ada di pembahasan.'}</span></div>`}
 body+=`<p class="qno">Soal ${EXR.qi+1} dari ${n}</p>`;
 if(k==='err')body+=`<p class="task">Bagian bergaris mana yang salah?</p><p class="esent" lang="en">${errHtml(it.e)}</p><div class="opts row4">${L4.split('').map((l,j)=>`<button class="opt" data-v="${j}" aria-pressed="${a[EXR.qi]===j}"><b>${l}</b></button>`).join('')}</div>`;
 else if(k==='mc')body+=`<p class="task" lang="en">${it.ao?'Dengarkan pertanyaan dan tiga jawaban, lalu pilih respons yang paling tepat.':esc(it.q)}</p><div class="opts${it.ao?' row4':''}">${it.ord.map((j,d)=>`<button class="opt" data-v="${d}" aria-pressed="${a[EXR.qi]===d}" lang="en"><b>${L4[d]}</b>${it.ao?'':esc(it.o[j])}</button>`).join('')}</div>`;
 else if(k==='gap')body+=`<label class="task" for="gapIn" lang="en">${esc(it.q)}</label><input id="gapIn" class="gap" autocomplete="off" spellcheck="false" value="${esc(a[EXR.qi]||'')}">`;
 else if(k==='write')body+=`<p class="task" lang="en">${esc(it.q)}</p><p class="meta">Tulis minimal ${it.min} kata.</p><textarea id="wr" lang="en" rows="12">${esc(a[EXR.qi]||'')}</textarea><p class="meta" id="wc"></p>`;
 else if(k==='speak')body+=`<div class="cue" lang="en"><p><b>${esc(it.q)}</b></p><p>You should say:</p><ul>${it.cue.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div><div class="acts"><button class="sec" id="sp1">Persiapan 1 menit</button><button class="sec" id="sp2">Bicara 2 menit</button><span class="tm" id="spT">0:00</span></div>`;
 const last=EXR.qi===n-1;
 body+=`<div class="enav"><button class="sec" id="prev"${EXR.qi===0?' disabled':''}>Sebelumnya</button><button class="btn" id="next">${last?(EXR.si===EXR.secs.length-1?'Selesai & lihat hasil':'Selesai bagian ini'):'Berikutnya'}</button></div>
 <div class="qgrid" aria-label="Lompat ke soal">${s.items.map((_,j)=>`<button class="qn${a[j]!=null&&a[j]!==''?' a':''}${j===EXR.qi?' c':''}" data-q="${j}" aria-label="Soal ${j+1}">${j+1}</button>`).join('')}</div>`;
 sheet.innerHTML=exHead(`${esc(s.name)} · bagian ${EXR.si+1} dari ${EXR.secs.length}`)+body;
 bindQuit();
 const pl=$('play');if(pl)pl.onclick=()=>{EXR.plays[it.ak]=(EXR.plays[it.ak]||0)+1;pl.disabled=true;pl.nextElementSibling.textContent='Sedang diputar…';speak(EXR.audio[it.ak],()=>{if(!EXR.on)return;const max=EXR.ex.plays||2,u=EXR.plays[it.ak];const b=$('play');if(b){b.disabled=u>=max;b.nextElementSibling.textContent=`${max-u} kali putar tersisa`}})};
 sheet.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{a[EXR.qi]=+b.dataset.v;sheet.querySelectorAll('.opt').forEach(c=>c.setAttribute('aria-pressed',c===b));const g=sheet.querySelector(`.qn[data-q="${EXR.qi}"]`);if(g)g.classList.add('a')});
 const gi=$('gapIn');if(gi){gi.oninput=()=>{a[EXR.qi]=gi.value;sheet.querySelector(`.qn[data-q="${EXR.qi}"]`).classList.toggle('a',!!gi.value.trim())};gi.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('next').click()}}}
 const wr=$('wr');if(wr){const wc=()=>{const c=(wr.value.match(/\S+/g)||[]).length;$('wc').textContent=`${c} kata${c<it.min?` · kurang ${it.min-c} lagi`:''}`};wr.oninput=()=>{a[EXR.qi]=wr.value;wc()};wc()}
 if(k==='speak'){let st=0,tid=0;const run=sec=>{clearInterval(tid);st=sec;$('spT').textContent=fmt(st);tid=setInterval(()=>{st--;const t=$('spT');if(!t||st<0){clearInterval(tid);if(t)beep(true);return}t.textContent=fmt(st)},1000)};$('sp1').onclick=()=>run(60);$('sp2').onclick=()=>{a[EXR.qi]='done';run(120)}}
 $('prev').onclick=()=>{EXR.qi--;exQ()};
 $('next').onclick=()=>{if(!last){EXR.qi++;return exQ()}
  const empty=a.filter(v=>v==null||v==='').length;
  if(empty&&!EXR.armed&&!['write','speak'].includes(k)){EXR.armed=true;$('next').textContent=`Masih ${empty} soal kosong. Klik lagi untuk selesai`;return}
  clearInterval(EXR.tid);endSec()};
 sheet.querySelectorAll('.qn').forEach(b=>b.onclick=()=>{EXR.qi=+b.dataset.q;exQ()});
 const f=sheet.querySelector('.opt[aria-pressed="true"]')||sheet.querySelector('.opt')||gi||wr||$('next');if(f)f.focus()}
function endSec(){if(window.BICARA)BICARA.diam();if(tts)try{speechSynthesis.cancel()}catch(e){}if(EXR.si<EXR.secs.length-1){EXR.si++;exIntro()}else exDone()}
const norm=v=>String(v||'').toLowerCase().replace(/[£$.,]/g,'').replace(/\s+/g,' ').trim();
function isRight(it,v){if(v==null||v==='')return false;if(it.k==='err')return v===it.a;if(it.k==='mc')return v===it.cor;if(it.k==='gap')return it.g.includes(norm(v));return false}
function scoreOf(ex,res){
 const pct=i=>res[i]?res[i].ok/res[i].n:0;
 if(ex.score==='toefl'){const l=Math.round(31+37*pct(0)),s=Math.round(31+37*pct(1)),r=Math.round(31+36*pct(2)),t=Math.round((l+s+r)*10/3);
  return{big:String(t),label:'Perkiraan skor gaya TOEFL ITP (rentang asli 310 sampai 677)',parts:[['Listening',l,68],['Structure',s,68],['Reading',r,67]]}}
 if(ex.score==='toeic'){const l=5+Math.round(pct(0)*98)*5,r=5+Math.round(pct(1)*98)*5;
  return{big:String(l+r),label:'Perkiraan skor gaya TOEIC (rentang asli 10 sampai 990)',parts:[['Listening',l,495],['Reading',r,495]]}}
 if(ex.score==='ielts'){const band=p=>Math.max(1,Math.min(9,Math.round((2.5+p*6.5)*2)/2)),lb=band(pct(0)),rb=band(pct(1));
  return{big:'Band '+(Math.round((lb+rb))/2),label:'Perkiraan band dari Listening dan Reading saja. Writing dan Speaking dinilai sendiri pakai daftar periksa.',parts:[['Listening',lb,9],['Reading',rb,9]]}}
 if(ex.score==='cefr'){const c=res[0].ok,lv=c<=5?'A1':c<=9?'A2':c<=13?'B1':c<=17?'B2':'C1',m={A1:0,A2:1,B1:2,B2:3,C1:3}[lv];
  return{big:lv,label:`${c} dari 20 benar. Level yang disarankan di Kota: ${LV[m].n}.`,cefr:m}}
 const c=res[0].ok,nm=COURSE[ex.lv].n;return{big:`${c}/20`,label:c>=15?`Lulus ujian akhir ${nm}!`:'Belum lulus. Minimal 15 benar.',fin:c}}
function exDone(){
 EXR.phase='done';const ex=EXR.ex;
 const res=EXR.secs.map((s,si)=>{const sc=s.items.filter(it=>!['write','speak'].includes(it.k));return sc.length?{n:sc.length,ok:sc.filter(it=>isRight(it,EXR.ans[si][s.items.indexOf(it)])).length}:null});
 const r=scoreOf(ex,res);
 if(ex.id==='final'){S.fins[ex.lv]=Math.max(S.fins[ex.lv]||0,r.fin)}else{S.ex[ex.id]={last:r.big,when:today()}}save();
 const bars=EXR.secs.map((s,si)=>res[si]?`<div class="bar"><span>${esc(s.name)}</span><div class="trk"><i style="width:${res[si].ok/res[si].n*100}%"></i></div><b>${res[si].ok}/${res[si].n}</b></div>`:'').join('');
 const parts=r.parts?`<div class="parts">${r.parts.map(([a,b,c])=>`<div><small>${a}</small><b>${b}</b><small>dari ${c}</small></div>`).join('')}</div>`:'';
 let extra='';
 EXR.secs.forEach((s,si)=>s.items.forEach((it,qi)=>{
  if(it.k==='write'){const t=EXR.ans[si][qi]||'',c=(t.match(/\S+/g)||[]).length;extra+=`<div class="wbox"><h3>Esai kamu (${c} kata)</h3>${t?`<pre class="essay" lang="en">${esc(t)}</pre><button class="sec" id="cpy">Salin esai</button>`:'<p>Kamu belum menulis apa pun.</p>'}
   <h4>Daftar periksa penilaian (4 kriteria IELTS Writing)</h4><ul class="chk">${[['Task Response','Menjawab semua bagian soal: membahas kedua pandangan dan memberi pendapat yang jelas.'],['Coherence and Cohesion','Paragraf runtut, tiap paragraf punya satu ide utama, kata penghubung dipakai dengan wajar.'],['Lexical Resource','Kosakata bervariasi dan tepat, tidak mengulang kata yang sama terus.'],['Grammatical Range and Accuracy','Campuran kalimat sederhana dan kompleks, kesalahan tata bahasa sedikit.']].map(([a,b],j)=>`<li><input type="checkbox" id="ck${j}"><label for="ck${j}"><b>${a}</b> ${b}</label></li>`).join('')}</ul>
   <p class="meta">Mau dinilai lebih detail? Salin esainya lalu minta guru atau Claude memberi perkiraan band.</p></div>`}
  if(it.k==='speak')extra+=`<div class="wbox"><h3>Speaking Part 2</h3><p>Dengarkan rekamanmu. Apakah kamu bicara 2 menit penuh, membahas semua poin di kartu, dan memakai kata penghubung seperti <i>first, after that, the main reason is</i>?</p></div>`}));
 sheet.innerHTML=exHead('Hasil')+`<div class="score"><p class="big">${esc(r.big)}</p><p>${esc(r.label)}</p>${parts}</div>${bars}
 ${r.cefr!=null?`<div class="acts"><button class="btn" id="useLv">Pakai level ${LV[r.cefr].n} di Kota</button></div>`:''}
 ${ex.id==='final'&&r.fin>=15?`<div class="acts"><button class="btn" id="toTown">Latihan ngobrol di Kota (${COURSE[ex.lv].n})</button>${ex.lv<COURSE.length-1?`<button class="sec" id="nextLv">Lanjut teori ${COURSE[ex.lv+1].n}</button>`:''}</div>`:''}
 ${extra}
 <p class="note2">${ex.id==='final'?'':'Ini perkiraan kasar dari tes mini dan bukan skor resmi. Ujian asli jauh lebih panjang dan memakai penskalaan sendiri.'}</p>
 <details class="rev" open><summary>Pembahasan semua soal</summary>${review()}</details>
 <div class="acts"><button class="btn" id="eAgain">Ulangi ujian</button><button class="sec" id="eClose">Tutup</button></div>`;
 bindQuit();$('eClose').onclick=hide;$('eAgain').onclick=()=>runExam(ex);
 const u=$('useLv');if(u)u.onclick=()=>{S.lvl=r.cefr;save();hide();go('kota')};
 const tt=$('toTown');if(tt)tt.onclick=()=>{S.lvl=ex.lv;save();hide();go('kota')};const nl=$('nextLv');if(nl)nl.onclick=()=>{S.cl=ex.lv+1;cur=-1;save();hide();go('belajar')};
 const cp=$('cpy');if(cp)cp.onclick=()=>{const t=sheet.querySelector('.essay').textContent;navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>{cp.textContent='Tersalin'},()=>{cp.textContent='Gagal menyalin, pilih teksnya manual'})};
 $('eClose').focus()}
function review(){
 let h='';
 EXR.secs.forEach((s,si)=>{h+=`<h3>${esc(s.name)}</h3>`;
  s.items.forEach((it,qi)=>{if(['write','speak'].includes(it.k))return;const v=EXR.ans[si][qi],ok=isRight(it,v);
   let mine='',right='',stem='';
   if(it.k==='err'){stem=`<p lang="en">${errHtml(it.e)}</p>`;mine=v!=null?L4[v]:'';right=L4[it.a]}
   else if(it.k==='mc'){stem=`<p lang="en">${esc(it.q)}</p>`;mine=v!=null?`${L4[v]}. ${it.o[it.ord[v]]}`:'';right=`${L4[it.cor]}. ${it.o[it.ord[it.cor]]}`}
   else{stem=`<p lang="en">${esc(it.q)}</p>`;mine=v||'';right=it.g[0]}
   const tr=it.ak&&EXR.audio[it.ak]?`<details><summary>Transkrip audio</summary><p lang="en">${EXR.audio[it.ak].map(([sp,t])=>`<b>${sp==='M'?'Man':sp==='W'?'Woman':'Narrator'}:</b> ${esc(t)}`).join('<br>')}</p></details>`:'';
   h+=`<div class="ri ${ok?'ok':'no'}"><p class="rh"><b>${qi+1}.</b> ${ok?'Benar':'Salah'}</p>${stem}<p>Jawabanmu: <b lang="en">${esc(mine)||'(kosong)'}</b>${ok?'':` · Benar: <b lang="en">${esc(right)}</b>`}</p><p class="why">${esc(it.w)}</p>${tr}</div>`})});
 return h}

/* ---------- keyboard ---------- */
const KM={ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r',ArrowUp:'u',w:'u',W:'u',ArrowDown:'d',s:'d',S:'d'};
const typing=()=>{const t=document.activeElement;return t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA')};
addEventListener('keydown',e=>{
 if(!modal.hidden){
  if(e.key==='Escape'){e.preventDefault();if(EXR.on&&EXR.phase!=='done')$('eX').click();else hide();return}
  if(!typing()&&/^[1-4]$/.test(e.key)){const b=sheet.querySelectorAll('.opt:not(:disabled)')[+e.key-1];if(b){e.preventDefault();b.click()}}
  return}
 if(view!=='kota'||!town||typing())return;
 if(KM[e.key]){town.keys.add(KM[e.key]);e.preventDefault()}
 else if((e.key===' '||e.key==='Enter')&&town.near&&!e.target.closest('button')){e.preventDefault();openScene(town.near)}});
addEventListener('keyup',e=>{if(town&&KM[e.key])town.keys.delete(KM[e.key])});
addEventListener('blur',()=>{if(town)town.keys.clear()});

/* ---------- mulai ---------- */
function start(d){
 try{const r=localStorage.getItem(KEY);if(r){const o=JSON.parse(r);S.lvl=o.lvl??0;S.coins=o.coins||0;S.stars=o.stars||{};S.les=o.les||{};S.fins=o.fins||{};if(o.fin&&!S.fins[0])S.fins[0]=o.fin;S.cl=o.cl||0;S.ex=o.ex||{};S.hist=o.hist||[];S.ci=o.ci||{}}}catch(e){}
 if(!S.hist.length)COURSE.forEach(c=>c.les.forEach(l=>{if(S.les[l.id]!=null)S.hist.push(l.id)}));
 if(d&&d.stars){Object.assign(S,d,{stars:Object.assign({},S.stars,d.stars)})}
 if(S.lvl==null)S.lvl=0;
 hud();go(location.hash.slice(1)||'belajar')}
window.claude?.hot?.snapshot?.(()=>({lvl:S.lvl,coins:S.coins,stars:S.stars,les:S.les,fins:S.fins,cl:S.cl,ex:S.ex,hist:S.hist,ci:S.ci}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
