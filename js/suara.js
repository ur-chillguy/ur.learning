/* Suara Jelajah 3D: dua lapis, musik dan suara alam. Semuanya disusun dari kode (WebAudio), tanpa rekaman. */
window.KK=window.KK||{};
KK.suara=(()=>{
const U=KK.ui,R=Math.random,ac=(a,b)=>a+(b-a)*R(),pk=a=>a[Math.floor(R()*a.length)],hz=n=>440*Math.pow(2,(n-69)/12);
let A=null,B=null,C0=null,jam=0,T=null,c=null,tema='',lok='',arg='',bar=0,tb=0,alas={},acara=[],khas='',tk=0;
/* ---------- papan suara ---------- */
const der=a=>{const n=a.createBuffer(1,a.sampleRate*3,a.sampleRate),d=n.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const w=R()*2-1;l=(l+.02*w)/1.02;d[i]=w*.5+l*1.6}return n};
const rakit=a=>{const b={a},g=(v,to)=>{const x=a.createGain();x.gain.value=v;x.connect(to);return x};const kp=a.createDynamicsCompressor();kp.threshold.value=-16;kp.ratio.value=5;kp.connect(a.destination);b.semua=g(.9,kp);
 b.mus=g(0,b.semua);b.alam=g(0,b.semua);b.noise=der(a);const L=Math.floor(a.sampleRate*2.6),ir=a.createBuffer(2,L,a.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<L;i++)d[i]=(R()*2-1)*Math.pow(1-i/L,2.6)}
 const gema=to=>{const v=a.createConvolver(),x=a.createGain();v.buffer=ir;x.gain.value=.34;v.connect(x);x.connect(to);return v};b.gM=gema(b.mus);b.gA=gema(b.alam);return b};
const kirim=(n,vol,o={})=>{const g=A.createGain();g.gain.value=vol;n.connect(g);let u=g;if(o.pan&&A.createStereoPanner){u=A.createStereoPanner();u.pan.value=Math.max(-1,Math.min(1,o.pan));g.connect(u)}u.connect(o.b||B.alam);if(o.g){const s=A.createGain();s.gain.value=o.g;u.connect(s);s.connect(o.b===B.mus?B.gM:B.gA)}return g};
const sel=(p,t,v,s,h,r)=>{p.setValueAtTime(.0001,t);p.linearRampToValueAtTime(v,t+s);p.setValueAtTime(v,t+s+h);p.exponentialRampToValueAtTime(.0001,t+s+h+r)};
/* ---------- alat musik ---------- */
const BUNYI={marimba:[[1,1,.55],[3.93,.22,.16],[9.6,.06,.07]],kalimba:[[1,1,1.1],[2.01,.16,.5],[5.4,.1,.18]],kotak:[[1,.8,1.9],[3.01,.24,.8],[6.3,.07,.35]],kaca:[[1,.8,1.5],[2.01,.3,1],[3.02,.12,.6],[5.1,.05,.3]],saron:[[1,.9,1.7],[1.004,.5,1.7],[2.74,.3,.7],[5.2,.1,.25]],gong:[[1,1,5],[1.012,.7,5],[1.52,.3,3],[2.1,.2,2]],ep:[[1,1,1.5],[2,.2,.8],[7,.03,.12]],titik:[[1,1,.35],[2,.12,.2]]};
const petik=(al,n,t,v=.2,o={})=>{const f=hz(n);for(const [r,a,d] of BUNYI[al]){if(f*r>9000)continue;const q=A.createOscillator(),g=A.createGain();q.frequency.value=f*r;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(a*v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d*(o.p||1));q.connect(g);kirim(g,1,{b:B.mus,g:o.g??.5,pan:o.pan});q.start(t);q.stop(t+d*(o.p||1)+.05)}};
const hampar=(ns,t,d,v=.05,o={})=>{const f=A.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(o.f||700,t);f.frequency.linearRampToValueAtTime(o.f2||(o.f||700)*1.7,t+d*.5);f.frequency.linearRampToValueAtTime(o.f||700,t+d);const g=A.createGain();sel(g.gain,t,v,Math.min(2.2,d*.35),d*.45,d*.5);f.connect(g);kirim(g,1,{b:B.mus,g:o.g??.8});
 for(const n of ns)for(const [r,a,j] of o.organ?[[1,1,'sine'],[2,.5,'sine'],[3,.18,'sine'],[4,.12,'sine']]:[[1,.7,'triangle'],[1.004,.5,'triangle']]){const q=A.createOscillator(),h=A.createGain();q.type=j;q.frequency.value=hz(n)*r;h.gain.value=a;q.connect(h);h.connect(f);q.start(t);q.stop(t+d*1.35)}};
const suling=(n,t,d,v=.07)=>{const q=A.createOscillator(),g=A.createGain(),l=A.createOscillator(),lg=A.createGain(),f=hz(n);q.type='sine';q.frequency.setValueAtTime(f*.97,t);q.frequency.linearRampToValueAtTime(f,t+.09);l.frequency.value=5.2;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.008,t+d*.6);l.connect(lg);lg.connect(q.frequency);sel(g.gain,t,v,.09,Math.max(.05,d-.25),.3);q.connect(g);kirim(g,1,{b:B.mus,g:.8});const s=A.createBufferSource(),b=A.createBiquadFilter(),h=A.createGain();s.buffer=B.noise;b.type='bandpass';b.frequency.value=f*2;b.Q.value=4;sel(h.gain,t,v*.35,.05,Math.max(.05,d-.25),.2);s.connect(b);b.connect(h);kirim(h,1,{b:B.mus,g:.5});for(const x of [q,l,s]){x.start(t,...(x===s?[R()*2]:[]));x.stop(t+d+.5)}};
const bas=(n,t,d,v=.16)=>{const q=A.createOscillator(),g=A.createGain();q.type='triangle';q.frequency.value=hz(n);sel(g.gain,t,v,.02,d*.5,d*.5);q.connect(g);kirim(g,1,{b:B.mus});q.start(t);q.stop(t+d+.1)};
const dram=(k,t,v)=>{if(k==='k'){const q=A.createOscillator(),g=A.createGain();q.frequency.setValueAtTime(120,t);q.frequency.exponentialRampToValueAtTime(45,t+.12);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.22);q.connect(g);kirim(g,1,{b:B.mus});q.start(t);q.stop(t+.25)}else desis(t,k==='s'?.13:.05,k==='s'?1900:7500,v,{b:B.mus,q:.8})};
const desis=(t,d,f,v,o={})=>{const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=B.noise;s.loop=true;b.type=o.j||'bandpass';b.Q.value=o.q??1;b.frequency.setValueAtTime(f,t);if(o.f2)b.frequency.exponentialRampToValueAtTime(o.f2,t+d);sel(g.gain,t,v,o.s??.005,o.h??0,Math.max(.03,d-(o.s??.005)-(o.h??0)));s.connect(b);b.connect(g);kirim(g,1,o);s.start(t,R()*2);s.stop(t+d+.1)};
/* ---------- lagu: motif tetap per tema, diulang A A B A supaya terasa seperti lagu ---------- */
const acak=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
const motif=(k,sc,n,p)=>{let h=7;for(const x of k)h=h*31+x.charCodeAt(0)|0;const r=acak(h);return [0,1].map(()=>{let d=Math.floor(r()*3)+2;return Array.from({length:n},(_,i)=>{if(i&&r()>p)return null;d+=Math.floor(r()*5)-2;d=Math.max(0,Math.min(sc.length*2-1,d));return sc[d%sc.length]+12*Math.floor(d/sc.length)})})};
const MO={},lagu=(k,sc,n,p,i)=>{const m=MO[k]||(MO[k]=motif(k,sc,n,p));return m[i%4===2?1:0]};
const PEN=[0,2,4,7,9],MIN=[0,3,5,7,10],SLE=[0,2.4,4.8,7.2,9.6],LYD=[0,2,4,6,7,9,11];
/* tiap tema mengembalikan panjang satu birama (detik) */
const LAGU={
 antariksa(i,t){const D=8,P=[[38,57,60,64,69],[34,53,57,62,65],[41,55,60,65,69],[36,52,55,60,67]][i%4];hampar(P.slice(1),t,D,.042,{organ:1,f:500,f2:1500,g:1});bas(P[0],t,D,.11);const m=[1,3,2,4,3,2,4,1,3,2,4,3,2,1,3,2];if(i%8>1)m.forEach((x,k)=>petik('titik',P[x]+12,t+k*D/16,.030+.022*Math.sin(k/16*Math.PI),{g:1.1,p:1.6,pan:Math.sin(k)*.5}));if(i%8>3)petik('kaca',P[4]+(i%2?12:7),t+D*.5,.05,{g:1.2,p:2});return D},
 langit(i,t){const D=7,P=[[43,59,62,66],[40,55,59,64],[36,55,60,64],[38,54,57,62]][i%4];hampar(P,t,D,.045,{f:900,f2:2200});lagu('langit',PEN,8,.5,i).forEach((n,k)=>n!=null&&petik('kaca',67+n,t+k*D/8,.06,{g:.9}));return D},
 laut(i,t){const b=60/104,D=b*4,r=[48,45,41,43][Math.floor(i/2)%4],p=[0,7,12,16,12,7,12,7];p.forEach((n,k)=>petik('marimba',r+(n===16&&r===45?15:n),t+k*b/2,k%4?.075:.12,{g:.25,pan:-.25}));lagu('laut',PEN,8,.62,i).forEach((n,k)=>n!=null&&i%8<6&&petik('marimba',72+n,t+k*b/2,.13,{g:.35,pan:.25}));bas(r-12,t,b*1.6,.12);return D},
 bawahlaut(i,t){const b=60/80,D=b*4,r=[41,48,43,45][i%4];hampar([r+12,r+19,r+24],t,D,.045,{f:420,f2:900,g:1});[0,7,12,19].forEach((n,k)=>petik('marimba',r+12+n,t+k*b,.08,{g:1.1,p:1.8}));lagu('bawah',PEN,8,.42,i).forEach((n,k)=>n!=null&&petik('kaca',65+n,t+k*b/2,.055,{g:1.2,pan:ac(-.4,.4)}));return D},
 dalam(i,t){const D=9,r=[33,29,36,31][i%4];hampar([r,r+7,r+15],t,D,.07,{f:220,f2:480,g:1.3});if(i%2)petik('kaca',57+pk(MIN),t+ac(1,5),.06,{g:1.6,p:3});return D},
 hutan(i,t){const b=60/88,D=b*4,r=[45,41,48,43][i%4];[0,7,12,7,16,7,12,7].forEach((n,k)=>petik('kalimba',r+12+(n===16&&r===45?15:n),t+k*b/2,k%2?.05:.085,{g:.5,pan:-.2}));bas(r-12,t,b*2,.09);if(i%4>1){const m=lagu('hutan',PEN,4,.8,Math.floor(i/4));m.forEach((n,k)=>n!=null&&suling(72+n,t+k*b,b*.95,.045))}return D},
 kebun(i,t){const b=60/100,D=b*4,r=[43,48,40,38][i%4];[0,12,7,12,16,12,7,12].forEach((n,k)=>petik('kalimba',r+12+(n===16&&r===40?15:n),t+k*b/2,.065,{g:.4}));bas(r,t,b,.09);bas(r,t+b*2,b,.07);const m=lagu('kebun',PEN,8,.55,i);if(i%8<6)m.forEach((n,k)=>n!=null&&suling(67+n,t+k*b/2,b*.6,.04));return D},
 kota(i,t){const b=60/78,D=b*4,P=[[41,57,60,64,67],[40,55,59,62,67],[38,53,57,60,64],[43,53,57,59,64]][i%4],s=b*.09;for(const n of P.slice(1)){petik('ep',n,t,.06,{g:.3});petik('ep',n,t+b*2.5,.04,{g:.3})}bas(P[0]-5+5,t,b*1.3,.15);bas(P[0],t+b*2.5,b,.11);dram('k',t,.26);dram('k',t+b*2.5,.2);dram('s',t+b,.05);dram('s',t+b*3,.05);for(let k=0;k<8;k++)dram('h',t+k*b/2+(k%2?s:0),k%2?.014:.022);if(i%8>3)lagu('kota',PEN,8,.45,i).forEach((n,k)=>n!=null&&petik('ep',65+n,t+k*b/2+(k%2?s:0),.075,{g:.5}));return D},
 tubuh(i,t){const D=6,P=[[45,57,64,71],[41,57,60,67],[36,55,64,67],[43,55,62,69]][i%4];hampar(P,t,D,.042,{f:600,f2:1300});for(let k=0;k<6;k++)petik('titik',P[1+k%3]+12,t+k*D/6,.045,{g:.8});if(i%4===3)petik('kaca',P[3]+12,t+D/2,.05,{g:1});return D},
 mikro(i,t){const b=60/92,D=b*4,r=[48,50,45,43][i%4];hampar([r,r+7,r+14],t,D,.032,{f:800,f2:2400});lagu('mikro',LYD,8,.7,i).forEach((n,k)=>n!=null&&petik('kaca',72+n,t+k*b/2,.055,{g:.9,pan:ac(-.6,.6)}));petik('titik',r+24,t+b*3.5,.05,{g:1});return D},
 dunia(i,t){const b=60/96,D=b*4,r=[48,43,45,41][i%4];[0,4,7,12,7,4].forEach((n,k)=>petik('kalimba',r+12+(n===4&&r===45?3:n),t+k*b*2/3,.07,{g:.4}));bas(r-12,t,b*1.5,.1);lagu('dunia',PEN,8,.55,i).forEach((n,k)=>n!=null&&petik('marimba',67+n,t+k*b/2,.085,{g:.45}));return D},
 budaya(i,t){const b=60/72,D=b*4;if(i%4===0)petik('gong',38,t,.2,{g:.6});if(i%4===2)petik('gong',45,t,.1,{g:.6});const m=lagu('budaya',SLE,8,.78,i);m.forEach((n,k)=>{if(n==null)return;petik('saron',62+n,t+k*b/2,.075,{g:.5,pan:-.2});if(k%2===0){petik('saron',74+n,t+k*b/2,.03,{g:.5,pan:.3,p:.5});petik('saron',74+n,t+k*b/2+b/4,.024,{g:.5,pan:.3,p:.5})}});if(i%8>5)suling(74+SLE[i%5],t+b,b*2.4,.035);return D},
 tenang(i,t){const D=8;hampar([[48,60,67,72],[45,60,64,69],[41,57,65,72],[43,59,62,67]][i%4],t,D,.05,{f:650,f2:1400,g:1});if(i%2)petik('kaca',72+pk([0,4,7]),t+D*.4,.04,{g:1.2,p:2});return D},
 musim(i,t){const b=60/84,D=b*3,r=[48,45,41,43][Math.floor(i/2)%4];[0,7,16].forEach((n,k)=>petik('kotak',r+12+(n===16&&r===45?15:n),t+k*b,.05,{g:.6,pan:-.2}));lagu('musim',PEN,6,.68,i).forEach((n,k)=>n!=null&&petik('kotak',72+n,t+k*b/2,.075,{g:.7,pan:.2}));return D}};
/* ---------- suara sekitar yang terus-menerus ---------- */
const AL={angin:['lowpass',420,.5,.11,.4],daun:['bandpass',3400,.6,.19,.75],ombak:['lowpass',900,.4,.115,.85],hujan:['highpass',2600,.3,.4,.12],bawah:['lowpass',210,.7,.08,.3],hampa:['lowpass',95,1,.05,.4],lalin:['lowpass',240,.5,.09,.35],salju:['bandpass',620,1.6,.13,.7],sungai:['bandpass',1300,.5,.5,.2],desir:['bandpass',900,.9,.21,.5]},
 KERAS={angin:.5,daun:.17,ombak:.62,hujan:.16,bawah:.6,hampa:.9,lalin:.62,salju:.34,sungai:.13,desir:.2};
const pasangAlas=k=>{if(alas[k])return alas[k];const [j,f,q,l,m]=AL[k],s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain(),o=A.createOscillator(),od=A.createGain(),h=A.createGain();s.buffer=B.noise;s.loop=true;b.type=j;b.frequency.value=f;b.Q.value=q;g.gain.value=0;h.gain.value=1-m/2;o.frequency.value=l;od.gain.value=m/2;o.connect(od);od.connect(h.gain);if(k==='ombak'||k==='angin'){const x=A.createGain();x.gain.value=f*.45;o.connect(x);x.connect(b.frequency)}s.connect(b);b.connect(h);h.connect(g);g.connect(B.alam);s.start(0,R()*2);o.start();return alas[k]={g,v:0,off(){s.stop();o.stop();g.disconnect()}}};
const atur=(k,v)=>{if(!v&&!alas[k])return;const x=pasangAlas(k),w=v*KERAS[k];if(Math.abs(x.v-w)<.004)return;x.v=w;x.g.gain.setTargetAtTime(w,A.currentTime,1.1)};
/* ---------- suara makhluk dan benda ---------- */
const vok=(t,P,d,v,o={})=>{const q=A.createOscillator(),g=A.createGain();q.type=o.j||'sawtooth';P.forEach((f,i)=>i?q.frequency.linearRampToValueAtTime(f,t+d*i/(P.length-1)):q.frequency.setValueAtTime(f,t));if(o.vb){const l=A.createOscillator(),lg=A.createGain();l.frequency.value=o.vb[0];lg.gain.value=o.vb[1];l.connect(lg);lg.connect(q.frequency);l.start(t);l.stop(t+d+.2)}
 let u=q;if(o.am){const h=A.createGain(),l=A.createOscillator(),lg=A.createGain();h.gain.value=.55;l.frequency.value=o.am;lg.gain.value=.45;l.connect(lg);lg.connect(h.gain);q.connect(h);u=h;l.start(t);l.stop(t+d+.2)}
 sel(g.gain,t,v,o.s??d*.15,d*(o.h??.4),d*(1-(o.h??.4))*.8);if(o.fm)for(const [f,k,w] of o.fm){const b=A.createBiquadFilter(),h=A.createGain();b.type='bandpass';b.frequency.value=f;b.Q.value=k;h.gain.value=w||1;u.connect(b);b.connect(h);h.connect(g)}else u.connect(g);kirim(g,1,{g:.3,...o});q.start(t);q.stop(t+d+.3);if(o.nf)desis(t,d,o.nf,v*(o.nv||.5),{...o,j:undefined,s:d*.2,h:d*.3,q:1.2})};
const p=()=>ac(-.8,.8);
const S={
 burung(t,o){const f=ac(2300,3900),n=2+Math.floor(R()*4),z={pan:p(),g:.7,...o};for(let i=0;i<n;i++)vok(t+i*ac(.13,.2),pk([[f,f*1.3,f*.9],[f*1.2,f],[f,f*1.15,f,f*1.2]]),ac(.07,.14),.05,{j:'sine',...z})},
 rangkong(t,o){for(let i=0;i<4;i++)vok(t+i*.42,[320,430,300],.26,.16,{fm:[[700,3],[1500,4]],pan:p(),g:.8,...o})},
 merak(t,o){for(let i=0;i<2;i++)vok(t+i*.8,[700,1250,820],.6,.13,{fm:[[1100,3],[2300,4]],pan:p(),g:.8,...o})},
 gereja(t,o){const z={pan:p(),...o};for(let i=0;i<5;i++)vok(t+i*.16+R()*.05,[3600,4400,3300],.07,.04,{j:'sine',...z})},
 merpati(t,o){for(let i=0;i<3;i++)vok(t+i*.5,[330,400,340],.36,.1,{j:'sine',vb:[22,14],pan:p(),...o})},
 elang(t,o){vok(t,[2900,3300,2000],1.1,.06,{j:'triangle',vb:[17,60],g:1.2,pan:p(),...o})},
 camar(t,o){const z={pan:p(),g:.8,...o},n=3+Math.floor(R()*3),f=ac(.9,1.1);for(let i=0;i<n;i++)vok(t+i*.36,[850*f,1450*f,1050*f],.28,.13,{fm:[[1500,2.5],[2900,4,.7]],...z})},
 auman(t,o){vok(t,[62,96,84,48],2.1,.8,{fm:[[260,1.6,1.1],[620,2,.9],[1150,3,.4]],am:27,s:.3,h:.35,nf:480,nv:.5,g:.9,...o})},
 gajah(t,o){vok(t,[330,560,610,430],1.3,.2,{fm:[[850,2],[1900,3]],am:31,nf:1500,nv:.35,g:.8,...o})},
 monyet(t,o){const z={pan:p(),g:.8,...o};for(let i=0;i<6;i++)vok(t+i*.24,[330+i*45,480+i*60],.17,.1,{j:'triangle',fm:[[650,2],[1300,3]],...z})},
 orangutan(t,o){for(let i=0;i<4;i++)vok(t+i*.6,[110,165,120],.5,.42,{fm:[[320,2],[760,3]],g:.9,...o})},
 ayam(t,o){[[0,.16,[520,640]],[.2,.16,[620,760]],[.42,.24,[700,880,820]],[.72,.75,[860,940,600]]].forEach(([a,d,q])=>vok(t+a,q,d,.16,{fm:[[1100,2],[2300,3]],g:.4,...o}))},
 bebek(t,o){for(let i=0;i<4;i++)vok(t+i*.24,[290,240],.15,.24,{fm:[[1100,4],[2200,5]],am:70,...o})},
 sapi(t,o){vok(t,[120,175,160,105],1.5,.42,{fm:[[330,2],[820,3,.6]],g:.4,...o})},
 kambing(t,o){vok(t,[390,440,380],.9,.24,{fm:[[750,2],[1700,3]],am:10,...o})},
 kucing(t,o){vok(t,[430,760,690,390],.75,.18,{fm:[[950,2.5],[1900,3]],...o})},
 anjing(t,o){for(let i=0;i<2;i++)vok(t+i*.36,[420,260,170],.18,.42,{fm:[[600,2],[1300,2.5]],nf:900,nv:.4,s:.01,h:.2,...o})},
 kuda(t,o){vok(t,[1000,1200,820,480],1.4,.16,{fm:[[1100,2],[2300,3]],am:13,...o})},
 rusa(t,o){vok(t,[620,880,560],.5,.15,{fm:[[1000,2],[2100,3]],g:.6,...o})},
 babi(t,o){for(let i=0;i<3;i++)vok(t+i*.3,[105,140,90],.2,.5,{fm:[[420,2],[1100,3]],am:44,nf:700,...o})},
 badak(t,o){desis(t,.9,420,.5,{s:.15,f2:200,...o});vok(t+.9,[90,70],.6,.4,{fm:[[260,2],[600,3]],am:30,...o})},
 beruang(t,o){vok(t,[78,105,66],1.3,.6,{fm:[[300,2],[720,2]],am:24,nf:420,...o})},
 desisan(t,o){desis(t,1.3,5200,.07,{s:.3,h:.3,q:.8,...o})},
 katak(t,o){const z={pan:p(),g:.6,...o},f=ac(170,260);for(let i=0;i<3;i++)vok(t+i*.38,[f,f*1.4],.2,.17,{j:'square',fm:[[700,3],[1500,4]],am:38,...z})},
 jangkrik(t,o){const z={pan:p(),...o},f=ac(4100,4800);for(let k=0;k<3;k++)for(let i=0;i<3;i++)vok(t+k*.42+i*.055,[f,f],.035,.026,{j:'sine',g:.2,...z})},
 tonggeret(t,o){vok(t,[4300,4700,4400],3.2,.016,{j:'sawtooth',am:62,fm:[[4600,5]],s:.9,pan:p(),...o})},
 hantu(t,o){vok(t,[390,360],.32,.12,{j:'sine',g:1,...o});vok(t+.5,[380,330],.6,.12,{j:'sine',g:1,vb:[7,8],...o})},
 lebah(t,o){vok(t,[215,235,205,228],1.9,.12,{fm:[[430,2],[900,3]],vb:[9,9],s:.4,...o})},
 nyamuk(t,o){vok(t,[560,640,590,660],1.8,.05,{fm:[[1200,3],[1900,4]],vb:[7,14],s:.4,pan:p(),...o})},
 kepak(t,o){for(let i=0;i<6;i++)desis(t+i*.11,.08,900,.1,{...o})},
 paus(t,o){const q=pk([[130,260,190,320],[300,180,210,120],[160,170,380,240]]);vok(t,q,3.6,.22,{j:'sine',g:1.8,vb:[4,5],pan:p()*.5,...o});vok(t,q.map(x=>x*2),3.6,.05,{j:'sine',g:1.8,...o})},
 orca(t,o){vok(t,[700,1500,1150],.7,.09,{j:'triangle',g:1.4,...o});vok(t+.9,[1000,1900],.45,.08,{j:'triangle',g:1.4,...o})},
 lumba(t,o){for(let i=0;i<12;i++)desis(t+i*.05,.014,3800,.13,{q:3,...o});vok(t+.72,[2300,4200,2900],.42,.05,{j:'sine',g:1,...o});vok(t+1.25,[3100,4600],.24,.045,{j:'sine',g:1,...o})},
 klik(t,o){for(let i=0;i<7;i++)desis(t+i*.17,.02,1700,.3,{q:4,g:1.3,...o})},
 gelembung(t,o){const z={pan:p(),g:.5,...o},n=4+Math.floor(R()*6);for(let i=0;i<n;i++){const f=ac(280,760);vok(t+i*ac(.05,.13),[f,f*1.9],.09,.085,{j:'sine',s:.008,...z})}},
 cipratan(t,o){desis(t,.7,1500,.26,{f2:480,s:.02,g:.5,...o});S.gelembung(t+.25,o)},
 sonar(t,o){vok(t,[1080,1050],1.3,.075,{j:'sine',s:.01,h:.02,g:2,...o})},
 kapal(t,o){vok(t,[98,98],2.2,.42,{fm:[[210,1.5],[420,2,.6]],g:.9,s:.2,...o})},
 jantung(t,o){vok(t,[72,42],.17,.75,{j:'sine',s:.012,h:.1,...o});vok(t+.27,[84,50],.13,.52,{j:'sine',s:.012,h:.1,...o})},
 napas(t,o){desis(t,1.4,760,.1,{f2:1250,s:.6,h:.2,q:.7,...o});desis(t+1.7,1.7,980,.085,{f2:480,s:.4,h:.3,q:.7,...o})},
 perut(t,o){for(let i=0;i<5;i++)vok(t+i*.2+R()*.08,[ac(90,150),ac(150,230),ac(80,120)],.2,.22,{j:'triangle',fm:[[240,2],[520,3]],...o})},
 mobil(t,o){const a=R()<.5?-.9:.9;desis(t,3,420,.3,{f2:260,s:1.2,h:.4,q:.6,pan:a,...o});desis(t+1.2,2.6,520,.2,{f2:200,s:.8,h:.2,q:.6,pan:-a,...o})},
 motor(t,o){vok(t,[88,130,118,170],1.9,.24,{fm:[[260,1.5],[800,2,.6]],am:29,pan:p(),...o})},
 klakson(t,o){for(const a of [0,.24]){vok(t+a,[392,392],.13,.07,{fm:[[700,1.2]],s:.01,pan:p()*.6,g:.5,...o});vok(t+a,[494,494],.13,.06,{fm:[[900,1.2]],s:.01,g:.5,...o})}},
 bel(t,o){for(let i=0;i<2;i++)for(const [r,v] of [[1,.09],[2.7,.05]])vok(t+i*.22,[2050*r,2050*r],.5,v,{j:'sine',s:.004,h:.02,...o})},
 kereta(t,o){for(let i=0;i<8;i++){const a=t+Math.floor(i/2)*.46+(i%2)*.13;desis(a,.09,320,.34,{q:.8,...o});desis(a,.05,2300,.04,{...o})}desis(t,2.3,240,.24,{s:.5,h:.9,q:.6,...o})},
 peluit(t,o){for(const f of [620,780,930])vok(t,[f*.96,f,f],1,.045,{j:'triangle',nf:0,g:1,...o})},
 heli(t,o){for(let i=0;i<20;i++)desis(t+i*.095,.07,210,.42*Math.sin((i+1)/21*Math.PI),{q:.8,...o})},
 pesawat(t,o){desis(t,4.6,340,.4,{f2:900,s:1.9,h:.5,q:.5,g:.5,...o})},
 sirene(t,o){vok(t,[620,880,620,880,620],2.6,.055,{j:'triangle',g:.6,...o})},
 tukang(t,o){for(let i=0;i<4;i++){vok(t+i*.36,[1250,900],.06,.12,{j:'square',fm:[[1500,3],[2700,4]],s:.003,...o});desis(t+i*.36,.04,2600,.12,o)}},
 pabrik(t,o){for(let i=0;i<5;i++){desis(t+i*.42,.2,500,.22,{s:.04,q:.8,...o});vok(t+i*.42+.21,[150,95],.1,.24,{j:'triangle',s:.005,...o})}},
 bel2(t,o){[76,72,74,67].forEach((n,i)=>vok(t+i*.36,[hz(n),hz(n)],.8,.075,{j:'sine',s:.006,h:.05,g:.8,...o}))},
 ramai(t,o){for(let i=0;i<9;i++){const f=ac(120,240);vok(t+R()*1.9,[f,f*ac(.85,1.25),f],ac(.16,.4),.07,{fm:[[ac(420,760),3],[ac(1100,1900),4]],pan:p(),g:.6,...o})}},
 kincir(t,o){for(let i=0;i<4;i++)desis(t+i*.62,.55,330,.3,{s:.25,q:.6,...o})},
 listrik(t,o){vok(t,[100,100],1.5,.1,{fm:[[300,2],[620,3]],s:.3,...o});desis(t+.4,.06,4200,.1,o)},
 guntur(t,o){desis(t,.5,900,.35,{f2:200,g:1.2,...o});desis(t+.15,4,150,1.1,{j:'lowpass',f2:60,s:.2,h:.5,g:1,...o})},
 tetes(t,o){const f=ac(900,1500),z={pan:p(),g:1.2,...o};vok(t,[f,f*.55,f*.95],.09,.12,{j:'sine',s:.004,...z})},
 kres(t,o){for(let i=0;i<7;i++)desis(t+i*.05+R()*.03,.045,ac(2400,4600),.07,{pan:p(),...o})},
 tumbuh(t,o){[60,64,67,72].forEach((n,i)=>vok(t+i*.1,[hz(n)*.98,hz(n)],.3,.05,{j:'sine',g:.7,...o}))},
 api(t,o){for(let i=0;i<14;i++)desis(t+R()*2,.03,ac(900,3200),.12,o);desis(t,2.3,260,.3,{s:.4,h:.8,q:.5,...o})},
 radio(t,o){for(let i=0;i<4;i++)vok(t+i*.13,[pk([880,1175,1320,1760])].flatMap(f=>[f,f]),.07,.03,{j:'sine',g:.9,s:.005,pan:p(),...o})},
 dengung(t,o){vok(t,[52,58,50],4.5,.42,{j:'triangle',g:1.2,vb:[.6,2],s:1.4,...o})},
 badai(t,o){desis(t,4,260,.55,{f2:620,s:1.5,h:.5,q:1.4,g:.8,...o})},
 lonjak(t,o){vok(t,[180,900],.5,.05,{j:'sine',g:1.2,...o})},
 gongs(t,o){for(const [r,v] of [[1,.22],[1.52,.09],[2.03,.07]])vok(t,[110*r,109*r],3.4,v,{j:'sine',s:.012,h:.02,g:.8,...o})},
 angklung(t,o){[67,72,76].forEach((n,k)=>{for(let i=0;i<7;i++)vok(t+k*.5+i*.062,[hz(n),hz(n)],.07,.055,{j:'triangle',s:.004,h:.1,g:.4,...o})})},
 bola(t,o){for(let i=0;i<3;i++)vok(t+i*.15,[ac(300,420),ac(480,700)],.12,.09,{j:'sine',...o})},
 kaca(t,o){[79,86,91].forEach((n,i)=>vok(t+i*.07,[hz(n),hz(n)],.7,.045,{j:'sine',s:.004,h:.03,g:1,...o}))}};
/* ---------- tema musik, suara sekitar, dan kejadian acak per tempat: [nama, jeda minimum, jeda maksimum, keras] ---------- */
const TM={surya:'antariksa',planet:'antariksa',atmosfer:'langit',laut:'laut',bawahlaut:'bawahlaut',lautdalam:'dalam',hutan:'hutan',ekosistem:'hutan',kebun:'kebun',kota:'kota',tubuh:'tubuh',manusia:'dunia',pakaian:'dunia',negara:'dunia',budaya:'budaya',agama:'tenang',musim:'musim',mikro:'mikro',tetes:'mikro',sel:'mikro',seltumbuhan:'mikro',darah:'tubuh',kuman:'mikro',molekul:'mikro',wujudair:'mikro'};
const LK={
 surya:()=>({a:{hampa:1},e:[['radio',7,16,.7],['dengung',11,20,.8]]}),
 planet:()=>arg==='bumi'?{a:{hampa:.5,angin:.35},e:[['radio',8,18,.7]]}:/venus|jupiter|saturnus|uranus|neptunus/.test(arg)?{a:{hampa:.9,angin:.8},e:[['badai',7,14,.8]]}:arg==='mars'?{a:{hampa:.5,angin:.7},e:[['radio',8,16,.8],['badai',12,22,.5]]}:{a:{hampa:1},e:[['dengung',9,17,.9],['radio',10,20,.6]]},
 atmosfer:()=>({a:{angin:1},e:[['guntur',13,26,.6],['pesawat',16,30,.6],['burung',9,18,.5]]}),
 laut:()=>dalam()?{a:{bawah:1,ombak:.12},e:[['gelembung',3,7,1],['paus',12,24,.8]]}:{a:{ombak:1,angin:.4},e:[['camar',5,12,.9],['kapal',26,48,.45],['cipratan',11,24,.5]]},
 bawahlaut:()=>({a:{bawah:1},e:[['gelembung',2.5,6,1],['paus',18,34,.6],['lumba',15,28,.5]]}),
 lautdalam:()=>({a:{bawah:1.2},e:[['sonar',8,14,.9],['paus',14,26,.8],['klik',12,24,.6],['gelembung',8,18,.6]]}),
 hutan:()=>{const m=on('Malam'),h=on('Hujan');return {a:{daun:1,hujan:h?1:0,angin:.25},e:m?[['jangkrik',.9,2.2,1],['katak',4,9,h?1:.7],['hantu',9,18,.8],['auman',24,44,.3]]:h?[['katak',4,8,.9],['guntur',12,24,.7],['kres',5,10,.6]]:[['burung',1.6,4.5,1],['tonggeret',7,14,1],['monyet',12,24,.6],['rangkong',15,28,.5],['auman',24,46,.32],['kres',6,14,.6]]}},
 ekosistem:()=>({a:{daun:1,sungai:.7},e:[['burung',2,5,1],['kres',6,13,.7],['katak',9,18,.6],['lebah',12,22,.5],['auman',34,60,.25]]}),
 kebun:()=>({a:{daun:.6,angin:.25},e:[['burung',2.5,6,.9],['lebah',7,14,.8],['ayam',20,38,.4],['kepak',12,24,.4]]}),
 kota:()=>on('Malam')?{a:{lalin:.7,angin:.2},e:[['jangkrik',2,5,.7],['mobil',6,13,.7],['kereta',18,34,.5]]}:{a:{lalin:1},e:[['mobil',4,9,.9],['klakson',9,20,.5],['gereja',5,11,.7],['bel',12,24,.5],['kereta',16,30,.6],['motor',10,20,.4],['ramai',9,18,.6]]},
 tubuh:()=>({a:{bawah:.35},e:[['jantung',.95,.98,.55],['napas',4.2,4.8,.7],['perut',18,34,.4]]}),
 darah:()=>({a:{bawah:.8,sungai:.25},e:[['jantung',.92,.95,.9]]}),
 manusia:()=>({a:{angin:.25},e:[['ramai',4,9,.9],['burung',6,14,.5]]}),
 pakaian:()=>({a:{angin:.25},e:[['ramai',6,13,.7],['burung',7,15,.5]]}),
 negara:()=>({a:{angin:.45,ombak:.2},e:[['pesawat',14,26,.6],['ramai',9,18,.5],['burung',9,18,.5]]}),
 budaya:()=>({a:{daun:.45},e:[['burung',5,11,.6],['ramai',10,20,.4],['angklung',22,40,.5]]}),
 agama:()=>({a:{daun:.45,angin:.2},e:[['burung',4,9,.7],['merpati',9,18,.7]]}),
 musim:()=>{const f=(c&&c.sm)||{};return {a:{hujan:(f.hj||0)*.8,salju:(f.din||0)*1,angin:(f.gug||0)*.8+.15,ombak:.22},e:[...(f.semi>.4?[['burung',1.8,4,1]]:[['burung',7,14,.5]]),...(f.pan>.4?[['tonggeret',5,10,1]]:[]),...(f.gug>.4?[['kres',2.5,6,.9]]:[]),...(f.hj>.6?[['guntur',14,26,.5],['katak',7,15,.6]]:[]),['camar',16,30,.4]]}},
 mikro:()=>({a:{bawah:.4},e:[['gelembung',5,11,.5],['kaca',8,16,.6]]}),
 tetes:()=>({a:{bawah:.8},e:[['gelembung',2.5,6,.8],['tetes',3,8,.8]]}),
 sel:()=>({a:{bawah:.6},e:[['gelembung',4,9,.6],['bola',7,14,.5]]}),
 seltumbuhan:()=>({a:{bawah:.5,daun:.2},e:[['gelembung',4,9,.6],['tumbuh',10,20,.6]]}),
 kuman:()=>({a:{bawah:.6},e:[['bola',3,7,.7],['perut',9,18,.4]]}),
 molekul:()=>({a:{hampa:.35},e:[['kaca',3,7,.7],['lonjak',9,18,.7]]}),
 wujudair:()=>({a:{sungai:.35,desir:.3},e:[['tetes',1.5,4,1],['kaca',7,14,.5]]})};
/* ---------- bunyi khas saat benda diketuk, dicocokkan dari namanya ---------- */
const KH=[[/karang|spons|anemon|kipas laut|lamun|rumput laut|terumbu/i,'gelembung'],[/harimau|macan|singa/i,'auman'],[/gajah/i,'gajah'],[/orang utan/i,'orangutan'],[/bekantan|monyet/i,'monyet'],[/badak/i,'badak'],[/beruang/i,'beruang'],[/babi/i,'babi'],[/rusa(?! sambar.*karang)|kancil|tapir/i,'rusa'],[/rangkong/i,'rangkong'],[/merak/i,'merak'],[/elang/i,'elang'],[/cenderawasih/i,'burung'],[/camar/i,'camar'],[/merpati/i,'merpati'],[/burung/i,'gereja'],[/kupu/i,'kepak'],[/katak/i,'katak'],[/sanca|ular|komodo|bunglon|buaya/i,'desisan'],[/lebah|serbuk/i,'lebah'],[/nyamuk/i,'nyamuk'],[/kunang|jangkrik/i,'jangkrik'],[/semut|cacing|kayu tumbang|lumut|jamur/i,'kres'],[/ayam/i,'ayam'],[/bebek/i,'bebek'],[/sapi|peternakan/i,'sapi'],[/kambing/i,'kambing'],[/kucing/i,'kucing'],[/anjing/i,'anjing'],[/^kuda(?! laut)/i,'kuda'],
 [/orca|pembunuh/i,'orca'],[/lumba/i,'lumba'],[/paus sperma|cumi/i,'klik'],[/^paus|paus bungkuk/i,'paus'],[/kapal selam|sonar/i,'sonar'],[/kapal|feri|tanker|mercusuar/i,'kapal'],[/perahu|jukung|pelampung|ombak|pasang/i,'cipratan'],[/hiu|ikan|pari|penyu|gurita|ubur|kuda laut|bintang laut|bulu babi|kepiting|lobster|teripang|kima|belut|tuna|dugong|dori|idol|menyelam|cerobong/i,'gelembung'],
 [/ambulans|pemadam|rumah sakit/i,'sirene'],[/helikopter/i,'heli'],[/pesawat|roket/i,'pesawat'],[/cepat/i,'peluit'],[/kereta|stasiun(?! luar)/i,'kereta'],[/iss|luar angkasa|satelit|astronot|planetarium/i,'radio'],[/sepeda motor/i,'motor'],[/sepeda|becak/i,'bel'],[/bus|mobil|truk|lalu lintas|zebra/i,'klakson'],[/bangunan|gedung/i,'tukang'],[/pabrik/i,'pabrik'],[/sekolah|pelajar/i,'bel2'],[/turbin/i,'kincir'],[/listrik|surya/i,'listrik'],[/air bersih|sungai|bakau|teratai/i,'cipratan'],[/pasar|warga|toko|balai|taman|museum/i,'ramai'],[/jawa|bali|sunda|gamelan/i,'gongs'],[/budaya|dayak|papua|bugis|minang/i,'angklung'],
 [/kumulonimbus|petir|badai|hujan/i,'guntur'],[/jantung|nadi|arteri|aorta/i,'jantung'],[/paru|hidung|napas|trakea/i,'napas'],[/lambung|usus|pencernaan/i,'perut'],[/matahari$|^matahari|inti|lava|gunung api|magma/i,'api'],[/jupiter|saturnus|neptunus|uranus|venus|mars/i,'badai'],[/merkurius|bulan|pluto|komet|asteroid|galaksi/i,'dengung'],[/es$|salju|dingin/i,'kaca'],[/bunga|mawar|melati|anggrek|pohon|bambu|padi|jagung|pisang|kelapa|durian|nanas|biji|daun|tanaman|kaktus|beringin|meranti|trembesi/i,'tumbuh'],[/air|uap|tetes/i,'tetes'],[/sel|bakteri|virus|amoeba|paramecium|mitokondria|inti/i,'bola']];
const khasnya=t=>{const m=KH.find(([r])=>r.test(t||''));return m?m[1]:''};
/* penyama keras-pelan, dari hasil pengukuran _uji */
const KS={burung:3,jangkrik:3,tonggeret:7,desisan:4,gereja:3.2,nyamuk:3.2,kepak:4,kres:6,radio:2.8,camar:2.3,lumba:2.2,klik:2.6,sonar:2,elang:2.6,napas:2.6,mobil:3,monyet:2.2,kereta:1.7,sirene:1.7,rangkong:2,merak:2,lonjak:2,angklung:2.2,ramai:2,orca:1.4,tetes:1.8,kaca:1.5,klakson:1.5,katak:1.5,cipratan:1.4,auman:.55,jantung:.55,beruang:.6,dengung:.6,babi:.7,kapal:.7,gongs:.8,guntur:.8},KL={musim:1.7,mikro:1.4,tubuh:1.2,dalam:1.15,kota:.85,antariksa:.95};
/* ---------- keadaan ---------- */
const on=t=>!!(c&&c.tools.some((o,i)=>{if(o.t!==t||!o.toggle)return false;const b=document.querySelector('[data-tool="'+i+'"]');return b?b.getAttribute('aria-pressed')==='true':o.on})),dalam=()=>!!(c&&c.cam.position.y<-.2);
const v=()=>U.pref.v,nyala=k=>v()[k]==null?!v().mute:!!v()[k];
const bunyikan=(k,t,o={},w=1)=>{if(!S[k])return;const g=A.createGain();g.gain.value=w*(KS[k]||1);g.connect(B.alam);const s=A.createGain();s.gain.value=.5;g.connect(s);s.connect(B.gA);S[k](t,{...o,b:g});setTimeout(()=>{try{g.disconnect();s.disconnect()}catch(_){}},9000)};
function detak(){
 if(!A||!c)return;const now=A.currentTime;if(A.state!=='running')return;
 const bicara=U.tts&&speechSynthesis.speaking,m=nyala('musik')?(bicara?.22:.62)*(KL[tema]||1):0,a=nyala('alam')?(bicara?.3:.8):0;B.mus.gain.setTargetAtTime(m,now,.5);B.alam.gain.setTargetAtTime(a,now,.4);
 if(m){if(tb<now)tb=now+.12;while(tb<now+1.2)tb+=LAGU[tema](bar++,tb)}
 if(tk++%4===0){const L=(LK[lok]||LK.mikro)(),dk=c.home?Math.max(.55,Math.min(1.25,1.25-.25*c.c.d/Math.max(.001,c.home.d))):1;for(const k in AL)atur(k,a?(L.a[k]||0)*dk:0);
  if(a){const s=new Set(L.e.map(e=>e[0]));acara=acara.filter(e=>s.has(e.k));for(const [k,x,y,w] of L.e){let e=acara.find(e=>e.k===k);if(!e)acara.push(e={k,t:now+(x<1.5?x:ac(.4,1)*x)});e.x=x;e.y=y;e.w=w}}else acara=[]}
 for(const e of acara)if(e.t<now+.6){bunyikan(e.k,Math.max(now+.02,e.t),{},e.w);e.t=(e.x<1.5?Math.max(e.t,now):now)+ac(e.x,e.y)}
}
const bangun=()=>{if(!A)return;if(A.state==='suspended'&&!document.hidden)A.resume().catch(()=>{})};
const hidup=()=>{if(A)return true;const K=window.AudioContext||window.webkitAudioContext;if(!K)return false;try{A=new K();B=rakit(A);for(const e of ['pointerdown','keydown','touchend'])addEventListener(e,bangun,{passive:true});document.addEventListener('visibilitychange',()=>{if(!A)return;document.hidden?A.suspend():c&&bangun()});return true}catch(_){A=null;return false}};
const potong=()=>{for(const k in alas){alas[k].off();delete alas[k]}acara=[]};
return {
 tema:TM,S,LAGU,LK,khasnya,nyala,
 masuk(cc,id,a){if(!nyala('musik')&&!nyala('alam')&&!A){c=cc;lok=id;arg=a;this._u(cc,id,a);return}if(!hidup())return;this._u(cc,id,a);bangun();if(!jam)jam=setInterval(detak,140)},
 _u(cc,id,a){c=cc;arg=a||'';lok=id;let k='';if(id==='dekat'){const d=KK.J.DEF.dekat,u=(typeof d.up==='function'?d.up(a):'hutan').split('/');lok=u[0];k=khasnya(KK.J.SP[a]&&KK.J.SP[a].t);arg=u[1]||''}const n=TM[lok]||'dunia';if(n!==tema){tema=n;bar=0;if(A){tb=A.currentTime+.8;B.mus.gain.setTargetAtTime(0,A.currentTime,.25)}}acara=[];if(k&&A&&nyala('alam'))setTimeout(()=>{if(c===cc&&A&&A.state==='running')bunyikan(k,A.currentTime+.05,{pan:0},1)},900)},
 kena(it){if(!A||!c||!nyala('alam')||A.state!=='running')return;const k=khasnya(it.t);if(k){const w=document.documentElement.clientWidth||1;bunyikan(k,A.currentTime+.05,{pan:it.sx?Math.max(-.7,Math.min(.7,it.sx/w*2-1)):0},1)}},
 ganti(k){const x=!nyala(k);v()[k]=x;U.pref.save();if(x&&c){if(hidup()){tema=tema||TM[lok]||'dunia';bangun();if(!jam)jam=setInterval(detak,140)}}detak();return x},
 hampa:()=>lok==='surya'||lok==='planet',
 keluar(){c=null;clearInterval(jam);jam=0;if(A){const now=A.currentTime;B.mus.gain.setTargetAtTime(0,now,.12);B.alam.gain.setTargetAtTime(0,now,.12);setTimeout(()=>{if(!c&&A){potong();A.suspend()}},700)}tema=''},
 get keadaan(){return {ctx:A&&A.state,tema,lok,arg,musik:nyala('musik'),alam:nyala('alam'),mus:B&&B.mus.gain.value,alamG:B&&B.alam.gain.value,alas:Object.fromEntries(Object.entries(alas).map(([k,x])=>[k,+x.v.toFixed(2)])),acara:acara.map(e=>e.k)}},
 /* pemeriksaan tanpa pengeras suara: putar satu bunyi atau satu tema ke berkas maya, lalu ukur */
 async _uji(j,k,d=4){const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new O(1,22050*d,22050),sA=A,sB=B,sa=alas;A=o;B=rakit(o);B.mus.gain.value=.62;B.alam.gain.value=.8;alas={};try{if(j==='S'){const g=o.createGain();g.gain.value=KS[k]||1;g.connect(B.alam);S[k](.05,{b:g})}if(j==='L'){let t=.05,i=0;while(t<d)t+=LAGU[k](i++,t)}if(j==='A'){const x=pasangAlas(k);x.g.gain.value=KERAS[k]}}finally{A=sA;B=sB;alas=sa}const b=await o.startRendering(),q=b.getChannelData(0);let m=0,s=0;for(const x of q){m=Math.max(m,Math.abs(x));s+=x*x}return {k,p:+m.toFixed(3),r:+Math.sqrt(s/q.length).toFixed(4)}},
 daftar:{S:Object.keys(S),L:Object.keys(LAGU),A:Object.keys(AL)}
};
})();
