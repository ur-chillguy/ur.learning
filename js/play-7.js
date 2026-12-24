/* Ruang Main 7: sudoku, ingat, data, bayang, tumbuh, arah, pesan. */
{
const {D,V,add,lerp,clamp,dist,ik,awan}=KK.G,U=KK.ui,{rnd,pick,mix,sfx,tone}=U,TAU=Math.PI*2,INK='#1d2145';
/* ---------- Sudoku Buah ---------- */
const susun=(n,bw,bh)=>{const g=Array(n*n).fill(-1),ok=(i,v,g)=>{const r=Math.floor(i/n),c=i%n;for(let k=0;k<n;k++)if(g[r*n+k]===v||g[k*n+c]===v)return false;const R=r-r%bh,C=c-c%bw;for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)if(g[(R+y)*n+C+x]===v)return false;return true};
 const isi=i=>{if(i===n*n)return true;for(const v of mix([...Array(n).keys()]))if(ok(i,v,g)){g[i]=v;if(isi(i+1))return true;g[i]=-1}return false};isi(0);
 const banyak=(q,m=2)=>{const i=q.indexOf(-1);if(i<0)return 1;let s=0;for(let v=0;v<n&&s<m;v++)if(ok(i,v,q)){q[i]=v;s+=banyak(q,m-s);q[i]=-1}return s};return {g,banyak}};
add({id:'sudoku',cam:[80,100,640],
 facts:['Sudoku modern pertama kali terbit di sebuah majalah teka-teki di Amerika Serikat pada tahun 1979.','Sudoku tidak butuh hitungan sama sekali, hanya logika.','Kotak 9 × 9 yang biasa bisa disusun dengan lebih dari enam triliun miliar cara.'],
 make(L,A){
  const n=L<10?4:6,bw=n===4?2:3,bh=2,F=mix(['apel','pisang','jeruk','anggur','semangka','stroberi','pir','mangga']).slice(0,n),{g,banyak}=susun(n,bw,bh),q=g.slice(),k0=n===4?3+Math.min(L,6):L;let k=0;for(const i of mix([...q.keys()])){if(k>=k0)break;const v=q[i];q[i]=-1;if(banyak(q.slice())===1)k++;else q[i]=v}
  const Z=n===4?132:92,x0=400-n*Z/2,y0=n===4?110:100,at=i=>[x0+(i%n+.5)*Z,y0+(Math.floor(i/n)+.5)*Z],kosong=[...q.keys()].filter(i=>q[i]<0);let sisa=kosong.length;
  const items=F.map((f,v)=>({f,v,x:400+(v-(n-1)/2)*Math.min(140,680/n),y:770,r:n===4?56:48}));
  return {items,g,at,kosong,say:'Tiap baris, kolom, dan kotak tebal harus berisi '+n+' buah yang berbeda.',
   drop(i,p){const c=Math.floor((i.x-x0)/Z),r=Math.floor((i.y-y0)/Z);if(c<0||r<0||c>=n||r>=n)return false;const j=r*n+c;if(q[j]>=0)return false;if(g[j]!==i.v){A.miss('Lihat lagi baris, kolom, dan kotaknya. <b>'+i.f[0].toUpperCase()+i.f.slice(1)+'</b> tidak bisa di situ.');return false}q[j]=i.v;sfx.snap();A.fx(...at(j),8);if(--sisa===0)A.win('Semua baris, kolom, dan kotak lengkap.');return false},
   draw(){D.bg('#e2f6e4','#c7ecd0');D.R(x0-16,y0-16,n*Z+32,n*Z+32,28,'#2f8f5b');for(let i=0;i<n*n;i++){const [x,y]=at(i),b=(Math.floor(i%n/bw)+Math.floor(Math.floor(i/n)/bh))%2;D.R(x-Z/2+4,y-Z/2+4,Z-8,Z-8,14,q[i]<0?'#fff':b?'#fff3cf':'#e9f9ec');if(q[i]>=0)ik(F[q[i]],x,y,Z*.82);else D.C(x,y,6,'#cfe5d6')}
    for(let i=1;i<n/bw;i++)D.L(x0+i*bw*Z,y0,x0+i*bw*Z,y0+n*Z,'#2f8f5b',9);for(let i=1;i<n/bh;i++)D.L(x0,y0+i*bh*Z,x0+n*Z,y0+i*bh*Z,'#2f8f5b',9);D.floor(690,'#8a5a2c');D.R(-400,690,1700,18,0,'#a9713c')},
   item(i){D.C(0,0,n===4?58:50,'#fff');ik(i.f,0,0,n===4?92:78)}}}});
/* ---------- Ingat Urutan ---------- */
const HW=[['kucing','#ffc533',392],['bebek','#5fc8ff',494],['kelinci','#ff8fb1',587],['gajah','#8fd27a',784]];
add({id:'ingat',cam:[60,150,680],pose:s=>s.pose(),
 facts:['Memori kerja kita rata-rata hanya sanggup menahan sekitar empat hal baru sekaligus.','Mengulang dalam hati membantu otak menahan urutan lebih lama.','Tidur cukup membantu otak menyimpan hal yang dipelajari siang harinya.'],
 make(L,A){
  const balik=L>=9,n=balik?3+Math.floor((L-9)/2):3+Math.floor(L/2.5),seq=[];while(seq.length<n){const v=rnd(0,3);if(seq.length>1&&seq[seq.length-1]===v&&seq[seq.length-2]===v)continue;seq.push(v)}
  const P=[[240,350],[560,350],[240,640],[560,640]],lit=[0,0,0,0],tg=balik?seq.slice().reverse():seq;let fase=0,k=0,w=1;
  const bunyi=v=>{lit[v]=1;tone(HW[v][2],.26,'triangle',.22)};
  return {seq,tg,P,get siap(){return fase===1},pose(){lit[0]=1},say:'Perhatikan urutannya, lalu ketuk <b>'+(balik?'dari belakang ke depan':'sama persis')+'</b>.',btns:[{a:'ulang',t:'Lihat lagi',c:'alt'}],
   ui(){if(fase!==1)return;A.hurt();fase=0;k=0;w=.4},
   down(p){if(fase!==1||A.busy)return;const v=P.findIndex(q=>Math.abs(p.x-q[0])<140&&Math.abs(p.y-q[1])<128);if(v<0)return;if(v===tg[k]){bunyi(v);if(++k===n)A.win((balik?'Dibalik tanpa salah, ':'')+n+' langkah kamu ingat semua.')}else{A.miss('Bukan itu. Lihat sekali lagi, ya.');fase=0;k=0;w=1}},
   step(dt){for(let i=0;i<4;i++)lit[i]=Math.max(0,lit[i]-dt*2.2);if(fase===0){w-=dt;if(w<=0){if(k<n){bunyi(seq[k++]);w=Math.max(.46,.8-L*.025)}else{fase=1;k=0;A.say('Giliranmu! Ketuk '+n+' kali'+(balik?', <b>dari belakang</b>':'')+'.')}}}},
   draw(t){D.bg('#2b2f6b','#4b3f9a');for(let i=0;i<26;i++)D.C((i*137)%900-40,(i*71)%240+20,2+i%3,'rgba(255,255,255,.5)');D.R(70,200,660,590,60,'rgba(255,255,255,.12)');P.forEach(([x,y],i)=>{const l=lit[i];D.at(x,y,()=>{if(l>0)D.C(0,0,150+l*26,'rgba(255,255,255,'+l*.3+')');D.R(-138,-126,276,252,46,HW[i][1]);D.R(-138,-126,276,252,46,'rgba('+(l>.05?'255,255,255,'+l*.55:'20,20,60,.16')+')');ik(HW[i][0],0,Math.sin(t*2+i)*4-l*16,190)},0,1+l*.06)});
    for(let i=0;i<n;i++)D.C(400+(i-(n-1)/2)*40,845,12,fase===1&&i<k?'#ffc533':'rgba(255,255,255,.35)')}}}});
/* ---------- Kandang Data ---------- */
const TR=[['ayam','ayam','#ff5a43'],['bebek','bebek','#ffc533'],['kelinci','kelinci','#7a52f4'],['kucing','kucing','#2b6bff']];
add({id:'data',cam:[40,60,720],pose:s=>s.isi(),
 facts:['Data adalah catatan dari apa yang kita hitung atau ukur.','Diagram batang memudahkan kita membandingkan tanpa menghitung ulang.','Sensus penduduk Indonesia dilakukan setiap sepuluh tahun sekali.'],
 make(L,A){
  const m=L<5?3:4,T=mix(TR).slice(0,m),mx=L<5?5:7;let c;do c=T.map(()=>rnd(1,mx));while(new Set(c).size<m-(L<5?0:1)||c.filter(x=>x===Math.max(...c)).length>1||c.reduce((a,b)=>a+b)>17||L>=10&&c.reduce((a,b)=>a+b)%m);
  const P=mix(Array.from({length:18},(_,i)=>[115+(i%6)*114+rnd(-16,16),150+Math.floor(i/6)*98+rnd(-12,12)])),H=[];let q=0;c.forEach((n,i)=>{for(let k=0;k<n;k++)H.push({i,x:P[q][0],y:P[q][1],s:Math.random()*6,z:P[q++][1]})});H.sort((a,b)=>a.z-b.z);
  const b=T.map(()=>0),v=T.map(()=>0),Z=44,by=830,X=i=>400+(i-(m-1)/2)*(620/m),J=c.reduce((a,x)=>a+x,0),im=c.indexOf(Math.max(...c)),il=c.indexOf(Math.min(...c));let fase=0,jw,sm;
  const soal=()=>{const k=L<5?0:L<8?1:L<10?2:3;fase=1;if(k===0){sm='Hewan apa yang paling banyak?';jw=T[im][1];return mix(T.map(t=>t[1]))}if(k===1){sm='Berapa selisih '+T[im][1]+' dan '+T[il][1]+'?';jw=c[im]-c[il]}if(k===2){sm='Berapa jumlah semua hewan?';jw=J}if(k===3){sm='Berapa rata-rata tiap jenis hewan?';jw=J/m}const o=new Set([jw]);while(o.size<4)o.add(Math.max(1,jw+rnd(-3,3)));return mix([...o])};
  return {c,X,Z,by,isi(){c.forEach((x,i)=>{b[i]=v[i]=x})},get jw(){return String(jw)},say:'Hitung tiap hewan, lalu tarik batangnya setinggi jumlahnya.',btns:[{a:'ok',t:'Diagram selesai',c:'go'}],
   down(p){this.geser(p)},move(p){this.geser(p)},geser(p){if(fase||p.y<470)return;const i=T.findIndex((_,i)=>Math.abs(p.x-X(i))<310/m);if(i<0)return;const n=clamp(Math.round((by-p.y)/Z),0,8);if(n!==b[i]){b[i]=n;tone(300+n*45,.07,'triangle',.14)}},
   ui(a){if(!fase){const i=b.findIndex((x,i)=>x!==c[i]);if(i>=0)return A.miss('Hitung lagi <b>'+T[i][1]+'</b>nya.');sfx.snap();const o=soal();A.say('Diagrammu benar. <b>'+sm+'</b>');A.btns(o.map(x=>({a:x,t:x,c:'alt'})))}else if(a===String(jw))A.win(L<5?T[im][1][0].toUpperCase()+T[im][1].slice(1)+' paling banyak, ada '+c[im]+'.':L<8?c[im]+' − '+c[il]+' = <b>'+jw+'</b>.':L<10?c.join(' + ')+' = <b>'+jw+'</b>.':'Jumlahnya '+J+', dibagi '+m+' jenis = <b>'+jw+'</b>.');else A.miss('Baca lagi batang diagramnya.')},
   step(){for(let i=0;i<m;i++)v[i]=lerp(v[i],b[i],.3)},
   draw(t){D.bg('#c4ecff','#e8f8d8');D.R(-400,96,1700,340,0,'#9ad67f');for(let i=-3;i<14;i++){D.R(i*70+12,60,16,64,6,'#fff')}D.R(-400,78,1700,12,4,'#fff');for(const h of H)ik(T[h.i][0],h.x,h.y+Math.abs(Math.sin(t*2+h.s))*-6,92);
    D.R(56,462,688,440,34,'#fff');for(let i=0;i<=8;i++){D.L(110,by-i*Z,720,by-i*Z,i?'#e4eaf7':'#1d2145',i?3:5);D.T(i,86,by-i*Z,22,'#6a7298')}
    T.forEach((x,i)=>{const w=Math.min(110,430/m);if(v[i]>.05)D.R(X(i)-w/2,by-v[i]*Z,w,v[i]*Z,[12,12,0,0],x[2]);if(!fase){D.C(X(i),by-v[i]*Z,17,'#fff',x[2],7)}ik(x[0],X(i),by+36,62)})}}}});
/* ---------- Teater Bayangan ---------- */
add({id:'bayang',cam:[50,170,700],pose:s=>s.item0(),
 facts:['Bayangan terjadi karena cahaya merambat lurus dan terhalang benda.','Makin dekat benda ke lampu, makin besar bayangannya.','Wayang kulit adalah teater bayangan dari Indonesia yang diakui UNESCO.'],
 make(L,A){
  const lx=90,sx=640,ly=500,nm=['kelinci','rumah','kupu','ikan','burung'][L%5],lg=L>=5,h0=52,sk=x=>(sx-lx)/(x-lx);
  const tx=rnd(210,470),ty=lg?rnd(-34,34)+ly:ly,ts=sk(tx),tY=ly+(ty-ly)*ts;const O={x:tx>340?220:480,y:ly};let on=null;
  const hrf=()=>[sk(O.x),ly+(O.y-ly)*sk(O.x)];
  const buah=(s,f,st)=>{const P=()=>({kelinci:()=>{D.E(-14*s,-38*s,8*s,24*s,f,st,3,-.15);D.E(12*s,-38*s,8*s,24*s,f,st,3,.15);D.C(0,6*s,30*s,f,st,3)},rumah:()=>D.poly([[-34*s,-8*s],[0,-44*s],[34*s,-8*s],[26*s,-8*s],[26*s,36*s],[-26*s,36*s],[-26*s,-8*s]],f,st,3),kupu:()=>{for(const q of [-1,1]){D.E(q*20*s,-14*s,20*s,22*s,f,st,3,q*.5);D.E(q*16*s,18*s,14*s,16*s,f,st,3,-q*.4)}D.E(0,0,5*s,32*s,f,st,3)},ikan:()=>{D.poly([[22*s,0],[44*s,-22*s],[44*s,22*s]],f,st,3);D.E(-6*s,0,34*s,22*s,f,st,3)},burung:()=>{D.E(0,6*s,30*s,18*s,f,st,3);D.C(-26*s,-10*s,14*s,f,st,3);D.poly([[-38*s,-12*s],[-52*s,-6*s],[-38*s,-3*s]],f,st,3);D.poly([[0,0],[26*s,-36*s],[24*s,4*s]],f,st,3)}})[nm]();P()};
  return {sol:[tx,ty],item0(){O.x=tx+30;O.y=ty},say:'Geser '+nm+' sampai bayangannya pas dengan garis putus-putus.'+(L<2?' Dekat lampu jadi besar, dekat layar jadi kecil.':''),btns:[{a:'ok',t:'Sudah pas',c:'go'}],
   down(p){on=dist(p.x,p.y,O.x,O.y)<100?{x:p.x-O.x,y:p.y-O.y}:null},move(p){if(on){O.x=clamp(p.x-on.x,185,540);O.y=lg?clamp(p.y-on.y,430,570):ly}},up(){on=null},
   ui(){const [s,y]=hrf();if(Math.abs(s-ts)/ts<.075&&Math.abs(y-tY)<20)A.win(s>2.4?'Bendanya dekat lampu, jadi bayangannya besar.':'Bendanya dekat layar, jadi bayangannya mendekati ukuran asli.');else A.miss(Math.abs(s-ts)/ts>=.075?'Bayangannya masih terlalu <b>'+(s>ts?'besar</b>. Jauhkan dari lampu.':'kecil</b>. Dekatkan ke lampu.'):'Ukurannya pas, tapi letaknya belum. Naikkan atau turunkan.')},
   draw(t){D.bg('#2a2352','#4a3568');D.floor(760,'#3a2a4a');const [s,y]=hrf(),r=46*s;D.poly([[lx,ly],[sx+30,y-r],[sx+30,y+r]],'rgba(255,230,140,.10)');D.poly([[lx,ly],[sx,ly-330],[sx,ly+330]],'rgba(255,230,140,.16)');
    D.R(sx-10,140,200,650,18,'#fff2c9');D.R(sx-24,120,18,690,9,'#8a5a2c');D.clip(g=>g.rect(sx-10,140,200,650),()=>{D.at(sx+90,y,()=>buah(s,'rgba(40,30,70,.72)'),0,.62,1);D.g.setLineDash([12,10]);D.at(sx+90,tY,()=>buah(ts,null,'#ff5a43'),0,.62,1);D.g.setLineDash([])});
    D.C(lx,ly,60+Math.sin(t*3)*3,'rgba(255,225,120,.28)');D.C(lx,ly,34,'#ffe27a');D.R(lx-22,ly+28,44,30,8,'#8b93b8');D.L(lx,ly+56,lx,770,'#8b93b8',12);D.R(lx-50,766,100,18,9,'#8b93b8');
    D.L(O.x,O.y+20,O.x,770,'#c98f52',7);D.at(O.x,O.y,()=>buah(1.050,'#ff8fb1','#fff'));if(!on)D.C(O.x,O.y,62+Math.sin(t*4)*4,null,'rgba(255,255,255,.35)',4)}}}});
/* ---------- Tumbuhkan Tanaman ---------- */
const TN=[['Bunga matahari',.4,.72,'#ffc533'],['Tomat',.42,.68,'#ff5a43'],['Kaktus',.1,.3,'#4aa84f'],['Padi',.72,.95,'#e8c33a'],['Cabai',.38,.6,'#e8354a']];
add({id:'tumbuh',cam:[70,180,660],pose:s=>s.pose(),
 facts:['Tumbuhan membuat makanannya sendiri dari air, karbon dioksida, dan cahaya matahari.','Akar kaktus menyebar dangkal supaya cepat menangkap air hujan yang jarang turun.','Akar yang terlalu lama terendam bisa busuk karena kekurangan udara.'],
 make(L,A){
  const [nm,lo,hi,wr]=TN[L%5],kr=.032+L*.004,aw=[];let air=(lo+hi)/2>.6?.5:lo>.2?.25:.42,tb=0,sr=0,g=2.5,on=false,nas=0,ps=false;
  const S={get lo(){return lo},get hi(){return hi},get air(){return air},get aw(){return aw},pose(){tb=.72;air=(lo+hi)/2},say:'Rawat <b>'+nm.toLowerCase()+'</b>: tahan untuk menyiram, jaga air di <b>zona hijau</b>. Ketuk awan yang menutupi matahari.',
   down(p){const i=aw.findIndex(a=>!a.go&&dist(p.x,p.y,a.x+38,a.y)<96);if(i>=0){aw[i].go=1;sfx.pop();return}on=true},up(){on=false},
   step(dt){if(A.busy)return;air=clamp(air+(on?.24:-kr)*dt,0,1);g-=dt;if(g<=0&&aw.filter(a=>!a.go).length<(L<5?1:2)){aw.push({x:-140,y:rnd(150,220),t:rnd(520,600)});g=rnd(35,60)/10}for(let i=aw.length-1;i>=0;i--){const a=aw[i];a.x+=a.go?620*dt:clamp(a.t-a.x,0,150*dt);if(a.x>1100)aw.splice(i,1)}
    sr=aw.some(a=>!a.go&&a.x>440)?0:1;const pas=air>=lo&&air<=hi;if(pas&&sr)tb=Math.min(1,tb+dt/(7+L*.35));if(air>=.995||air<=.005){nas+=dt;if(nas>1.200){nas=-3;A.miss(air>.5?'Kebanyakan air! Akarnya tidak bisa bernapas.':'Tanahnya kering. Siram sedikit.')}}else nas=Math.max(0,nas-dt);if(tb>=1)A.win('<b>'+nm+'</b> tumbuh sehat dengan air secukupnya dan sinar matahari.')},
   draw(t){const te=sr;D.bg(te?'#8fdcff':'#a9bfd4',te?'#fff5cf':'#dbe4ee');D.C(610,190,64,'#ffd84d');if(te)D.rays(610,190,12,112,'rgba(255,216,77,.4)',t*.25);for(const a of aw)awan(a.x,a.y,1.25,'#f3f7ff');
    D.floor(800,'#8fd27a');const by=690,h=tb*330,lm=air<lo*.6||air>Math.min(1,hi+.2)?1:0,G=lm?'#a9a85a':'#4aa84f';
    if(tb<.06)D.E(400,by-8,14,10,'#8a5a2c');else if(nm==='Kaktus'){const w=30+tb*44;D.R(400-w,by-h*.8-30,w*2,h*.8+40,w,G);if(tb>.4){D.P('M'+(400-w+6)+' '+(by-h*.34)+'h-46q-14 0 -14 -16v-46',null,G,30);D.P('M'+(400+w-6)+' '+(by-h*.44)+'h40q14 0 14 -16v-36',null,G,30)}for(let i=0;i<tb*9;i++)D.L(400+(i%3-1)*w*.5,by-20-i*h*.075,400+(i%3-1)*w*.5+7,by-28-i*h*.075,'#fff',3);if(tb>.85)D.C(400,by-h*.8-34,16,'#ff8fb1')}
    else if(nm==='Padi'){for(let k=-3;k<4;k++){const X=400+k*(10+tb*20),top=by-h*(.8+.05*(k%2));D.P('M'+(400+k*9)+' '+by+'Q'+(400+k*12)+' '+(by-h*.5)+' '+X+' '+top,null,G,7);if(tb>.6)for(let i=0;i<5;i++)D.E(X+k*3+(i%2?7:-7),top+i*13,5,9,wr,0,0,i%2?.5:-.5)}}
    else{const sw=Math.sin(t*1.4)*5*tb;D.P('M400 '+by+'Q'+(396+sw)+' '+(by-h*.5)+' '+(400+sw)+' '+(by-h),null,G,8+tb*7);for(let i=0;i<Math.floor(tb*7);i++){const s=i%2?1:-1,y=by-h*(i+1)/8.5;D.E(400+s*(22+tb*20),y,24+tb*20,11+tb*8,i%3?'#5dba4e':G,0,0,-s*(lm?-.4:.35))}
     if(tb>.7){const k=(tb-.7)/.3;if(nm==='Bunga matahari'){for(let i=0;i<14;i++)D.at(400+sw,by-h,()=>D.E(0,-56*k,13*k,30*k,wr),i*TAU/14);D.C(400+sw,by-h,36*k,'#7a4a1a')}else for(let i=0;i<5;i++){const s=i%2?1:-1,y=by-h*(.32+i*.13);nm==='Tomat'?D.C(400+s*46,y+20,24*k,wr):D.P('M'+(400+s*40)+' '+(y+4)+'q'+(s*20*k)+' '+(24*k)+' '+(s*4)+' '+(56*k),null,wr,15*k+1)}}}
    D.P('M300 690H500L476 822H324Z','#d9744a');D.R(286,672,228,38,14,'#ec8a5e');D.E(400,690,100,14,'#6b4226');D.face(400,752,1.5,lm?'sad':'ok');
    if(on)D.at(230,470,()=>{D.R(-60,-40,110,84,16,'#2b6bff');D.L(46,0,104,-34,'#2b6bff',16);D.C(112,-38,16,'#2b6bff');D.P('M-56 -10Q-100 0 -58 30',null,'#2b6bff',12);for(let i=0;i<7;i++)D.L(118+i*9,-20+((t*700+i*47)%210),116+i*9,-6+((t*700+i*47)%210),'#5fc8ff',5)},.12);
    D.R(92,300,46,420,23,'#fff');D.R(98,306+408*(1-hi),34,408*(hi-lo),6,'#bfeecb');D.R(108,306+408*(1-air),14,408*air,7,'#2b6bff');D.R(84,300+408*(1-air),62,12,6,INK);D.T('Air',115,750,24);
    D.R(690,300,30,420,15,'#fff');D.R(695,305+410*(1-tb),20,410*tb,10,'#12a77a');D.T('Tumbuh',704,750,22)}};return S}});
/* ---------- bahasa: pilihan dipakai bersama ---------- */
const BH={en:['EN','Inggris','en-US'],ko:['한','Korea','ko-KR'],ar:['ع','Arab','ar-SA'],zh:['中','Mandarin','zh-CN'],ja:['日','Jepang','ja-JP']};
const lg=()=>BH[(U.pref.v||{}).gl]?U.pref.v.gl:'en',sbt=(...a)=>[...a,{a:'say',t:'Dengar',c:'alt'},...Object.entries(BH).map(([k,b])=>({a:'l:'+k,t:b[0],l:'Bahasa '+b[1],c:'mini'+(lg()===k?' on':'')}))];
const kal=t=>'<b lang="'+BH[lg()][2]+'" dir="'+(lg()==='ar'?'rtl':'ltr')+'" class="asing">'+t+'</b>';
const gBhs=(a,A,S,btn)=>{if(a==='say'){U.speak(S.teks(),BH[lg()][2],()=>A.say(S.kata()+'<br><small>Suara bahasa ini belum terpasang di perangkatmu.</small>'));return true}if(a.startsWith('l:')){U.pref.v.gl=a.slice(2);U.pref.save();A.say(S.kata());A.btns(sbt(...btn));U.speak(S.teks(),BH[lg()][2]);return true}return false};
/* ---------- Tunjuk Jalan ---------- */
const AR={
 en:{n:k=>'Go straight to the '+['first','second','third'][k-1]+' corner.',nx:'Go straight to the next corner.',l:'Turn left.',r:'Turn right.',L:'It is on your left.',R:'It is on your right.'},
 ko:{n:k=>['첫','두','세'][k-1]+' 번째 모퉁이까지 직진하세요.',nx:'다음 모퉁이까지 직진하세요.',l:'왼쪽으로 도세요.',r:'오른쪽으로 도세요.',L:'왼쪽에 있어요.',R:'오른쪽에 있어요.'},
 ar:{n:k=>'امشِ مستقيمًا حتى التقاطع '+['الأول','الثاني','الثالث'][k-1]+'.',nx:'امشِ مستقيمًا حتى التقاطع التالي.',l:'انعطف يسارًا.',r:'انعطف يمينًا.',L:'المكان على يسارك.',R:'المكان على يمينك.'},
 zh:{n:k=>'直走到第'+['一','二','三'][k-1]+'个路口。',nx:'直走到下一个路口。',l:'向左转。',r:'向右转。',L:'就在你的左边。',R:'就在你的右边。'},
 ja:{n:k=>['一','二','三'][k-1]+'つ目の角までまっすぐ行ってください。',nx:'次の角までまっすぐ行ってください。',l:'左に曲がってください。',r:'右に曲がってください。',L:'左側にあります。',R:'右側にあります。'}};
const GD=[['bank','#2b6bff'],['hotel','#7a52f4'],['kafe','#a8683a'],['klinik','#ff5a43'],['pasar','#12a77a'],['sekolah','#e39b00'],['stasiun','#3f6fb8'],['toko buku','#d43f74'],['museum','#5a6a7a']];
add({id:'arah',cam:[50,120,700],pose:s=>s.pose(),
 facts:['Di Jepang, kebanyakan jalan tidak punya nama. Alamat memakai nomor blok.','Bahasa Arab ditulis dari kanan ke kiri, tetapi angkanya ditulis dari kiri ke kanan.','Dalam bahasa Korea, “dua” untuk menghitung benda berbeda dengan “dua” untuk nomor telepon.'],
 make(L,A){
  const Z=196,x0=106,y0=150,X=i=>x0+i*Z,Y=i=>y0+i*Z,B=mix(GD);let P,tuju,lk;
  for(;;){const i=rnd(0,3),k=rnd(1,3);P=[{k:'n',v:k}];let x=i,y=3-k,dx=0,dy=-1;lk=[[i,3.05],[x,y]];const belok=s=>{P.push({k:s});[dx,dy]=s==='r'?[-dy,dx]:[dy,-dx]};belok(pick(['l','r']));if(L>=8){x+=dx;y+=dy;if(x<0||x>3)continue;lk.push([x,y]);P.push({k:'nx'});belok(pick(['l','r']))}
   const mx=x+dx*.5,my=y+dy*.5;if(mx<0||mx>3||my<0||my>3)continue;const s=pick(['L','R']),[px,py]=s==='R'?[-dy,dx]:[dy,-dx],c=Math.floor(mx+px*.5),r=Math.floor(my+py*.5);if(c<0||c>2||r<0||r>2)continue;P.push({k:s});lk.push([mx,my]);tuju=r*3+c;break}
  const pakai=x=>x.k==='n'?AR[lg()].n(x.v):AR[lg()][x.k],indo=()=>P.map(x=>({n:'lurus sampai belokan ke-'+x.v,nx:'lurus sampai belokan berikutnya',l:'belok kiri',r:'belok kanan',L:'ada di kiri',R:'ada di kanan'})[x.k]).join(', ');
  let jl=0,tahu=false;const S={tuju,at:i=>[X(i%3)+Z/2,Y(Math.floor(i/3))+Z/2],pose(){jl=.6},teks:()=>P.map(pakai).join(' '),kata:()=>kal(S.teks())+(L<3||tahu?'<br><small>'+indo()[0].toUpperCase()+indo().slice(1)+'.</small>':'<br><small>Ketuk gedung yang dimaksud.</small>'),btns:sbt(),
   ui(a){gBhs(a,A,S,[])},
   down(p){if(A.busy||jl)return;const c=Math.floor((p.x-x0)/Z),r=Math.floor((p.y-y0)/Z);if(c<0||r<0||c>2||r>2)return;if(r*3+c===tuju){jl=.001;A.tw(1.300,(_,k)=>{jl=Math.max(.001,k)},()=>A.win('Sampai di <b>'+B[tuju][0]+'</b>. Artinya: '+indo()+'.',{wait:.3}))}else{tahu=true;A.miss();A.say(S.kata())}},
   draw(t){D.bg('#cfe9c4','#bfe0b0');for(let i=0;i<4;i++){D.L(X(i),Y(0),X(i),1000,'#7d869c',50);if(i<3)D.L(X(0),Y(i),X(3),Y(i),'#7d869c',50)}D.g.setLineDash([16,16]);for(let i=0;i<4;i++){D.L(X(i),Y(0),X(i),1000,'#f3f5fb',4);if(i<3)D.L(X(0),Y(i),X(3),Y(i),'#f3f5fb',4)}D.g.setLineDash([]);
    for(let i=0;i<9;i++){const [x,y]=S.at(i),[n,c]=B[i];D.R(x-66,y-66,132,132,18,'#e9f5e2');D.R(x-54,y-50,108,82,10,c);D.poly([[x-62,y-46],[x,y-76],[x+62,y-46]],'#fff');for(let k=0;k<3;k++)D.R(x-42+k*32,y-34,20,22,4,'#fff3c4');D.R(x-13,y,26,32,4,'#fff');D.T(n,x,y+50,n.length>8?20:23)}
    let q=jl*(lk.length-1);if(jl){for(let i=0;i<lk.length-1;i++)if(q>i){const e=Math.min(1,q-i),a=lk[i],b=lk[i+1];D.L(X(a[0]),Y(a[1]),X(lerp(a[0],b[0],e)),Y(lerp(a[1],b[1],e)),'#ff5a43',12)}}const i=Math.min(lk.length-2,Math.floor(q)),e=jl?Math.min(1,q-i):0,a=lk[jl?i:0],b=lk[(jl?i:0)+1],x=X(lerp(a[0],b[0],e)),y=Y(lerp(a[1],b[1],e))-(jl?0:6);
    D.C(x,y,30+Math.sin(t*4)*3,'rgba(255,90,67,.3)');D.C(x,y,19,'#ff5a43','#fff',5);if(!jl)D.P('M'+(x-12)+' '+(y-38)+'L'+x+' '+(y-54)+'L'+(x+12)+' '+(y-38),null,'#ff5a43',7)}};
  Object.defineProperty(S,'say',{get:()=>S.kata()});return S}});
/* ---------- Pesan Makanan ---------- */
const A3=['one','two','three'],K3=['한','두','세'],Z3=['一','两','三'],J3=['一つ','二つ','三つ'];
const MN=[
 ['kopi',['coffee','coffees'],'커피','잔',['فنجان قهوة','فنجانَي قهوة','ثلاثة فناجين قهوة'],'杯咖啡','コーヒー'],
 ['teh',['cup of tea','cups of tea'],'차','잔',['كوب شاي','كوبَي شاي','ثلاثة أكواب شاي'],'杯茶','お茶'],
 ['susu',['glass of milk','glasses of milk'],'우유','잔',['كوب حليب','كوبَي حليب','ثلاثة أكواب حليب'],'杯牛奶','牛乳'],
 ['roti',['loaf of bread','loaves of bread'],'빵','개',['رغيف خبز','رغيفَي خبز','ثلاثة أرغفة خبز'],'个面包','パン'],
 ['nasi',['bowl of rice','bowls of rice'],'밥','그릇',['طبق أرز','طبقَي أرز','ثلاثة أطباق أرز'],'碗米饭','ご飯'],
 ['telur',['egg','eggs'],'달걀','개',['بيضة','بيضتين','ثلاث بيضات'],'个鸡蛋','卵'],
 ['apel',['apple','apples'],'사과','개',['تفاحة','تفاحتين','ثلاث تفاحات'],'个苹果','りんご'],
 ['jeruk',['orange','oranges'],'오렌지','개',['برتقالة','برتقالتين','ثلاث برتقالات'],'个橙子','オレンジ']];
const PS={en:a=>{const s=a.map(([m,n])=>A3[n-1]+' '+m[1][n>1?1:0]);return 'I would like '+(s.length>2?s.slice(0,-1).join(', ')+', and '+s[2]:s.join(' and '))+', please.'},ko:a=>a.map(([m,n])=>m[2]+' '+K3[n-1]+' '+m[3]).join(', ')+' 주세요.',ar:a=>'أريد '+a.map(([m,n])=>m[4][n-1]).join(' و')+' من فضلك.',zh:a=>{const s=a.map(([m,n])=>Z3[n-1]+m[5]);return '我要'+(s.length>2?s[0]+'、'+s[1]+'和'+s[2]:s.join('和'))+'。'},ja:a=>a.map(([m,n])=>m[6]+'を'+J3[n-1]).join('と')+'お願いします。'};
add({id:'pesan',cam:[50,140,700],pose:s=>s.pose(),
 facts:['Bahasa Jepang, Korea, dan Mandarin memakai kata satuan khusus saat menghitung benda.','Bahasa Arab punya bentuk khusus untuk “dua”, selain tunggal dan jamak.','Kata kopi berasal dari bahasa Arab “qahwah”, lewat bahasa Turki dan Belanda.'],
 make(L,A){
  const q=mix([...MN.keys()]).slice(0,L<3?1:L<9?2:3).map(i=>[i,rnd(1,3)]),bk=[],hx=pick(['#5a3a24','#1d2145','#8a4a2a']),bj=pick(['#ff5a43','#7a52f4','#2b6bff']),sl=i=>[127+(i%4)*182,652+Math.floor(i/4)*138];
  const S={q,sl,pose(){q.forEach(([i,n])=>{for(let k=0;k<n;k++)bk.push(i)})},teks:()=>PS[lg()](q.map(([i,n])=>[MN[i],n])),kata:()=>kal(S.teks()),btns:sbt({a:'ok',t:'Sajikan',c:'go'}),
   ui(a){if(gBhs(a,A,S,[{a:'ok',t:'Sajikan',c:'go'}]))return;const s=q.find(([i,n])=>bk.filter(x=>x===i).length!==n);if(!s&&bk.length===q.reduce((a,x)=>a+x[1],0))A.win('Pesanannya: <b>'+q.map(([i,n])=>n+' '+MN[i][0]).join(', ')+'</b>.');else{A.miss();A.say(S.kata()+'<br><small>'+(bk.length?s?'Jumlah '+MN[s[0]][0]+' belum pas. Yang dipesan '+s[1]+'.':'Ada yang tidak dipesan di nampan.':'Nampannya masih kosong.')+'</small>')}},
   down(p){if(A.busy)return;const i=MN.findIndex((_,i)=>{const [x,y]=sl(i);return Math.abs(p.x-x)<86&&Math.abs(p.y-y)<64});if(i>=0){if(bk.length<9){bk.push(i);sfx.pop()}return}if(p.y>430&&p.y<580){const n=bk.length,k=Math.round((p.x-400)/68+(n-1)/2);if(k>=0&&k<n){bk.splice(k,1);sfx.tap()}}},
   draw(t){D.bg('#ffe9c7','#ffd59a');for(let i=0;i<6;i++)D.R(-20+i*150,0,90,150,[0,0,45,45],i%2?'#ff8f7a':'#fff6e4');D.C(170,250,44,'#ffe27a');D.L(170,-200,170,210,'#7a4a1a',5);D.C(640,250,44,'#ffe27a');D.L(640,-200,640,210,'#7a4a1a',5);
    D.at(400,330+Math.sin(t*2)*3,()=>{D.P('M-108 170Q-106 60 0 56Q106 60 108 170Z',bj);D.R(-20,30,40,42,12,'#eab98f');D.C(0,-28,72,'#f3c8a0');D.P('M-76 -26Q-80 -108 0 -108Q80 -108 76 -26Q58 -66 0 -66Q-58 -66 -76 -26Z',hx);D.face(0,-24,1.500,'ok')});
    D.R(-400,470,1700,900,0,'#a8683a');D.R(-400,470,1700,26,0,'#c98f52');D.R(86,440,628,104,46,'#e9edf6','#b9c2d9',6);bk.forEach((i,k)=>ik(MN[i][0],400+(k-(bk.length-1)/2)*68,486,76));if(!bk.length)D.T('Ketuk makanan untuk menaruhnya di nampan',400,492,25,'#7d86a4','center',700);
    MN.forEach((m,i)=>{const [x,y]=sl(i);D.R(x-82,y-60,164,120,24,'#fff6e4');ik(m[0],x,y,112)})}};
  Object.defineProperty(S,'say',{get:()=>S.kata()});return S}});
}
