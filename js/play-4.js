/* Ruang Main 4: lompat, kebun, harta, merak, tangkap, pipa. */
{
const {D,V,add,lerp,clamp,dist}=KK.G,{rnd,pick,mix,sfx}=KK.ui,TAU=Math.PI*2,INK='#1d2145';
const m=n=>String(n).replace('-','−');
/* ---------- Lompat Katak ---------- */
add({id:'lompat',cam:[30,300,700],shot:2,
 facts:['Di garis bilangan, makin ke kanan nilainya makin besar. −2 lebih besar dari −5.','Mengurangi bilangan negatif sama dengan menambah: 3 − (−2) = 5.','Katak pohon kecil bisa melompat lebih dari 20 kali panjang tubuhnya.'],
 make(L,A){
  const lo=L>=5?-5:0,hi=lo+10,X=i=>70+(i-lo)*66,Y=i=>590+Math.sin((i-lo)*1.35)*42;
  /* kaki: langkah berurutan yang harus ditempuh katak */
  let s,legs,txt;const ok=()=>{let p=s;return legs.every(k=>(p+=k)>=lo&&p<=hi)&&p!==s};
  do{const a=rnd(2,5),b=rnd(1,4),c=rnd(1,4);
   if(L===0){s=rnd(0,4);legs=[a];txt='Lompat <b>'+a+' daun ke kanan</b>'}
   else if(L===1){s=rnd(5,10);legs=[-a];txt='Hitung <b>'+s+' − '+a+'</b>'}
   else if(L===2){s=rnd(1,5);legs=[a];txt='Hitung <b>'+s+' + '+a+'</b>'}
   else if(L===3){s=rnd(1,6);legs=[a,-b];txt='Hitung <b>'+s+' + '+a+' − '+b+'</b>'}
   else if(L===4){s=0;const n=rnd(2,3),k=rnd(2,n===3?3:5);legs=Array(k).fill(n);txt='Hitung <b>'+k+' × '+n+'</b>, yaitu '+k+' lompatan sejauh '+n}
   else if(L===5||L===9){s=rnd(-5,-1);legs=[a+1];txt='Hitung <b>'+m(s)+' + '+(a+1)+'</b>'}
   else if(L===6||L===8){s=rnd(0,3);legs=[-a];txt='Hitung <b>'+s+' − '+a+'</b>'}
   else if(L===7||L===12){s=rnd(-3,3);legs=[-b,a];txt='Hitung <b>'+m(s)+' − '+b+' + '+a+'</b>'}
   else if(L===10||L===13){s=rnd(-5,1);legs=[a];txt='Hitung <b>'+m(s)+' − (−'+a+')</b>'}
   else if(L===11){s=rnd(-1,5);legs=[-a];txt='Hitung <b>'+m(s)+' + (−'+a+')</b>'}
   else{s=rnd(-4,4);legs=[a,-b,-c];txt='Hitung <b>'+m(s)+' − (−'+a+') − '+b+' − '+c+'</b>'}
  }while(!ok());
  const end=s+legs.reduce((a,b)=>a+b,0);let fx=X(s),fy=Y(s),up=0,mov=false,sink=null,cnt='',dir=1,sq=0;
  const hop=(a,b,cb)=>{dir=b>=a?1:-1;sfx.pop();A.tw(.3,(e,k)=>{fx=lerp(X(a),X(b),k);fy=lerp(Y(a),Y(b),k);up=Math.sin(k*Math.PI)},()=>{sq=1;A.fx(X(b),Y(b)+14,5,'#bff3ff',{v:150,r:5});cb()})};
  const walk=(p,q,i,done)=>{if(i>=q.length)return done();const t=p+q[i];hop(p,t,()=>{cnt=m(t);walk(t,q,i+1,done)})};
  const steps=legs.flatMap(k=>L===4?[k]:Array(Math.abs(k)).fill(Math.sign(k)));
  return {sol:{x:X(end),y:Y(end)},say:'Katak ada di <b>'+m(s)+'</b>. '+txt+', lalu sentuh daun tujuannya.',
   down(p){if(mov)return;let b=null;for(let i=lo;i<=hi;i++)if(Math.abs(p.x-X(i))<34&&Math.abs(p.y-Y(i))<90)b=i;if(b===null||b===s)return;mov=true;
    if(b===end)return walk(s,steps,0,()=>A.win(txt.replace(/^(Hitung|Lompat) <b>|<\/b>.*/g,'')+(L?' = ':': sampai di ')+m(end)+'.'));
    hop(s,b,()=>{sink=b;sfx.splash();A.fx(X(b),Y(b),16,'#bff3ff',{a:-1.57,w:1.6,v:420});A.miss('Dari '+m(s)+' ke '+m(b)+' itu '+Math.abs(b-s)+' langkah ke '+(b>s?'kanan':'kiri')+'. Coba hitung lagi.');A.wait(.7,()=>{sink=null;fx=X(s);fy=Y(s);mov=false})})},
   step(){sq=lerp(sq,0,.12)},
   draw(t){
    D.bg('#bdf0ff','#38b6c9');D.C(640,130,62,'#ffd84d');D.E(150,190,120,34,'rgba(255,255,255,.75)');D.E(230,170,80,34,'rgba(255,255,255,.75)');
    for(let i=-2;i<12;i++)D.E(i*90,400,80,70,i%2?'#4bb56b':'#5cc77c');D.floor(410,'#29a3b8');
    for(let i=0;i<26;i++){const x=V.x0+((i*173+t*14)%(V.x1-V.x0+80)),y=440+(i*61)%(Math.max(460,V.y1-440));D.L(x,y,x+34,y,'rgba(255,255,255,.22)',5)}
    for(let i=0;i<7;i++){const x=20+i*130;D.L(x,430,x+Math.sin(t+i)*7,340-i%3*26,'#2f8f55',8);D.R(x+Math.sin(t+i)*7-9,306-i%3*26,18,52,9,'#a8683a')}
    for(const [x,y,k] of [[120,790,1],[660,820,1.25],[410,740,.8]])D.at(x,y+Math.sin(t+x)*4,()=>{D.E(0,16,62,22,'#3fb35a');D.E(-8,12,46,14,'#5ccf6f');for(const q of [-.9,-.45,0,.45,.9])D.at(0,8,()=>D.E(0,-24,11,26,q?'#ff9dbb':'#ffc4d6'),q);D.C(0,0,8,'#ffc533')},0,k);
    for(let i=0;i<4;i++){const s=i%2?-1:1,x=V.x0+(((i*260+s*t*38)%(V.x1-V.x0+160))+(V.x1-V.x0+160))%(V.x1-V.x0+160)-80;D.at(x,700+i*48,()=>{D.poly([[-20,0],[-40,-13],[-40,13]],'rgba(255,170,90,.55)');D.E(0,0,28,13,'rgba(255,170,90,.55)')},Math.sin(t*2+i)*.06,s,1)}
    for(let i=lo;i<=hi;i++){const y=Y(i)+(sink===i?26:Math.sin(t*1.6+i)*3),z=i===0&&lo<0;D.E(X(i),y+9,31,15,'rgba(10,60,80,.25)');D.E(X(i),y,31,17,z?'#ffc533':i===s?'#a6e36e':'#5ccf6f');D.L(X(i),y,X(i)+24,y-8,z?'#d99a17':'#38a955',3);const show=L<10||i%5===0;if(show)D.T(m(i),X(i),y+48,30,'#fff');else D.C(X(i),y+46,4,'rgba(255,255,255,.7)')}
   },
   over(t){const y=fy-16-up*96;D.at(fx,y,()=>{D.E(0,20,30,8,'rgba(10,60,80,.2)');D.E(-26,10,15,20,'#2f9e44',0,0,.5);D.E(26,10,15,20,'#2f9e44',0,0,-.5);D.E(0,0,34,27,'#49c25d');D.E(0,10,23,14,'#d5f5a3');for(const k of [-1,1]){D.C(k*16,-24,12,'#49c25d');D.C(k*16,-25,8,'#fff');D.C(k*16+dir*2,-25,4.5,INK)}D.g.beginPath();D.g.arc(0,-4,12,.2,Math.PI-.2);D.g.strokeStyle=INK;D.g.lineWidth=3.4;D.g.stroke()},0,1.12+sq*.12,1.12-sq*.18);
    if(cnt&&mov)D.T(cnt,fx,y-66,44,'#fff')}}}});
/* ---------- Kebun Petak ---------- */
add({id:'kebun',cam:[60,170,680],pose:s=>s.set(1,1,3,4),
 facts:['3 baris berisi 4 sama banyaknya dengan 4 baris berisi 3. Itu sifat pertukaran.','Luas dihitung dalam satuan persegi, keliling dalam satuan panjang.','Dengan keliling yang sama, persegi selalu punya luas paling besar di antara semua persegi panjang.'],
 make(L,A){
  const Z=78,x0=88,y0=262,C=8,R=6,T=(t,f,h)=>({t,f,h});
  const b=rnd(2,L<5?4:6),k=rnd(3,L<5?6:8),q=pick([3,4,5]);
  const J=[
   ()=>T('Tanam <b>'+b+' baris</b>, tiap baris <b>'+k+' wortel</b>',(r,c)=>r===b&&c===k,'Baris berjajar ke bawah, isi baris ke samping.'),
   ()=>T('Tanam wortel sesuai <b>'+b+' × '+k+'</b>, artinya '+b+' baris berisi '+k,(r,c)=>r===b&&c===k,'Angka pertama banyak baris.'),
   ()=>T('Tanam <b>'+b*k+' wortel</b> dalam <b>'+b+' baris</b>',(r,c)=>r===b&&c===k,b*k+' : '+b+' = isi tiap baris.'),
   ()=>T('Tanam <b>'+b*k+' wortel</b>, tiap baris berisi <b>'+k+'</b>',(r,c)=>r===b&&c===k,'Ada berapa kelompok '+k+' dalam '+b*k+'?'),
   ()=>T('Buat kebun <b>persegi</b> berisi <b>'+q*q+' wortel</b>',(r,c)=>r===q&&c===q,'Persegi: banyak baris sama dengan isi baris.'),
   ()=>T('Buat kebun dengan <b>luas '+b*k+' petak</b> dan <b>'+b+' baris</b>',(r,c)=>r===b&&c===k,'Luas = baris × kolom.'),
   ()=>T('Buat kebun <b>persegi</b> dengan <b>keliling '+4*q+'</b>',(r,c)=>r===q&&c===q,'Keempat sisinya sama: '+4*q+' : 4.'),
   ()=>T('Buat kebun <b>keliling '+2*(b+k)+'</b> dengan <b>'+b+' baris</b>',(r,c)=>r===b&&c===k,'Baris + kolom = '+(b+k)+'.'),
   ()=>T('Buat kebun <b>luas 12</b> dan <b>keliling 14</b>',(r,c)=>r*c===12&&r+c===7,'Cari dua angka: dikali 12, dijumlah 7.'),
   ()=>T('Buat kebun <b>luas 24</b>, bukan 3 atau 8 baris',(r,c)=>r*c===24&&r!==3&&r!==8,'Coba 4 × ... atau 6 × ...'),
   ()=>T('Buat kebun <b>luas 10</b> dan <b>keliling 14</b>',(r,c)=>r*c===10&&r+c===7,'Dikali 10, dijumlah 7.'),
   ()=>T('Pagarnya 16. Buat kebun yang <b>luasnya paling besar</b>',(r,c)=>r===4&&c===4,'Bandingkan 2 × 6, 3 × 5, dan 4 × 4.'),
   ()=>T('Buat kebun <b>luas 12</b> dengan <b>keliling paling kecil</b>',(r,c)=>r*c===12&&r+c===7,'Bentuk yang mendekati persegi kelilingnya lebih kecil.'),
   ()=>T('Panjang kebun <b>2 kali</b> lebarnya, dan luasnya <b>18</b>',(r,c)=>r*c===18&&(r===2*c||c===2*r),'Lebar × 2 lebar = 18.'),
   ()=>T('Buat kebun <b>luas 15</b> dan <b>keliling 16</b>',(r,c)=>r*c===15&&r+c===8,'Dikali 15, dijumlah 8.')][L]();
  let a=null,z=null,on=false,grow=0;const cell=p=>({c:clamp(Math.floor((p.x-x0)/Z),0,C-1),r:clamp(Math.floor((p.y-y0)/Z),0,R-1)});
  const box=()=>a&&{r:Math.min(a.r,z.r),c:Math.min(a.c,z.c),h:Math.abs(a.r-z.r)+1,w:Math.abs(a.c-z.c)+1};
  let sol;for(let r=1;r<=R&&!sol;r++)for(let c=1;c<=C&&!sol;c++)if(J.f(r,c))sol=[r,c];
  return {sol,Z,x0,y0,set(r,c,h,w){a={r,c};z={r:r+h-1,c:c+w-1};grow=1},say:J.t+'. Geser jarimu di atas tanah.',btns:[{a:'ok',t:'Tanam'}],
   down(p){if(p.y<y0-40||p.y>y0+R*Z+40)return;on=true;a=z=cell(p);grow=.4;sfx.pop()},
   move(p){if(!on)return;const n=cell(p);if(n.r!==z.r||n.c!==z.c){z=n;grow=.5;A.thr('pop',50)}},up(){on=false},
   ui(){const q=box();if(!q)return A.say('Geser jarimu di atas petak tanah dulu.');if(J.f(q.h,q.w)){sfx.win();A.win(q.h+' × '+q.w+' = '+q.h*q.w+' petak, kelilingnya '+2*(q.h+q.w)+'.')}else A.miss('Kebunmu '+q.h+' baris × '+q.w+' kolom. '+J.h)},
   step(){grow=lerp(grow,1,.16)},
   draw(t){D.bg('#cdf3ff','#e9ffd9');D.C(680,110,56,'#ffd84d');D.floor(200,'#8fd077');for(let i=0;i<9;i++)D.at(20+i*96,214,()=>{D.R(-8,-46,16,70,6,'#fff');D.R(-48,-30,96,10,4,'#fff');D.R(-48,-6,96,10,4,'#fff')});
    D.R(x0-18,y0-18,C*Z+36,R*Z+36,26,'#6d4122');for(let r=0;r<R;r++)for(let c=0;c<C;c++){D.R(x0+c*Z+3,y0+r*Z+3,Z-6,Z-6,12,(r+c)%2?'#96602f':'#a36a36');D.L(x0+c*Z+18,y0+r*Z+52,x0+c*Z+58,y0+r*Z+52,'rgba(60,30,10,.25)',4)}
    const q=box();if(!q)return;D.R(x0+q.c*Z,y0+q.r*Z,q.w*Z,q.h*Z,14,'rgba(255,224,120,.3)','#ffd84d',6);
    for(let r=q.r;r<q.r+q.h;r++)for(let c=q.c;c<q.c+q.w;c++)D.at(x0+c*Z+Z/2,y0+r*Z+Z/2+12,()=>{for(const k of [-.5,0,.5])D.at(0,-4,()=>D.E(0,-20,6,19,'#58c04f'),k+Math.sin(t*2+c)*.06);D.P('M-15 -4Q0 -16 15 -4Q12 22 0 32Q-12 22 -15 -4Z','#ff8a2e');D.L(-7,6,1,6,'#e06a14',3);D.L(-1,15,6,15,'#e06a14',3)},0,grow);
    D.at(x0+(q.c+q.w/2)*Z,y0+q.r*Z-32,()=>{D.R(-32,-25,64,50,25,INK);D.T(q.w,0,2,32,'#fff')});D.at(x0+q.c*Z-32,y0+(q.r+q.h/2)*Z,()=>{D.R(-28,-25,56,50,25,INK);D.T(q.h,0,2,32,'#ffd84d')})}}}});
/* ---------- Peta Harta ---------- */
add({id:'harta',cam:[80,190,660],pose:s=>s.set(4,3),
 facts:['Koordinat ditulis (x, y): dulu ke samping, baru ke atas.','Garis lintang dan bujur di peta bumi bekerja seperti sumbu y dan x.','Sistem koordinat ini disebut Kartesius, dari nama latin René Descartes.'],
 make(L,A,r){
  const Q=L>=5,lo=Q?-4:0,hi=Q?4:6,U=Q?68:88,ox=Q?400:142,oy=Q?500:772,X=x=>ox+x*U,Y=y=>oy-y*U,w=(x,y)=>'('+m(x)+', '+m(y)+')';
  let gx,gy,txt,sx,sy;const R=()=>rnd(lo,hi);
  do{gx=R();gy=R();sx=Q?0:rnd(0,1);sy=0;const a=R(),b=R(),dx=rnd(-3,3),dy=rnd(-3,3),k=L<5?(L===2||L===4?1:0):L<10?[0,1,0,2,3][r]:[4,2,5,3,6][r];
   if(k===0)txt='Harta terkubur di <b>'+w(gx,gy)+'</b>';
   if(k===1){sx=a;sy=b;gx=a+dx;gy=b+dy;if(!dx||!dy)gx=99;txt='Dari kapalmu, berlayar <b>'+Math.abs(dx)+' ke '+(dx>0?'kanan':'kiri')+'</b> dan <b>'+Math.abs(dy)+' ke '+(dy>0?'atas':'bawah')+'</b>'}
   if(k===2){gx=-a;gy=b;if(!a)gx=99;txt='Cari bayangan titik <b>'+w(a,b)+'</b> jika dicerminkan terhadap <b>sumbu y</b>'}
   if(k===3){gx=a;gy=-b;if(!b)gx=99;txt='Cari bayangan titik <b>'+w(a,b)+'</b> jika dicerminkan terhadap <b>sumbu x</b>'}
   if(k===4){gx=a+dx;gy=b+dy;if(!dx)gx=99;txt='Geser titik <b>'+w(a,b)+'</b> dengan translasi <b>'+w(dx,dy)+'</b>'}
   if(k===5){gx=-a;gy=-b;if(!a||!b)gx=99;txt='Putar titik <b>'+w(a,b)+'</b> sejauh <b>180°</b> dari pusat (0, 0)'}
   if(k===6){gx=-b;gy=a;if(!a||!b)gx=99;txt='Putar titik <b>'+w(a,b)+'</b> sejauh <b>90° berlawanan jarum jam</b> dari (0, 0)'}
  }while(gx<lo||gx>hi||gy<lo||gy>hi||(gx===sx&&gy===sy)||(!Q&&(gx===gy)));
  let bx=sx,by=sy,vx=sx,vy=sy,on=false,chest=0,holes=[];const near=p=>{bx=clamp(Math.round((p.x-ox)/U),lo,hi);by=clamp(Math.round((oy-p.y)/U),lo,hi)};
  return {sol:{x:X(gx),y:Y(gy)},set(x,y){bx=vx=x;by=vy=y},say:txt+'. Geser kapalnya ke sana.',btns:[{a:'ok',t:'Gali di sini'}],
   down(p){on=true;this.move(p)},move(p){if(!on)return;const a=bx,b=by;near(p);if(a!==bx||b!==by)A.thr('tap',60)},up(){on=false},
   ui(){if(bx===gx&&by===gy){chest=.01;sfx.thud();A.tw(.5,k=>chest=k);A.win('Harta ada di '+w(gx,gy)+': '+Math.abs(gx)+' ke '+(gx<0?'kiri':'kanan')+', '+Math.abs(gy)+' ke '+(gy<0?'bawah':'atas')+'.')}else{sfx.splash();if(!holes.some(h=>h[0]===bx&&h[1]===by))holes.push([bx,by]);A.miss('Kosong. Kapalmu di '+w(bx,by)+'. Angka pertama ke samping, angka kedua ke atas atau bawah.')}},
   step(){vx=lerp(vx,bx,.2);vy=lerp(vy,by,.2)},
   draw(t){D.bg('#8fdcf0','#4bb3dc');for(let i=0;i<20;i++){const x=V.x0+((i*211+t*10)%(V.x1-V.x0+60)),y=V.y0+(i*97)%(V.y1-V.y0);D.L(x,y,x+30,y,'rgba(255,255,255,.3)',5)}
    const x1=X(lo)-42,y1=Y(hi)-42,W=(hi-lo)*U+84;D.R(x1-14,y1-14,W+28,W+28,30,'#d9a866');D.R(x1,y1,W,W,22,'#fff0c9');
    D.P('M'+(X(hi)-150)+' '+(Y(hi)+30)+'q50 -44 96 -6q46 40 6 78q-50 36 -92 4q-46 -34 -10 -76Z','#bfe39a');D.P('M'+(X(lo)+90)+' '+(Y(lo)-200)+'q60 -20 70 34q-4 52 -58 46q-52 -14 -12 -80Z','#bfe39a');
    for(let i=lo;i<=hi;i++){D.L(X(i),Y(lo),X(i),Y(hi),i===0?INK:'rgba(120,80,30,.25)',i===0?5:3);D.L(X(lo),Y(i),X(hi),Y(i),i===0?INK:'rgba(120,80,30,.25)',i===0?5:3);if(L<13){if(i||!Q)D.T(m(i),X(i),Y(0)+24,24,'#7a4a1a');if(i)D.T(m(i),X(0)-24,Y(i),24,'#7a4a1a')}}
    D.T('x',X(hi)+27,Y(0)-18,28,'#e4432f');D.T('y',X(0)+20,Y(hi)-24,28,'#e4432f');
    for(const h of holes){D.L(X(h[0])-12,Y(h[1])-12,X(h[0])+12,Y(h[1])+12,'#c98350',7);D.L(X(h[0])+12,Y(h[1])-12,X(h[0])-12,Y(h[1])+12,'#c98350',7)}
    if(chest)D.at(X(gx),Y(gy),()=>{D.rays(0,0,12,150*chest,'rgba(255,197,51,.55)',t);D.R(-40,-14,80,46,8,'#a8602a');D.R(-44,-44*chest-8,88,28,12,'#c97b3a');D.E(0,-12,34,12,'#ffd84d');D.R(-9,-2,18,20,4,'#ffc533')},0,.6+chest*.6);
    else D.at(ox+vx*U,oy-vy*U,()=>{D.C(0,0,on?52:44,'rgba(75,179,220,.35)');D.P('M-40 8H40Q32 34 0 34Q-32 34 -40 8Z','#a8522a');D.L(0,8,0,-46,'#6d3216',6);D.P('M5 -44Q40 -24 34 0H5Z','#fff');D.P('M-5 -36Q-30 -20 -28 0H-5Z','#ffd6d0');D.P('M0 -56L22 -49L0 -42Z','#ff5a43');D.C(-14,18,4,'#ffd84d');D.C(4,18,4,'#ffd84d')},Math.sin(t*2)*.05);
    if(L<5&&!chest){D.L(ox+vx*U,oy-vy*U+44,ox+vx*U,oy,'rgba(255,90,67,.7)',4)}}}}});
/* ---------- Ekor Merak ---------- */
add({id:'merak',cam:[50,230,700],pose:s=>s.set(150),
 facts:['Sudut siku-siku besarnya 90°, sudut lurus 180°, satu putaran penuh 360°.','Merak jantan punya lebih dari 150 bulu hias. Ekornya dipakai untuk menarik perhatian betina.','Jumlah ketiga sudut segitiga apa pun selalu 180°.'],
 make(L,A){
  const px=400,py=690,R=328,rn=(a,b)=>rnd(a/5,b/5)*5;let g,txt,why;const a=rn(20,70),b=rn(100,160),c=rn(30,70),d=rn(40,80);
  [[g,txt,why]]=[[pick([[90,'Buka ekor merak sampai <b>siku-siku</b>','Siku-siku itu 90°.'],[90,'Buka ekor merak <b>90°</b>','90° adalah sudut siku-siku.']]),pick([[60],[30],[120],[150]].map(([v])=>[v,'Buka ekor merak <b>'+v+'°</b>',v<90?'Kurang dari 90° disebut sudut lancip.':'Lebih dari 90° disebut sudut tumpul.'])),[180,'Buka ekor merak sampai <b>sudut lurus</b>','Sudut lurus itu 180°.'],[a,'Buka ekor merak <b>'+a+'°</b>','Itu sudut lancip.'],[b,'Buka ekor merak <b>'+b+'°</b>','Itu sudut tumpul.'],
   [a,'Tanpa angka: buka <b>'+a+'°</b>','Bandingkan dengan 90°.'],[b,'Tanpa angka: buka <b>'+b+'°</b>','Bandingkan dengan 90° dan 180°.'],[45,'Buka <b>setengah</b> sudut siku-siku','90° : 2 = 45°.'],[90-a,'Buka <b>penyiku</b> dari '+a+'°','90° − '+a+'° = '+(90-a)+'°.'],[180-b,'Buka <b>pelurus</b> dari '+b+'°','180° − '+b+'° = '+(180-b)+'°.'],
   [180-c-d,'Dua sudut segitiga '+c+'° dan '+d+'°. Buka <b>sudut ketiga</b>','180° − '+c+'° − '+d+'°.'],[120,'Buka <b>sepertiga</b> putaran penuh','360° : 3 = 120°.'],[60,'Buka satu sudut <b>segitiga sama sisi</b>','180° : 3 = 60°.'],[150,'Jarum jam pukul <b>05.00</b>. Buka sudutnya','5 × 30° = 150°.'],[108,'Buka satu sudut <b>segi lima beraturan</b>, boleh meleset 4°','(5 − 2) × 180° : 5 = 108°.']][L]];
  let v=L%2?30:15,s=v,on=false,wow=0;const num=L<3;
  const feather=(q,t,k)=>D.at(px,py,()=>{D.L(0,0,R*.78*k,0,'#1f9d7a',7);D.E(R*.84*k,0,46*k,30*k,'#25b88a');D.E(R*.86*k,0,33*k,22*k,'#ffc533');D.E(R*.88*k,0,22*k,15*k,'#2b6bff');D.C(R*.9*k,0,8*k,INK)},-q*Math.PI/180);
  return {g,set(x){v=s=x},say:txt+'. Tarik bulu paling luar.',btns:[{a:'ok',t:'Sudah pas'}],
   at:q=>({x:px+Math.cos(q*Math.PI/180)*R,y:py-Math.sin(q*Math.PI/180)*R}),
   down(p){if(dist(p.x,p.y,px,py)>90){on=true;this.move(p)}},move(p){if(!on)return;let q=Math.atan2(py-p.y,p.x-px)*180/Math.PI;if(q<-90)q=180;const o=v;v=clamp(Math.round(q),5,180);if(Math.floor(o/5)!==Math.floor(v/5))A.thr('tap',45)},up(){on=false},
   ui(){const e=Math.abs(v-g);if(e<=(num?3:L<5?4:L===14?5:6)){v=g;A.tw(.6,k=>wow=k);A.win(why)}else A.miss('Bukaanmu '+v+'°, '+(v>g?'terlalu lebar':'terlalu sempit')+'. '+(L>=7?why.split('=')[0].replace(/\.$/,'')+'.':''))},
   step(){s=lerp(s,v,.25)},
   draw(t){D.bg('#ffe3ec','#ffc2d4');D.C(150,170,60,'#fff3b8');for(let i=-1;i<9;i++)D.E(i*120,V.y1-10,110,120,i%2?'#7cc566':'#8fd077');D.floor(740,'#6fbb58');
    D.g.beginPath();D.g.arc(px,py,R+44,Math.PI,TAU);D.g.strokeStyle='rgba(29,33,69,.16)';D.g.lineWidth=4;D.g.stroke();
    for(let q=0;q<=180;q+=L<5?15:90){const c=Math.cos(q*Math.PI/180),n=Math.sin(q*Math.PI/180),big=q%30===0;D.L(px+c*(R+34),py-n*(R+34),px+c*(R+(big?54:46)),py-n*(R+(big?54:46)),INK,big?5:3);if(L<5&&big&&q>0&&q<180)D.T(q,px+c*(R+80),py-n*(R+80),24,INK)}
    const n=Math.max(2,Math.round(s/15)+1);for(let i=0;i<n;i++)feather(s*i/(n-1),t,1+wow*.05*Math.sin(t*9+i));
    D.g.beginPath();D.g.moveTo(px,py);D.g.arc(px,py,96,-s*Math.PI/180,0);D.g.closePath();D.g.fillStyle='rgba(255,255,255,.55)';D.g.fill();if(Math.abs(s-90)<1.5)D.P('M'+(px+34)+' '+py+'V'+(py-34)+'H'+px,null,INK,4);
    const h=this.at(s);D.C(h.x-Math.cos(s*Math.PI/180)*36,h.y+Math.sin(s*Math.PI/180)*36,on?46:38+Math.sin(t*4)*3,null,'#fff',6);
    D.sh(px,py+96,90,16);D.L(px-18,py+60,px-18,py+96,'#e39b00',8);D.L(px+18,py+60,px+18,py+96,'#e39b00',8);D.E(px,py+26,56,50,'#2458e6');D.P('M'+(px-24)+' '+(py+10)+'Q'+(px-26)+' '+(py-60)+' '+px+' '+(py-64)+'Q'+(px+26)+' '+(py-60)+' '+(px+24)+' '+(py+10)+'Z','#2f6bff');D.C(px,py-62,34,'#2f6bff');for(const k of [-1,0,1]){D.L(px+k*8,py-92,px+k*18,py-120,'#1f9d7a',4);D.C(px+k*18,py-122,6,'#ffc533')}D.face(px,py-66,1.05,wow?'wow':'ok','#fff');D.poly([[px-9,py-50],[px+9,py-50],[px,py-36]],'#ffc533');
    if(num)D.T(v+'°',px,py+34,38,'#fff')}}}});
/* ---------- Keranjang Angka ---------- */
const span=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),prime=n=>n>1&&span(2,n-1).every(d=>n%d);
add({id:'tangkap',cam:[70,330,660],pose:s=>s.demo(),
 facts:['Angka 2 adalah satu-satunya bilangan prima yang genap.','Angka 1 bukan bilangan prima karena faktornya hanya satu.','Suatu bilangan habis dibagi 3 kalau jumlah angka-angkanya habis dibagi 3.'],
 make(L,A){
  const F=(t,a,f)=>({t,g:a.filter(f).map(String),b:a.filter(x=>!f(x)).map(String)}),o=(t,g,b)=>({t,g,b});
  const J=[()=>F('bilangan genap',span(1,20),n=>n%2===0),()=>F('kelipatan 5',span(3,50).filter(n=>n%5===0||n%3===0),n=>n%5===0),()=>F('bilangan yang lebih dari 50',span(21,89).filter(n=>n!==50&&(n%10===Math.floor(n/10)+1||n%7===0)),n=>n>50),()=>F('kelipatan 3',span(2,36),n=>n%3===0),()=>F('faktor dari 12',span(1,14),n=>12%n===0),
   ()=>F('bilangan prima',span(1,29),prime),()=>F('kelipatan 4',span(6,48).filter(n=>n%2===0),n=>n%4===0),()=>F('faktor dari 24',span(1,24).filter(n=>n<13||n===24),n=>24%n===0),()=>F('kelipatan 2 dan 3 sekaligus',span(4,48).filter(n=>n%2===0||n%3===0),n=>n%6===0),()=>F('bilangan kuadrat',[1,4,9,16,25,36,49,64,81,2,8,12,15,20,24,32,40,50,60],n=>Math.sqrt(n)%1===0),
   ()=>o('pecahan yang lebih dari ½',['2/3','3/4','5/8','3/5','7/12','5/6'],['1/3','2/5','3/8','1/4','4/9','5/12']),()=>o('yang senilai dengan 0,75',['3/4','75%','6/8','9/12','15/20'],['2/3','7,5%','4/5','0,705','5/8']),()=>F('bilangan prima',[...span(31,61),57,51],prime),()=>o('yang hasilnya 16',['2⁴','4²','√256','8 + 8','32 : 2'],['2³','4 × 3','√32','8²','16⁰']),()=>o('bilangan negatif',['−3²','(−1)³','2 − 5','−4 : 2','(−2) × 3'],['(−3)²','(−1)⁴','−2 + 5','−4 : (−2)','5 − 2'])][L]();
  const N=6,f=[];let bx=400,tx=400,on=false,got=0,gap=.2,k=0,lx=400,squash=0,mood='ok';
  const spawn=y=>{let x;do x=rnd(120,680);while(Math.abs(x-lx)<130);lx=x;const good=k%3===0||Math.random()<.42;k++;f.push({t:pick(good?J.g:J.b),good,x,y:y??250,v:0,c:pick(['#ff5a43','#ff7b54','#e8354a']),s:Math.random()*6})};
  return {f,demo(){k=0;spawn(470);spawn(600);spawn(400);bx=tx=400},get bx(){return bx},say:'Geser keranjang. Tangkap hanya <b>'+J.t+'</b>.',
   down(p){on=true;tx=p.x},move(p){if(on)tx=p.x},up(){on=false},
   step(dt){tx=clamp(tx,90,710);bx=lerp(bx,tx,.3);squash=lerp(squash,0,.15);if(A.busy)return;gap-=dt;if(gap<=0){spawn();gap=Math.max(.8,1.25-L*.02)}
    for(let i=f.length-1;i>=0;i--){const a=f[i];a.v=Math.min(a.v+260*dt,165+L*7);a.y+=a.v*dt;if(a.y>742&&a.y<806&&Math.abs(a.x-bx)<92){f.splice(i,1);squash=1;if(a.good){got++;mood='ok';sfx.pop();A.fx(a.x,740,10,'#ffc533');if(got===N)A.win('Keenam apelnya '+J.t+'.')}else{mood='sad';A.miss('<b>'+a.t+'</b> bukan '+J.t.replace(/^yang /,'')+'.')}}else if(a.y>V.y1+60)f.splice(i,1)}},
   draw(t){D.bg('#c9f0ff','#f3ffd9');D.C(670,120,60,'#ffd84d');D.R(350,200,100,680,30,'#a8683a');D.L(380,300,380,780,'rgba(60,30,10,.18)',9);D.floor(850,'#7cc566');for(const [x,y,r,c] of [[150,150,150,'#4bb56b'],[650,160,150,'#4bb56b'],[400,110,190,'#5cc77c'],[270,190,120,'#5cc77c'],[540,195,120,'#53bd72'],[40,120,120,'#53bd72'],[770,110,120,'#5cc77c']])D.C(x+Math.sin(t+x)*3,y,r,c);
    for(const a of f)D.at(a.x,a.y,()=>{D.C(0,0,46,a.c);D.C(-15,-17,11,'rgba(255,255,255,.4)');D.L(0,-42,5,-58,'#7a4a1a',6);D.E(20,-54,16,8,'#58b83f',0,0,-.4);D.T(a.t,0,4,a.t.length>5?22:a.t.length>3?26:36,'#fff')},Math.sin(t*2+a.s)*.08);
    D.sh(bx,874,100,16);D.at(bx,800,()=>{D.g.beginPath();D.g.arc(0,-40,84,Math.PI,TAU);D.g.strokeStyle='#b8742e';D.g.lineWidth=12;D.g.stroke();D.P('M-98 -44H98L74 62Q72 72 60 72H-60Q-72 72 -74 62Z','#e8a14a');for(let i=-3;i<4;i++)D.L(i*26,-34,i*21,62,'rgba(140,80,20,.28)',5);D.R(-106,-56,212,30,15,'#f4b963');D.face(0,6,1.5,mood)},0,1+squash*.06,1-squash*.08);
    for(let i=0;i<N;i++)D.C(400+(i-2.5)*38,V.y0>30?V.y0+34:44,13,i<got?'#ff5a43':'rgba(255,255,255,.55)')}}}});
/* ---------- Ledeng Kebun ---------- */
const rot=k=>((k<<1)|(k>>3))&15,DX=[0,1,0,-1],DY=[-1,0,1,0];
add({id:'pipa',cam:[60,150,680],shot:1,
 facts:['Air mengalir dari tempat tinggi ke rendah. Pompa dipakai kalau air harus naik.','Satu keran yang menetes sekali per detik bisa membuang belasan liter air sehari.','Bangsa Romawi mengalirkan air sampai puluhan kilometer lewat saluran bernama akuaduk.'],
 make(L,A){
  const n=L<2?4:L<7?5:6,Z=620/n,x0=90,y0=160,id=(r,c)=>r*n+c,r0=rnd(0,1),r1=n-1-rnd(0,1);let path;
  /* jalur acak tanpa memotong diri, dari kiri atas ke kanan bawah */
  for(;;){path=[[r0,0]];const seen=new Set([id(r0,0)]);while(path.length<n*n){const [r,c]=path[path.length-1];if(r===r1&&c===n-1)break;const nx=mix([0,1,2,3]).map(d=>[r+DY[d],c+DX[d]]).find(([a,b])=>a>=0&&b>=0&&a<n&&b<n&&!seen.has(id(a,b)));if(!nx)break;path.push(nx);seen.add(id(...nx))}const e=path[path.length-1];if(e[0]===r1&&e[1]===n-1&&path.length>=n+2+Math.min(L,6)&&path.length<=n*n-2)break}
  const T=Array.from({length:n*n},()=>({m:pick([5,3,3,7]),a:0,s:0,k:0})),dir=(a,b)=>[0,1,2,3].find(d=>a[0]+DY[d]===b[0]&&a[1]+DX[d]===b[1]);
  path.forEach((p,i)=>{const w=i?dir(p,path[i-1]):3,e=i<path.length-1?dir(p,path[i+1]):1,t=T[id(...p)];t.m=1<<w|1<<e;t.p=1});
  if(L>=5)for(const t of mix(T.filter(t=>!t.p)).slice(0,L>=10?6:3))t.m=0;
  const want=T.map(t=>t.m);let wet=new Set();
  const flood=()=>{wet=new Set();const q=[];if(T[id(r0,0)].m&8)q.push([r0,0]);while(q.length){const [r,c]=q.pop(),i=id(r,c);if(wet.has(i))continue;wet.add(i);for(let d=0;d<4;d++){if(!(T[i].m>>d&1))continue;const a=r+DY[d],b=c+DX[d];if(a>=0&&b>=0&&a<n&&b<n&&T[id(a,b)].m>>((d+2)%4)&1)q.push([a,b])}}return wet.has(id(r1,n-1))&&!!(T[id(r1,n-1)].m&2)};
  do for(const t of T)for(let k=rnd(0,3);k--;)t.m=rot(t.m);while(flood());
  const sol=[];path.forEach(p=>{const i=id(...p);let k=0,q=T[i].m;while(q!==want[i]){q=rot(q);k++}for(;k--;)sol.push({x:x0+(p[1]+.5)*Z,y:y0+(p[0]+.5)*Z})});
  let taps=0,ok=0,spin=0;const par=Math.ceil(sol.length*2.2)+6;
  const pipe=(t,w)=>{const c=w?'#33b7f0':'#9aa6c8',b=w?'#1583c4':'#6d7aa3',h=Z/2;for(const [q,z] of [[b,Z*.34],[c,Z*.24]]){for(let d=0;d<4;d++)if(t.m0>>d&1)D.L(0,0,DX[d]*(h-Z*.1),DY[d]*(h-Z*.1),q,z);}for(let d=0;d<4;d++)if(t.m0>>d&1)D.at(DX[d]*(h-Z*.07),DY[d]*(h-Z*.07),()=>D.R(-Z*.21,-Z*.06,Z*.42,Z*.12,4,b),d%2?Math.PI/2:0);D.L(-Z*.05,-Z*.05,Z*.02,-Z*.05,'rgba(255,255,255,.5)',5)};
  for(const t of T)t.m0=t.m;
  return {sol,say:'Sentuh pipa untuk memutarnya. Alirkan air dari keran ke bunga.',
   down(p){const c=Math.floor((p.x-x0)/Z),r=Math.floor((p.y-y0)/Z);if(c<0||r<0||c>=n||r>=n)return;const t=T[id(r,c)];if(!t.m)return;t.m=rot(t.m);t.a+=Math.PI/2;taps++;sfx.snap();if(taps>par&&(taps-par)%8===1)A.hurt();if(flood()){sfx.pour();A.tw(.7,k=>ok=k);A.win('Air sampai ke bunga lewat '+wet.size+' pipa dengan '+taps+' putaran.')}},
   step(){for(const t of T)t.s=lerp(t.s,t.a,.3)},
   draw(t){D.bg('#d8f7c4','#a5dd88');D.R(x0-22,y0-22,664,664,34,'#7a5230');for(let r=0;r<n;r++)for(let c=0;c<n;c++){const q=T[id(r,c)],x=x0+c*Z,y=y0+r*Z;D.R(x+3,y+3,Z-6,Z-6,14,(r+c)%2?'#c99a63':'#d4a870');D.at(x+Z/2,y+Z/2,()=>{if(!q.m0){D.E(0,6,Z*.33,Z*.27,'#8a93ad');D.E(-Z*.08,-Z*.04,Z*.17,Z*.1,'#b7bfd4');D.face(0,4,Z/110)}else pipe(q,wet.has(id(r,c)))},q.s)}
    const sy=y0+(r0+.5)*Z,ey=y0+(r1+.5)*Z;D.L(x0-60,sy,x0-4,sy,'#6d7aa3',Z*.3);D.L(x0-60,sy,x0-4,sy,'#33b7f0',Z*.18);D.at(x0-46,sy-Z*.22,()=>{D.R(-7,-26,14,34,5,'#6d7aa3');D.R(-28,-38,56,16,8,'#ff5a43')},t*(wet.size?.6:0)%TAU*0);
    D.L(x0+624,ey,x0+650,ey,ok?'#33b7f0':'#6d7aa3',Z*.24);D.at(748,ey+10,()=>{const u=.8+ok*.35;D.L(0,96,0,20,'#3d9a4a',9);D.E(18,70,20,9,'#58b85c',0,0,-.5);for(let i=0;i<7;i++)D.at(0,0,()=>D.E(0,-28*u,13*u,20*u,ok?'#ff6f91':'#d9b3a6'),i*TAU/7+(ok?Math.sin(t*2)*.1:0));D.C(0,0,21*u,'#ffc533');D.face(0,-3,.62*u,ok?'wow':'sad')});
    D.T('Putaran: '+taps,400,V.y0>20?V.y0+50:80,34,'#3d6b22')}}}});
}
