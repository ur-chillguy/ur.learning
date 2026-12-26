/* Peramban sungguhan: dari halaman mana pun, kembali (URMUNDUR, dipakai APK) harus sampai keluar dalam beberapa langkah tanpa berputar.
   ?1, ?2, atau ?3 menjalankan sepertiganya saja supaya bisa dijalankan bersamaan. */
(async()=>{
const bagian=location.search.slice(1),ikut=n=>!bagian||bagian==n;
const out=document.getElementById('result'),bad=[],info=[],wait=ms=>new Promise(r=>setTimeout(r,ms)),f=document.createElement('iframe');f.style.cssText='width:390px;height:800px;border:0';document.body.appendChild(f);
const simpan={...localStorage},W=()=>f.contentWindow,D=()=>f.contentDocument,di=()=>W().location.pathname.split('/').pop()+W().location.hash;
const siap=async()=>{for(let i=0;i<120;i++){try{if(D().readyState==='complete'&&W().URMUNDUR&&!D().querySelector('#view .load p:only-child'))return}catch(_){}await wait(40)}bad.push('tidak siap '+di())};
let ke=0;const buka=async s=>{const [a,h='']=s.split('#');await new Promise(r=>{f.onload=r;f.src=a+'?n='+(++ke)+(h?'#'+h:'')});await siap();await wait(120)};
const keluar=async(nama,maks=6)=>{const jejak=[di()];for(let i=0;i<=maks;i++){const lama=W();if(!W().URMUNDUR()){info.push(nama+' '+i);if(!/^(index\.html)?(#\/)?$/.test(di()))bad.push(nama+' keluar bukan dari lobi: '+di());return i}await wait(90);await siap();jejak.push(di()+'|'+(D().querySelector('#view:not([hidden]) h1,main h1,main h2')||{}).textContent)}bad.push(nama+' tidak pernah keluar: '+jejak.join(' > '))};
const klik=async s=>{const e=typeof s==='string'?D().querySelector(s):s;if(!e){bad.push('tidak ada '+s+' di '+di());return}e.click();await wait(150)};
try{
 localStorage.clear();
 if(ikut(1)){
 for(const h of ['','#/','#/pra','#/pra/4/a','#/pra/4/a/1','#/pra/4/a/1/1','#/kiddy','#/sekolah','#/bahasa','#/tempat','#/progres','#/main','#/main/anak','#/main/arah','#/math','#/math/tk','#/math/tk/1','#/math/sma','#/science/smp','#/komputer/mulai','#/komputer/mulai/1','#/arab','#/mandarin','#/jepang','#/jepang/ngawur','#/math/tk/cek']){await buka('index.html'+h);await keluar(h||'lobi')}
 /* mengelilingi banyak halaman dulu, seperti anak yang asyik main: jalan keluarnya tidak boleh ikut memanjang */
 await buka('index.html');for(let i=0;i<4;i++)for(const h of ['#/kiddy','#/math/tk','#/math/tk/1','#/main/anak','#/bahasa','#/pra/5/b','#/pra/5/b/1/2'])  {W().location.hash=h;await wait(70)}await siap();const n=await keluar('28 halaman');if(n>4)bad.push('jalan keluar memanjang: '+n);
 /* game kembali ke tempat asalnya */
 await buka('index.html#/math/tk');W().location.hash='#/main/arah';await wait(500);await siap();W().URMUNDUR();await wait(200);if(!di().endsWith('#/math/tk'))bad.push('game tidak pulang ke asal: '+di());
 }if(ikut(2)){
 /* Jelajah 3D: kartu ditutup dulu, planet naik ke tata surya */
 await buka('index.html#/jelajah/planet/bumi');for(let i=0;i<60&&!D().querySelector('[data-j=up]');i++)await wait(100);
 for(let i=0;i<100&&!(W().KK.J&&W().KK.J.cur);i++)await wait(100);if(W().THREE){W().URMUNDUR();await wait(400);if(!/surya/.test(di()))bad.push('planet naik ke '+di());/* sedang memuat: kembali tetap harus jalan */W().URMUNDUR();await wait(300);if(!/tempat/.test(di()))bad.push('kembali saat 3D dimuat: '+di());await keluar('jelajah')}else info.push('jelajah dilewati (tanpa three.js)');
 }if(ikut(3)){
 /* Kelas Buddy */
 await buka('kids.html');await keluar('kids');await buka('kids.html');await klik('[data-act=buddy]');await klik('[data-act=world]');await klik('[data-act=start]');const m=await keluar('kids main',7);if(m!==5)bad.push('permainan Buddy naik '+m+' tingkat, seharusnya 5');
 await buka('kids.html');await klik('[data-act=buddy]');await klik('[data-act=arcade]');await keluar('kids arcade',7);await buka('kids.html');await klik('[data-act=regular]');await klik('[data-act=subject]');await klik('[data-act=school-grade]');await keluar('kids reguler',8);await buka('kids.html');await klik('#parents');await keluar('kids orang tua',7);
 /* Korea dan Inggris */
 await buka('korean.html');await klik('[data-a=unit]');await klik('[data-a=start]');await keluar('korea');
 for(const h of ['','#kota','#ujian']){await buka('english.html'+h);await keluar('inggris'+h)}
 await buka('english.html');localStorage.setItem('kotakata-v1',JSON.stringify({lvl:0,cl:0,coins:0,stars:{},les:{be:5},hist:['be']}));await buka('english.html');const ci=D().getElementById('ciGo');await klik(ci);if(D().getElementById('modal').hidden)bad.push('check-in tidak terbuka');else{W().URMUNDUR();if(!D().getElementById('modal').hidden)bad.push('check-in tidak tertutup');if(!/english/.test(di()))bad.push('check-in pindah halaman')}
 await buka('english.html#ujian');const uj=[...D().querySelectorAll('#v-ujian button')].find(b=>!b.disabled&&/mulai|kerjakan/i.test(b.textContent));if(uj){await klik(uj);const m=[...D().querySelectorAll('#sheet button')].find(b=>/mulai/i.test(b.textContent));if(m)await klik(m);if(!D().getElementById('modal').hidden){W().URMUNDUR();const tanya=!!D().querySelector('#qY');W().URMUNDUR();await wait(100);if(!D().getElementById('modal').hidden)bad.push('ujian tidak bisa ditinggal');info.push('ujian '+(tanya?'bertanya dulu':'langsung'))}else info.push('ujian tidak terbuka')}else info.push('tombol ujian tidak ketemu');
 }
}catch(e){bad.push(e.stack)}
localStorage.clear();for(const k in simpan)localStorage.setItem(k,simpan[k]);
out.textContent=(bad.length?'FAIL ':'PASS ')+(bad.length?bad.join('\n')+'\n':'')+info.join(', ');document.title='done'})();
