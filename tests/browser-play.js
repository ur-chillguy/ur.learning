/* Browser QA for the play room, courses, and older progress. Loaded only by a disposable local test harness. */
(async()=>{
 const out=document.getElementById('result');
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const frame=document.createElement('iframe');frame.width='390';frame.height='800';document.body.appendChild(frame);
 let d;const errors=[];
 const load=path=>new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('timeout: '+path)),15000);frame.onload=()=>{clearTimeout(t);d=frame.contentDocument;frame.contentWindow.addEventListener('error',e=>errors.push(path+' '+e.message));resolve()};frame.src=path});
 const $=s=>d.querySelector(s),all=s=>[...d.querySelectorAll(s)];
 const click=s=>{const b=$(s);assert(b&&!b.disabled,'missing/disabled: '+s);b.click()};
 const fit=()=>assert(d.documentElement.scrollWidth<=frame.contentWindow.innerWidth+3,'horizontal overflow: '+frame.contentWindow.location.href+' '+frame.width);
 const tick=ms=>new Promise(r=>setTimeout(r,ms));
 const until=async(test,msg)=>{for(let i=0;i<160;i++){if(test())return;await tick(25)}throw Error('timeout: '+msg+' | '+d.title)};
 const go=async(hash,test)=>{frame.contentWindow.location.hash=hash;await until(test,hash);fit()};
 try{
  localStorage.clear();
  const old={'kotakata-v1':'{"coins":321,"les":{}}','ur.learning-kids-v1':'{"home|learn":1}','ur.learning-kids-rotation-v1':'{"a":[1]}','ur-ko-1':'{"0":1}'};
  for(const k in old)localStorage.setItem(k,old[k]);
  await load('./index.html');fit();assert(all('.pintu .pt').length===5,'lobby doors');
  for(const [r,n] of [['kiddy',12],['sekolah',10],['bahasa',5]]){out.textContent='Ruang '+r;await go('#/'+r,()=>all('.rak .gcd').length>=n&&$('#view h1'));assert($('#home').hidden,'lobby still visible');assert(all('.rak [data-th]').length>=n,'game shelf '+r);if(r==='kiddy')assert(all('.kom a[href^="#/komputer/"]').length===4,'computer lessons in the SD room')}
  await go('#/tempat',()=>all('.tmp a').length===22);
  await go('#/pra',()=>all('.ag').length===3);click('.bd.awan');assert($('.bd.awan').classList.contains('kena'),'cloud reacts');click('.ag[data-u="4"]');await until(()=>all('.hr li').length===10,'age 4 opens from its number');await go('#/pra/4/a',()=>all('.hr li').length===10);await go('#/pra/4/a/1/1',()=>$('.pb'));
  await go('#/main/bahasa',()=>all('#all a').length===5);await go('#/main',()=>all('#view a[href^="#/main/"]').length>=46);
  const K=frame.contentWindow.KK,games=K.GAMES.map(g=>g.id);assert(games.length===46,'game count');
  for(const id of games){out.textContent='Game '+id;await go('#/main/'+id,()=>d.title.startsWith(K.GAME_NAMES[id])&&$('.gview canvas')&&$('.gsay').textContent.trim())}
  for(const [s,levels] of [['math',['tk','sd','smp','sma']],['science',['tk','sd','smp','sma']],['komputer',['mulai','terampil','mahir']],['arab',['dasar']],['mandarin',['dasar']],['jepang',['dasar']]])for(const l of levels){
   out.textContent='Course '+s+' '+l;
   await go('#/'+s+'/'+l,()=>$('.cheadin'));
   await go('#/'+s+'/'+l+'/1',()=>$('[data-a=mini]'));assert($('.gambar svg')||$('.fig'),'picture before the questions '+s+' '+l);click('[data-a=mini]');fit();
   await go('#/'+s+'/'+l+'/2',()=>$('#view h1')&&$('#view h1').textContent.includes('terkunci'));
  }
  for(const s of ['arab','mandarin','jepang']){out.textContent='Advanced '+s;await go('#/'+s+'/lanjut',()=>$('.nextup')&&$('.nextup').textContent.includes('terkunci'));for(const l of ['lanjut','terapan'])await go('#/'+s+'/'+l+'/1',()=>$('#view h1')&&$('#view h1').textContent.includes('terkunci'));}
  {const key='ur.learning-course-v1',v=JSON.parse(localStorage.getItem(key)),p={};for(let i=1;i<=14;i++)p['ja'+i]=5;v.jepang={p,last:['ja14'],ci:{}};localStorage.setItem(key,JSON.stringify(v));
   await load('./index.html?r=0#/jepang/lanjut/1');await until(()=>$('[data-a=mini]'),'advanced opens after basics');assert(JSON.parse(localStorage.getItem(key)).jepang.p.ja14===5,'saved course progress kept');fit()}
  /* Jelajah 3D: 22 tempat di ruangnya, dan perangkat tanpa WebGL mendapat pesan yang jelas lalu bisa kembali. */
  out.textContent='Jelajah 3D';await load('./index.html?j=0#/tempat');await until(()=>all('.tmp a').length===22,'jelajah tiles');
  {const C=frame.contentWindow.HTMLCanvasElement.prototype,g=C.getContext;C.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}}
  frame.contentWindow.location.hash='#/jelajah/surya';await until(()=>/belum mendukung 3D|Sambungkan internet/.test($('#view').textContent),'jelajah explains missing 3D');
  frame.contentWindow.location.hash='#/';await until(()=>!$('#home').hidden&&!$('.jl'),'back home from jelajah');
  out.textContent='Mini-test lock';
  /* Tunggu materi yang dimaksud, bukan sembarang halaman yang punya tombol mini-test. */
  const h1=t=>$('#view h1')&&$('#view h1').textContent.includes(t);
  const sci=i=>{const C=frame.contentWindow.KK.C,c=C&&C.science;return !!(c&&$('[data-a=mini]')&&h1(c.levels.find(l=>l.id==='tk').units[i].t))};
  const quiz=async right=>{await go('#/science/tk/1',()=>sci(0));click('[data-a=mini]');for(let n=0;n<5;n++){click('.opt[data-i="'+(n<right?0:1)+'"]');click('[data-a=nx]')}};
  await quiz(3);await go('#/science/tk/2',()=>h1('terkunci'));
  await quiz(4);await go('#/science/tk/2',()=>sci(1));
  await load('./index.html?r=1#/science/tk/2');await until(()=>sci(1),'unlock survives reload');
  for(const w of ['360','768','1120']){frame.width=w;for(const p of ['index','kids','english','korean']){out.textContent=p+' '+w;await load('./'+p+'.html?w='+w);fit()}for(const h of ['kiddy','sekolah','bahasa','tempat','pra','main','math/sma','komputer/mulai','komputer/balap/paragraf','arab/dasar/1','jepang/dasar/1'])await(async()=>{await load('./index.html?h='+h+w+'#/'+h);await until(()=>$('#view').textContent.trim().length>80,h);fit()})()}
  for(const k in old)assert(localStorage.getItem(k)===old[k],'older progress changed: '+k);
  assert(!errors.length,'page errors: '+errors.join(' / '));
  document.body.dataset.testStatus='PASS';out.textContent='PASS: lobby, 46 games, 17 course levels, Jelajah 3D, locks, older progress, three widths.';
 }catch(e){document.body.dataset.testStatus='FAIL';out.textContent='FAIL: '+e.stack}
})();
