'use strict';
// Jalankan: node tests/games.js. Membangun semua babak dengan kanvas tiruan, lalu bot memainkannya sampai menang.
const fs=require('fs'),vm=require('vm');
const ctx=()=>new Proxy({},{get:(o,k)=>k in o?o[k]:k==='createLinearGradient'||k==='createRadialGradient'?()=>({addColorStop(){}}):k==='getImageData'?(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}):k==='measureText'?()=>({width:10}):()=>{},set:(o,k,v)=>(o[k]=v,true)});
const el=()=>({getContext:ctx,style:{},set innerHTML(v){},get innerHTML(){return ''},width:0,height:0});
const w={console,performance,setTimeout,Path2D:class{constructor(s){if(/NaN|undefined/.test(s))throw Error('path '+s)}},Image:class{},document:{createElement:el,documentElement:{classList:{add(){},remove(){}}}},localStorage:{getItem(){return null},setItem(){}},navigator:{},location:{}};
w.window=w;vm.createContext(w);for(const f of ['ui','play','play-1','play-2','play-3','play-4','play-5','play-6','play-7'])vm.runInContext(fs.readFileSync(__dirname+'/../js/'+f+'.js','utf8'),w,{filename:f});
w.KK.G.use(ctx());const G=w.KK.G,ids=w.KK.GAMES.map(g=>g.id);let bad=0,n=0;
for(const id of ids){
 const d=G.list[id];if(!d){console.error('BAD tidak ada',id);bad++;continue}
 if(d.facts.length<3){console.error('BAD fakta',id);bad++}
 for(let rep=0;rep<12;rep++)for(let L=0;L<15;L++){let wins=0;const N=d.rounds||5,A={tier:0,t:0,busy:false,ui:el(),thr(){},say(t){if(/undefined|NaN/.test(t))throw Error('say '+t)},tw(){},wait(){},fx(){},shake(){},btns(){},miss(){},hurt(){},win(){wins++}};
  try{const S=d.make(L,A,L%N);n++;for(const i of S.items||[])i.k=1;/* seperti mesin: k milik mesin, dipakai untuk ukuran */if(/undefined|NaN/.test(S.say||''))throw Error('say '+S.say);for(let k=0;k<12;k++){if(S.step)S.step(.016,k*.016);S.draw(k*.016,.016);for(const i of S.items||[]){if(!(i.x===i.x)||!(i.y===i.y))throw Error('posisi NaN');S.item(i,0)}if(S.over)S.over(0,.016)}if(wins)throw Error('menang sendiri')}
  catch(e){console.error('BAD',id,'L'+L,e.stack.split('\n').slice(0,3).join(' | '));bad++;if(bad>12)process.exit(1)}}
}

/* ---- bot: setiap babak harus bisa dimenangkan ---- */
const TAU=Math.PI*2,DT=1/60;
function play(id,L){
 const d=G.list[id],N=d.rounds||5,r=L%N;let won=0,miss=0,said='',tws=[];
 const A={tier:Math.floor(L/N),get busy(){return !!won},ui:el(),thr(){},say(t){said=t},tw(d,fn,end){tws.push({t:0,d,fn,end})},wait(d,fn){tws.push({t:0,d,fn(){},end:fn})},fx(){},shake(){},btns(){},miss(t){miss++;if(t)said=t},hurt(){},win(){won++}};
 const S=d.make(L,A,r);said=S.say||said;const say0=said;for(const i of S.items||[]){i.hx=i.hx??i.x;i.hy=i.hy??i.y;i.k=1}
 const run=(s,fn)=>{for(let k=0;k<s/DT&&!won;k++){for(const w of tws.slice()){w.t+=DT;const q=Math.min(1,w.t/w.d);w.fn(q,q);if(q>=1){tws.splice(tws.indexOf(w),1);if(w.end)w.end()}}if(S.step)S.step(DT,k*DT);if(fn)fn(k)}};
 const swipe=(a,b,n=12)=>{S.down&&S.down({x:a[0],y:a[1]});let p=a;for(let i=1;i<=n&&!won;i++){const q=[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n];S.move&&S.move({x:q[0],y:q[1]},{x:q[0]-p[0],y:q[1]-p[1]});p=q}if(!won&&S.up)S.up({x:b[0],y:b[1]})};
 const drop=(i,x,y)=>{if(S.pick)S.pick(i);i.x=x;i.y=y;const ok=S.drop(i,{x,y});if(!ok){i.x=i.hx;i.y=i.hy}return ok};
 const num=(re,t=say0)=>{const m=re.exec(t.replace(/\./g,''));return m&&m.slice(1).map(Number)};
 const B={
  jus(){const [a,b]=num(/(\d+)\/(\d+)/);S.down({x:400,y:165});run(a/b/.2);S.up({})},
  kue(){const [n]=num(/(\d+) bagian/);for(let i=0;i<n;i++){const a=i*TAU/n-1.4;swipe([330,360],[330+Math.cos(a)*200,360+Math.sin(a)*200])}run(1);const [a,b]=num(/(\d+)\/(\d+) kue/,said);for(let i=0;i<n*a/b;i++){const q=(i+.5)*TAU/n-1.4;S.down({x:330+Math.cos(q)*100,y:360+Math.sin(q)*100});S.up({});run(.5)}S.ui('ok')},
  timbang(){run(.2);if(L<3){const w=S.items.filter(i=>!i.lock),g=S.items.find(i=>i.fruit).w;for(let m=1;m<64;m++){const p=w.filter((_,i)=>m>>i&1);if(p.reduce((a,x)=>a+x.w,0)===g){p.forEach(x=>drop(x,610,500));break}}}else{for(let k=0;k<30&&!won;k++){const l=S.items.find(i=>i.side===-1&&!i.box);if(!l)break;drop(l,400,800);const q=S.items.find(i=>i.side===1);if(!won)drop(q,400,800);run(.1)}if(!won)S.ui('half')}},
  kembali(){const [p,b]=num(/Rp(\d+).*Rp(\d+)/);let c=b-p;for(const i of S.items.slice().sort((a,b)=>b.v-a.v))while(c>=i.v){if(!drop(i,400,500))return;c-=i.v}S.ui('ok')},
  jam(){for(let k=0;k<144&&!won;k++){S.ui('ok');if(won)break;S.down({x:400,y:280});for(let j=1;j<=5;j++){const a=-Math.PI/2+j*TAU/60;S.move({x:400+200*Math.cos(a),y:480+200*Math.sin(a)})}S.up({})}},
  manik(){for(let k=0;k<20&&!won;k++)for(const i of S.items.slice()){if(!won)drop(i,400,330)}},
  robot(){for(const c of S.sol)S.ui(c);S.ui('run');run(20)},
  cermin(){for(let k=0;k<20000&&!won;k++)S.down({x:100+Math.random()*600,y:90+Math.random()*600})},
  cerna(){if(r===0)for(let k=0;k<12&&!won;k++)S.down({x:400,y:480});if(r===1)for(let k=0;k<30&&!won;k++)swipe([400,100],[400,850],40);if(r===2){S.down({x:500,y:470});for(let a=0;a<60&&!won;a+=.2)S.move({x:400+100*Math.cos(a),y:470+100*Math.sin(a)})}if(r===3)for(const i of S.items.filter(i=>!i.bad))drop(i,400,740);if(r===4)for(let y=320;y<620;y+=30)swipe([150,y],[650,y],40)},
  listrik(){const g=S.items.filter(i=>i.o[1]),p=[[400,130],[640,330],[160,330]];const n=L<2?1:L<8?2:3;for(let i=0;i<n;i++)drop(g[i],...p[i])},
  magnet(){if(r%2===0){for(let k=0;k<4&&!won;k++){for(let y=560;y<860&&!won;y+=60){S.down({x:80,y});run(.4);for(let x=80;x<740&&!won;x+=40){S.move({x,y:y+30});run(.1)}}S.move({x:655,y:260});run(1);S.up({})}}else{const goal=640+(L>5?20:0);const m=num(/x/)||0;let hx=60;if(L%4!==1)S.ui('flip');S.down({x:60,y:500});run(14,k=>{if(k%30===0){hx=Math.min(hx+10,470);S.move({x:hx,y:500})}})}},
  apung(){if(r===4){S.down({x:400,y:200});run(12)}else for(let k=0;k<3&&!won;k++){S.ui('up');run(6)}},
  gigi(){if(r===0||r===3)for(let k=0;k<6;k++)for(let y=300;y<620;y+=26)swipe([160,y],[640,y],40);if(r===1)for(let k=0;k<4000&&!won;k++){S.down({x:170+Math.random()*460,y:310+Math.random()*300});run(DT)}if(r===2)for(let x=200;x<=600;x+=80)S.down({x,y:360})},
  pilah(){const two=L<1;for(let k=0;k<4000&&!won;k++){run(.1);const i=S.items.find(i=>!i.lock);if(i)drop(i,(two?[230,570]:[150,400,650])[i.o[1]],680)}},
  bulan(){for(let k=0;k<16&&!won;k++){const a=k*TAU/16;S.down({x:430-Math.cos(a)*225,y:560+Math.sin(a)*225});S.up({});S.ui('ok')}},
  ph(){for(let k=0;k<30&&!won;k++){S.ui('ok');if(won)break;const x=/tambahkan asam/.test(said)?-1:1;drop(S.items.find(i=>i.b[1]===x),400,500)}},
  lempar(){for(let a=.35;a<1.45&&!won;a+=.07)for(let p=.4;p<=1&&!won;p+=.03){S.down({x:150,y:700});S.move({x:150-Math.cos(a)*210*p,y:700+Math.sin(a)*210*p});S.up({});run(9);if(!won)run(3)}},
  atom(){let w=num(/(\d+) proton, (\d+) neutron, (\d+) elektron/);if(!w){const [z,m]=num(/nomor atom (\d+), nomor massa (\d+)/),q=/bermuatan (\d*)([+−])/.exec(say0);w=[z,m-z,z-(q?(q[2]==='+'?1:-1)*(Number(q[1])||1):0)]}'pne'.split('').forEach((k,j)=>{for(let i=0;i<w[j];i++)drop(S.items.find(x=>x.jn===k),400,350)});S.ui('ok')},
  kata(){for(let k=0;k<4&&!won;k++){for(const i of S.items.slice())if(!i.hide&&!won){drop(i,250,350);run(1)}}},
  lompat(){S.down(S.sol);run(6)},
  kebun(){const [r,c]=S.sol,x=S.x0+S.Z/2,y=S.y0+S.Z/2;swipe([x,y],[x+(c-1)*S.Z,y+(r-1)*S.Z]);S.ui('ok')},
  harta(){swipe([400,480],[S.sol.x,S.sol.y]);S.ui('ok')},
  merak(){const a=S.at(20),b=S.at(S.g);swipe([a.x,a.y],[b.x,b.y]);S.ui('ok')},
  tangkap(){run(120,()=>{const bad=S.f.find(a=>!a.good&&a.y>560&&a.y<800),a=S.f.filter(a=>a.good&&a.y<780).sort((p,q)=>q.y-p.y)[0];let x=a?a.x:400;if(bad&&Math.abs(bad.x-x)<125)x=bad.x>400?bad.x-160:bad.x+160;S.down({x,y:800})})},
  pipa(){for(const p of S.sol)if(!won)S.down(p)},
  rantai(){S.sol.forEach((c,k)=>drop(S.items.find(i=>i.c===c),...S.slot(k)))},
  planet(){S.sol.forEach((p,k)=>{const i=S.items.find(i=>i.p===p);if(i&&!won)drop(i,...S.slot(k))})},
  gelombang(){const [f,a]=S.sol();for(let k=0;k<12&&!won;k++){const [q,h]=S.now;if(q<f)S.ui('r');else if(q>f)S.ui('l');else if(h<a)S.ui('u');else if(h>a)S.ui('d');else S.ui('ok')}},
  mendel(){const q=S.sols[0];q.forEach((g,k)=>drop(S.items.find(i=>i.g===g),...S.spot[k]));S.ui('ok')},
  kartu(){for(const c of S.cards)if(!c.done){const d=S.cards.find(x=>x!==c&&x.w===c.w);S.down(c);run(.1);S.down(d);run(.5)}},
  kereta(){for(const i of S.items.slice().sort((a,b)=>a.j-b.j))drop(i,S.X(i.j),S.Y)},
  panen(){for(const o of S.sol())S.down({x:o.hx,y:o.hy});S.ui('ok')},
  balon(){run(90,k=>{if(k%12)return;const b=S.bl.filter(b=>b.t===S.mau&&b.y>60&&b.y<880).sort((p,q)=>p.y-q.y)[0];if(b)S.down({x:b.x,y:b.y})})},
  semut(){for(const t of S.sol){const s=S.S.find(s=>s.t===t);S.down({x:s.x,y:s.y})}},
  rakit(){for(const i of S.items.slice())if(i.to&&!won)drop(i,i.to.x,i.to.y)},
  ukur(){const {x,y,j}=S.sol,R=S.R;S.down({x:R.x+200,y:R.y+40});S.move({x:x+200,y:y+40});S.up({});S.ui(j)},
  baju(){for(const n of S.sol){const i=S.items.find(i=>i.n===n);if(!won)drop(i,400,400)}},
  kupu(){for(const i of S.items.slice())if(!i.lock&&!won)drop(i,...S.ke(i.j))},
  sudoku(){for(const j of S.kosong)if(!won)drop(S.items.find(i=>i.v===S.g[j]),...S.at(j))},
  ingat(){for(let k=0;k<30&&!S.siap;k++)run(.5);for(const v of S.tg)if(!won)S.down({x:S.P[v][0],y:S.P[v][1]})},
  data(){S.c.forEach((n,i)=>{S.down({x:S.X(i),y:S.by-n*S.Z});S.up&&S.up({})});S.ui('ok');S.ui(S.jw)},
  bayang(){S.item0();S.down({x:S.sol[0]+30,y:S.sol[1]});S.move({x:S.sol[0],y:S.sol[1]});S.up({});S.ui('ok')},
  tumbuh(){let on=false;run(90,()=>{const a=S.aw.find(a=>!a.go&&a.x>300);if(a){S.up({});on=false;S.down({x:a.x+38,y:a.y});return}const mid=(S.lo+S.hi)/2;if(S.air<mid&&!on){S.down({x:400,y:600});on=true}else if(S.air>=mid&&on){S.up({});on=false}})},
  arah(){const [x,y]=S.at(S.tuju);S.down({x,y});run(4)},
  pesan(){for(const [i,n] of S.q)for(let k=0;k<n;k++){const [x,y]=S.sl(i);S.down({x,y})}S.ui('ok')}
 };
 if(!B[id])return null;B[id]();run(2);return {won,miss,say0,said};
}
const skip=[];
for(const id of ids)for(let L=0;L<15;L++)for(let rep=0;rep<4;rep++){let q;try{q=play(id,L)}catch(e){q={err:e.stack.split('\n').slice(0,3).join(' | ')}}if(!q){if(!skip.includes(id))skip.push(id);continue}if(q.won!==1){bad++;if(bad<25)console.error('BAD bot',id,'L'+L,JSON.stringify(q))}}
console.log({games:ids.length,builds:n,tanpaBot:skip,bad});if(bad)process.exit(1);
