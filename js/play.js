/* Ruang Main: mesin game sentuh (kanvas) + daftar game. Gambar seluruhnya digambar lewat kode. */
window.KK=window.KK||{};
{
const U=KK.ui,{rnd,pick,mix,sfx,esc}=U;
const st=U.store('ur.learning-games-v1');
const W=800,H=900,TAU=Math.PI*2;
/* ---- alat gambar ---- */
let g=null;const paths=new Map();
const P2=s=>{let p=paths.get(s);if(!p){p=new Path2D(s);paths.set(s,p)}return p};
const paint=(f,s,w)=>{if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w||4;g.stroke()}};
const D={
 get g(){return g},
 R(x,y,w,h,r,f,s,l){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else{r=Math.min(typeof r==='number'?r:r[0],w/2,h/2);g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r)}paint(f,s,l)},
 C(x,y,r,f,s,l){g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);paint(f,s,l)},
 E(x,y,a,b,f,s,l,rot=0){g.beginPath();g.ellipse(x,y,Math.max(0,a),Math.max(0,b),rot,0,TAU);paint(f,s,l)},
 L(x,y,a,b,s,w=6){g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.lineCap='round';g.strokeStyle=s;g.lineWidth=w;g.stroke()},
 P(d,f,s,l){const p=P2(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.lineJoin=g.lineCap='round';g.strokeStyle=s;g.lineWidth=l||4;g.stroke(p)}},
 poly(a,f,s,l){g.beginPath();a.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.lineJoin='round';paint(f,s,l)},
 T(t,x,y,z=36,f='#1d2145',al='center',w=800){g.font=w+' '+z+'px ui-rounded,"Baloo 2","Segoe UI",system-ui,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillStyle=f;g.fillText(t,x,y)},
 at(x,y,fn,rot=0,sx=1,sy=sx){g.save();g.translate(x,y);if(rot)g.rotate(rot);if(sx!==1||sy!==1)g.scale(sx,sy);fn();g.restore()},
 sh(x,y,a,b=a*.22){D.E(x,y,a,b,'rgba(24,28,70,.16)')},
 bg(a,b){const G=g.createLinearGradient(0,V.y0,0,V.y1);G.addColorStop(0,a);G.addColorStop(1,b);g.fillStyle=G;g.fillRect(V.x0-5,V.y0-5,V.x1-V.x0+10,V.y1-V.y0+10)},
 floor(y,f){g.fillStyle=f;g.fillRect(V.x0-5,y,V.x1-V.x0+10,V.y1-y+5)},
 frac(a,b,x,y,z=44,f='#1d2145'){D.T(a,x,y-z*.56,z,f);D.L(x-z*.42,y,x+z*.42,y,f,z*.11);D.T(b,x,y+z*.62,z,f)},
 face(x,y,s=1,m='ok',c='#1d2145'){const e=(Math.sin(performance.now()/900+x)>.985)?.15:1;D.E(x-13*s,y,4.5*s,6*s*e,c);D.E(x+13*s,y,4.5*s,6*s*e,c);g.beginPath();if(m==='ok')g.arc(x,y+7*s,8*s,.15*Math.PI,.85*Math.PI);else if(m==='wow'){g.arc(x,y+15*s,5*s,0,TAU)}else g.arc(x,y+20*s,8*s,1.15*Math.PI,1.85*Math.PI);g.strokeStyle=c;g.lineWidth=3.4*s;g.lineCap='round';g.stroke();D.C(x-24*s,y+9*s,5*s,'rgba(255,90,67,.28)');D.C(x+24*s,y+9*s,5*s,'rgba(255,90,67,.28)')},
 clip(fn,draw){g.save();g.beginPath();fn(g);g.clip();draw();g.restore()},
 rays(x,y,n,r,f,t){g.save();g.translate(x,y);g.rotate(t);g.fillStyle=f;for(let i=0;i<n;i++){g.rotate(TAU/n);g.beginPath();g.moveTo(0,0);g.lineTo(r,-r*.13);g.lineTo(r,r*.13);g.fill()}g.restore()}
};
const V={x0:0,y0:0,x1:W,y1:H};
const lerp=(a,b,k)=>a+(b-a)*k,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const imgs=new Map();
/* ikon SVG dari modul Kids, dijadikan gambar kanvas */
const icon=(n,x,y,w,pre)=>{let i=imgs.get(n);if(!i){const s=((KK.KIDS||{}).icons||{})[n];if(!s)return false;i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.replace('<svg ','<svg width="320" height="280" '));imgs.set(n,i)}if(!pre&&i.complete&&i.naturalWidth){g.drawImage(i,x-w/2,y-w*.4375,w,w*.875);return true}return false};
const G=KK.G={D,V,W,H,lerp,clamp,dist,icon,list:{},add(d){G.list[d.id]=d},use(c){g=c}};

/* ---- daftar (dipakai menu dan tautan dari kursus) ---- */
const META=KK.GAMES=[
 ['jus','Takar Jus','Peras jeruk sampai tepat di garis pecahan.','math','SD','#ff8a1f',1],
 ['kue','Potong Kue','Iris kue sama besar, sajikan sesuai pesanan.','math','TK–SD','#ff6f91',1],
 ['timbang','Timbangan','Seimbangkan beban, temukan nilai x.','math','SD–SMP','#2b6bff',1],
 ['kembali','Warung Kembalian','Hitung uang kembalian pembeli.','math','SD','#12a77a',1],
 ['jam','Putar Jam','Putar jarumnya dan lihat langit berubah.','math','TK–SD','#7a52f4',1],
 ['manik','Pola Manik','Teruskan pola di benang kalung.','math','TK–SMP','#e4497a',1],
 ['robot','Robot Paket','Susun perintah, antar paketnya.','logic','SD–SMP','#00a3b4',2],
 ['cermin','Cermin Laser','Putar cermin sampai sinarnya kena kristal.','logic','SD–SMA','#4038c7',2],
 ['cerna','Perjalanan Suapan','Kunyah, dorong, aduk, lalu serap.','sci','SD–SMP','#ff5a43',2],
 ['listrik','Nyalakan Lampu','Cari benda yang menghantarkan listrik.','sci','SD–SMP','#e39b00',2],
 ['magnet','Kail Magnet','Pancing benda besi dari pasir.','sci','TK–SD','#d93a4a',2],
 ['apung','Tenggelam atau Terapung','Tebak dulu, lalu ceburkan.','sci','TK–SMP','#0b8fd9',2],
 ['fosil','Gali Fosil','Sapu tanahnya, kenali penghuninya.','sci','SD','#a8683a',2],
 ['gigi','Klinik Gigi','Sikat sampai kinclong, usir kumannya.','sci','TK','#19b5a5',3],
 ['pilah','Pilah Sampah','Lempar ke tong yang benar.','sci','TK–SD','#4a9b2f',3],
 ['bulan','Fase Bulan','Geser bulan, lihat wajahnya dari bumi.','sci','SD–SMP','#34408f',3],
 ['ph','Lab Kol Ungu','Tetes asam dan basa, warnanya berubah.','sci','SMP–SMA','#9b3fd1',3],
 ['lempar','Lempar Planet','Lempar bola di gravitasi yang berbeda.','sci','SMP–SMA','#f0622d',3],
 ['atom','Rakit Atom','Susun proton, neutron, dan elektron.','sci','SMP–SMA','#0f7fe0',3],
 ['kata','Pasar Bahasa','Layani pembeli dari lima negara.','lang','Semua','#c93b7b',3],
 ['lompat','Lompat Katak','Berhitung di atas garis daun teratai.','math','SD–SMP','#1f8fa3',4],
 ['kebun','Kebun Petak','Tanam wortel, temukan perkalian dan luas.','math','SD','#8a5a2c',4],
 ['harta','Peta Harta','Berlayar ke koordinat, lalu gali.','math','SD–SMA','#1f7fb0',4],
 ['merak','Ekor Merak','Buka ekornya sebesar sudut yang diminta.','math','SD–SMP','#d43f74',4],
 ['tangkap','Keranjang Angka','Tangkap apel yang angkanya cocok.','math','SD–SMP','#d8452f',4],
 ['pipa','Ledeng Kebun','Putar pipa, alirkan air ke bunga.','logic','SD–SMP','#3f7f2a',4],
 ['rantai','Rantai Makanan','Siapa makan siapa? Susun urutannya.','sci','SD–SMP','#3f8f3a',5],
 ['planet','Jalur Planet','Kembalikan planet ke orbitnya.','sci','SD','#4038a0',5],
 ['gelombang','Duet Gelombang','Samakan nyanyianmu dengan paus.','sci','SMP–SMA','#1465a8',5],
 ['mendel','Kebun Mendel','Silangkan bunga, tebak warna anaknya.','sci','SMP–SMA','#7a46c4',5],
 ['kartu','Kartu Kembar','Pasangkan kata asing dan gambarnya.','lang','Semua','#d0562a',5],
 ['kereta','Kereta Kalimat','Susun gerbong kata jadi kalimat.','lang','Semua','#3c6fb8',5],
 ['panen','Panen Kebun','Petik buah sebanyak yang diminta.','math','TK–SD','#3f9e55',6],
 ['balon','Balon Hitung','Pecahkan balon sesuai urutan dan hitungan.','math','TK–SD','#ff6a4d',6],
 ['semut','Barisan Semut','Urutkan semut dari yang terkecil.','math','TK–SD','#a8371f',6],
 ['rakit','Rakit Bentuk','Susun keping jadi rumah, ikan, sampai robot.','math','TK–SD','#7a52f4',6],
 ['ukur','Ukur Panjang','Tempelkan penggaris, baca ukurannya.','math','SD','#d18a00',6],
 ['baju','Baju Cuaca','Hujan atau panas? Bantu Bubu berpakaian.','sci','TK','#2f8fd8',6],
 ['kupu','Kupu-kupu Tumbuh','Susun daur hidup hewan dan tumbuhan.','sci','TK–SD','#d9720f',6],
 ['sudoku','Sudoku Buah','Tidak boleh ada buah kembar di satu baris.','logic','TK–SMP','#2f8f5b',7],
 ['ingat','Ingat Urutan','Simak nadanya, ulangi urutannya.','logic','TK–SD','#4b3f9a',7],
 ['data','Kandang Data','Hitung hewan, bangun diagram batang.','math','SD–SMP','#5b8f22',7],
 ['bayang','Teater Bayangan','Atur jarak lampu sampai bayangannya pas.','sci','SD–SMP','#6a4a9a',7],
 ['tumbuh','Tumbuhkan Tanaman','Siram secukupnya, usir awannya.','sci','TK–SD','#12875a',7],
 ['arah','Tunjuk Jalan','Ikuti petunjuk arah dalam lima bahasa.','lang','Dewasa','#46608f',7],
 ['pesan','Pesan Makanan','Dengar pesanan, siapkan nampannya.','lang','Dewasa','#b0561f',7]
].map(([id,t,desc,subj,lv,col,file])=>({id,t,desc,subj,lv,col,file}));
KK.GAME_NAMES=Object.fromEntries(META.map(m=>[m.id,m.t]));
KK.gameStars=id=>(st.v[id]&&st.v[id].s)||0;
KK.gameStat=()=>({played:META.filter(m=>st.v[m.id]&&st.v[m.id].n).length,stars:META.reduce((a,m)=>a+KK.gameStars(m.id),0),total:META.length*3});

/* ---- mesin ---- */
let run=0,stopNow=null;
KK.stopGame=()=>{run++;if(stopNow)stopNow();stopNow=null;document.documentElement.classList.remove('playing')};
const throttled={};const thr=(n,ms)=>{const t=performance.now();if(t-(throttled[n]||0)<ms)return;throttled[n]=t;sfx[n]()};
KK.startGame=(el,id)=>{
 KK.stopGame();const def=G.list[id],m=META.find(x=>x.id===id);if(!def)return;const me=++run;
 document.documentElement.classList.add('playing');const sv=st.v[id]=st.v[id]&&typeof st.v[id]==='object'?st.v[id]:{};
 const N=def.rounds||5;let tier=clamp(sv.t|0,0,2),r=0,miss=0,S,over=false,drag=null,shake=0,last=0,time=0;
 el.innerHTML='<div class="gm" style="--c:'+m.col+'"><div class="gtop"><a class="pill" href="'+(KK.asal||'#/main')+'" aria-label="Keluar dari game">←</a><div class="gsay" role="status" aria-live="polite"><p></p></div><button type="button" class="pill" data-g="mute" aria-label="Suara">'+'</button></div><div class="gdots" aria-hidden="true"></div><div class="gview"><canvas aria-label="'+esc(m.t)+'. '+esc(m.desc)+'"></canvas><div class="gcard" hidden></div></div><div class="gui"></div></div>';
 const $=s=>el.querySelector(s),cv=$('canvas'),card=$('.gcard'),gui=$('.gui'),cx=cv.getContext('2d');let dpr=1,sc=1,ox=0,oy=0;
 const spk=()=>{$('[data-g=mute]').innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/>'+(U.pref.v.mute?'<path d="M16 9l6 6m0-6l-6 6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>':'<path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/>')+'</svg>'};spk();
 const size=()=>{const b=cv.parentElement.getBoundingClientRect();if(!b.width||!b.height)return;dpr=Math.min(2,devicePixelRatio||1);cv.width=b.width*dpr;cv.height=b.height*dpr;sc=Math.min(b.width/W,b.height/H);ox=(b.width-W*sc)/2;oy=(b.height-H*sc)/2;V.x0=-ox/sc;V.y0=-oy/sc;V.x1=V.x0+b.width/sc;V.y1=V.y0+b.height/sc};
 const ro=new ResizeObserver(size);ro.observe(cv.parentElement);size();
 const parts=[],tws=[];
 const A={
  get tier(){return tier},get t(){return time},get busy(){return over},ui:gui,thr,
  say(t){$('.gsay p').innerHTML=t},
  tw(d,fn,end){tws.push({t:0,d,fn,end})},wait(d,fn){tws.push({t:0,d,fn:()=>{},end:fn})},
  fx(x,y,n=12,c='#ffc533',o={}){for(let i=0;i<n&&parts.length<260;i++){const a=o.a!=null?o.a+(Math.random()-.5)*(o.w||.6):Math.random()*TAU,v=(o.v||260)*(.35+Math.random()*.8);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:o.g??700,l:0,d:(o.d||.7)*(.6+Math.random()*.6),r:(o.r||8)*(.5+Math.random()*.8),c:Array.isArray(c)?pick(c):c,k:o.k||0})}},
  shake(n=12){if(!U.calm())shake=n},
  btns(a){gui.innerHTML=a.map(b=>'<button type="button" class="gbtn '+(b.c||'')+'" data-u="'+esc(b.a)+'"'+(b.l?' aria-label="'+esc(b.l)+'"':'')+'>'+b.t+'</button>').join('')},
  miss(t){if(over)return;miss++;sfx.no();U.buzz(35);A.shake(10);if(t)A.say(t)},
  hurt(){miss++},
  win(t,o={}){
   if(over)return;over=true;drag=null;sfx.ok();U.buzz([18,40,18]);A.fx(400,420,34,U.COL,{v:620,r:11,k:1,d:1.1});
   A.wait(o.wait??.75,()=>{gui.innerHTML='';card.hidden=false;card.innerHTML='<div class="gwin"><b>'+(o.h||pick(['Mantap!','Rapi banget!','Tepat!','Keren!']))+'</b><p>'+t+'</p><button type="button" class="btn" data-g="next">'+(r+1<N?'Lanjut':'Lihat bintang')+'</button></div>';card.querySelector('button').focus({preventScroll:true})});
  }
 };
 const dots=()=>{$('.gdots').innerHTML=Array.from({length:N},(_,i)=>'<i class="'+(i<r?'d':i===r?'n':'')+'"></i>').join('')};
 const next=()=>{over=false;drag=null;tws.length=0;card.hidden=true;gui.innerHTML='';dots();S=def.make(tier*N+r,A,r)||{};if(S.say)A.say(S.say);if(S.btns)A.btns(S.btns);for(const i of S.items||[]){i.hx=i.hx??i.x;i.hy=i.hy??i.y;i.k=1}};
 const finish=()=>{
  const s=miss<=1?3:miss<=4?2:1,was=sv.s||0;sv.s=Math.max(was,s);sv.n=(sv.n||0)+1;sv.t=Math.min(2,Math.max(sv.t|0,s>=2?tier+1:tier));st.save();sfx.win();U.confetti(110);
  const star=i=>'<svg viewBox="0 0 50 48" class="'+(i<s?'on':'')+'" style="--i:'+i+'"><path d="M25 2l7 15 16 2-12 11 3 16-14-8-14 8 3-16L2 19l16-2z"/></svg>';
  const others=mix(META.filter(x=>x.id!==id&&!(st.v[x.id]||{}).n)),nx=others[0]||pick(META.filter(x=>x.id!==id));
  card.hidden=false;card.innerHTML='<div class="gwin end"><div class="stars" role="img" aria-label="'+s+' dari 3 bintang">'+[0,1,2].map(star).join('')+'</div><b>'+['','Selesai!','Hebat!','Sempurna!'][s]+'</b><div class="fact"><small>Tahukah kamu?</small><p>'+pick(def.facts)+'</p></div><div class="go"><button type="button" class="btn" data-g="again">'+(tier<2&&s>=2?'Tingkat lebih sulit':'Main lagi')+'</button><a class="btn alt" href="#/main/'+nx.id+'">'+esc(nx.t)+'</a><a class="btn ghost" href="#/main">Semua game</a></div></div>';card.querySelector('button').focus({preventScroll:true});
 };
 const pos=e=>{const b=cv.getBoundingClientRect();return {x:(e.clientX-b.left-ox)/sc,y:(e.clientY-b.top-oy)/sc}};
 let pid=null,lp=null;
 cv.onpointerdown=e=>{if(over||pid!==null)return;e.preventDefault();pid=e.pointerId;try{cv.setPointerCapture(pid)}catch(_){}const p=pos(e);lp=p;
  if(S.items){let hit=null,bd=1e9;for(const i of S.items){if(i.lock||i.hide)continue;const d=dist(p.x,p.y,i.x,i.y),R=(i.r||50)+16;if(d<R&&d<bd){bd=d;hit=i}}if(hit){drag=hit;hit.dx=hit.x-p.x;hit.dy=hit.y-p.y;S.items.splice(S.items.indexOf(hit),1);S.items.push(hit);sfx.tap();if(S.pick)S.pick(hit);return}}
  if(S.down)S.down(p)};
 cv.onpointermove=e=>{if(e.pointerId!==pid||over)return;const p=pos(e),d={x:p.x-lp.x,y:p.y-lp.y};lp=p;if(drag){drag.x=p.x+drag.dx;drag.y=p.y+drag.dy;if(S.drag)S.drag(drag,p)}else if(S.move)S.move(p,d)};
 cv.onpointerup=cv.onpointercancel=e=>{if(e.pointerId!==pid)return;pid=null;const p=pos(e);if(over){drag=null;return}if(drag){const i=drag;drag=null;const ok=e.type==='pointerup'&&S.drop&&S.drop(i,p);if(!ok)i.back=1}else if(S.up)S.up(p)};
 el.onclick=e=>{const b=e.target.closest('[data-g],[data-u]');if(!b)return;if(b.dataset.u!=null){if(!over&&S.ui)S.ui(b.dataset.u,b);return}
  const a=b.dataset.g;if(a==='mute'){U.pref.v.mute=!U.pref.v.mute;U.pref.save();spk()}
  if(a==='next'){r++;if(r<N)next();else{over=true;finish()}}
  if(a==='again'){r=0;miss=0;tier=clamp(sv.t|0,0,2);next()}};
 const frame=now=>{
  if(me!==run)return;requestAnimationFrame(frame);const dt=Math.min(.04,(now-last)/1000||.016);last=now;if(document.hidden)return;time+=dt;
  g=cx;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);shake*=.86;const s=sc*dpr;g.setTransform(s,0,0,s,ox*dpr+(Math.random()-.5)*shake,oy*dpr+(Math.random()-.5)*shake);
  for(let i=tws.length-1;i>=0;i--){const w=tws[i];if(!w)continue;w.t+=dt;const k=Math.min(1,w.t/w.d);w.fn(1-Math.pow(1-k,3),k);if(k>=1){const j=tws.indexOf(w);if(j>=0)tws.splice(j,1);if(w.end)w.end()}}
  if(S.step)S.step(dt,time);S.draw(time,dt);
  if(S.items)for(const i of S.items){if(i.hide)continue;if(i.back){i.x=lerp(i.x,i.hx,.22);i.y=lerp(i.y,i.hy,.22);if(dist(i.x,i.y,i.hx,i.hy)<2){i.x=i.hx;i.y=i.hy;i.back=0}}i.k=lerp(i.k||1,i===drag?1.14:1,.25);D.at(i.x,i.y,()=>S.item(i,time),i===drag?Math.sin(time*9)*.03:0,i.k*(i.sc||1))}
  if(S.over)S.over(time,dt);
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.l+=dt;if(p.l>p.d){parts.splice(i,1);continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=1-p.l/p.d;if(p.k===1)D.at(p.x,p.y,()=>D.R(-p.r,-p.r*.5,p.r*2,p.r,3,p.c),p.l*9);else D.C(p.x,p.y,p.r*(1-p.l/p.d*.6),p.c);g.globalAlpha=1}
 };
 stopNow=()=>{ro.disconnect();U.hush()};next();requestAnimationFrame(frame);
};
/* gambar kecil untuk kartu: adegan asli babak pertama */
KK.gameThumb=(c,id)=>{
 const def=G.list[id];if(!def)return false;const [x,y,w]=def.cam||[0,0,800],keep=[g,V.x0,V.y0,V.x1,V.y1];g=c.getContext('2d');
 try{const q=()=>{},A={tier:0,t:0,busy:false,ui:document.createElement('div'),thr:q,say:q,tw:q,wait:q,fx:q,shake:q,btns:q,miss:q,hurt:q,win:q};const s=c.width/w,h=c.height/s;V.x0=x;V.y0=y;V.x1=x+w;V.y1=y+h;
  const S=def.make(def.shot||0,A,def.shot||0,true);if(def.pose)def.pose(S);g.setTransform(s,0,0,s,-x*s,-y*s);S.draw(.6,.016);if(S.items)for(const i of S.items)if(!i.hide)D.at(i.x,i.y,()=>S.item(i,.6),0,i.sc||1);if(S.over)S.over(.6,.016)}
 catch(e){console.error('thumb',id,e)}[g,V.x0,V.y0,V.x1,V.y1]=keep;return true};
}
