/* Ruang Main 1: jus, kue, timbangan, kembalian, jam, manik. */
{
const {D,V,add,lerp,clamp,dist}=KK.G,{rnd,pick,mix}=KK.ui,TAU=Math.PI*2;
const INK='#1d2145';
/* ---------- Takar Jus ---------- */
const FR=[['Jeruk','#ff9a2e','#ffc266','#ffb03b'],['Semangka','#ff5468','#ff9aa5','#ff6b7c'],['Kiwi','#7fbf3a','#c8e89a','#94cf4c'],['Anggur','#8a4fd8','#c4a2f0','#9d66e2']];
add({id:'jus',cam:[60,130,700],pose:s=>s.set(.5),
 facts:['¾ berarti tiga dari empat bagian yang sama besar. Kalau gelasnya 200 mL, ¾-nya 150 mL.','½, 2/4, dan 4/8 adalah pecahan senilai. Tinggi jusnya sama persis!','Satu jeruk rata-rata berisi sekitar 10 kantong sari yang disebut segmen.'],
 make(L,A){
  const sets=[[[1,2],2],[[3,4],4],[[1,3],3],[[2,5],5],[[5,6],6],[[1,2],6],[[2,3],6],[[3,4],8],[[1,4],8],[[4,5],10],[[1,2],0],[[1,4],0],[[2,3],0],[[3,5],0],[[5,8],0]];
  const [[a,b],n]=sets[Math.min(L,14)],goal=a/b,f=FR[L%4];let lv=0,show=0,hold=null,press=0,tilt=0,done=false,bub=[];
  const gx=250,gy=330,gw=300,gh=440,fr=[180,165];
  return {say:'Tahan buahnya untuk memeras. Isi gelas sampai <b>'+a+'/'+b+'</b>, lalu lepas.',set(x){show=lv=x},btns:[{a:'min',t:'Buang sedikit',c:'alt'}],
   ui(){if(lv>0){lv=Math.max(0,lv-.05);KK.ui.sfx.pour()}},
   down(p){if(dist(p.x,p.y,400,fr[1])<140)hold=1},
   up(){if(!hold)return;hold=null;const d=lv-goal;if(Math.abs(d)<.032){lv=goal;done=true;A.win('Jusnya pas di '+a+'/'+b+(n&&n!==b?', sama dengan '+a*n/b+'/'+n:'')+' gelas.')}else if(d>0)A.miss('Kelebihan. Tekan <b>Buang sedikit</b> sampai pas '+a+'/'+b+'.');else A.say('Belum sampai <b>'+a+'/'+b+'</b>. Peras lagi.')},
   step(dt){press=lerp(press,hold?1:0,.2);if(hold&&!done){lv=Math.min(1,lv+dt*.2);A.thr('pour',110);if(Math.random()<.4)A.fx(400+rnd(-20,20),fr[1]+90,1,f[1],{v:120,r:7,a:1.57,w:1});if(lv>=1){hold=null;A.miss('Tumpah! Buang sebagian dulu.')}}show=lerp(show,lv,.18)},
   draw(t){
    D.bg('#fff1cf','#ffd98f');D.rays(400,165,14,900,'rgba(255,255,255,.28)',t*.05);D.floor(780,'#e98b4a');D.floor(800,'#d97838');
    D.sh(400,790,210,22);
    /* aliran */
    if(press>.3){D.R(400-9*press,fr[1]+70,18*press,gy+gh-show*gh-fr[1]-70,9,f[1])}
    /* isi */
    const y=gy+gh-show*gh;D.clip(q=>{q.moveTo(gx+6,gy);q.lineTo(gx+gw-6,gy);q.lineTo(gx+gw-34,gy+gh);q.lineTo(gx+34,gy+gh);q.closePath()},()=>{D.g.fillStyle='rgba(255,255,255,.6)';D.g.fillRect(gx,gy,gw,gh);
     if(show>.002){D.g.beginPath();D.g.moveTo(gx,y);for(let x=0;x<=gw;x+=15)D.g.lineTo(gx+x,y+Math.sin(x*.035+t*4)*(3+press*6));D.g.lineTo(gx+gw,gy+gh);D.g.lineTo(gx,gy+gh);D.g.fillStyle=f[1];D.g.fill();D.E(400,y+2,gw/2,9,f[2]);for(let i=0;i<9;i++){const k=(t*.25+i*.13)%1,yy=gy+gh-k*show*gh;D.C(gx+60+i*22+Math.sin(t*2+i)*5,yy,4+i%3*2,'rgba(255,255,255,.4)')}}});
    if(n)for(let i=1;i<n;i++){const yy=gy+gh-gh*i/n,k=i/n,ins=6+28*(1-(yy-gy)/gh?(yy-gy)/gh:0);D.L(gx+ins+4,yy,gx+ins+(Math.abs(k-goal)<.001?70:44),yy,INK,5)}
    D.poly([[gx,gy],[gx+gw,gy],[gx+gw-30,gy+gh],[gx+30,gy+gh]],null,'rgba(255,255,255,.95)',14);D.poly([[gx,gy],[gx+gw,gy],[gx+gw-30,gy+gh],[gx+30,gy+gh]],null,'rgba(29,33,69,.16)',3);D.L(gx+gw-52,gy+60,gx+gw-70,gy+300,'rgba(255,255,255,.75)',14);
    D.L(gx+gw-90,gy+120,gx+gw+40,gy-90,'#ff5a43',18);D.L(gx+gw+40,gy-90,gx+gw+110,gy-105,'#ff5a43',18);
    /* label target */
    D.at(655,470,()=>{D.sh(0,108,60,12);D.R(-66,-96,132,196,28,'#fff');D.frac(a,b,0,2,70,'#ff5a43')},Math.sin(t*2)*.03);
    /* buah */
    D.at(400,fr[1],()=>{D.C(0,0,104,f[1]);D.C(0,0,92,'#fff4d8');D.C(0,0,84,f[3]);for(let i=0;i<10;i++)D.at(0,0,()=>{D.g.beginPath();D.g.moveTo(0,-10);D.g.quadraticCurveTo(-30,-52,-15,-74);D.g.quadraticCurveTo(0,-82,15,-74);D.g.quadraticCurveTo(30,-52,0,-10);D.g.fillStyle=f[2];D.g.fill()},i*TAU/10);D.face(0,-4,1.5,press>.4?'wow':'ok')},Math.sin(t*1.4)*.05,1+press*.16,1-press*.24);
    if(!hold&&show<.01){D.T('tahan',400,fr[1]-138,30,'#b65a10')}
   }}}});
/* ---------- Potong Kue ---------- */
add({id:'kue',cam:[80,110,650],pose:s=>s.demo(),
 facts:['Makin banyak potongan, makin kecil tiap bagiannya. Jadi 1/8 lebih kecil dari 1/4.','Lingkaran punya 360 derajat. Dipotong 4 sama besar, tiap potong 90 derajat.','Delapan potong dibagi 4 anak, masing-masing dapat 2 potong, yaitu 1/4 kue.'],
 make(L,A){
  const T=[[2,1],[4,1],[4,3],[3,2],[6,3],[8,2],[6,4],[8,6],[5,3],[8,4],[6,2],[8,2],[5,2],[6,5],[8,5]][Math.min(L,14)];
  const ask=[[1,2],[1,4],[3,4],[2,3],[1,2],[1,4],[2,3],[3,4],[3,5],[1,2],[1,3],[1,4],[2,5],[5,6],[5,8]][Math.min(L,14)];
  const [n,m]=T,cx=330,cy=360,R=190,px=560,py=700;let cuts=[],line=null,phase=0,slices=[],col=pick([['#ff8fb1','#ff6f91'],['#7a4a2b','#5d3520'],['#ffd36b','#f4b52e']]);
  const norm=a=>((a%TAU)+TAU)%TAU;
  const addCut=a=>{a=norm(a);if(cuts.some(c=>{const d=Math.abs(norm(a-c+Math.PI)-Math.PI);return d<.14}))return;cuts.push(a)};
  const check=()=>{if(cuts.length<n)return;cuts.sort((a,b)=>a-b);const gap=cuts.map((c,i)=>norm(cuts[(i+1)%cuts.length]-c)||TAU),ok=cuts.length===n&&gap.every(x=>Math.abs(x-TAU/n)<(n>5?.2:.27));
   if(!ok){A.miss(cuts.length>n?'Potongannya kebanyakan. Coba lagi, cukup '+n+' bagian.':'Belum sama besar. Ikuti titik di tepi piring.');cuts=[];return}
   const from=cuts.slice(),s=cuts[0];A.tw(.35,k=>{cuts=from.map((c,i)=>lerp(c,s+i*TAU/n,k))},()=>{phase=1;slices=cuts.map((c,i)=>({a:c+TAU/n/2,h:TAU/n/2,out:0,on:false,x:0,y:0}));A.say('Sama besar! Pesanan: <b>'+ask[0]+'/'+ask[1]+' kue</b>. Sentuh potongan untuk memindahkannya.');A.btns([{a:'ok',t:'Sajikan'}])});KK.ui.sfx.snap()};
  const slice=(s,x,y,sc=1)=>{const g=D.g,h=s.h;D.at(x,y,()=>{for(const [dy,c] of [[22,'#d99a5b'],[12,'#f6d9a8'],[0,col[0]]]){g.beginPath();g.moveTo(0,dy);g.arc(0,dy,R,s.a-h,s.a+h);g.closePath();g.fillStyle=c;g.fill()}g.save();g.beginPath();g.moveTo(0,0);g.arc(0,0,R,s.a-h,s.a+h);g.closePath();g.clip();D.C(0,0,R-26,null,'rgba(255,255,255,.5)',10);g.restore();const q=R*.7;D.C(Math.cos(s.a)*q,Math.sin(s.a)*q,15,'#e8283f');D.C(Math.cos(s.a)*q-5,Math.sin(s.a)*q-5,4,'#fff')},0,sc)};
  return {say:'Potong kue menjadi <b>'+n+' bagian sama besar</b>. Usap dari tengah ke tepi, atau lurus melewati tengah.',demo(){phase=1;slices=[0,1,2,3].map(i=>({a:i*TAU/4+TAU/8,h:TAU/8,out:i===0?1:0,on:i===0}));},
   btns:[{a:'reset',t:'Ulang potong',c:'alt'}],
   ui(a){if(a==='reset'&&!phase)cuts=[];if(a==='ok'){const k=slices.filter(s=>s.on).length;if(k===m)A.win(m+'/'+n+(m*ask[1]===n*ask[0]&&(m!==ask[0])?' sama dengan '+ask[0]+'/'+ask[1]:' kue')+' sudah di piring.');else A.miss('Di piring ada '+k+'/'+n+'. Yang diminta '+ask[0]+'/'+ask[1]+'.')}},
   down(p){if(!phase){line=[p,p];return}
    let hit=slices.find(s=>s.on&&dist(p.x,p.y,px,py)<130);if(dist(p.x,p.y,cx,cy)<R+20){const a=norm(Math.atan2(p.y-cy,p.x-cx));hit=slices.find(s=>!s.on&&Math.abs(norm(a-s.a+Math.PI)-Math.PI)<s.h)||null}if(hit){hit.on=!hit.on;KK.ui.sfx.pop();A.tw(.35,k=>{hit.out=hit.on?k:1-k})}},
   move(p){if(line){line[1]=p;if(Math.random()<.5)A.fx(p.x,p.y,1,'#f6d9a8',{v:80,r:5})}},
   up(){if(!line)return;const [a,b]=line;line=null;if(dist(a.x,a.y,b.x,b.y)<60)return;const ra=dist(a.x,a.y,cx,cy),rb=dist(b.x,b.y,cx,cy),dx=b.x-a.x,dy=b.y-a.y,off=Math.abs(dy*cx-dx*cy+b.x*a.y-b.y*a.x)/Math.hypot(dx,dy),dot=(a.x-cx)*(b.x-cx)+(a.y-cy)*(b.y-cy);
    if(ra>R*.45&&rb>R*.45&&dot<0&&off<55){const q=Math.atan2(dy,dx);addCut(q);addCut(q+Math.PI)}else if(Math.min(ra,rb)<R*.5&&Math.max(ra,rb)>R*.5){const o=ra>rb?a:b;addCut(Math.atan2(o.y-cy,o.x-cx))}else return;KK.ui.sfx.snap();check()},
   draw(t){D.bg('#ffe3ec','#ffc6d6');for(let i=-3;i<14;i++)for(let j=-3;j<14;j++)if((i+j)%2===0){D.g.fillStyle='rgba(255,255,255,.32)';D.g.fillRect(i*90,j*90,90,90)}
    D.sh(cx,cy+34,R+46,R+40);D.C(cx,cy+18,R+46,'#dfe7ff');D.C(cx,cy+8,R+46,'#fff');D.C(cx,cy+8,R+24,null,'#e6ecff',5);
    if(!phase){slice({a:0,h:Math.PI-.0001},cx,cy);for(let i=0;i<8;i++){const a=i*TAU/8;D.C(cx+Math.cos(a)*R*.7,cy+Math.sin(a)*R*.7,13,'#e8283f')}if(L<8)for(let i=0;i<n;i++){const a=(cuts[0]??-Math.PI/2)+i*TAU/n;D.C(cx+Math.cos(a)*(R+34),cy+8+Math.sin(a)*(R+34),8+Math.sin(t*4+i)*2,'#2b6bff')}for(const c of cuts)D.L(cx,cy,cx+Math.cos(c)*R,cy+Math.sin(c)*R,'#fff',9);if(line)D.L(line[0].x,line[0].y,line[1].x,line[1].y,'rgba(29,33,69,.75)',7)}
    D.sh(px,py+26,150,40);D.E(px,py+10,150,62,'#cfd9ff');D.E(px,py,150,62,'#fff');D.E(px,py,112,42,'#eef2ff');
    D.at(170,715,()=>{D.sh(0,100,62,12);D.R(-70,-92,140,190,26,'#fff');D.frac(ask[0],ask[1],0,8,64,'#e4497a')},Math.sin(t*2)*.03);
    if(phase){for(const s of slices.filter(s=>s.out<1&&!s.on||s.out<1)){const gx=Math.cos(s.a)*8,gy=Math.sin(s.a)*8;slice(s,lerp(cx+gx,px,s.out),lerp(cy+gy,py-10,s.out)-Math.sin(s.out*Math.PI)*120,lerp(1,.5,s.out))}slices.filter(s=>s.out>=1).forEach((s,i)=>slice({a:-Math.PI/2+(i-(slices.filter(q=>q.out>=1).length-1)/2)*.5,h:s.h},px,py+34,.5))}}}}});
/* ---------- Timbangan ---------- */
add({id:'timbang',cam:[40,210,720],
 facts:['Persamaan itu seperti timbangan: apa yang diambil dari kiri harus diambil juga dari kanan.','Timbangan dua lengan sudah dipakai di Mesir kuno ribuan tahun lalu.','Tanda “=” diperkenalkan Robert Recorde pada 1557. Dua garis sejajar, karena tak ada yang lebih sama.'],
 make(L,A){
  let tilt=0,items=[],won=false;const eq=L>=3,kk=L>=8?2:1;
  const X=eq?rnd(2,L>7?9:6):0,add0=eq?rnd(2,5):0,goal=eq?0:rnd(5+Math.min(L,3)*2,9+Math.min(L,3)*3);
  const pan=(s)=>({x:s<0?190:610,y:470+(s<0?1:-1)*tilt*70});
  const mass=s=>items.filter(i=>i.side===s).reduce((a,i)=>a+i.w,0);
  if(!eq){let ws,ok=false;while(!ok){ws=[1,2,3,4,5,rnd(1,6)];const sub=x=>{for(let i=0;i<x.length;i++)for(let j=i+1;j<x.length;j++){if(x[i]+x[j]===goal)return true;for(let k=j+1;k<x.length;k++)if(x[i]+x[j]+x[k]===goal)return true}return x.includes(goal)};ok=sub(ws)||goal>13&&ws.reduce((a,b)=>a+b)>=goal}
   items=[{fruit:1,w:goal,side:-1,lock:1,x:0,y:0,r:80},...ws.map((w,i)=>({w,side:0,x:110+i*116,y:800,r:46}))]}
  else{for(let i=0;i<kk;i++)items.push({box:1,w:X,side:-1,lock:1,r:46});for(let i=0;i<add0;i++)items.push({w:1,side:-1,r:30});for(let i=0;i<X*kk+add0;i++)items.push({w:1,side:1,r:30})}
  const lay=(snap)=>{for(const s of [-1,1]){const p=pan(s),a=items.filter(i=>i.side===s),big=a.filter(i=>i.box||i.fruit),sm=a.filter(i=>!i.box&&!i.fruit),one=eq?50:86,per=eq?(big.length?3:5):3,bw=big.length*(eq?88:0);
    big.forEach((i,k)=>{i.hx=p.x-(sm.length&&eq?70:(big.length-1)*46)+k*(sm.length&&eq?0:92);i.hy=p.y-(eq?52+(sm.length?k*88:0):78)});
    sm.forEach((i,k)=>{const row=Math.floor(k/per),inR=Math.min(per,sm.length-row*per);i.hx=p.x+(big.length&&eq?62:0)+((k%per)-(inR-1)/2)*one;i.hy=p.y-(eq?30:46)-row*(eq?50:84)})}
   for(const i of items)if(i.side&&(snap||!i.held)){i.x=snap?i.hx:lerp(i.x,i.hx,.3);i.y=snap?i.hy:lerp(i.y,i.hy,.3)}};
  const check=()=>{if(won)return;const l=mass(-1),r=mass(1);if(!eq){if(l===r){won=true;A.win('Seimbang! '+items.filter(i=>i.side===1).map(i=>i.w).join(' + ')+' = '+goal+'.')}else if(r>l)A.say('Kanan kelebihan '+(r-l)+'. Tarik satu beban ke luar.');else if(r)A.say('Kurang '+(l-r)+' lagi.')}
   else{const ones=items.filter(i=>i.side===-1&&!i.box).length,bx=items.filter(i=>i.side===-1&&i.box).length;if(l===r&&!ones){if(bx===1){won=true;A.win((kk>1?'Setelah dibagi dua, ':'')+'x sendirian di kiri dan timbangan seimbang. Jadi <b>x = '+X+'</b>.')}else{A.say('Tersisa '+bx+'x = '+r+'. Sekarang bagi kedua sisi dengan 2.');A.btns([{a:'half',t:'Bagi 2'}])}}else if(l!==r)A.say('Miring! Ambil sebanyak yang sama dari sisi satunya.')}};
  lay(true);
  return {items,say:eq?'Cari isi kotak x. Tarik keluar beban 1 dari <b>kedua sisi</b> sampai x sendirian dan tetap seimbang.':'Buat seimbang! Tarik beban ke piring kanan.',
   ui(a){if(a==='half'){items.splice(items.findIndex(i=>i.box),1);const r=items.filter(i=>i.side===1);r.slice(0,r.length/2).forEach(i=>items.splice(items.indexOf(i),1));KK.ui.sfx.snap();check()}},
   pick(i){i.held=1},
   drop(i,p){i.held=0;const was=i.side;if(p.y<680){const s=p.x<400?-1:1;if(!eq&&s<0){i.side=0;i.hx=i.ox??i.hx;i.back=1;return true}i.side=s;KK.ui.sfx.thud();check();return true}if(eq){items.splice(items.indexOf(i),1);A.fx(p.x,p.y,10,'#ffc533');KK.ui.sfx.pop()}else{i.side=0;i.hx=i.ox;i.hy=800;i.back=1}check();return true},
   step(){for(const i of items)if(i.ox==null)i.ox=i.side?i.x:i.hx??i.x;tilt=lerp(tilt,clamp((mass(-1)-mass(1))/6,-1,1),.09);lay(false)},
   item(i){if(i.fruit){D.sh(0,74,60,10);D.C(0,0,76,'#3fae5a');D.g.lineWidth=9;for(let k=-2;k<3;k++)D.E(0,0,Math.abs(k)*32+1,75,null,'#2a8a43',8);D.face(0,-16,1.3);D.R(-38,24,76,42,14,'#fff');D.T(i.w,0,46,32)}else if(i.box){D.R(-42,-42,84,84,18,'#ff5a43');D.R(-42,-42,84,20,10,'#ff8a72');D.T('x',0,8,52,'#fff')}else if(eq){D.R(-22,-22,44,44,12,'#2b6bff');D.R(-22,-22,44,12,6,'#6f9bff');D.T('1',0,3,26,'#fff')}else{D.R(-14,-50,28,20,8,'#c98a10');D.poly([[-34,-34],[34,-34],[44,38],[-44,38]],'#ffc533');D.poly([[-34,-34],[-18,-34],[-24,38],[-44,38]],'#ffdc7a');D.T(i.w,2,6,40)}},
   draw(){D.bg('#dfeaff','#b9d0ff');D.C(660,230,150,'rgba(255,255,255,.35)');D.C(120,300,90,'rgba(255,255,255,.35)');D.floor(860,'#8fb0f5');if(!eq){D.R(40,726,720,150,36,'#fff')}else D.T('tarik ke bawah sini untuk membuang',400,800,28,'#4867a8');
    D.sh(400,712,170,20);D.poly([[372,340],[428,340],[446,690],[354,690]],INK);D.R(270,672,260,34,17,INK);
    const a=-tilt*.17,lx=400-Math.cos(a)*215,rx=400+Math.cos(a)*215,ly=340-Math.sin(a)*215,ry=340+Math.sin(a)*215;for(const [s,x,y] of [[-1,lx,ly],[1,rx,ry]]){const p=pan(s);D.L(x,y,p.x-125,p.y,'#8791b8',5);D.L(x,y,p.x+125,p.y,'#8791b8',5);D.g.beginPath();D.g.moveTo(p.x-140,p.y);D.g.quadraticCurveTo(p.x,p.y+80,p.x+140,p.y);D.g.closePath();D.g.fillStyle='#ffb000';D.g.fill();D.R(p.x-146,p.y-8,292,16,8,'#ffc533')}
    D.L(lx,ly,rx,ry,INK,22);D.C(400,340,26,'#ff5a43');D.C(400,340,10,'#fff')}}}});
/* ---------- Warung Kembalian ---------- */
const MONEY=[[500,'#b9c1d6'],[1000,'#d5dae8'],[2000,'#a6adbf'],[5000,'#d9934a'],[10000,'#a57be0'],[20000,'#4fb886'],[50000,'#4c8fe8']];
const rp=n=>'Rp'+String(n).replace(/\B(?=(\d{3})+$)/g,'.');
const person=(x,y,s,c,m,t)=>D.at(x,y,()=>{D.R(-95,70,190,240,70,c[0]);D.C(0,0,84,c[1]);D.g.beginPath();D.g.arc(0,-10,88,Math.PI,TAU);D.g.quadraticCurveTo(60,-52,0,-46);D.g.quadraticCurveTo(-60,-42,-88,-10);D.g.fillStyle=c[2];D.g.fill();D.face(0,4,1.6,m)},Math.sin(t*1.8)*.025,s);
const FOLK=[['#ff5a43','#f3bf94','#33203a'],['#7a52f4','#c98d62','#1f1a2e'],['#ffc533','#ffd9b8','#7a3f1d'],['#12a77a','#a86f48','#20182b'],['#ff8fb1','#f0c29d','#3b2a22']];
add({id:'kembali',cam:[70,90,660],pose:s=>{},
 facts:['Trik kasir: hitung naik dari harga ke uang yang dibayar, bukan mengurangi.','Uang kembalian bisa disusun banyak cara. Rp10.000 bisa 2 × Rp5.000 atau 5 × Rp2.000.','Membulatkan ke ribuan terdekat dulu membuat hitungan di kepala lebih cepat.'],
 make(L,A,r){
  const k=Math.min(L,14),pay=k<3?pick([5000,10000]):k<7?pick([10000,20000]):pick([50000,100000]),step=k<2||k>=7?1000:500,min=k<3?1000:k<7?3000:12000,price=rnd(Math.ceil(min/step),(pay-(k<3?1000:2000))/step)*step,ch=pay-price;
  const goods=pick(price<3000?[['Kerupuk','#ffd98a'],['Permen','#ff8fb1'],['Pensil','#ffc533']]:price<8000?[['Es teh','#c56a1f'],['Pisang goreng','#ffb52e'],['Buku tulis','#2b6bff'],['Sabun','#ff8fb1']]:price<20000?[['Bakso','#c98d62'],['Nasi goreng','#ff9f2e'],['Susu kotak','#8fb6ff']]:price<45000?[['Telur 1 kg','#f3bf94'],['Kotak pensil','#7a52f4'],['Minyak 1 L','#ffc533']]:[['Beras 5 kg','#e8d9b0'],['Topi','#ff5a43'],['Bola','#2b6bff']]),folk=FOLK[(L+r)%5];let tray=[],mood='ok';
  const kinds=MONEY.filter(m=>m[0]<=Math.max(ch,1000)).slice(-6),items=kinds.map(([v,c],i)=>({v,c,x:kinds.length===4?250+(i%2)*300:400+((i%3)-(Math.min(3,kinds.length)-1)/2)*250,y:kinds.length>3?706+Math.floor(i/(kinds.length===4?2:3))*112:750,r:76}));
  const note=(v,c,w=1)=>D.at(0,0,()=>{if(v<=1000){D.C(0,4,45,'rgba(24,28,70,.2)');D.C(0,0,45,c,'#8b94b0',6);D.T(v,0,2,28)}else{D.R(-88,-38,176,84,14,'rgba(24,28,70,.16)');D.R(-88,-44,176,84,14,c);D.R(-78,-34,156,64,9,null,'rgba(255,255,255,.55)',4);D.C(-48,-2,18,'rgba(255,255,255,.4)');D.T(String(v/1000)+' rb',22,0,34,'#fff')}},0,w);
  const sum=()=>tray.reduce((a,x)=>a+x.v,0);
  return {items,say:'Harga <b>'+rp(price)+'</b>, dibayar <b>'+rp(pay)+'</b>. Taruh kembaliannya di nampan.',btns:[{a:'undo',t:'Ambil satu',c:'alt'},{a:'ok',t:'Kasih kembalian'}],
   ui(a){if(a==='undo'){tray.pop();KK.ui.sfx.tap()}if(a==='ok'){const s=sum();if(s===ch){mood='wow';A.win(rp(pay)+' − '+rp(price)+' = <b>'+rp(ch)+'</b>.')}else{mood='sad';A.miss(s<ch?'Pembeli bilang uangnya kurang.':'Kelebihan. Warungnya bisa rugi!')}}},
   drop(i,p){if(p.y<650&&p.y>380&&tray.length<14){tray.push({v:i.v,c:i.c,x:p.x,y:p.y,a:Math.random()*.3-.15});KK.ui.sfx.snap();i.x=i.hx;i.y=i.hy;i.k=.3;mood='ok';return true}},
   item(i){note(i.v,i.c)},
   draw(t){D.bg('#c9f1e0','#8fdcbc');for(let i=-6;i<14;i++)D.poly([[i*80,V.y0],[i*80+80,V.y0],[i*80+80,60],[i*80,60]],i%2?'#ff5a43':'#fff');for(let i=-6;i<14;i++){D.g.beginPath();D.g.arc(i*80+40,60,40,0,Math.PI);D.g.fillStyle=i%2?'#ff5a43':'#fff';D.g.fill()}
    person(235,235,1,folk,mood,t);
    D.at(560,235,()=>{D.R(-165,-78,330,170,34,'#fff');D.poly([[-160,0],[-205,30],[-150,40]],'#fff');D.C(-95,6,48,goods[1]);D.C(-108,-8,12,'rgba(255,255,255,.5)');D.T(goods[0],48,-28,goods[0].length>10?24:32);D.T(rp(price),48,24,34,'#0c7d59')});
    D.floor(400,'#e8a15c');D.floor(400,'rgba(255,255,255,.18)');D.R(V.x0-5,390,V.x1-V.x0+10,18,0,'#c97c37');D.R(70,430,660,190,40,'#a85f26');D.R(84,440,632,166,34,'#c97c37');
    if(!tray.length)D.T('taruh uang di sini',400,525,32,'rgba(255,255,255,.75)');for(const c of tray)D.at(clamp(c.x,170,630),clamp(c.y,490,560),()=>note(c.v,c.c,.8),c.a);
    D.R(V.x0-5,640,V.x1-V.x0+10,V.y1-640+5,0,'#0c7d59')}}}});
/* ---------- Putar Jam ---------- */
add({id:'jam',cam:[90,150,620],
 facts:['Jarum pendek bergerak setengah derajat setiap menit. Pelan, tapi pasti.','“Setengah empat” dalam bahasa Indonesia berarti 03.30. Dalam bahasa Inggris “half four” justru 04.30!','Sebelum ada jam mekanik, orang membaca waktu dari bayangan matahari.'],
 make(L,A){
  const T2=x=>String(Math.floor(x/60)%24).padStart(2,'0')+'.'+String(x%60).padStart(2,'0');
  const acts=[[7,'Berangkat sekolah'],[12,'Makan siang'],[16,'Main bola'],[19,'Belajar malam'],[5,'Bangun pagi']],[h0,act]=acts[L%5],st=L<3?30:L<8?15:5,want=(h0*60+rnd(0,60/st-1)*st),names=['dua belas','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh','sebelas'],nm=h=>names[h%12];
  let ask;const h=Math.floor(want/60),m=want%60;if(L>=5&&L%2){const d=pick([15,30,45]);ask=d+' menit setelah <b>'+T2(want-d)+'</b>'}else if(L>=3&&m===30)ask='<b>setengah '+nm(h+1)+'</b>';else if(L>=3&&m===15)ask='<b>'+nm(h)+' lewat seperempat</b>';else if(L>=3&&m===45)ask='<b>'+nm(h+1)+' kurang seperempat</b>';else ask='<b>'+T2(want)+'</b>';
  let cur=((Math.floor(want/60)+pick([2,3,22,21]))%24)*60,sh=cur,grab=false,la=0;const cx=400,cy=480,R=250;
  const SK=[[0,'#141a4a','#2d2f75'],[5,'#5b4a9c','#ff9d7a'],[7,'#8fd3ff','#ffe7b0'],[12,'#4bb6ff','#bfe9ff'],[16,'#6fbdf5','#ffd98a'],[18,'#ff8a5c','#6d4aa0'],[19.5,'#1f2360','#3d3a86'],[24,'#141a4a','#2d2f75']],hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),blend=(a,b,k)=>'rgb('+hex(a).map((v,i)=>Math.round(lerp(v,hex(b)[i],k))).join(',')+')';
  return {say:act+', jam '+ask+'. Putar jarum panjang.',btns:[{a:'ok',t:'Sudah pas'}],
   ui(){const d=((cur-want)%720+720)%720;if(d===0)A.win('Benar, itu pukul '+T2(want)+'.');else A.miss('Jam ini menunjukkan <b>'+T2(cur)+'</b>. Yang dicari '+ask+'.')},
   down(p){if(dist(p.x,p.y,cx,cy)<R+60){grab=true;la=Math.atan2(p.y-cy,p.x-cx);sh=cur}},
   move(p){if(!grab)return;const a=Math.atan2(p.y-cy,p.x-cx);let d=a-la;d=Math.atan2(Math.sin(d),Math.cos(d));la=a;sh+=d/TAU*60;const n=((Math.round(sh/5)*5)%1440+1440)%1440;if(n!==cur){cur=n;A.thr('tap',40)}},
   up(){grab=false;sh=cur},
   draw(t){const f=((grab?sh:cur)/60%24+24)%24;let i=0;while(i<SK.length-2&&f>=SK[i+1][0])i++;const k=(f-SK[i][0])/(SK[i+1][0]-SK[i][0]);D.bg(blend(SK[i][1],SK[i+1][1],k),blend(SK[i][2],SK[i+1][2],k));
    const night=f<5.5||f>18.5;if(night)for(let j=0;j<40;j++)D.C(V.x0+(j*173.3)%(V.x1-V.x0),V.y0+(j*97.7)%560,2+j%3,'rgba(255,255,255,'+(.4+.4*Math.sin(t*2+j))+')');
    const a=(f-6)/12*Math.PI,sx=400-Math.cos(a)*430,sy=430-Math.sin(a)*400;if(!night||sy<430)D.C(sx,sy,58,'#ffd84d');const b=a+Math.PI,mx=400-Math.cos(b)*430,my=430-Math.sin(b)*400;D.C(mx,my,44,'#fdf6d8');D.C(mx+16,my-8,38,'rgba(255,255,255,.35)');
    D.g.beginPath();D.g.moveTo(V.x0,V.y1);D.g.lineTo(V.x0,760);D.g.quadraticCurveTo(150,640,400,740);D.g.quadraticCurveTo(620,820,V.x1,700);D.g.lineTo(V.x1,V.y1);D.g.fillStyle=night?'#1c5a4c':'#4fbf73';D.g.fill();
    D.sh(cx,cy+R+36,190,20);D.L(cx-130,cy+R-20,cx-170,cy+R+40,'#ff5a43',30);D.L(cx+130,cy+R-20,cx+170,cy+R+40,'#ff5a43',30);D.C(cx-170,cy-R+10,60,'#ffc533');D.C(cx+170,cy-R+10,60,'#ffc533');D.C(cx,cy,R+26,'#ff5a43');D.C(cx,cy,R,'#fff');
    for(let q=0;q<60;q++){const z=q*TAU/60,o=q%5?8:18;D.L(cx+Math.cos(z)*(R-14),cy+Math.sin(z)*(R-14),cx+Math.cos(z)*(R-14-o),cy+Math.sin(z)*(R-14-o),q%5?'#c9d0e6':INK,q%5?4:7)}for(let q=1;q<=12;q++){const z=q*TAU/12-Math.PI/2;D.T(q,cx+Math.cos(z)*(R-66),cy+Math.sin(z)*(R-66),44)}
    D.face(cx,cy+78,1.5);const M=(grab?sh:cur);const ha=(M/60%12)*TAU/12-Math.PI/2,ma=(M%60)*TAU/60-Math.PI/2;D.L(cx,cy,cx+Math.cos(ha)*118,cy+Math.sin(ha)*118,INK,22);D.L(cx,cy,cx+Math.cos(ma)*186,cy+Math.sin(ma)*186,'#2b6bff',15);D.C(cx+Math.cos(ma)*186,cy+Math.sin(ma)*186,grab?26:20,'#2b6bff');D.C(cx,cy,18,'#ffc533');
    if(L<4){D.R(310,112,180,64,24,INK);D.T(T2(cur),400,146,42,'#7dffcf')}}}}});
/* ---------- Pola Manik ---------- */
const BC=['#ff5a43','#ffc533','#2b6bff','#12a77a','#ff8fb1','#7a52f4'];
add({id:'manik',cam:[40,130,720],pose:s=>{},
 facts:['Pola ada di mana-mana: ubin, lagu, kalender, sampai jumlah kelopak bunga.','Barisan 1, 1, 2, 3, 5, 8 disebut Fibonacci. Setiap angka adalah jumlah dua angka sebelumnya.','Kalau selisih dua angka berurutan selalu sama, barisannya disebut aritmetika.'],
 make(L,A){
  const num=L>=3;let seq=[],need=num?1:3,opts=[],why='';
  if(!num){const p=mix([0,1,2,3,4,5]),u=[[p[0],p[1]],[p[0],p[0],p[1]],[p[0],p[1],p[2]]][L];for(let i=0;i<9;i++)seq.push({c:u[i%u.length],s:u[i%u.length]%3});opts=[...new Set([...u,p[4],p[5]])].slice(0,4).map(c=>({c,s:c%3}));why='Kelompok '+u.length+' manik diulang terus.'}
  else{const k=L-3,a=rnd(1,6),b=rnd(2,5);let f;if(k<3){f=i=>a+i*b;why='Selalu ditambah '+b+'.'}else if(k<5){f=i=>50-i*b;why='Selalu dikurangi '+b+'.'}else if(k<7){f=i=>a%3*2**i+2**i;why='Selalu dikali 2.'}else if(k<9){f=i=>(i+1)**2;why='Bilangan kuadrat: 1², 2², 3², ...'}else if(k<10){f=i=>(i+1)*(i+2)/2;why='Selisihnya bertambah satu: +2, +3, +4, ...'}else{let q=[rnd(1,3),rnd(2,4)];while(q.length<9)q.push(q.at(-1)+q.at(-2));f=i=>q[i];why='Jumlah dua angka sebelumnya.'}
   for(let i=0;i<7;i++)seq.push({n:f(i),c:i%6,s:0});const v=f(6),bad=mix([v+1,v-1,v+b,v+2,v-2,f(5)+1].filter(x=>x!==v&&x>=0));opts=mix([v,...new Set(bad)].slice(0,4)).map((n,i)=>({n,c:i+1,s:0}))}
  const tot=seq.length,hid=tot-need;let filled=0;const pt=i=>{const k=i/(tot-1);return {x:90+k*620,y:330+Math.sin(k*Math.PI*1.9)*120}},bead=(b,r=36)=>{D.at(4,7,()=>shape(b,r,'rgba(24,28,70,.18)'));shape(b,r,BC[b.c]);D.E(-r*.35,-r*.42,r*.26,r*.16,'rgba(255,255,255,.65)',null,0,-.6);if(b.n!=null)D.T(b.n,0,3,b.n>99?r*.78:r,'#fff');else D.C(0,0,r*.2,'rgba(24,28,70,.25)')},shape=(b,r,c)=>{if(b.s===0)D.C(0,0,r,c);else if(b.s===1)D.R(-r*.9,-r*.9,r*1.8,r*1.8,r*.45,c);else{D.g.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8;D.g[i?'lineTo':'moveTo'](Math.cos(a)*r*1.05,Math.sin(a)*r*1.05)}D.g.closePath();D.g.fillStyle=c;D.g.fill()}};
  const items=opts.map((o,i)=>({...o,x:400+(i-(opts.length-1)/2)*150,y:690,r:52}));
  return {items,say:num?'Angka apa berikutnya? Tarik maniknya ke benang.':'Teruskan polanya. Tarik manik yang tepat ke benang.',
   drop(i,p){const q=pt(hid+filled);if(dist(p.x,p.y,q.x,q.y)>130&&p.y>480)return false;const want=seq[hid+filled],ok=num?i.n===want.n:i.c===want.c;if(!ok){A.miss(num?'Lihat selisih antar angka dulu.':'Baca dari kiri. Kelompok apa yang berulang?');return false}filled++;KK.ui.sfx.snap();A.fx(q.x,q.y,10,BC[i.c]);i.x=i.hx;i.y=i.hy;i.k=.2;if(filled===need)A.win(why);return true},
   item(i){bead(i,50)},
   draw(t){D.bg('#ffe6f0','#ffc9de');D.C(V.x0+60,V.y0+80,190,'rgba(255,255,255,.35)');D.C(V.x1-40,V.y1-260,170,'rgba(255,255,255,.3)');
    const g=D.g;g.beginPath();g.moveTo(V.x0,300);const p0=pt(0);g.quadraticCurveTo(20,300,p0.x,p0.y);for(let i=1;i<=60;i++){const p=pt(i/60*(tot-1));g.lineTo(p.x,p.y)}g.lineTo(V.x1,300);g.strokeStyle='#8c3b62';g.lineWidth=7;g.stroke();
    seq.forEach((b,i)=>{const p=pt(i),sw=Math.sin(t*1.5+i*.5)*3;if(i<hid+filled)D.at(p.x,p.y+sw,()=>bead(b));else{D.g.setLineDash([9,9]);D.C(p.x,p.y+sw,34,'rgba(255,255,255,.75)','#c93b7b',5);D.g.setLineDash([]);if(i===hid+filled)D.T('?',p.x,p.y+sw+2,36+Math.sin(t*5)*4,'#c93b7b')}});
    D.sh(400,808,330,26);D.g.beginPath();D.g.moveTo(80,680);D.g.quadraticCurveTo(110,810,400,810);D.g.quadraticCurveTo(690,810,720,680);D.g.closePath();D.g.fillStyle='#c93b7b';D.g.fill();D.E(400,680,322,50,'#e4699b');D.E(400,684,296,40,'#8c2b58')}}}});
}
