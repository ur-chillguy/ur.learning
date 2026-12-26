/* Peramban sungguhan: semua yang diucapkan 270 kegiatan harus punya rekaman, dan rekamannya benar-benar berputar. */
(async()=>{
const out=document.getElementById('result'),bad=[],wait=ms=>new Promise(r=>setTimeout(r,ms)),f=document.createElement('iframe');f.style.cssText='width:390px;height:800px;border:0';document.body.appendChild(f);
const buka=async s=>{await new Promise(r=>{f.onload=r;f.src=s});return f.contentWindow},KEY=['ur.learning-pra-v1','ur.learning-ui-v1'],lama=KEY.map(k=>localStorage.getItem(k));let info=[];
try{
 let w=await buka('index.html#/pra');for(let i=0;i<200&&!(w.KK&&w.KK.pra&&w.KK.PRA&&w.KK.taman);i++)await wait(50);
 /* isi rekaman kembali jadi namanya */
 const namai=async w=>{const m=new Map();for(let i=1;i<=Math.max(...w.REKAMAN.values());i++)new Function('window','BICARA',await(await fetch('js/rekaman-'+i+'.js')).text())({BICARA:1},{pak:o=>{for(const k in o)m.set(o[k],k)}});return s=>m.get(s.split(',')[1])||s.slice(0,60)},sebut=await namai(w);
 /* bunyi sungguhan: petunjuk, lalu pujian */
 const v=w.document.getElementById('view'),Q=w.KK.pra,A=[],P=w.Audio.prototype,play=w.HTMLMediaElement.prototype.play;w.KK.ui.pref.v.mute=false;
 w.HTMLMediaElement.prototype.play=function(){const p=play.call(this),s=sebut(this.src);p.then(()=>A.push('main '+s),e=>A.push('gagal '+s+' '+e.name));return p};
 const baca=[];w.speechSynthesis.speak=u=>baca.push(u.text);
 Q.open(v,[4,'a',1,1]);for(let i=0;i<60&&!A.length;i++)await wait(100);if(!A[0]||!A[0].startsWith('main id-dengar'))bad.push('petunjuk '+A);
 await wait(2800);if(!A.some(x=>x==='main id-mana-mata'))bad.push('pertanyaan '+A);info.push(A.join(', '));
 /* semua teks yang diucapkan */
 const T=w.setTimeout.bind(w),teks=new Set();w.setTimeout=(fn,t,...a)=>T(fn,Math.min(t||0,1),...a);w.KK.ui.confetti=()=>{};w.BICARA.siap=()=>{};w.KK.ui.klip=t=>{teks.add(t);return true};w.BICARA.klip=t=>{teks.add(t);return true};w.KK.ui.sfx.ok=w.KK.ui.sfx.no=w.KK.ui.sfx.pop=w.KK.ui.sfx.win=()=>{};w.onerror=m=>bad.push('error '+m);let n=0;
 for(const u of [4,5,6])for(const b of ['a','b','c'])for(let h=0;h<10;h++)for(let k=0;k<3;k++){Q.open(v,[u,b,h+1,k+1]);let g=0;while(Q.o&&g++<400){const o=Q.o;if(!o.kunci){v.querySelectorAll('.lk [data-say]').forEach(x=>teks.add(x.dataset.say));o.auto()}await wait(o.kunci?2:0)}if(g>=400)bad.push('macet '+u+b+h+k);n++}
 Q.stop();const mp3=[...w.performance.getEntriesByType('resource')].filter(e=>/\.mp3/.test(e.name));if(mp3.length)bad.push('masih meminta .mp3: '+mp3[0].name);const hilang=[...teks].filter(t=>!w.BICARA.nama(t,'id-ID'));if(hilang.length)bad.push('tanpa rekaman: '+hilang.join(' | '));if(baca.length)bad.push('memakai suara perangkat: '+baca);info.push('kegiatan '+n+', teks '+teks.size);
 /* Kelas Buddy */
 w=await buka('kids.html');await wait(300);const B=[],pl=w.HTMLMediaElement.prototype.play;w.HTMLMediaElement.prototype.play=function(){const p=pl.call(this),s=sebut(this.src);p.then(()=>B.push('main '+s),e=>B.push('gagal '+s+' '+e.name));return p};
 const b=document.createElement.call(w.document,'button');b.dataset.act='welcome';(w.document.getElementById('app')||w.document.querySelector('main')).appendChild(b);b.click();for(let i=0;i<40&&!B.length;i++)await wait(100);if(B[0]!=='main hello-little-explorer')bad.push('Buddy '+B);info.push('Buddy '+B);
}catch(e){bad.push(e.stack)}
KEY.forEach((k,i)=>lama[i]===null?localStorage.removeItem(k):localStorage.setItem(k,lama[i]));
out.textContent=(bad.length?'FAIL ':'PASS ')+info.join('\n')+'\n'+bad.join('\n');document.title='done'})();
