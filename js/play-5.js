/* Ruang Main 5: rantai, planet, gelombang, mendel, kartu, kereta. */
{
const {D,V,add,lerp,clamp,dist,icon}=KK.G,{rnd,pick,mix,sfx,speak,tone}=KK.ui,TAU=Math.PI*2,INK='#1d2145';
/* ---------- Rantai Makanan ---------- */
const eye=(x,y,r=5)=>{D.C(x,y,r,'#fff');D.C(x+1,y,r*.6,INK)};
const leafs=(c,n=5)=>{for(let i=0;i<n;i++){const a=(i-(n-1)/2)*.34;D.at(0,40,()=>D.E(0,-38,9,42,c),a)}};
const CR={
 Padi(){for(const a of [-.35,0,.35])D.at(0,46,()=>{D.L(0,0,0,-78,'#6aa83a',6);for(let i=0;i<5;i++){D.E(-7,-50-i*9,5,8,'#ffc533',0,0,-.5);D.E(7,-46-i*9,5,8,'#f0b01f',0,0,.5)}},a)},
 Rumput(){leafs('#58b83f',7)},
 Daun(){D.P('M-44 30Q-50 -40 40 -44Q46 34 -44 30Z','#58b83f');D.L(-44,34,24,-26,'#3d8f2c',5);D.L(-14,8,-16,-20,'#3d8f2c',4);D.L(4,-8,30,-4,'#3d8f2c',4)},
 Fitoplankton(){for(const [x,y,r,c] of [[-20,-14,20,'#5ccf6f'],[20,-20,14,'#8bdc5b'],[12,20,22,'#3fb98a'],[-26,26,12,'#8bdc5b']]){D.C(x,y,r,c);D.C(x,y,r*.5,'rgba(255,255,255,.4)')}},
 Ganggang(){for(const [x,c] of [[-24,'#2f9e6a'],[0,'#46b97f'],[24,'#2f9e6a']])D.P('M'+x+' 46q-16 -22 0 -44q16 -20 0 -44',null,c,12)},
 Belalang(){D.P('M-22 14L-40 -26L-6 8',null,'#3f8f2c',7);D.L(-40,-26,-46,34,'#3f8f2c',6);D.E(-4,10,42,14,'#7cc43f',0,0,-.12);D.E(-10,4,34,8,'#a5dd6a',0,0,-.1);D.C(34,0,15,'#7cc43f');eye(38,-4);D.L(38,-14,54,-34,'#3f8f2c',3);D.L(12,20,18,40,'#3f8f2c',5)},
 Ulat(){for(let i=0;i<5;i++)D.C(-38+i*18,12-(i===2?14:i%2*8),15,i%2?'#a5dd6a':'#7cc43f');D.C(42,2,18,'#7cc43f');eye(38,-3);eye(49,-3);D.L(36,-14,30,-30,INK,3);D.L(47,-14,53,-30,INK,3)},
 'Kutu air'(){D.E(0,4,30,36,'#ffb38a');D.E(0,8,18,22,'rgba(255,90,67,.4)');eye(6,-18,7);D.L(-8,-26,-34,-44,'#d97838',4);D.L(8,-28,30,-46,'#d97838',4);D.L(0,38,0,54,'#d97838',4)},
 Zooplankton(){D.E(-4,0,36,20,'#ff9f80',0,0,.3);for(let i=0;i<4;i++)D.L(-24+i*14,10,-30+i*14,36,'#e4684a',4);eye(22,2,6);D.L(28,-4,52,-24,'#e4684a',3);D.L(28,2,54,4,'#e4684a',3)},
 Katak(){D.E(-26,24,16,20,'#2f9e44',0,0,.5);D.E(26,24,16,20,'#2f9e44',0,0,-.5);D.E(0,12,34,28,'#49c25d');D.E(0,22,22,14,'#d5f5a3');for(const k of [-1,1]){D.C(k*17,-16,12,'#49c25d');eye(k*17,-17,8)}D.g.beginPath();D.g.arc(0,2,14,.2,Math.PI-.2);D.g.strokeStyle=INK;D.g.lineWidth=3.4;D.g.stroke()},
 Kelinci(){D.E(-13,-34,9,26,'#d9cfc4');D.E(13,-34,9,26,'#d9cfc4');D.E(-13,-32,4,17,'#ffb3bf');D.E(13,-32,4,17,'#ffb3bf');D.C(0,14,34,'#efe6da');D.face(0,8,.95)},
 Burung(){D.poly([[-30,10],[-58,-6],[-54,20]],'#1f7fd1');D.E(0,8,36,28,'#3f9ff0');D.E(4,18,24,16,'#e6f4ff');D.E(-8,6,20,13,'#1f7fd1',0,0,.4);D.C(26,-16,19,'#3f9ff0');eye(30,-19,6);D.poly([[43,-18],[60,-10],[42,-7]],'#ffc533')},
 'Ikan kecil'(){D.poly([[-22,4],[-50,-18],[-50,26]],'#ff8a2e');D.E(6,4,36,22,'#ffb13d');D.L(4,-14,4,22,'#fff',7);eye(26,-2,6)},
 Tuna(){D.poly([[-34,2],[-58,-26],[-50,2],[-58,30]],'#24508f');D.E(4,2,48,22,'#3a6fc0');D.E(6,12,40,11,'#dce9fb');D.poly([[-6,-16],[10,-38],[16,-16]],'#24508f');eye(36,-3,5)},
 Ular(){D.P('M-44 34q22 18 34 -4t-6 -30t22 -30',null,'#d18a1f',17);D.P('M-44 34q22 18 34 -4t-6 -30t22 -30',null,'#f0b440',8);D.E(18,-34,21,15,'#d18a1f');eye(24,-38,5);D.P('M38 -32l14 -2m-5 1l5 6',null,'#e8354a',3)},
 Elang(){D.P('M-8 0Q-60 -44 -62 14Q-36 6 -8 24Z','#7a4a1a');D.P('M8 0Q60 -44 62 14Q36 6 8 24Z','#7a4a1a');D.E(0,16,21,32,'#94602b');D.C(0,-24,20,'#fff');eye(-7,-27,5);eye(8,-27,5);D.poly([[-7,-19],[8,-19],[1,-5]],'#ffc533')},
 Bangau(){D.L(-6,24,-6,52,'#e39b00',5);D.L(8,24,8,52,'#e39b00',5);D.E(-4,14,32,20,'#fff','#c6d0e6',3);D.P('M20 6Q34 -14 18 -34',null,'#fff',11);D.C(18,-38,12,'#fff','#c6d0e6',2);eye(20,-40,4);D.poly([[28,-42],[58,-32],[27,-33]],'#ff8a2e')},
 Hiu(){D.poly([[-40,4],[-60,-28],[-48,4],[-58,26]],'#6b7fa3');D.P('M-46 6Q-10 -36 54 4Q10 38 -46 6Z','#8497ba');D.P('M-30 14Q10 34 48 8Q8 20 -30 14Z','#fff');D.poly([[-8,-17],[4,-46],[20,-14]],'#6b7fa3');eye(32,-3,5);D.L(12,2,8,12,'#5b6d90',3);D.L(4,2,0,12,'#5b6d90',3)}
};
const CH=[['padang rumput',['Rumput','Kelinci','Ular','Elang'],['Hiu','Tuna','Zooplankton']],['kolam',['Ganggang','Kutu air','Ikan kecil','Bangau'],['Kelinci','Ulat','Belalang']],['sawah',['Padi','Belalang','Katak','Ular','Elang'],['Hiu','Tuna','Zooplankton']],['laut',['Fitoplankton','Zooplankton','Ikan kecil','Tuna','Hiu'],['Kelinci','Ulat','Ular']],['kebun',['Daun','Ulat','Burung','Ular','Elang'],['Tuna','Hiu','Kutu air']]];
const RL=['produsen','konsumen I','konsumen II','konsumen III','konsumen IV'];
add({id:'rantai',cam:[20,150,760],shot:2,pose:s=>s.demo(),
 facts:['Hanya sekitar 10% energi yang berpindah ke tingkat makan berikutnya. Karena itu elang jauh lebih sedikit daripada belalang.','Panah pada rantai makanan berarti “dimakan oleh”, menunjukkan arah energi.','Fitoplankton di laut menghasilkan kira-kira separuh oksigen di Bumi.'],
 make(L,A,r){
  const [nm,ch,odd]=CH[r],n=ch.length,sea=r===1||r===3,dx=n===5?150:184,sx=i=>400+(i-(n-1)/2)*dx,sy=330,put=Array(n).fill(null);
  const deck=mix([...ch,...mix(odd).slice(0,L<5?0:L<10?1:2)]),row=Math.ceil(deck.length/2),items=deck.map((c,i)=>{const k=i<row?i:i-row,w=i<row?row:deck.length-row;return {c,x:400+(k-(w-1)/2)*172,y:i<row?600:780,r:62}});
  const nice=c=>c.toLowerCase();
  return {items,sol:ch,demo(){for(let i=0;i<3;i++){const it=items.find(x=>x.c===ch[i]);it.x=sx(i);it.y=sy;put[i]=it}},slot:i=>[sx(i),sy],say:'Geser kartu ke rantai makanan <b>'+nm+'</b>, dari penghasil makanan sampai pemangsa puncak.',
   drop(i,p){let s=-1;for(let k=0;k<n;k++)if(!put[k]&&Math.abs(p.x-sx(k))<dx/2&&Math.abs(p.y-sy)<120)s=k;if(s<0)return false;
    if(ch[s]!==i.c){A.miss(!ch.includes(i.c)?'<b>'+i.c+'</b> tidak hidup di '+nm+'.':s===0?'Rantai selalu dimulai dari produsen yang membuat makanannya sendiri.':'Tempat itu untuk <b>'+RL[s]+'</b>. Pikirkan siapa yang memakan '+nice(ch[s-1])+'.');return false}
    put[s]=i;i.lock=1;i.x=i.hx=sx(s);i.y=i.hy=sy;sfx.snap();A.fx(i.x,i.y,10,'#ffc533');if(put.every(Boolean))A.win(ch.join(' → ')+'. Kalau '+nice(ch[1])+' hilang, '+nice(ch[2])+' kekurangan makanan.');return true},
   item(i){D.sh(0,68,54,9);D.R(-62,-70,124,140,24,'#fff');D.R(-62,-70,124,140,24,null,i.lock?'#12a77a':'#dfe5f5',5);D.at(0,-14,CR[i.c],0,.86);D.T(i.c,0,52,i.c.length>9?17:21,INK)},
   draw(t){if(sea){D.bg('#5cc8ee','#1c6fb5');for(let i=0;i<16;i++)D.C(V.x0+(i*157)%(V.x1-V.x0),V.y1-((t*40+i*97)%(V.y1-V.y0)),5+i%4*3,'rgba(255,255,255,.28)');D.floor(860,'#e9cf8f')}else{D.bg('#c9f0ff','#f5ffd9');D.C(680,90,52,'#ffd84d');for(let i=-2;i<9;i++)D.E(i*140,480,130,100,i%2?'#a5dd88':'#8fd077');D.floor(480,'#7cc566')}
    for(let i=0;i<n;i++){D.R(sx(i)-64,sy-72,128,144,26,'rgba(255,255,255,.38)');D.g.setLineDash&&D.g.setLineDash([12,10]);D.R(sx(i)-64,sy-72,128,144,26,null,'rgba(29,33,69,.45)',4);D.g.setLineDash&&D.g.setLineDash([]);if(!put[i])D.T(i+1,sx(i),sy,48,'rgba(29,33,69,.35)');if(L<5)D.T(RL[i],sx(i),sy+98,n===5?19:21,sea?'#fff':INK);
     if(i<n-1){const a=sx(i),b=sx(i+1),y=sy-84,on=put[i]&&put[i+1],c=on?'#ff5a43':'rgba(29,33,69,.45)';D.P('M'+(a+14)+' '+y+'Q'+(a+b)/2+' '+(y-54)+' '+(b-20)+' '+(y-6),null,c,8);D.poly([[b-10,y+2],[b-34,y-6],[b-18,y-24]],c);if(on){const k=t*.8%1;D.C(lerp(a+14,b-16,k),y-Math.sin(k*Math.PI)*28,9,'#ffd84d')}}}}}}});
/* ---------- Jalur Planet ---------- */
const PN=[['Merkurius',23,'#b3a79b'],['Venus',33,'#e8b45c'],['Bumi',34,'#2b8fe8'],['Mars',27,'#d9532f'],['Jupiter',54,'#e0a878'],['Saturnus',44,'#ecc98a'],['Uranus',39,'#8fe0e6'],['Neptunus',38,'#3558d8']];
const planet=(p,t)=>{const [n,R,c]=p;if(n==='Saturnus')D.E(0,0,R*1.6,R*.42,null,'#c79a55',9,-.25);D.C(0,0,R,c);D.clip(g=>g.arc(0,0,R,0,TAU),()=>{if(n==='Jupiter'){for(const [y,h,q] of [[-30,11,'#c27f52'],[-8,9,'#f2d3b0'],[12,12,'#b9704a'],[34,9,'#f2d3b0']])D.R(-60,y,120,h,0,q);D.E(16,18,13,8,'#d9482f')}if(n==='Saturnus')for(const y of [-20,0,18])D.R(-60,y,120,7,0,'#d6a964');if(n==='Bumi'){D.E(-13,-9,15,12,'#4fb84f');D.E(13,12,14,17,'#4fb84f');D.E(6,-28,18,6,'#fff')}if(n==='Mars'){D.E(0,-25,13,6,'#fff');D.E(-9,8,9,5,'#a83a1e')}if(n==='Merkurius')for(const [x,y,r] of [[-8,-7,5],[7,5,6],[-5,12,3]])D.C(x,y,r,'#8d8177');if(n==='Venus')for(const y of [-16,2,17])D.R(-40,y,80,6,3,'#f6d794');if(n==='Neptunus'){D.E(-10,6,12,7,'#22399f');D.E(8,-14,16,3,'#a9c0ff')}if(n==='Uranus')D.E(0,-8,42,6,'rgba(255,255,255,.4)');D.E(R*.55,R*.3,R*.9,R*1.3,'rgba(10,12,50,.16)')});if(n==='Saturnus'){D.g.beginPath();D.g.ellipse(0,0,R*1.6,R*.42,-.25,.12,Math.PI-.12);D.g.strokeStyle='#e8c27f';D.g.lineWidth=9;D.g.stroke()}};
add({id:'planet',cam:[60,90,720],shot:4,pose:s=>s.demo(),
 facts:['Venus berputar sangat lambat. Satu harinya lebih lama daripada satu tahunnya.','Jupiter begitu besar sampai lebih dari seribu Bumi muat di dalamnya.','Cahaya matahari butuh sekitar 8 menit untuk sampai ke Bumi.'],
 make(L,A,r){
  const size=r===3,all=size?mix([0,1,2,4,5,7]).slice(0,5).sort((a,b)=>PN[a][1]-PN[b][1]):[0,1,2,3,4,5,6,7],miss=r===0?[0,1,2,3]:r===1?[4,5,6,7]:r===2?mix([1,2,3,5,6]).slice(0,4):all,N=all.length,gap=size?146:86;
  /* saat memakai ukuran, Uranus tidak ikut karena hampir sama besar dengan Neptunus */
  const X=i=>size?400+(i-2)*gap:158+i*gap,Y=i=>size?330:330+Math.sin(i*.9)*52,sc=size?1:.8,put=all.map(p=>miss.includes(p)?null:p);
  const deck=mix(miss),cols=deck.length>5?4:deck.length,items=deck.map((p,i)=>({p,x:400+(i%cols-(Math.min(cols,deck.length)-1)/2)*(cols>4?148:170),y:deck.length>5?590+Math.floor(i/4)*170:680,r:62}));
  return {items,sol:all,slot:i=>[X(i),Y(i)],demo(){for(const i of items.slice()){if(i.p<5){i.x=X(i.p);i.y=Y(i.p);i.sc=sc}}},say:size?'Susun dari yang <b>paling kecil</b> sampai yang <b>paling besar</b>.':r===4?'Susun kedelapan planet dari yang <b>terdekat dengan matahari</b>.':'Kembalikan planet ke jalurnya, urut dari <b>matahari</b>.',
   drop(i,p){let s=-1,b=95;for(let k=0;k<N;k++){const d=dist(p.x,p.y,X(k),Y(k));if(put[k]==null&&d<b){b=d;s=k}}if(s<0)return false;
    if(all[s]!==i.p){A.miss(size?'<b>'+PN[i.p][0]+'</b> bukan urutan ke-'+(s+1)+'. Bandingkan ukurannya.':'<b>'+PN[i.p][0]+'</b> bukan planet ke-'+(s+1)+'. '+(i.p<4?'Ia termasuk planet berbatu di bagian dalam.':'Ia planet raksasa di bagian luar.'));return false}
    put[s]=i.p;i.lock=1;i.sc=sc;i.x=i.hx=X(s);i.y=i.hy=Y(s);sfx.pop();A.fx(i.x,i.y,12,['#ffd84d','#fff']);if(put.every(x=>x!=null))A.win(size?'Urutannya '+all.map(p=>PN[p][0]).join(', ')+'.':r===1?'Empat planet luar: dua raksasa gas dan dua raksasa es.':'Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.');return true},
   item(i,t){planet(PN[i.p],t);if(!i.lock&&L<10)D.T(PN[i.p][0],0,PN[i.p][1]+26,24,'#fff')},
   draw(t){D.bg('#0f1238','#2a2470');for(let i=0;i<70;i++)D.C(V.x0+(i*197.7)%(V.x1-V.x0),V.y0+(i*113.3)%(V.y1-V.y0),1.5+i%3,'rgba(255,255,255,'+(.35+.35*Math.sin(t*2+i))+')');
    if(!size){for(const [q,c] of [[200,'rgba(255,197,51,.16)'],[165,'rgba(255,197,51,.32)'],[128,'#ffc533']])D.C(-34,330,q+Math.sin(t*2)*3,c);D.face(42,330,1.4)}else{D.poly([[84,450],[716,410],[716,470]],'rgba(255,255,255,.16)');D.T('kecil',110,500,26,'#b9c3ff');D.T('besar',690,500,26,'#b9c3ff')}
    for(let i=0;i<N;i++){if(!size){D.g.beginPath();D.g.arc(-34,330,X(i)+34,-.42,.42);D.g.strokeStyle='rgba(255,255,255,.16)';D.g.lineWidth=3;D.g.stroke()}if(put[i]==null){D.C(X(i),Y(i),size?50:34,'rgba(255,255,255,.1)');D.g.setLineDash&&D.g.setLineDash([9,8]);D.C(X(i),Y(i),size?50:34,null,'#b9c3ff',4);D.g.setLineDash&&D.g.setLineDash([]);if(L<10)D.T(i+1,X(i),Y(i),28,'#b9c3ff')}else if(!miss.includes(put[i]))D.at(X(i),Y(i),()=>planet(PN[put[i]],t),0,sc)}
    D.R(40,deck.length>5?500+18:580,720,deck.length>5?350:220,40,'rgba(255,255,255,.08)')}}}});
/* ---------- Duet Gelombang ---------- */
add({id:'gelombang',cam:[60,70,680],pose:s=>s.set(3,2),
 facts:['Frekuensi tinggi terdengar melengking, frekuensi rendah terdengar berat.','Manusia muda mendengar bunyi 20 sampai 20.000 Hz. Kelelawar bisa jauh di atas itu.','Nyanyian paus biru bisa merambat ratusan kilometer di dalam laut.'],
 make(L,A){
  let F,M;const f0=rnd(1,2),a0=rnd(1,2);do{F=rnd(1,6);M=rnd(1,4)}while(F===f0||M===a0);
  let say,why='Frekuensinya '+F+' Hz, amplitudonya '+M+' cm.';
  if(L<5)say='Samakan gelombangmu dengan nyanyian paus. Geser ke samping untuk <b>rapat</b>, ke atas untuk <b>tinggi</b>.';
  else if(L<10)say='Layar menunjukkan 1 detik. Buat gelombang <b>'+F+' Hz</b> dengan amplitudo <b>'+M+' cm</b>.';
  else{const k=L-10;if(k===0||k===2){do F=pick([2,4,5]);while(F===f0);say='Buat gelombang dengan <b>periode '+String(1/F).replace('.',',')+' s</b> dan amplitudo <b>'+M+' cm</b>.';why='f = 1 : T = '+F+' Hz.'}else{const l=rnd(2,5);say='Cepat rambat <b>'+F*l+' m/s</b>, panjang gelombang <b>'+l+' m</b>. Buat frekuensinya, amplitudo <b>'+M+' cm</b>.';why='f = v : λ = '+F*l+' : '+l+' = '+F+' Hz.'}}
  let f=f0,a=a0,vf=f0,va=a0,on=false,same=0;const c=()=>[clamp(Math.round(f),1,6),clamp(Math.round(a),1,4)];
  const wave=(y,q,h,col,t,w=11)=>{const g=D.g;g.beginPath();for(let x=0;x<=560;x+=5){const Y=y-Math.sin(x/560*q*TAU)*h*30;x?g.lineTo(150+x,Y):g.moveTo(150,Y)}g.strokeStyle=col;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke()};
  const panel=(y,col)=>{D.R(120,y-150,620,300,34,col);for(let i=0;i<=6;i++)D.L(150+i*560/6,y-126,150+i*560/6,y+126,'rgba(255,255,255,.1)',3);for(let i=-4;i<=4;i++)D.L(150,y-i*30,710,y-i*30,i?'rgba(255,255,255,.1)':'rgba(255,255,255,.4)',i?2:4)};
  const whale=(x,y,s,c,sing)=>D.at(x,y,()=>{D.P('M-58 0Q-66 -36 -92 -40Q-86 -14 -100 6Q-72 12 -58 6Z',c);D.E(0,0,66,46,c);D.E(6,20,50,24,'#dff1ff');D.face(20,-6,1,sing?'wow':'ok');D.E(-6,36,20,9,c,0,0,.6)},0,s);
  return {sol:()=>[F,M],get now(){return c()},set(q,h){F=q;M=h;f=vf=5;a=va=1},say,btns:[{a:'l',t:'−',l:'Lebih renggang',c:'alt'},{a:'r',t:'+',l:'Lebih rapat',c:'alt'},{a:'d',t:'↓',l:'Lebih pendek',c:'alt'},{a:'u',t:'↑',l:'Lebih tinggi',c:'alt'},{a:'ok',t:'Nyanyikan'}],
   down(){on=true},move(p,d){if(!on)return;const o=c().join();f=clamp(f+d.x/85,1,6);a=clamp(a-d.y/42,1,4);if(c().join()!==o)tone(140*c()[0]+80,.12,'sine',.05+c()[1]*.04)},up(){on=false;[f,a]=c()},
   ui(k){if(k!=='ok'){[f,a]=c();if(k==='l')f=clamp(f-1,1,6);if(k==='r')f=clamp(f+1,1,6);if(k==='u')a=clamp(a+1,1,4);if(k==='d')a=clamp(a-1,1,4);tone(140*f+80,.12,'sine',.05+a*.04);return}
    const [q,h]=c();tone(140*q+80,.5,'sine',.05+h*.05);if(q===F&&h===M){A.tw(.6,x=>same=x);A.win(why)}else A.miss(q!==F?'Gelombangmu '+q+' Hz, masih terlalu '+(q>F?'rapat':'renggang')+'.':'Amplitudomu '+h+' cm, masih terlalu '+(h>M?'tinggi':'pendek')+'.')},
   step(){const [q,h]=on?[f,a]:c();vf=lerp(vf,q,.2);va=lerp(va,h,.2)},
   draw(t){D.bg('#2aa7d8','#0d3f7d');for(let i=0;i<18;i++)D.C(V.x0+(i*157)%(V.x1-V.x0),V.y1-((t*46+i*97)%(V.y1-V.y0)),4+i%4*3,'rgba(255,255,255,.2)');for(let i=0;i<5;i++)D.poly([[i*190-60,V.y0-10],[i*190+30,V.y0-10],[i*190-90,V.y1],[i*190-230,V.y1]],'rgba(255,255,255,.05)');
    panel(230,'rgba(8,24,74,.72)');panel(620,'rgba(8,24,74,.72)');
    if(L<5)wave(230,F,M,'#ffd84d',t);else{const q=[[F,'Hz'],[M,'cm']];if(L<10){D.T(q[0].join(' '),300,230,66,'#ffd84d');D.T(q[1].join(' '),560,230,66,'#ffd84d')}else{D.T('f = ?',430,196,64,'#ffd84d');D.T('amplitudo '+M+' cm',430,276,36,'#fff')}}
    wave(620,vf,va,same?'#7dffcf':'#ff8fb1',t,11+same*4);
    whale(92,150+Math.sin(t*1.5)*8,.86,'#3558d8',1);whale(88,540+Math.sin(t*1.5+1)*8,.68,same?'#12a77a':'#e4497a',same||on);
    if(L<10)D.T(c()[0]+' Hz · '+c()[1]+' cm',430,802,34,'#fff')}}}});
/* ---------- Kebun Mendel ---------- */
add({id:'mendel',cam:[90,110,620],pose:s=>s.set(1,1),
 facts:['Gregor Mendel menyilangkan puluhan ribu tanaman ercis selama sekitar delapan tahun.','Sifat resesif bisa tersembunyi satu generasi, lalu muncul lagi di cucunya.','Bunga pukul empat (Mirabilis jalapa) merah dan putih menghasilkan bunga merah muda.'],
 make(L,A){
  const mid=L>=5&&L<10,a=mid?'M':'U',b=a.toLowerCase(),GT=[a+a,a+b,b+b],col=g=>g===a+a?(mid?'#e8354a':'#8a4fd8'):g===a+b?(mid?'#ff9dbb':'#8a4fd8'):'#fff';
  const J=[['Buat <b>semua</b> anaknya berbunga <b>ungu</b>',c=>c[2]===0,'Kalau salah satu induk UU, semua anak mendapat U.'],['Buat <b>semua</b> anaknya berbunga <b>putih</b>',c=>c[2]===4,'Putih resesif, jadi harus uu.'],['Buat <b>3 ungu : 1 putih</b>',c=>c[2]===1,'Uu × Uu menghasilkan 1 UU : 2 Uu : 1 uu.'],['Buat <b>2 ungu : 2 putih</b>',c=>c[2]===2,'Uu × uu disebut uji silang.'],['Semua ungu, tetapi <b>semuanya membawa sifat putih</b> (Uu)',c=>c[1]===4,'UU × uu selalu menghasilkan Uu.'],
   ['Buat <b>semua</b> anaknya <b>merah muda</b>',c=>c[1]===4,'MM × mm menghasilkan Mm, yaitu merah muda.'],['Buat <b>1 merah : 2 merah muda : 1 putih</b>',c=>c[0]===1&&c[2]===1,'Mm × Mm.'],['Buat <b>2 merah : 2 merah muda</b>',c=>c[0]===2&&c[1]===2,'MM × Mm.'],['Buat <b>2 merah muda : 2 putih</b>',c=>c[1]===2&&c[2]===2,'Mm × mm.'],['Buat <b>semua</b> anaknya <b>merah</b>',c=>c[0]===4,'Hanya MM × MM.'],
   ['Peluang bunga <b>putih 25%</b>',c=>c[2]===1,'1 dari 4 kotak berisi uu.'],['Peluang <b>Uu 50%</b> dan tidak ada yang putih',c=>c[1]===2&&c[2]===0,'UU × Uu.'],['Peluang bunga <b>putih 50%</b>',c=>c[2]===2,'Uu × uu.'],['Peluang <b>UU 25%</b>',c=>c[0]===1,'Uu × Uu.'],['Semua anaknya <b>homozigot ungu</b>',c=>c[0]===4,'UU × UU.']][L];
  const Z=132,gx=300,gy=330,P=[null,null],spot=[[150,gy+Z],[gx+Z,190]];let grow=0,kids=null;
  const cross=()=>[0,1].flatMap(i=>[0,1].map(j=>[GT[P[0]][i],GT[P[1]][j]].sort((x,y)=>(x===a?0:1)-(y===a?0:1)).join(''))),count=k=>GT.map(g=>k.filter(x=>x===g).length);
  const sols=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++){P[0]=i;P[1]=j;if(J[1](count(cross())))sols.push([i,j])}P[0]=P[1]=null;
  const flower=(c,s,t=0)=>D.at(0,0,()=>{D.L(0,58,0,14,'#3d9a4a',7);D.E(14,42,15,7,'#58b85c',0,0,-.5);D.E(-14,48,15,7,'#58b85c',0,0,.5);for(let i=0;i<5;i++)D.at(0,-10,()=>D.E(0,-22,14,19,c,'rgba(29,33,69,.18)',3),i*TAU/5+Math.sin(t*1.6)*.05);D.C(0,-10,14,'#ffc533');D.face(0,-13,.4)},0,s);
  const items=GT.map((g,i)=>({g:i,x:180+i*220,y:775,r:74}));
  return {items,sols,spot,set(i,j){P[0]=i;P[1]=j;kids=cross();grow=1},say:J[0]+'. Pilih dua induk, lalu semai.',btns:[{a:'ok',t:'Semai'}],
   drop(i,p){const s=dist(p.x,p.y,...spot[0])<dist(p.x,p.y,...spot[1])?0:1;if(p.y>690||dist(p.x,p.y,...spot[s])>150)return false;P[s]=i.g;kids=null;sfx.pop();A.fx(...spot[s],10,'#8fd077');return false},
   ui(){if(P[0]==null||P[1]==null)return A.say('Taruh dulu dua induk di pot kiri dan pot atas.');kids=cross();grow=0;A.tw(.7,k=>grow=k);const c=count(kids);if(J[1](c))A.win(J[2],{wait:1.3});else{const t=mid?c[0]+' merah, '+c[1]+' merah muda, '+c[2]+' putih':c[0]+' UU, '+c[1]+' Uu, '+c[2]+' uu';A.miss('Hasilnya '+t+'. Ganti salah satu induknya.')}},
   item(i,t){D.sh(0,72,60,10);D.R(-72,-74,144,148,30,'#fff');D.at(0,-8,()=>flower(col(GT[i.g]),.78,t));D.T(GT[i.g],60,-52,25,'#7a4a1a','right')},
   draw(t){D.bg('#d9f3ff','#eafbd0');D.C(690,100,54,'#ffd84d');D.floor(670,'#8fd077');D.floor(690,'#7cc566');
    D.R(gx-16,gy-16,Z*2+32,Z*2+32,28,'#7a5230');for(let i=0;i<2;i++)for(let j=0;j<2;j++){const x=gx+j*Z,y=gy+i*Z;D.R(x+4,y+4,Z-8,Z-8,18,'#b98552');if(kids){const g=kids[i*2+j];D.at(x+Z/2,y+Z/2-4,()=>flower(col(g),.82*grow,t+i+j));if(grow>.8)D.T(g,x+Z-26,y+24,24,'#fff')}else if(P[0]!=null&&P[1]!=null&&L<5)D.T(GT[P[0]][i]+GT[P[1]][j],x+Z/2,y+Z/2,38,'rgba(255,255,255,.75)')}
    for(const s of [0,1]){const [x,y]=spot[s];D.C(x,y,76,'rgba(255,255,255,.55)');if(P[s]!=null){D.at(x,y-4,()=>flower(col(GT[P[s]]),.95,t));D.T(GT[P[s]],x+(s?66:0),y+(s?-44:-86),32,INK)}else{D.g.setLineDash&&D.g.setLineDash([10,9]);D.C(x,y,76,null,'#7a9a6a',5);D.g.setLineDash&&D.g.setLineDash([]);D.T('induk',x,y,26,'#5d7d4e')}}
    if(P[0]!=null)for(const i of [0,1]){D.C(gx-36,gy+(i+.5)*Z,20,INK);D.T(GT[P[0]][i],gx-36,gy+(i+.5)*Z+1,26,'#fff')}if(P[1]!=null)for(const j of [0,1]){D.C(gx+(j+.5)*Z,gy-34,18,INK);D.T(GT[P[1]][j],gx+(j+.5)*Z,gy-33,24,'#fff')}}}}});
/* ---------- Kartu Kembar ---------- */
const LN=[['Mandarin','zh-CN','#d62f2a'],['Jepang','ja-JP','#e4497a'],['Arab','ar-SA','#0b7a75'],['Korea','ko-KR','#4b47c9'],['Inggris','en-US','#1d6b52']];
const KT=`cat|kucing|猫|māo|ねこ|neko|قِطَّة|qiththah|고양이|goyangi|cat
dog|anjing|狗|gǒu|いぬ|inu|كَلْب|kalb|개|gae|dog
bird|burung|鸟|niǎo|とり|tori|طَائِر|thaa’ir|새|sae|bird
rabbit|kelinci|兔子|tùzi|うさぎ|usagi|أَرْنَب|arnab|토끼|tokki|rabbit
elephant|gajah|大象|dàxiàng|ぞう|zou|فِيل|fiil|코끼리|kokkiri|elephant
cow|sapi|牛|niú|うし|ushi|بَقَرَة|baqarah|소|so|cow
book|buku|书|shū|ほん|hon|كِتَاب|kitaab|책|chaek|book
chair|kursi|椅子|yǐzi|いす|isu|كُرْسِيّ|kursiyy|의자|uija|chair
door|pintu|门|mén|ドア|doa|بَاب|baab|문|mun|door
key|kunci|钥匙|yàoshi|かぎ|kagi|مِفْتَاح|miftaah|열쇠|yeolsoe|key
umbrella|payung|雨伞|yǔsǎn|かさ|kasa|مِظَلَّة|mizhallah|우산|usan|umbrella
shoes|sepatu|鞋子|xiézi|くつ|kutsu|حِذَاء|hidzaa’|신발|sinbal|shoes
car|mobil|汽车|qìchē|くるま|kuruma|سَيَّارَة|sayyaarah|자동차|jadongcha|car
train|kereta|火车|huǒchē|でんしゃ|densha|قِطَار|qithaar|기차|gicha|train
star|bintang|星星|xīngxing|ほし|hoshi|نَجْمَة|najmah|별|byeol|star
fish|ikan|鱼|yú|さかな|sakana|سَمَكَة|samakah|물고기|mulgogi|fish`.split('\n').map(x=>x.split('|'));
add({id:'kartu',cam:[60,140,680],pose:s=>s.demo(),
 facts:['Mengingat pasangan kata dan gambar lebih kuat daripada membaca daftar kata.','Kata Jepang くるま (kuruma) awalnya berarti roda.','Kata Arab كِتَاب (kitaab) adalah asal kata “kitab” dalam bahasa Indonesia.'],
 make(L,A,r){
  const li=(r+Math.floor(L/5))%5,[ln,code,col]=LN[li],n=L<2?4:L<8?6:8,rows=n*2/4,set=mix(KT).slice(0,n),W=160,Hh=rows===4?172:200,y0=rows===2?300:rows===3?230:150;for(const w of KT)icon(w[0],0,0,0,1);
  const word=w=>li===4?[w[10],'']:[w[2+li*2],w[3+li*2]];
  const cards=mix(set.flatMap(w=>[{w,k:0},{w,k:1}])).map((c,i)=>({...c,x:127+(i%4)*182,y:y0+Math.floor(i/4)*(Hh+16)+Hh/2-60,f:0,up:false,done:false,seen:false,j:0}));let open=[],lock=false,left=n;
  return {cards,demo(){[1,2,5,6].forEach(i=>{cards[i].up=true;cards[i].f=1})},say:'Cari pasangan kata <b>'+ln+'</b> dan gambarnya.',
   down(p){if(lock)return;const c=cards.find(c=>Math.abs(p.x-c.x)<W/2+6&&Math.abs(p.y-c.y)<Hh/2+6);if(!c||c.up||c.done)return;c.up=true;sfx.tap();open.push(c);if(c.k===0){speak(word(c.w)[0],code,()=>{})}
    if(open.length<2)return;const [a,b]=open;open=[];if(a.w===b.w){a.done=b.done=true;left--;A.wait(.3,()=>{a.j=b.j=1;sfx.ok();for(const q of [a,b])A.fx(q.x,q.y,12,'#ffc533')});const w=word(a.w);A.say('<b>'+w[0]+'</b>'+(w[1]?' ('+w[1]+')':'')+' = '+a.w[1]);if(!left)A.wait(.6,()=>A.win(n+' pasang kata '+ln+' ketemu semua.'))}
    else{if(a.seen&&b.seen&&cards.some(q=>q!==a&&q.w===a.w&&q.seen))A.hurt();lock=true;A.wait(.95,()=>{a.up=b.up=false;lock=false})}a.seen=b.seen=true},
   step(){for(const c of cards){c.f=lerp(c.f,c.up?1:0,.2);c.j=lerp(c.j,0,.1)}},
   draw(t){D.bg('#fff0dc','#ffd0b8');for(let i=0;i<9;i++)D.C(V.x0+(i*173)%(V.x1-V.x0),V.y0+(i*251)%(V.y1-V.y0),70+i%3*30,'rgba(255,255,255,.28)');
    for(const c of cards){const s=Math.max(.04,Math.abs(1-2*c.f)),face=c.f>.5;D.sh(c.x,c.y+Hh/2+4,W*.42*s,8);D.at(c.x,c.y,()=>{if(!face){D.R(-W/2,-Hh/2,W,Hh,28,col);D.R(-W/2+11,-Hh/2+11,W-22,Hh-22,20,null,'rgba(255,255,255,.45)',4);D.face(0,-8,1.5,'ok','#fff')}
      else{D.R(-W/2,-Hh/2,W,Hh,28,'#fff');if(c.done)D.R(-W/2,-Hh/2,W,Hh,28,null,'#12a77a',7);if(c.k===1){icon(c.w[0],0,-12,118)||D.T(c.w[1],0,-12,28);D.T(c.w[1],0,Hh/2-26,23,'#5a6184')}else{const [x,y]=word(c.w),z=Math.min(54,(li===2?300:li===4?230:138*([...x].length>3?1.25:1))/Math.max(li===4?4:2,[...x].length)+(li===2?14:0));D.T(x,0,y?-14:0,z,INK);if(y)D.T(y,0,Hh/2-30,y.length>8?20:24,col)}}},0,s*(1+c.j*.12),1+c.j*.12)}}}}});
/* ---------- Kereta Kalimat ---------- */
const KL=[
 [['Saya minum teh','我|wǒ 喝|hē 茶|chá','Urutannya sama dengan Indonesia: subjek, kata kerja, objek.'],['Buku ini sangat bagus','这|zhè 本|běn 书|shū 很|hěn 好|hǎo','本 adalah kata bantu bilangan untuk buku.'],['Dia makan di rumah','他|tā 在|zài 家|jiā 吃饭|chīfàn','Tempat disebut sebelum kegiatannya.']],
 [['Saya minum teh','わたしは|watashi_wa おちゃを|ocha_o のみます|nomimasu','Kata kerja selalu di akhir kalimat.'],['Ini buku saya','これは|kore_wa わたしの|watashi_no ほん|hon です|desu','の menandai pemilik, letaknya sebelum benda.'],['Kucing ada di atas kursi','ねこは|neko_wa いすの|isu_no うえに|ue_ni います|imasu','います dipakai untuk makhluk hidup.']],
 [['Saya pergi ke sekolah','أَذْهَبُ|adzhabu إِلَى|ilaa الْمَدْرَسَةِ|al-madrasati','Kata ganti “saya” sudah ada di dalam أَذْهَبُ.'],['Ini buku baru','هٰذَا|haadzaa كِتَابٌ|kitaabun جَدِيدٌ|jadiidun','Kata sifat mengikuti bendanya.'],['Saya membaca buku di rumah','أَقْرَأُ|aqra’u كِتَابًا|kitaaban فِي|fii الْبَيْتِ|al-bayti','Keretanya berjalan dari kanan ke kiri, sama seperti tulisannya.']],
 [['Saya minum air','저는|jeoneun 물을|mureul 마셔요|masyeoyo','Kata kerja selalu di akhir kalimat.'],['Ini buku saya','이것은|igeoseun 제|je 책이에요|chaegieyo','제 berarti “milik saya” dan mendahului benda.'],['Kucing ada di atas kursi','고양이가|goyangiga 의자|uija 위에|wie 있어요|isseoyo','위에 berarti “di atas” dan diletakkan setelah benda.']],
 [['Apakah kamu suka kucing?','Do| you| like| cats?|','Pertanyaan dimulai dengan do.'],['Dia (pr) tidak minum kopi','She| does| not| drink| coffee|','Setelah does, kata kerjanya kembali ke bentuk dasar.'],['Saya sedang membaca buku','I| am| reading| a| book|','am + reading untuk kegiatan yang sedang berlangsung.']]];
add({id:'kereta',cam:[30,200,740],pose:s=>s.demo(),
 facts:['Sekitar separuh bahasa di dunia meletakkan kata kerja di akhir kalimat, seperti Jepang dan Korea.','Bahasa Mandarin tidak mengubah bentuk kata kerja untuk waktu. Ia memakai kata keterangan waktu.','Kereta cepat Shinkansen di Jepang mulai beroperasi pada tahun 1964.'],
 make(L,A,r){
  const li=(r+Math.floor(L/5)*2)%5,[ln,code,col]=LN[li],[mean,raw,note]=KL[li][Math.floor(L/5)],tk=raw.split(' ').map(x=>x.split('|').map(q=>q.replace(/_/g,' '))),n=tk.length,rtl=li===2,dx=n>4?126:n>3?146:178,w=dx-14;
  const X=i=>{const x=n>4?202+i*dx:n>3?230+i*dx:250+i*dx;return rtl?800-x:x},Y=360,put=Array(n).fill(null);let go=0,sm=[];
  let ord;do ord=mix(tk.map((_,i)=>i));while(ord.every((x,i)=>x===i));const row=n>3?Math.ceil(n/2):n,items=ord.map((j,i)=>{const k=i<row?i:i-row,q=i<row?row:n-row;return {j,x:400+(k-(q-1)/2)*200,y:n>3?(i<row?620:775):690,r:72}});
  const full=tk.map(x=>x[0]).join(li<2?'':' ');
  const wheel=(x,y,t)=>D.at(x,y,()=>{D.C(0,0,20,INK);D.C(0,0,11,'#c6d0e6');D.L(-10,0,10,0,INK,3)},(t*.2+go*24)*(rtl?1:-1));
  return {items,X,Y,demo(){for(const i of items)if(i.j<2){i.x=X(i.j);i.y=Y;put[i.j]=i;i.lock=1}},say:'Geser kata '+ln+' ke gerbong: <b>“'+mean+'”</b>',btns:[{a:'say',t:'Dengar kalimatnya',c:'alt'}],
   ui(){speak(full,code,()=>A.say('Suara '+ln+' belum ada di perangkat ini. Susun <b>“'+mean+'”</b> dari cara bacanya.'))},
   drop(i,p){let s=-1;for(let k=0;k<n;k++)if(!put[k]&&Math.abs(p.x-X(k))<dx/2+4&&Math.abs(p.y-Y)<130)s=k;if(s<0)return false;if(i.j!==s){A.miss('<b>'+tk[i.j][0]+'</b> bukan gerbong ke-'+(s+1)+'. '+note);return false}
    put[s]=i;i.lock=1;i.x=i.hx=X(s);i.y=i.hy=Y;sfx.snap();if(put.every(Boolean)){speak(full,code,()=>{});A.tw(1.6,(e,k)=>{go=k*k;for(const q of put)q.x=X(q.j)+(rtl?1:-1)*go*900});A.win('<b>'+full+'</b><br>'+note,{wait:1.6})}return true},
   item(i){const [x,y]=tk[i.j],h=i.lock?w/2:88;D.sh(0,54,h*.8,8);D.R(-h,-52,h*2,104,20,'#fff');D.R(-h,-52,h*2,104,20,null,i.lock?'#12a77a':col,5);const len=[...x].length,z=Math.min(42,(h*2-16)/(li===2?len*.36:li===4?len*.6:len*1.02));D.T(x,0,y&&L<10?-14:0,z,INK);if(y&&L<10)D.T(y,0,30,Math.min(22,(h*2-14)/(y.length*.56)),col)},
   draw(t){D.bg('#bfeaff','#fff1cf');D.C(rtl?130:670,110,56,'#ffd84d');for(let i=-2;i<8;i++)D.poly([[i*170-90,440],[i*170+40,210+Math.abs(i%3)*36],[i*170+180,440]],i%2?'#9ccfe0':'#86c1d6');D.floor(430,'#8fd077');D.floor(486,'#c9a06a');for(let i=0;i<20;i++)D.R(V.x0+i*(V.x1-V.x0)/20,476,26,20,4,'#8a5a2c');D.R(V.x0-5,470,V.x1-V.x0+10,9,0,'#5a6184');D.floor(520,'#7cc566');
    const s=rtl?1:-1,q=s*go*900,lx=(rtl?800-104:104)+q-(n>4?(rtl?-24:24):0);
    for(let i=0;i<n;i++){const x=X(i)+q;D.L(x-s*0-dx/2,440,x+dx/2,440,INK,7);D.R(x-w/2,Y+58,w,24,8,col);wheel(x-w*.28,458,t);wheel(x+w*.28,458,t);if(!put[i]){D.g.setLineDash&&D.g.setLineDash([10,9]);D.R(x-w/2,Y-52,w,104,20,'rgba(255,255,255,.4)','rgba(29,33,69,.4)',4);D.g.setLineDash&&D.g.setLineDash([]);D.T(i+1,x,Y,40,'rgba(29,33,69,.4)')}}
    D.at(lx,400,()=>{D.R(-50,-70,56,110,14,col);D.R(-42,-58,40,40,10,'#dff4ff');D.R(-14,-28,76,68,20,col);D.R(26,-66,22,44,6,INK);D.R(18,-76,38,14,7,INK);D.R(-56,-84,70,18,9,INK);D.face(34,0,.72,'ok','#fff');D.poly([[56,40],[82,48],[56,48]],INK);wheel(-28,56,t);wheel(28,56,t);for(let i=0;i<3;i++){const k=(t*.5+i/3)%1;D.C(37-k*30,-84-k*90,8+k*20,'rgba(255,255,255,'+(.8-k*.8)+')')}},0,rtl?1:-1,1)}}}});
}
