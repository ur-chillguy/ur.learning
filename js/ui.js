/* ur.learning: alat bersama untuk Ruang Main dan kursus (suara, penyimpanan, efek). */
window.KK=window.KK||{};
KK.ui=(()=>{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mix=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
/* Kunci baru saja. Kunci lama (kotakata-v1, ur.learning-kids-v1, ur-ko-1) tidak pernah ditulis dari sini. */
const store=key=>{let v={};try{const p=JSON.parse(localStorage.getItem(key)||'{}');if(p&&typeof p==='object'&&!Array.isArray(p))v=p}catch(_){}
 return {v,save(){try{localStorage.setItem(key,JSON.stringify(v))}catch(_){}}}};
const calm=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---- efek suara sintetis ---- */
const pref=store('ur.learning-ui-v1');
let ac=null,noise=null;
function ctx(){if(pref.v.mute)return null;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}catch(_){return null}}
function tone(f,d=.12,type='sine',vol=.16,to=f,delay=0){const a=ctx();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+delay;
 o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02)}
function hiss(d=.09,f=1800,vol=.1){const a=ctx();if(!a)return;if(!noise){noise=a.createBuffer(1,a.sampleRate*.5,a.sampleRate);const c=noise.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}
 const s=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime;s.buffer=noise;b.type='bandpass';b.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b);b.connect(g);g.connect(a.destination);s.start(t,Math.random()*.3,d)}
const sfx={pop:()=>tone(rnd(420,560),.09,'sine',.2,900),tap:()=>tone(300,.05,'triangle',.14,240),ok:()=>[523,659,784].forEach((f,i)=>tone(f,.2,'triangle',.15,f,i*.08)),win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.32,'triangle',.15,f,i*.1)),no:()=>tone(210,.2,'triangle',.15,140),snap:()=>{tone(700,.05,'square',.05,500);hiss(.04,3000,.12)},scrub:()=>hiss(.07,2600,.07),pour:()=>{hiss(.12,900,.06);tone(rnd(300,420),.07,'sine',.03,560)},thud:()=>tone(130,.14,'sine',.3,60),splash:()=>{hiss(.28,1200,.2);tone(320,.2,'sine',.08,90)},zap:()=>{hiss(.15,4200,.1);tone(900,.12,'sawtooth',.04,1500)}};
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(_){}};
/* ---- suara baca ---- */
const tts='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
const voice=lang=>{if(!tts)return null;const p=lang.slice(0,2).toLowerCase();const vs=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().replace('_','-').startsWith(p));return vs.find(v=>v.localService&&v.lang.replace('_','-')===lang)||vs.find(v=>v.localService)||vs[0]||null};
if(tts)try{speechSynthesis.getVoices()}catch(_){}
let live=null;
function speak(text,lang='id-ID',fail=()=>{}){
 if(!tts){fail();return false}
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text),v=voice(lang);live=u;
  if(!v&&speechSynthesis.getVoices().length){fail();return false}
  u.lang=lang;u.rate=.84;if(v)u.voice=v;u.onerror=e=>{if(e.error!=='canceled'&&e.error!=='interrupted')fail()};speechSynthesis.speak(u);return true}catch(_){fail();return false}
}
const hush=()=>{if(tts)try{speechSynthesis.cancel()}catch(_){}};
/* ---- kertas warna saat berhasil ---- */
const COL=['#ff5a43','#ffc533','#2b6bff','#12a77a','#ff8fb1','#7a52f4'];
function confetti(n=70){
 if(calm())return;const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
 const w=c.width=innerWidth,h=c.height=innerHeight,g=c.getContext('2d');
 const P=Array.from({length:n},()=>({x:w/2+rnd(-60,60),y:h*.45,vx:(Math.random()-.5)*w*.018,vy:-Math.random()*h*.022-4,r:rnd(5,11),a:Math.random()*6,s:(Math.random()-.5)*.3,c:pick(COL),k:rnd(0,2)}));
 let t=0;(function f(){g.clearRect(0,0,w,h);for(const p of P){p.vy+=.42;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.a+=p.s;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;if(p.k===0){g.beginPath();g.arc(0,0,p.r*.6,0,7);g.fill()}else if(p.k===1)g.fillRect(-p.r,-p.r*.4,p.r*2,p.r*.8*Math.abs(Math.cos(p.a*2))+1);else{g.beginPath();g.moveTo(0,-p.r);g.lineTo(p.r,p.r);g.lineTo(-p.r,p.r);g.fill()}g.restore()}if(++t<110)requestAnimationFrame(f);else c.remove()})();
}
const dkey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
return {esc,mix,rnd,pick,store,calm,sfx,buzz,speak,hush,voice,tts,confetti,dkey,pref,COL,tone};
})();
/* Setelah progres digabung atau dibatalkan di tab lain, halaman ini dimuat ulang supaya tidak menulis data lamanya. */
(()=>{if(!window.addEventListener)return;const K="ur.learning-sebelum-v1",b=()=>{try{return localStorage.getItem(K)}catch(_){return null}},a=b(),c=()=>{if(b()!==a)location.reload()};window.addEventListener("storage",e=>{if(e.key===K)c()});window.addEventListener("pageshow",e=>{if(e.persisted)c()})})();
