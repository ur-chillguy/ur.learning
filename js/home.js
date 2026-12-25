/* Beranda, alamat #/..., dan pemuatan modul seperlunya. */
if(window.KK&&KK.ui&&KK.renderCourse&&KK.startGame){
const U=KK.ui,VER='2.7.0',$=s=>document.querySelector(s),home=$('#home'),view=$('#view');
const FILES={progres:['cadangan'],pra:['rekaman','kids-data','gambar','pra','pra-taman','pra-data'],play:['kids-data','gambar','play-1','play-2','play-3','play-4','play-5','play-6','play-7'],math:['kids-data','gambar','math','math-b','gambar-math'],komputer:['kids-data','gambar','komputer-lab','komputer-ketik','komputer','komputer-b','gambar-komputer'],science:['kids-data','gambar','sains-a','sains-b','sains-c','sains-d','gambar-sains'],arab:['kids-data','gambar','lang-ar','langplus','gambar-bahasa'],mandarin:['kids-data','gambar','lang-zh','langplus','gambar-bahasa'],jepang:['kids-data','gambar','lang-ja','langplus','gambar-bahasa'],jelajah:['suara','jelajah','jelajah-langit','jelajah-satwa','jelajah-laut','jelajah-darat','jelajah-kota','jelajah-anatomi','jelajah-tubuh','jelajah-badan','jelajah-satwa2','jelajah-tanaman','jelajah-kota2','jelajah-dunia','jelajah-mikro','jelajah-mikro2','jelajah-mikro3','jelajah-mikro4']};
/* three.js: APK membawa salinannya sendiri, web memakai CDN yang sama dengan kota English. */
const three=()=>window.THREE?Promise.resolve():loads.three=loads.three||new Promise((ok,no)=>{const s=document.createElement('script');s.src=location.hostname==='appassets.androidplatform.net'?'js/three.min.js':'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';const f=()=>{delete loads.three;s.remove();no(Error('three'))};s.onload=()=>window.THREE?ok():f();s.onerror=f;document.head.appendChild(s)});
const loads={};
/* APK lama mengirim isi kosong untuk berkas yang belum pernah diunduh, jadi hasilnya diperiksa, bukan hanya onload. */
const load=f=>loads[f]=loads[f]||new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/'+f+'.js?v='+VER;s.onload=ok;s.onerror=()=>{delete loads[f];s.remove();no(Error(f))};document.head.appendChild(s)});KK.load=load;
/* langplus dipakai tiga bahasa dan hanya mengisi bahasa yang sudah ada, jadi dijalankan lagi untuk tiap bahasa */
const need=async(k,has,min=has)=>{if(has())return;for(const f of FILES[k]){if(f==='langplus')delete loads[f];await load(f)}if(!has()){for(const f of FILES[k])delete loads[f];if(!min())throw Error('kosong '+k)}};
/* Kalau sebagian berkas game belum terunduh, game yang sudah ada tetap bisa dimainkan. */
const ready=()=>KK.GAMES.filter(g=>KK.G.list[g.id]),gamesReady=()=>ready().length===KK.GAMES.length,someGames=()=>ready().length>7;
const star=n=>n?'<span class="st" aria-label="'+n+' bintang">'+'★'.repeat(n)+'</span>':'';
const card=g=>'<a class="gcd" href="#/main/'+g.id+'" style="--k:'+g.col+'"><span class="th"><canvas width="480" height="360" data-th="'+g.id+'" aria-hidden="true"></canvas></span><span class="lv">'+g.lv+'</span>'+star(KK.gameStars(g.id))+'<b>'+g.t+'</b><span class="d">'+g.desc+'</span></a>';
let io=null;
const thumbs=root=>{if(io)io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const id=e.target.dataset.th;KK.gameThumb(e.target,id);if(id==='kata')setTimeout(()=>e.target.isConnected&&KK.gameThumb(e.target,id),500)}),{rootMargin:'300px'});root.querySelectorAll('[data-th]').forEach(c=>io.observe(c))};
let token=0,cat='all';
const fail=()=>{view.innerHTML='<div class="load"><h1 tabindex="-1">Sambungkan internet sekali dulu</h1><p>Bagian ini belum tersimpan di perangkat. Setelah terbuka sekali, ia bisa dipakai lagi tanpa internet. Progresmu aman.</p><div class="go"><button type="button" class="btn" id="re">Coba lagi</button><a class="btn alt" href="#/">Beranda</a></div></div>';$('#re').onclick=()=>location.reload()};
function hub(u){
 const L=KK.lobi,Q=L.UNTUK[u],rm=Object.values(L.RUANG).find(x=>u&&x.u===u)||L.RUANG[U.pref.v.room],as=rm||{t:'Lobi',h:'#/'},s=KK.gameStat(),punya=ready().filter(g=>!Q||Q.f(g)),C=[['all','Semua'],['math','Math'],['sci','Science'],['logic','Logika'],['lang','Bahasa']];
 if(cat!=='all'&&!punya.some(g=>g.subj===cat))cat='all';
 view.innerHTML='<section class="hub" style="--c:#e8432c"><div class="wrap"><a class="pill" href="'+as.h+'">← '+as.t+'</a><h1 tabindex="-1">Ruang Main</h1><p>'+punya.length+' game '+(Q?'untuk '+Q.s:'yang dimainkan dengan jari')+'. '+(Q?'<a href="#/main">Lihat semua '+ready().length+'</a>. ':'')+(s.stars?'Bintangmu '+s.stars+' dari '+s.total+'.':'Setiap game selesai dalam beberapa menit.')+'</p></div></section><div class="wrap"><div class="chips" role="group" aria-label="Saring game">'+C.filter(c=>c[0]==='all'||punya.some(g=>g.subj===c[0])).map(c=>'<button type="button" data-c="'+c[0]+'" aria-pressed="'+(c[0]===cat)+'">'+c[1]+'</button>').join('')+'</div><div class="games" id="all" style="padding-bottom:70px"></div></div>';
 const fill=()=>{$('#all').innerHTML=punya.filter(g=>cat==='all'||g.subj===cat).map(card).join('');thumbs(view)};fill();
 view.querySelector('.chips').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;view.querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b));fill()};
}
function homeInfo(){const l=U.pref.v.last,c=$('#cont');if(l&&/^#\/(pra\/\d\/[abc]|[a-z]+\/[a-z]+\/\d+)$/.test(l.h||'')){c.href=l.h;c.textContent='Lanjutkan '+l.t;c.hidden=false}}
const ingat=(h,t)=>{U.pref.v.last={h,t};U.pref.save()},ruang=k=>{if(U.pref.v.room!==k){U.pref.v.room=k;U.pref.save()}};
/* gaya Pre-school hanya hidup di ruangnya, supaya tidak menimpa lobi dan ruang lain */
const gayaPra=on=>document.querySelectorAll('.gaya-pra').forEach(s=>s.media=on?'all':'not all');
async function route(){
 const t=++token,p=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean),k=p[0];
 if(k!=='jelajah'&&KK.J)KK.J.close();if(KK.pra)KK.pra.stop();if(k!=='pra')gayaPra(false);KK.labStop();KK.stopGame();U.hush();const R=KK.lobi.ada(k),known=R||k==='main'||FILES[k]&&k!=='play';
 home.hidden=known;view.hidden=!known;view.onclick=null;
 if(!known){view.innerHTML='';balls.stop();homeInfo();document.title='ur.learning: belajar sambil main';scrollTo(0,0);return}
 balls.stop();if(k!=='jelajah'&&k!=='pra'&&!(k==='main'&&KK.GAMES.some(g=>g.id===p[1])))KK.asal=location.hash;
 if(R){ruang(k);document.title=KK.lobi.buka(view,k,{game:()=>need('play',gamesReady,someGames).then(ready),kartu:card,thumbs})+' · ur.learning';const b=$('#balls');if(b)balls.start(b);scrollTo(0,0);view.querySelector('h1').focus({preventScroll:true});return}
 try{
  const has=k==='main'?gamesReady:k==='jelajah'?()=>!!(window.THREE&&KK.J&&['surya','laut','hutan','kota','tubuh'].every(x=>KK.J.DEF[x])):k==='pra'?()=>!!(KK.pra&&KK.PRA):k==='progres'?()=>!!KK.cadangan:()=>!!(KK.C&&KK.C[k]&&(!FILES[k].includes('langplus')||KK.C[k].levels.some(l=>l.id==='terapan')));
  if(!has())view.innerHTML='<div class="load" role="status"><p>Menyiapkan…</p></div>';
  if(k==='jelajah')await three();
  await need(k==='main'?'play':k,has,k==='main'?someGames:()=>has()||!!(KK.C&&KK.C[k]));if(t!==token)return;
  if(k==='pra'){gayaPra(true);if(/^[456]$/.test(p[1])&&/^[abc]$/.test(p[2]))ingat('#/pra/'+p[1]+'/'+p[2],'Pre-school '+p[1]+' tahun');document.title=KK.pra.open(view,p.slice(1))+' · ur.learning';scrollTo(0,0);const h=view.querySelector('h1');if(h)h.focus({preventScroll:true});return}
  if(k==='progres'){document.title=KK.cadangan.buka(view)+' · ur.learning';scrollTo(0,0);view.querySelector('h1').focus({preventScroll:true});return}
  if(k==='jelajah'){await KK.J.open(view,p.slice(1));return}
  if(k==='main'){const g=ready().find(x=>x.id===p[1]);if(g){document.title=g.t+' · ur.learning';KK.startGame(view,g.id);return}document.title='Ruang Main · ur.learning';hub(p[1])}
  else{KK.renderCourse(view,k,p.slice(1));const h=view.querySelector('.lesson h1');document.title=KK.C[k].title+' · ur.learning';if(h)ingat('#/'+p.join('/'),KK.C[k].title);ruang(k==='komputer'?'kiddy':/math|science/.test(k)?/^(smp|sma)$/.test(p[1]||view.querySelector('.seg [aria-current]')?.getAttribute('href')?.split('/').pop())?'sekolah':'kiddy':'bahasa')}
 }catch(e){if(t!==token)return;console.error(e);fail()}
 scrollTo(0,0);const h=view.querySelector('h1');if(h)h.focus({preventScroll:true});
}
/* bola huruf di ruang Kiddy: bisa ditarik, dilempar, dan disentuh */
const balls=(()=>{
 let c=null,g=null;const T=['7','π','水','あ','ض','한','A','½','+','?','√','B','e','3','学','×'],K=['#2b6bff','#ff5a43','#fff','#12a77a','#ff8fb1','#7a52f4'];let B=[],on=false,W=0,H=0,d=1,last=0,held=null,px=0,py=0,raf=0,wall=null;
 const size=()=>{const r=c.getBoundingClientRect();if(!r.width)return;d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;c.width=W*d;c.height=H*d;wall=null;if(W>=820){let x=0,y=0;for(const e of c.parentNode.querySelectorAll('h1,p,.pill')){if(e.hidden)continue;const q=document.createRange();q.selectNodeContents(e);const z=q.getBoundingClientRect();x=Math.max(x,z.right-r.left+26);y=Math.max(y,z.bottom-r.top+26)}wall={x,y,low:H-y}}if(!B.length){const n=W<600?7:15;B=Array.from({length:n},(_,i)=>{const s=W<600?U.rnd(20,30):U.rnd(36,70);return {x:W<600?U.rnd(40,W-40):W*(.55+Math.random()*.42),y:-i*70-60,vx:0,vy:0,r:s,a:Math.random()*2-1,w:0,t:T[i%16],c:K[i%6]}})}};
 const step=dt=>{for(const b of B){if(b!==held){b.vy+=1500*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=.994}b.w=b.w*.96+b.vx/b.r*.04;b.a+=b.w*dt;if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)*.6}if(wall&&b!==held&&b.x-b.r<wall.x&&b.y-b.r<wall.y){const a=wall.x-b.x+b.r,e=wall.y-b.y+b.r;if(a<e||wall.low<b.r*2+4){b.x+=a;b.vx=Math.abs(b.vx)*.6+20}else{b.y+=e;b.vy=Math.abs(b.vy)*.3}}if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx)*.6}if(b.y>H-b.r){b.y=H-b.r;b.vy*=-.42;b.vx*=.96;if(Math.abs(b.vy)<34)b.vy=0}}
  for(let k=0;k<3;k++)for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j],x=b.x-a.x,y=b.y-a.y,q=Math.hypot(x,y)||1,o=a.r+b.r-q;if(o<=0)continue;const nx=x/q,ny=y/q,ma=a===held?0:b===held?1:.5;a.x-=nx*o*ma;a.y-=ny*o*ma;b.x+=nx*o*(1-ma);b.y+=ny*o*(1-ma);const v=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(v<0){const m=v*.72;if(a!==held){a.vx+=nx*m;a.vy+=ny*m}if(b!==held){b.vx-=nx*m;b.vy-=ny*m}}}};
 const draw=()=>{g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);for(const b of B){g.fillStyle=b.c;g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill();g.save();g.translate(b.x,b.y);g.rotate(b.a);g.fillStyle=/^#(fff|ff8fb1)$/.test(b.c)?'#1d2145':'#fff';g.font='800 '+b.r*1.05+'px ui-rounded,"Segoe UI",system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(b.t,0,b.r*.06);g.restore()}};
 const loop=t=>{if(!on)return;raf=requestAnimationFrame(loop);const dt=Math.min(.03,(t-last)/1000||.016);last=t;if(document.hidden||scrollY>H)return;step(dt);draw()};
 const at=e=>{const r=c.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 const pasang=()=>{
 c.onpointerdown=e=>{const [x,y]=at(e);held=B.find(b=>Math.hypot(b.x-x,b.y-y)<b.r+8)||null;if(held){px=x;py=y;held.vx=held.vy=0;U.sfx.pop();try{c.setPointerCapture(e.pointerId)}catch(_){}}};
 c.onpointermove=e=>{if(!held)return;const [x,y]=at(e);held.vx=held.vx*.5+(x-px)*30*.5;held.vy=held.vy*.5+(y-py)*30*.5;held.x=x;held.y=y;px=x;py=y};
 c.onpointerup=c.onpointercancel=()=>{if(held&&Math.abs(held.vx)+Math.abs(held.vy)<40){held.vy=-760;held.vx=U.rnd(-160,160)}held=null};
 };
 addEventListener('resize',()=>{if(on)size()});
 return {start(k){if(on)this.stop();c=k;g=c.getContext('2d');B=[];pasang();on=true;size();for(let i=0;i<(U.calm()?420:95);i++)step(.016);last=0;raf=requestAnimationFrame(loop)},stop(){on=false;cancelAnimationFrame(raf)}};
})();
addEventListener('hashchange',route);KK.lobi.pintu();route();
KK.ready=1;
}
