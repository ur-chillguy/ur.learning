/* Browser QA: pindah progres lewat kode dan file seperti orang yang ganti HP. Loaded only by a disposable local test harness. */
(async()=>{
 const out=document.getElementById('result'),assert=(ok,m)=>{if(!ok)throw Error(m)},tick=ms=>new Promise(r=>setTimeout(r,ms)),errors=[];let f,d,w;
 const until=async(t,m)=>{for(let i=0;i<300;i++){try{if(t())return}catch(_){}await tick(25)}throw Error('timeout: '+m)};
 const pasang=()=>{d=f.contentDocument;w=f.contentWindow;w.addEventListener('error',e=>errors.push(e.message))};
 const load=u=>new Promise(r=>{f.onload=()=>{pasang();r()};f.src=u+(u.includes('?')?'&':'?')+'n='+Math.random()+(load.h||'')});
 const ke=async(u,h='')=>{load.h=h;await load(u)};
 const $=s=>d.querySelector(s),klik=s=>{const b=$(s);assert(b&&!b.disabled,'tidak ada tombol '+s);b.click()};
 const muat=async g=>{const p=new Promise(r=>{f.onload=()=>{pasang();r()}});g();await p;await until(()=>$('.cdg-b'),'halaman setelah muat ulang')};
 const lulus=(k,n,s)=>{const p={};for(let i=0;i<n;i++)p[k[i]]=s;return p};
 try{
  localStorage.clear();sessionStorage.clear();f=document.createElement('iframe');f.width='390';f.height='800';document.body.appendChild(f);
  await ke('./index.html');assert($('.pintas a[href="#/progres"]'),'tautan di lobi');klik('.pintas a[href="#/progres"]');await until(()=>$('.cdg-b'),'halaman progres');assert(!$('[data-c=salin]')&&/Belum ada progres/.test(d.body.innerText),'keadaan kosong');
  /* HP lama: materi Math SD 1–3 lulus, satu game, satu unit Korea */
  w.location.hash='#/math/sd';await until(()=>w.KK.C&&w.KK.C.math&&$('.path'),'materi math');const ids=w.KK.C.math.levels.find(l=>l.id==='sd').units.map(u=>u.id);
  const LAMA={'ur.learning-course-v1':{math:{p:lulus(ids,3,5),last:ids.slice(0,3)}},'ur.learning-games-v1':{atom:{s:3,n:2,t:1}},'ur-ko-1':{0:true},'ur.learning-kids-v1':{arc0:true}};
  localStorage.clear();for(const k in LAMA)localStorage.setItem(k,JSON.stringify(LAMA[k]));
  for(const W of [390,768,1280]){f.width=W;await ke('./index.html','#/progres');await until(()=>$('[data-c=salin]'),'tombol simpan');assert(d.documentElement.scrollWidth<=w.innerWidth+3,'melebar '+W)}
  f.width='390';klik('[data-c=salin]');await until(()=>/^UR1:/.test($('#cdg-a').value),'kode muncul');const kode=$('#cdg-a').value;
  let berkas=null;const asli=w.URL.createObjectURL;w.URL.createObjectURL=b=>{berkas=b;return asli.call(w.URL,b)};w.HTMLAnchorElement.prototype.click=function(){this.dataset.nama=this.download};klik('[data-c=file]');assert(berkas,'file dibuat');const isi=await berkas.text();assert(isi.includes('UR1:'),'isi file');
  /* HP baru: sudah punya nilai lain, dan satu yang lebih rendah */
  localStorage.clear();localStorage.setItem('ur.learning-course-v1',JSON.stringify({math:{p:{[ids[0]]:2},last:[ids[0]]},arab:{p:{ar1:4},last:['ar1']}}));localStorage.setItem('ur.learning-games-v1',JSON.stringify({jam:{s:2,n:1,t:0}}));
  const semula=localStorage.getItem('ur.learning-course-v1');
  await ke('./index.html','#/progres');await until(()=>$('#cdg-b'),'kotak kode');
  $('#cdg-b').value='halo';klik('[data-c=periksa]');assert($('.cdg-s.gagal')&&!$('[data-c=gabung]'),'teks biasa ditolak');
  $('#cdg-b').value=kode.slice(0,-20);klik('[data-c=periksa]');assert(/terpotong/.test($('.cdg-s.gagal').textContent),'kode terpotong');assert(localStorage.getItem('ur.learning-course-v1')===semula,'belum boleh berubah');
  $('#cdg-b').value='Ini kodenya '+kode.replace(/(.{50})/g,'$1\n');klik('[data-c=periksa]');assert(/0 jadi 3 materi lulus/.test($('#cdg-h').innerText.replace(/\s+/g,' ')),'pratinjau: '+$('#cdg-h').innerText);
  /* tab lain yang masih terbuka harus dimuat ulang, bukan menimpa hasil gabungan */
  const lain=document.createElement('iframe');lain.width='390';lain.height='300';await new Promise(r=>{lain.onload=r;lain.src='./kids.html?n=1';document.body.appendChild(lain)});let ulang=0;lain.onload=()=>ulang++;
  await muat(()=>klik('[data-c=gabung]'));assert(/sudah digabung/.test($('#cdg-s2').textContent),'kabar berhasil');await until(()=>ulang>0,'tab lain dimuat ulang');lain.remove();
  const K=JSON.parse(localStorage.getItem('ur.learning-course-v1')),G=JSON.parse(localStorage.getItem('ur.learning-games-v1'));assert(K.math.p[ids[0]]===5&&K.math.p[ids[2]]===5&&K.arab.p.ar1===4&&G.atom.s===3&&G.jam.s===2,'hasil gabungan');
  w.location.hash='#/math/sd/4';await until(()=>$('.lesson h1'),'materi ke-4 terbuka');assert(!/terkunci/.test(d.body.innerText),'materi ke-4 harus terbuka');
  await ke('./korean.html');assert(/1\s*\/|1 dari|Selesai/.test(d.body.innerText),'unit Korea ikut pindah');
  /* batal, lalu pakai file */
  await ke('./index.html','#/progres');await until(()=>$('[data-c=batal]'),'tombol batal');klik('[data-c=batal]');klik('[data-c=tidak]');await until(()=>$('[data-c=batal]'),'tidak jadi');klik('[data-c=batal]');await muat(()=>klik('[data-c=ya]'));
  assert(localStorage.getItem('ur.learning-course-v1')===semula&&localStorage.getItem('ur-ko-1')===null,'batal kembali persis');assert(!$('[data-c=batal]'),'batal sekali saja');
  const dt=new w.DataTransfer();dt.items.add(new w.File([isi],'progres.txt',{type:'text/plain'}));$('#cdg-f').files=dt.files;$('#cdg-f').dispatchEvent(new w.Event('change'));await until(()=>$('[data-c=gabung]'),'file dibaca');await muat(()=>klik('[data-c=gabung]'));assert(JSON.parse(localStorage.getItem('ur-ko-1'))[0]===true,'gabung dari file');
  assert(!errors.length,'galat: '+errors.join(' | '));localStorage.clear();out.textContent='PASS: kosong, salin kode, file, pratinjau, gabung, tab lain, batal, tiga lebar.';
 }catch(e){out.textContent='FAIL '+e.message+(errors.length?' | '+errors.join(' | '):'')}
})();
