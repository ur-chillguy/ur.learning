/* Memainkan semua tugas praktik Komputer di browser, seperti murid yang menjawab benar. Dipakai lewat halaman uji sekali pakai. */
(async()=>{
 const out=document.getElementById('result'),q=new URLSearchParams(location.search),frame=document.createElement('iframe');frame.width=q.get('w')||'390';frame.height='800';document.body.appendChild(frame);
 const assert=(ok,m)=>{if(!ok)throw Error(m)},tick=ms=>new Promise(r=>setTimeout(r,ms)),errors=[];let d,w,K,now=null,peta=null,n=0;
 const $=s=>d.querySelector(s),all=s=>[...d.querySelectorAll(s)];
 const until=async(f,m)=>{for(let i=0;i<400;i++){if(f())return;await tick(25)}throw Error('timeout: '+m)};
 const fit=m=>assert(d.documentElement.scrollWidth<=w.innerWidth+3,'horizontal overflow '+m);
 const mid=e=>{const r=e.getBoundingClientRect();return {clientX:r.left+r.width/2,clientY:r.top+r.height/2}};
 const pe=(e,t,p,o={})=>e.dispatchEvent(new w.PointerEvent(t,{bubbles:true,cancelable:true,pointerId:1,pointerType:'mouse',button:0,...p,...o}));
 const key=(k,o={})=>w.dispatchEvent(new w.KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true,...o}));
 const usai=()=>!!$('.fb .yes,.fb .nope');
 const txt=(s,t)=>all(s).find(b=>b.textContent.trim()===t);
 const S={
  async klik(){while(!usai()){const b=$('.kx-b');b.click();await tick(5)}},
  async gerak(){const l=$('.kx-l');for(const b of all('.kx-b'))pe(l,'pointermove',mid(b))},
  async dobel(){for(const b of all('.kx-f')){b.click();b.click()}},
  async kanan(){const [nm,mau]=all('.kx-q b').map(b=>b.textContent),b=all('.kx-f').find(x=>x.dataset.n===nm);b.dispatchEvent(new w.MouseEvent('contextmenu',{bubbles:true,cancelable:true,...mid(b)}));txt('.kx-menu button',mau).click()},
  async seret(it){for(const b of all('.kx-asal .kx-s')){const t=all('.kx-d').find(x=>x.dataset.w===b.dataset.k);if(it.wajib||n%2){const a=mid(b),z=mid(t);pe(b,'pointerdown',a);pe(b,'pointermove',z);pe(b,'pointerup',z)}else{b.click();t.click()}await tick(90)}},
  async gulir(){const nm=$('.kx-q b').textContent;$('.kx-hal').scrollTop=600;await tick(30);txt('.kx-r',nm).click()},
  async pad(it){const s=$('.kx-tp .kx-l');if(it.mode==='zoom'){while(!usai()){s.dispatchEvent(new w.WheelEvent('wheel',{deltaY:-30,ctrlKey:true,bubbles:true,cancelable:true}));await tick(5)}return}
   if(it.mode==='gulir'){const nm=all('.kx-q b')[1].textContent;for(let i=0;i<60;i++)s.dispatchEvent(new w.WheelEvent('wheel',{deltaY:40,bubbles:true,cancelable:true}));await tick(20);const r=txt('.kx-r',nm);s.dispatchEvent(new w.MouseEvent('click',{bubbles:true,...mid(r)}));return}
   /* bantalan di layar: geser satu jari lalu ketuk */
   const P=$('.kx-pad');while(!usai()){const c=$('.kx-kur').getBoundingClientRect(),b=mid($('.kx-isi .kx-b')),o=mid(P),z={clientX:o.clientX+(b.clientX-c.left)/1.5,clientY:o.clientY+(b.clientY-c.top)/1.5};pe(P,'pointerdown',o,{pointerType:'touch'});pe(P,'pointermove',z,{pointerType:'touch'});pe(P,'pointerup',z,{pointerType:'touch'});pe(P,'pointerdown',o,{pointerType:'touch'});pe(P,'pointerup',o,{pointerType:'touch'});await tick(20)}},
  async tunjuk(it){const N=K.labAdegan[it.adegan].nama;while(!usai()){const t=$('.kx-q b').textContent,k=Object.keys(N).find(x=>N[x]===t);$('.kx-l [data-b="'+k+'"]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));await tick(5)}},
  async tombol(it){for(const [i,k] of it.minta.entries()){if(i%2)key(k);else pe(all('.kp-t').find(b=>b.dataset.k===k),'pointerdown',{});await tick(5)}},
  async ketik(it){const layar=n%2;for(const c of it.teks){if(!layar){key(c);continue}const m=K.JARI.PETA[c];if(m[2])pe(all('.kp-t').find(b=>b.dataset.k==='Shift'),'pointerdown',{});const b=all('.kp-t').find(x=>x.dataset.k===m[0]);assert(b,'tombol di layar tidak ada: '+c+' dalam '+it.teks);pe(b,'pointerdown',{})}},
  async pintas(it){for(const [i,k] of it.minta.entries()){if(i%2)key(k,{ctrlKey:true});else{$('[data-k=ctrl]').click();$('.kx-tom [data-k="'+k+'"]').click()}await tick(1000)}},
  async tulis(it){for(const [i,m] of it.mau.entries()){for(const g of Object.keys(m)){$('.kx-kertas [data-i="'+i+'"]').click();$('[data-g="'+(g==='rata'?m[g]:g)+'"]').click()}}await tick(500)},
  async tabel(it){const c=k=>$('[data-s="'+k+'"]').click(),t=k=>$('[data-t="'+k+'"]').click(),b=+it.sel.slice(1);t('=');if(it.sel[0]==='D'){c('B2');t('*');c('C2')}else if(it.data[0][0]==='Uang jajan'){c('B1');t('-');c('B2');t('-');c('B3')}else{t(it.tombol?'AVERAGE':'SUM');c('B2');c('B'+(b-1))}t('enter')},
  async hasil(){$('.kx-hs[data-o="1"]').click()},
  async simpan(it){txt('.kx-plh button',it.folder.find(x=>x[1])[0]).click();txt('.kx-plh button',it.nama.find(x=>x[1])[0]).click();$('[data-ok]').click()},
  async sandi(){const b=all('.kx-kep button').filter(x=>!['Budi','2016','123456'].includes(x.textContent)),k=b.filter(x=>/^[A-Za-z]/.test(x.textContent));for(const x of [...k,...b.filter(y=>!k.includes(y))])x.click();$('[data-x=pakai]').click()},
  async robot(it){const m=it.peta||peta;if(m.ulang&&m.ulang.length>1)$('[data-u="'+m.kali+'"]').click();for(const p of m.jawab)$('[data-p="'+p+'"]').click();$('[data-x=jalan]').click();await until(usai,'robot')},
  async piksel(it){let k='';for(const c of [...new Set(it.pola.join(''))].filter(x=>x!=='.')){$('[data-c="'+c+'"]').click();for(const [y,r] of it.pola.entries())for(const [x,v] of [...r].entries())if(v===c){const i=$('.kx-aku [data-x="'+x+'"][data-y="'+y+'"]');frame.scrollIntoView();i.scrollIntoView({block:'center'});pe(i,'pointerdown',mid(i));pe(i,'pointerup',mid(i))}}},
  async biner(it){const k=it.n||4;for(let i=0;i<k;i++)if(it.angka&2**(k-1-i))$('.kx-lmp [data-i="'+i+'"]').click();$('[data-x=kirim]').click()},
  async latih(){while($('[data-l]')){const p=$('.kx-bsr path:nth-child(2)').getAttribute('d').startsWith('M18');$('[data-l="'+(p||$('.kx-bsr g')?'pisang':'apel')+'"]').click();await tick(5)}await tick(1300)}};
 const main=async(u,mode)=>{$('[data-a='+mode+']').click();const m=mode==='lab'?'praktik':'mini-test';for(let i=0;i<8;i++){await until(()=>$('.qz .qq')&&!usai(),'soal '+u.id);fit(u.id+' '+m+' '+i);if($('.kx-t')){const it=now;out.textContent=u.id+' '+m+' '+it.lab+' '+it.q;await S[it.lab](it);await until(usai,u.id+' '+it.lab+' tidak selesai: '+it.q+' | '+($('.kx-n')||{}).textContent);assert($('.fb .yes'),u.id+' '+it.lab+' ditolak: '+$('.fb').textContent)}
   else{const o=$('.opt[data-i="0"]');if(o)o.click();else{for(const t of now.a)all('.tok').find(b=>!b.disabled&&b.textContent===t).click()}await until(usai,'soal')}n++;
   await until(()=>$('[data-a=nx]')&&!$('[data-a=nx]').disabled,'lanjut');$('[data-a=nx]').click();if($('.result'))return}};
 try{localStorage.clear();const old={'kotakata-v1':'{"coins":321,"les":{}}','ur.learning-kids-v1':'{"home|learn":1}','ur-ko-1':'{"0":1}'};for(const k in old)localStorage.setItem(k,old[k]);
  await new Promise(r=>{frame.onload=r;frame.src='./index.html#/komputer/'+(q.get('l')||'mulai')});d=frame.contentDocument;w=frame.contentWindow;K=w.KK;w.addEventListener('error',e=>errors.push(e.message));await until(()=>K.C.komputer&&$('.path'),'kursus');
  const rp=K.robotPeta;K.robotPeta=(...a)=>peta=rp(...a);const lp=K.labPasang;K.labPasang=(h,it,e)=>{now=it;return lp(h,it,e)};
  let units=0;for(const L of K.C.komputer.levels){if(q.get('l')&&L.id!==q.get('l'))continue;for(const [i,u] of L.units.entries()){w.location.hash='#/komputer/'+L.id+'/'+(i+1);await until(()=>$('.lesson h1')&&$('.lesson h1').textContent===u.t,'materi '+u.id+' terbuka');assert($('.gambar svg'),'gambar '+u.id);fit(u.id);
   if(u.lat){const asli=u.lat;let a;u.lat=()=>a=asli();$('[data-a=lab]');const ordNow=()=>{};const el=u.lat;u.lat=()=>{const r=el();r.forEach(x=>{if(x.type==='ord')Object.defineProperty(x,'q',{get(){now=x;return this._q},set(v){this._q=v}}),x._q=x._q||'Urutkan'});return r};await main(u,'lab');u.lat=asli}
   if(u.uji)await main(u,'mini');else{/* soal pilihan: jawab benar semua */const uq=u.q;u.q=uq.filter(x=>typeof x==='string');await main(u,'mini');u.q=uq}
   assert(K.courseTools.rec('komputer').p[u.id]>=4,'lulus '+u.id);units++}}
  if(!q.get('l')||q.get('l')==='mulai'){out.textContent='Balap ketik';w.location.hash='#/komputer/balap/kata';await until(()=>$('.bk-m .kq'),'balap');assert(all('.bk-hw button:disabled').length===5,'lawan terkunci');for(const c of $('.kq').textContent)key(c);await until(()=>$('.bk-hs'),'hasil balap');assert(all('.bk-hw button:disabled').length===4,'lawan berikutnya terbuka');fit('balap');w.location.hash='#/kiddy';await until(()=>$('.kom'),'kiddy');key('a')}
  for(const k in old)assert(localStorage.getItem(k)===old[k],'progres lama berubah: '+k);assert(!errors.length,'error: '+errors.join(' / '));
  document.body.dataset.testStatus='PASS';out.textContent='PASS: '+units+' materi Komputer, '+n+' tugas, lebar '+frame.width;
 }catch(e){document.body.dataset.testStatus='FAIL';out.textContent='FAIL: '+e.stack+' '+errors.join(' / ')}
})();
