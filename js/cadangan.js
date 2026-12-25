/* Simpan progres jadi kode atau file, lalu gabungkan di perangkat lain. Alamat #/progres.
   Aturan utama: progres di perangkat ini tidak pernah berkurang. Isi dari luar disaring per jenis sebelum dipakai. */
window.KK=window.KK||{};
KK.cadangan=(()=>{
const SEBELUM='ur.learning-sebelum-v1',AWAL='UR1:',MAKS=400000;
const obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const baca=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return obj(v)?v:null}catch(_){return null}};

/* ---- saringan: menyusun ulang data dari bentuk yang dikenal saja ---- */
const KEY=/^[\w .|\/-]{1,80}$/,TEKS=/^[\p{L}\p{N} .,:\/+|_()–-]{1,60}$/u,TGL=/^\d{4}-\d\d-\d\d$/;
const aman=k=>KEY.test(k)&&!/^(__proto__|constructor|prototype)$/.test(k);
const ang=(a,b)=>x=>typeof x==='number'&&isFinite(x)?Math.min(b,Math.max(a,Math.round(x))):undefined;
const teks=x=>typeof x==='number'&&isFinite(x)?x:typeof x==='string'&&TEKS.test(x)?x:undefined;
const cocok=re=>x=>typeof x==='string'&&re.test(x)?x:undefined;
const benar=x=>x===true?true:undefined;
const daftar=(f,n=2000)=>x=>Array.isArray(x)?x.slice(0,n).map(f).filter(v=>v!==undefined):undefined;
const peta=f=>x=>{if(!obj(x))return;const o={};let n=0;for(const k of Object.keys(x)){if(!aman(k)||++n>5000)continue;const v=f(x[k],k);if(v!==undefined)o[k]=v}return n?o:undefined};
const bentuk=s=>x=>{if(!obj(x))return;const o={};for(const k in s)if(Object.prototype.hasOwnProperty.call(x,k)){const v=s[k](x[k]);if(v!==undefined)o[k]=v}return Object.keys(o).length?o:undefined};
/* utuh: kalau satu isian tidak sah, seluruh catatannya dilewati */
const utuh=s=>{const f=bentuk(s),n=Object.keys(s).length;return x=>{const o=f(x);return o&&Object.keys(o).length===n?o:undefined}};
const id=x=>typeof x==='string'&&aman(x)?x:undefined;
const ci=utuh({date:cocok(TGL),streak:ang(0,9999),score:ang(0,99),n:ang(0,99)});
const nilai=peta(ang(0,20));
const hari=x=>Array.isArray(x)?x.slice(0,10).map(h=>[0,1,2].map(i=>ang(0,3)(Array.isArray(h)?h[i]:0)||0)):undefined;
const kids=peta((v,k)=>k==='labLevel'||k==='grade'?ang(0,9)(v):v===true?true:k.startsWith('class|')?peta(ang(0,2))(v):k.startsWith('lab|')?peta(utuh({score:ang(0,3),review:daftar(x=>typeof x==='string'&&/^[\p{L}\p{N} .'’-]{1,40}$/u.test(x)?x:undefined,12)}))(v):undefined);
const KUNCI={
 'kotakata-v1':bentuk({lvl:ang(0,4),cl:ang(0,4),coins:ang(0,1e6),stars:peta(ang(0,3)),les:nilai,fins:nilai,ex:peta(utuh({last:teks,when:teks})),hist:daftar(id),ci}),
 'ur.learning-kids-v1':kids,
 'ur-ko-1':peta(benar),
 'ur.learning-course-v1':peta(bentuk({p:peta(ang(0,5)),last:daftar(id),ci,lv:id})),
 'ur.learning-games-v1':peta(bentuk({s:ang(0,3),n:ang(0,1e5),t:ang(0,2)})),
 'ur.learning-pra-v1':peta((v,k)=>k==='t'?utuh({u:ang(4,6),b:cocok(/^[abc]$/),h:ang(0,9)})(v):/^[456][abc]$/.test(k)?hari(v):undefined),
 'ur.learning-komputer-v1':bentuk({kpm:peta(ang(0,300)),menang:peta(ang(0,20))}),
 'ur.learning-jelajah-v1':bentuk({f:peta(daftar(id,200)),q2:peta(ang(0,50))}),
 'ur.learning-ui-v1':bentuk({last:utuh({h:cocok(/^#\/(pra\/\d\/[abc]|[a-z]+\/[a-z]+\/\d+)$/),t:teks}),room:cocok(/^(kiddy|sekolah|bahasa|tempat)$/)})
};
const saring=d=>{const o={};if(obj(d))for(const k in KUNCI){const v=Object.prototype.hasOwnProperty.call(d,k)?KUNCI[k](d[k]):undefined;if(v)o[k]=v}return o};

/* ---- gabung: a = milik perangkat ini (utuh), b = dari luar (sudah disaring) ---- */
const gabung=(a,b)=>{
 if(b===undefined||b===null)return a;if(a===undefined||a===null)return b;
 if(typeof a==='number'&&typeof b==='number')return Math.max(a,b);
 if(typeof b==='boolean')return a===true||b;
 if(Array.isArray(a)&&Array.isArray(b)){
  if(b.some(x=>typeof x==='string')||a.some(x=>typeof x==='string'))return [...b.filter(x=>!a.includes(x)),...a];
  return Array.from({length:Math.max(a.length,b.length)},(_,i)=>gabung(a[i],b[i]))}
 if(obj(a)&&obj(b)){
  if('review' in b&&'score' in b)return (b.score||0)>(a.score||0)?b:a;
  if('u' in b&&'h' in b)return a;
  if(b.date){if(!a.date||b.date>a.date)return b;if(b.date<a.date)return a}
  const o={...a};for(const k of Object.keys(b))o[k]=gabung(Object.prototype.hasOwnProperty.call(a,k)?a[k]:undefined,b[k]);return o}
 return a;
};

/* ---- kode: JSON dipadatkan (LZW), lalu 6 bit per huruf. Tanpa karakter yang diubah aplikasi pesan ---- */
const HR='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const lebar=n=>32-Math.clz32(256+n);
const padat=s=>{s=s.replace(/[\u0080-\uffff]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'));const D=new Map();for(let i=0;i<256;i++)D.set(String.fromCharCode(i),i);
 let out='',sisa=0,bit=0,n=0,w='';const tulis=c=>{for(let i=lebar(n)-1;i>=0;i--){sisa=sisa<<1|(c>>i&1);if(++bit===6){out+=HR[sisa];sisa=bit=0}}n++};
 for(const c of s){const x=w+c;if(D.has(x))w=x;else{tulis(D.get(w));D.set(x,D.size);w=c}}if(w)tulis(D.get(w));if(bit)out+=HR[sisa<<6-bit];return out};
const urai=s=>{const D=Array.from({length:256},(_,i)=>String.fromCharCode(i)),out=[];let p=0,b=0,n=0,w='',tot=0;const ada=s.length*6;
 const ambil=l=>{let c=0;for(let i=0;i<l;i++){c=c<<1|(HR.indexOf(s[p])>>(5-b)&1);if(++b===6){b=0;p++}}return c};
 while(ada-(p*6+b)>=lebar(n)){const c=ambil(lebar(n));n++;let e;if(c<D.length)e=D[c];else if(c===D.length&&w)e=w+w[0];else throw Error('rusak');out.push(e);tot+=e.length;if(tot>3e6)throw Error('rusak');if(w)D.push(w+e[0]);w=e}
 return out.join('')};
const cap=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36).padStart(7,'0')};
const hariIni=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

const kumpul=()=>{const d={};for(const k in KUNCI){const v=baca(k);if(v)d[k]=v}return saring(d)};
const buatKode=(d=kumpul())=>{const s=padat(JSON.stringify({v:1,t:hariIni(),d}));return AWAL+s+':'+cap(s)};
const bacaKode=x=>{
 x=String(x||'').slice(0,MAKS*2).replace(/[\s\u200b-\u200f\u2060\ufeff]+/g,'');
 if(!x)throw Error('Tempel kodenya dulu, atau pilih filenya.');
 const m=/UR1:([A-Za-z0-9+\/]+):([0-9a-z]{7})/.exec(x);
 if(!m)throw Error(/UR[2-9]:/.test(x)?'Kode ini dibuat versi yang lebih baru. Muat ulang ur.learning, lalu coba lagi.':/UR1:/.test(x)?'Kodenya terpotong. Salin ulang dari awal sampai akhir.':'Ini bukan kode progres ur.learning. Kode yang benar diawali UR1:');
 if(m[1].length>MAKS||cap(m[1])!==m[2])throw Error('Ada bagian kode yang hilang atau berubah. Salin ulang seluruhnya.');
 let o;try{o=JSON.parse(urai(m[1]))}catch(_){throw Error('Kode ini tidak bisa dibaca. Buat kode baru dari perangkat asalnya.')}
 const d=saring(o&&o.d);if(!Object.keys(d).length)throw Error('Kode ini tidak berisi progres.');
 return {t:TGL.test(o.t)?o.t:'',d}};

/* ---- tulis: isi lama dipotret dulu supaya bisa dibatalkan ---- */
const pulihkan=d=>{for(const k in KUNCI)if(Object.prototype.hasOwnProperty.call(d,k)){if(typeof d[k]==='string')localStorage.setItem(k,d[k]);else localStorage.removeItem(k)}};
const terapkan=d=>{const lama={},baru={},sudah={};for(const k in d){lama[k]=localStorage.getItem(k);baru[k]=JSON.stringify(gabung(baca(k),d[k]))}
 try{localStorage.setItem(SEBELUM,JSON.stringify({t:Date.now(),d:lama}));for(const k in baru){localStorage.setItem(k,baru[k]);sudah[k]=lama[k]}}
 catch(_){localStorage.removeItem(SEBELUM);pulihkan(sudah);throw Error('Penyimpanan perangkat ini penuh. Progresmu tidak berubah.')}};
const batalkan=()=>{const s=baca(SEBELUM);if(!s||!obj(s.d))return false;pulihkan(s.d);localStorage.setItem(SEBELUM,JSON.stringify({t:Date.now()}));return true};

/* ---- ringkasan yang bisa dibaca orang ---- */
const NAMA={math:'Math',science:'Science',komputer:'Komputer',arab:'Arab',mandarin:'Mandarin',jepang:'Jepang'};
const hit=(o,f)=>Object.values(o||{}).filter(f).length;
const ringkas=d=>{const r=[],t=(n,j,s)=>j&&r.push([n,j,s]),K=d['ur.learning-course-v1']||{},pr=d['ur.learning-pra-v1']||{},kd=d['ur.learning-kids-v1']||{};
 t('Pre-school',Object.keys(pr).reduce((n,k)=>n+(Array.isArray(pr[k])?pr[k].filter(h=>Array.isArray(h)&&h.length>2&&h.every(x=>x>0)).length:0),0),'hari');
 t('Kelas Buddy',Object.keys(kd).reduce((n,k)=>n+(kd[k]===true?1:obj(kd[k])?hit(kd[k],x=>obj(x)?x.score>0:x>0):0),0),'latihan');
 for(const k in NAMA)t(NAMA[k],hit((K[k]||{}).p,x=>x>=4),'materi lulus');
 t('Inggris',hit((d['kotakata-v1']||{}).les,x=>x>=4),'materi lulus');t('Korea',hit(d['ur-ko-1'],x=>x===true),'unit');
 t('Game',Object.values(d['ur.learning-games-v1']||{}).reduce((n,x)=>n+(obj(x)&&x.s||0),0),'bintang');
 t('Balap ketik',Math.max(0,...Object.values((d['ur.learning-komputer-v1']||{}).kpm||{}).filter(x=>typeof x==='number')),'kata per menit');
 t('Jelajah 3D',Object.values((d['ur.learning-jelajah-v1']||{}).f||{}).reduce((n,x)=>n+(Array.isArray(x)?x.length:0),0),'benda');
 return r};
const semua=()=>{const d={};for(const k in KUNCI){const v=baca(k);if(v)d[k]=v}return d};
const nanti=d=>{const h=semua();for(const k in d)h[k]=gabung(h[k],d[k]);return h};

/* ---- halaman ---- */
const APK=()=>location.hostname==='appassets.androidplatform.net';
const GAYA='.cdg{background:#ffc533;color:var(--ink);overflow:hidden}.cdg .wrap{position:relative;padding-top:22px;padding-bottom:40px;min-height:290px}.cdg h1{font-size:clamp(38px,6vw,66px);font-weight:850;letter-spacing:-.04em;margin:24px 0 12px;max-width:9.500em}.cdg p{max-width:32em;font-size:19px}.cdg-k{position:absolute;right:max(20px,3vw);bottom:-14px;width:min(34vw,310px)}.cdg-b{display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,5vw,72px);padding-block:44px 80px;align-items:start}.cdg-b h2{font-size:30px;font-weight:820;margin-bottom:8px}.cdg-b p{color:var(--mut)}.cdg-r{list-style:none;margin:20px 0;padding:0}.cdg-r li{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:10px 0;border-bottom:2px solid var(--line)}.cdg-r b{font-weight:750;white-space:nowrap}.cdg-r span{text-align:right}.cdg-r em{font-style:normal;color:#0b6b4c;font-weight:800}.cdg-t{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0}.cdg textarea,.cdg-b textarea{display:block;width:100%;min-height:118px;border:2px solid #c9d2ef;border-radius:18px;padding:13px 15px;background:#fff;color:var(--ink);font:15px/1.5 ui-monospace,Consolas,monospace;word-break:break-all;resize:vertical}.cdg-b label{display:block;font-weight:750;margin:18px 0 7px}.cdg-s{margin-top:12px;font-weight:700}.cdg-s:empty{display:none}.cdg-s.gagal{color:#a3260f}.cdg-s.jadi{color:#0b6b4c}.cdg-b .btn:disabled{opacity:.45;cursor:default;transform:none}.cdg-u{background:#e6ecff;border-radius:24px;padding:18px 22px;margin-top:26px}.cdg-u p{color:var(--ink)}.cdg-u .btn.alt{background:#fff}.cdg-u .cdg-t{margin:12px 0 0}@media(max-width:820px){.cdg-b{grid-template-columns:1fr;padding-top:30px;gap:46px}.cdg .wrap{padding-bottom:132px}.cdg-k{width:176px;bottom:-12px}.cdg h1{margin-top:18px}.cdg p{font-size:17px}}@media(max-width:560px){.cdg-t .btn{flex:1 1 auto}}';
/* koper dengan stiker pintu dari tiap ruang */
const pintu=(x,y,h,d,k)=>'<g transform="translate('+x+' '+y+')"><path d="M0 '+h+'V22a22 22 0 0 1 44 0V'+h+'Z" fill="#fff"/><path d="M5 '+(h-1)+'V22a17 17 0 0 1 34 0V'+(h-1)+'Z" fill="'+k+'"/><path d="M5 '+(h-1)+'V22A17 17 0 0 1 22 5V'+(h+5)+'Z" fill="'+d+'"/></g>';
const KOPER='<svg class="cdg-k" viewBox="0 0 320 270" aria-hidden="true"><path d="M112 62V34q0-18 18-18h60q18 0 18 18v28" fill="none" stroke="#1d2145" stroke-width="15" stroke-linecap="round"/><rect x="18" y="56" width="284" height="196" rx="34" fill="#2b6bff"/><path d="M62 56h26v196H62zM232 56h26v196h-26z" fill="#1f55d6"/><rect x="58" y="92" width="34" height="22" rx="7" fill="#ffd97a"/><rect x="228" y="92" width="34" height="22" rx="7" fill="#ffd97a"/><g transform="rotate(-7 130 170)">'+pintu(98,124,74,'#ff5a43','#c9ecff')+'</g><g transform="rotate(5 184 150)">'+pintu(158,100,92,'#12a77a','#dfe9ff')+'</g><g transform="rotate(-10 40 200)"><circle cx="41" cy="196" r="17" fill="#fff"/><circle cx="41" cy="196" r="13" fill="#0b0f2a"/><path d="M29 201a13 13 0 0 0 24 0q-12-9-24 0z" fill="#5cc77c"/></g><g transform="rotate(8 280 200)"><rect x="262" y="184" width="34" height="26" rx="8" fill="#ffc533"/><text x="279" y="203" font-size="17" font-weight="800" text-anchor="middle" fill="#1d2145" font-family="ui-rounded,system-ui,sans-serif">あ</text></g></svg>';
const baris=(r,dari)=>'<ul class="cdg-r">'+r.map(([n,j,s])=>{const l=dari&&(dari.find(x=>x[0]===n)||[0,0])[1];return '<li><b>'+n+'</b><span>'+(dari&&l!==j?l+' jadi <em>'+j+'</em>':j)+' '+s+'</span></li>'}).join('')+'</ul>';
const buka=v=>{
 if(!document.getElementById('gaya-cdg')){const s=document.createElement('style');s.id='gaya-cdg';s.textContent=GAYA;document.head.appendChild(s)}
 const $=s=>v.querySelector(s),apk=APK(),ada=ringkas(semua()),bisa=Object.keys(kumpul()).some(k=>k!=='ur.learning-ui-v1'),seb=baca(SEBELUM);let baruSaja='';try{baruSaja=sessionStorage.getItem('ur-gabung')||'';sessionStorage.removeItem('ur-gabung')}catch(_){}
 v.innerHTML='<section class="cdg"><div class="wrap"><a class="pill" href="#/">← Lobi</a><h1 tabindex="-1">Bawa progresmu ke mana saja</h1><p>Progres tersimpan di perangkat ini saja. Simpan salinannya sebelum ganti HP atau menghapus data browser.</p>'+KOPER+'</div></section><div class="wrap cdg-b"><section><h2>Simpan progres</h2>'+
  (bisa?(ada.length?'<p>Yang ikut tersimpan dari perangkat ini:</p>'+baris(ada):'<p>Belum ada materi yang lulus, tetapi latihan yang sudah dimulai tetap ikut tersimpan.</p>')+'<div class="cdg-t">'+(apk?'':'<button type="button" class="btn" data-c="file">Simpan file</button><button type="button" class="btn alt" data-c="kirim" hidden>Kirim file</button>')+'<button type="button" class="btn'+(apk?'':' alt')+'" data-c="salin">Salin kode</button></div><p>'+(apk?'Tempel kodenya di chat ke diri sendiri atau di catatan.':'Kirim ke diri sendiri lewat chat, atau simpan di Drive.')+' Isinya hanya progres belajar, tanpa nama.</p><div id="cdg-kode" hidden><label for="cdg-a">Kode progresmu</label><textarea id="cdg-a" readonly spellcheck="false"></textarea></div><p class="cdg-s" id="cdg-s1" role="status"></p>'
   :'<p>Belum ada progres di perangkat ini. Selesaikan satu materi atau satu game dulu, lalu kembali ke sini.</p>')+
  '</section><section><h2>Buka progres</h2><p>Progres lama digabung dengan yang ada di sini. Nilai terbaik yang dipakai, jadi tidak ada yang hilang.</p>'+(apk?'':'<div class="cdg-t"><button type="button" class="btn" data-c="pilih">Pilih file progres</button><input type="file" id="cdg-f" accept=".txt,text/plain" hidden></div>')+
  '<label for="cdg-b">'+(apk?'Tempel kodenya di sini':'Atau tempel kodenya di sini')+'</label><textarea id="cdg-b" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="UR1:"></textarea><div class="cdg-t"><button type="button" class="btn alt" data-c="periksa">Periksa kode</button></div><p class="cdg-s" id="cdg-s2" role="status"></p><div id="cdg-h"></div>'+
  (seb&&obj(seb.d)?'<div class="cdg-u" id="cdg-u"><p>Terakhir digabung '+new Date(seb.t).toLocaleString('id-ID',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})+'.</p><div class="cdg-t"><button type="button" class="btn alt sm" data-c="batal">Batalkan penggabungan</button></div></div>':'')+'</section></div>';
 const kabar=(n,t,j)=>{const e=$('#cdg-s'+n);if(!e)return;e.className='cdg-s'+(j?' '+j:'');e.textContent=t};
 if(baruSaja==='jadi')kabar(2,'Progres sudah digabung.','jadi');else if(baruSaja==='batal')kabar(2,'Penggabungan dibatalkan. Progres kembali seperti sebelumnya.','jadi');
 const nama='progres-ur.learning-'+hariIni()+'.txt',isi=()=>'Progres ur.learning, disimpan '+hariIni()+'\r\nCara membuka: masuk ke ur.learning, pilih Simpan progres di lobi, lalu pilih file ini atau tempel kode di bawah.\r\n\r\n'+buatKode()+'\r\n';
 const berkas=()=>new File([isi()],nama,{type:'text/plain'});
 try{const b=$('[data-c=kirim]');if(b&&matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[berkas()]}))b.hidden=false}catch(_){}
 let siap=null;
 const periksa=x=>{siap=null;$('#cdg-h').innerHTML='';try{const r=bacaKode(x);siap=r.d;const a=ringkas(semua()),z=ringkas(nanti(r.d)),beda=z.some(([n,j])=>(a.find(q=>q[0]===n)||[0,0])[1]!==j);kabar(2,'');
   $('#cdg-h').innerHTML='<label>'+(beda?'Setelah digabung':'Isinya tidak lebih maju dari yang ada di sini')+(r.t?' (disimpan '+r.t.split('-').reverse().join('-')+')':'')+'</label>'+baris(z,a)+'<div class="cdg-t"><button type="button" class="btn" data-c="gabung">Gabungkan progres</button></div>';$('[data-c=gabung]').focus({preventScroll:true});$('#cdg-h').scrollIntoView({block:'nearest'})}
  catch(e){kabar(2,e.message,'gagal')}};
 const ulang=s=>{try{sessionStorage.setItem('ur-gabung',s)}catch(_){}location.reload()};
 const pilih=$('#cdg-f');if(pilih)pilih.onchange=async()=>{const f=pilih.files[0];pilih.value='';if(!f)return;if(f.size>MAKS*2){kabar(2,'File ini terlalu besar untuk file progres.','gagal');return}try{periksa(await f.text())}catch(_){kabar(2,'File ini tidak bisa dibaca. Coba pilih lagi.','gagal')}};
 const salin=async()=>{const k=buatKode(),a=$('#cdg-a');$('#cdg-kode').hidden=false;a.value=k;a.focus({preventScroll:true});a.select();a.setSelectionRange(0,k.length);let ok=false;try{ok=document.execCommand('copy')}catch(_){}if(!ok)try{await navigator.clipboard.writeText(k);ok=true}catch(_){}
  kabar(1,ok?'Kode sudah disalin. Tempel di chat atau catatan.':'Tekan lama kodenya, lalu pilih Salin.',ok?'jadi':'')};
 v.onclick=async e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=b.dataset.c;
  if(c==='file'){const u=URL.createObjectURL(berkas()),a=document.createElement('a');a.href=u;a.download=nama;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);kabar(1,'File '+nama+' disimpan di folder unduhan.','jadi')}
  else if(c==='kirim'){try{await navigator.share({files:[berkas()],title:'Progres ur.learning'});kabar(1,'File sudah dikirim.','jadi')}catch(x){if(x.name!=='AbortError')kabar(1,'File tidak bisa dikirim dari sini. Pakai Salin kode.','gagal')}}
  else if(c==='salin')salin();
  else if(c==='pilih')pilih.click();
  else if(c==='periksa')periksa($('#cdg-b').value);
  else if(c==='gabung'&&siap){try{terapkan(siap);ulang('jadi')}catch(x){kabar(2,x.message,'gagal')}}
  else if(c==='batal')$('#cdg-u').innerHTML='<p>Progres kembali seperti sebelum digabung. Latihan yang dikerjakan setelah itu ikut hilang.</p><div class="cdg-t"><button type="button" class="btn sm" data-c="ya">Batalkan penggabungan</button><button type="button" class="btn alt sm" data-c="tidak">Tidak jadi</button></div>';
  else if(c==='ya'){if(batalkan())ulang('batal')}
  else if(c==='tidak')buka(v)};
 return 'Simpan progres'};
return {buka,buatKode,bacaKode,terapkan,batalkan,gabung,saring,ringkas,semua,nanti,KUNCI,SEBELUM};
})();
