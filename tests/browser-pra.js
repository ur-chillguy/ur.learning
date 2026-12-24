/* Mainkan semua 270 kegiatan Pre-school di peramban sungguhan memakai tombol "auto" tiap jenis. */
(async()=>{
const out=document.getElementById('result'),log=[],bad=[];const f=document.createElement('iframe');f.style.cssText='width:390px;height:800px;border:0';document.body.appendChild(f);
const wait=ms=>new Promise(r=>setTimeout(r,ms));const KEY='ur.learning-pra-v1',lama=localStorage.getItem(KEY);
try{
 await new Promise(r=>{f.onload=r;f.src='index.html#/pra'});const w=f.contentWindow;for(let i=0;i<100&&!(w.KK&&w.KK.pra&&w.KK.PRA);i++)await wait(50);
 const Q=w.KK.pra,T=w.setTimeout.bind(w);w.setTimeout=(fn,t,...a)=>T(fn,Math.min(t||0,1),...a);w.KK.ui.confetti=()=>{};w.KK.ui.speak=()=>true;w.KK.ui.pref.v.mute=true;w.onerror=m=>bad.push('error '+m);
 const v=w.document.getElementById('view');let n=0;const lebar=[];
 for(const u of [4,5,6])for(const b of ['a','b','c'])for(let h=0;h<10;h++){for(let k=0;k<3;k++){const id=u+b+(h+1)+'.'+(k+1);Q.open(v,[u,b,h+1,k+1]);if(!v.querySelector('.pm')){bad.push(id+' tidak terbuka');continue}
  let g=0;while(Q.o&&g++<400){const o=Q.o;if(!o.kunci){const L=v.querySelector('.lk'),pb=v.querySelector('.pb');if(pb.scrollWidth>pb.clientWidth+1)lebar.push(id+'/'+o.i+' '+pb.scrollWidth);const im=L.querySelectorAll('svg[viewBox*=NaN]');if(im.length)bad.push(id+' NaN');o.auto()}await wait(o.kunci?2:0)}
  if(g>=400)bad.push(id+' macet di '+(Q.o&&Q.o.i));else n++}
  Q.open(v,[u,b,h+1]);if(v.querySelectorAll('.tg3 .bt .on').length!==9)bad.push(u+b+(h+1)+' bintang tidak lengkap')}
 if(Q.stat()!==90)bad.push('hari selesai '+Q.stat());Q.stop();
 log.push('kegiatan selesai '+n+'/270','melebar '+[...new Set(lebar)].slice(0,30).join('; '),'salah '+bad.join('; '));if(n!==270||bad.length||lebar.length)log.push('FAIL');else log.push('PASS');
}catch(e){log.push('FAIL '+e.stack)}
if(lama===null)localStorage.removeItem(KEY);else localStorage.setItem(KEY,lama);
out.textContent=log.join('\n');document.title='done'})();
