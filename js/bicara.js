/* Pemilih suara bersama untuk semua halaman. Mengutamakan suara perempuan yang alami (Google, Natural, Neural),
   lalu kembali ke suara bawaan perangkat kalau sedang luring atau suara daringnya gagal mulai. */
window.BICARA=(()=>{
const S=window.speechSynthesis,ada=!!S&&'SpeechSynthesisUtterance' in window;
const ALAMI=/google|natural|online|neural|premium|enhanced|siri/i;
const CEWE=/female|us english|perempuan|wanita|gadis|damayanti|siti|zira|aria|jenny|ana\b|ava\b|emma|michelle|samantha|susan|karen|moira|tessa|sonia|libby|sunhi|sun-hi|heami|yuna|nanami|haruka|ayumi|kyoko|xiaoxiao|xiaoyi|huihui|yaoyao|tingting|ting-ting|zariyah|salma|laila|hoda/i;
const COWO=/\bmale|andika|ardi|david|mark\b|guy\b|daniel|alex\b|fred|george|ryan|james|brian|andrew|christopher|eric|roger|steffan|injoon|hyunsu|keita|ichiro|yunxi|yunyang|yunjian|kangkang|hamed|shakir|naayf|maged/i;
const LUCU=/eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|espeak/i;
const HP=/android|iphone|ipad/i.test((window.navigator&&navigator.userAgent)||'');
let mati=0,op=0,jaga=0,putus=null,pita=null;const hidup=[];
const norma=l=>String(l||'').replace('_','-').toLowerCase();
const daftar=()=>{if(!ada)return [];try{return S.getVoices()||[]}catch(_){return []}};
const daring=()=>(!window.navigator||navigator.onLine!==false)&&Date.now()>mati;
const jenis=v=>CEWE.test(v.name)?'p':COWO.test(v.name)?'l':'';
/* o.pria: cari suara laki-laki (dialog Inggris). o.lokal: hanya suara bawaan perangkat. */
function pilih(lang,o={}){
 const L=norma(lang),net=daring()&&!o.lokal;let best=null,top=-1e9;
 for(const v of daftar()){
  const l=norma(v.lang);if(l.slice(0,2)!==L.slice(0,2)||(v.localService===false&&!net))continue;
  const j=jenis(v),n=(l===L?20:0)+(ALAMI.test(v.name)?30:0)+(j?(j==='l')===!!o.pria?25:-25:0)+(v.localService===false?2:0)-(LUCU.test(v.name)?80:0);
  if(n>top){top=n;best=v}
 }
 return best;
}
/* Benar kalau perangkat punya suara yang lebih enak daripada klip MP3 lama. */
const bagus=lang=>{const v=pilih(lang);return !!v&&!LUCU.test(v.name)&&(ALAMI.test(v.name)||HP)};
/* Suara daring berhenti sendiri pada teks panjang, jadi dibacakan per kalimat. */
function potong(t){
 const out=[];let b='';
 for(const k of String(t).replace(/\s+/g,' ').trim().match(/[^.!?…]+(?:[.!?…]+(?=\s|$)|[.!?…]|$)+\s*/g)||[]){
  if(b&&(b+k).length>150){out.push(b.trim());b=''}b+=k;
  while(b.length>190){let i=b.lastIndexOf(', ',180);if(i<60)i=b.lastIndexOf(' ',180);if(i<1)i=180;out.push(b.slice(0,i+1).trim());b=b.slice(i+1)}
 }
 if(b.trim())out.push(b.trim());return out;
}
const diam=()=>{const p=putus;putus=null;if(p)setTimeout(p,0);op++;clearTimeout(jaga);hidup.length=0;if(pita)try{pita.pause()}catch(_){}if(ada)try{S.cancel()}catch(_){}};
/* isi: [{t:teks, l:bahasa, r:laju, n:nada, pria}] · o: {selesai, gagal, putus (dihentikan sebelum habis)} */
function putar(isi,o={}){
 const gagal=o.gagal||(()=>{}),selesai=o.selesai||(()=>{});
 if(!ada){gagal();return false}
 diam();const id=op,q=isi.flatMap(x=>potong(x.t).map(t=>({...x,t})));
 if(!q.length){selesai();return true}
 const punya=daftar().length;if(punya&&q.some(x=>!pilih(x.l,x))){gagal();return false}
 let i=0;putus=o.putus||null;
 const main=lokal=>{
  if(id!==op)return;if(i>=q.length){hidup.length=0;putus=null;selesai();return}
  const x=q[i],v=pilih(x.l,{pria:x.pria,lokal}),net=!!v&&v.localService===false;
  if(punya&&!v){op++;gagal();return}
  let usai=false;
  const lanjut=()=>{if(usai||id!==op)return;usai=true;clearTimeout(jaga);i++;main(lokal)};
  const jatuh=()=>{if(usai||id!==op)return;usai=true;clearTimeout(jaga);
   if(net){mati=Date.now()+60000;try{S.cancel()}catch(_){}main(true)}else{op++;gagal()}};
  try{
   const u=new window.SpeechSynthesisUtterance(x.t);hidup.push(u);
   u.lang=x.l;u.rate=x.r||.95;u.volume=1;u.pitch=x.n||1;if(v)u.voice=v;
   u.onstart=()=>clearTimeout(jaga);u.onend=lanjut;
   u.onerror=e=>{if(e&&(e.error==='canceled'||e.error==='interrupted')){if(!usai&&id===op){usai=true;clearTimeout(jaga);op++}return}jatuh()};
   clearTimeout(jaga);if(net)jaga=setTimeout(jatuh,3500);
   if(S.paused)S.resume();S.speak(u);
  }catch(_){jatuh()}
 };
 main(false);return true;
}
/* Nada sedikit dinaikkan supaya ceria; suara laki-laki dibiarkan apa adanya karena jadi aneh kalau dinaikkan. */
const ceria=l=>{const v=pilih(l);return v&&jenis(v)==='l'?1:1.12};
const ucap=(t,l='id-ID',o={})=>putar([{t,l,r:o.r||.95,n:o.n||ceria(l)}],o);
/* ---- rekaman suara AI yang ikut di dalam aplikasi, jadi sama di semua perangkat dan jalan di APK. Daftarnya di rekaman.js,
   isinya di rekaman-N.js dan bukan .mp3, karena pengunduh seperti IDM mencegat setiap permintaan .mp3 ---- */
const VR='2.7.1',isi={},paket={};
/* nama panjang dipotong dan diberi kode, supaya tidak melewati batas panjang alamat di Windows */
const ringkas=k=>{if(k.length<=44)return k;let h=0;for(const c of k)h=h*31+c.charCodeAt(0)>>>0;return k.slice(0,36)+'-'+h.toString(36)};
const nama=(t,l)=>{const s=String(t).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),k=ringkas((norma(l).slice(0,2)==='id'?'id-':'')+s);return s&&window.REKAMAN&&window.REKAMAN.has(k)?k:''};
const pak=o=>{Object.assign(isi,o)};
/* APK mengirim isi kosong untuk berkas yang tidak ada, jadi isinya yang diperiksa, bukan hanya onload. */
const ambil=k=>{if(isi[k])return Promise.resolve();const n=window.REKAMAN.get(k);
 return paket[n]=paket[n]||new Promise((ok,no)=>{const s=document.createElement('script'),f=()=>{delete paket[n];s.remove();no(Error('rekaman '+n))};
  s.src='js/rekaman-'+n+'.js?v='+VR;s.async=true;s.onload=()=>isi[k]?ok():f();s.onerror=f;document.head.appendChild(s)})};
/* Putar rekaman kalau ada. Kalau tidak ada, gagal dimuat, atau macet, dibacakan suara perangkat. */
function klip(t,l='id-ID',o={}){
 const k=nama(t,l);if(!k||typeof window.Audio!=='function')return ucap(t,l,o);
 diam();const id=op,batal=()=>{if(id===op)ucap(t,l,o)};
 const main=()=>{if(id!==op)return;try{
  const a=pita||(pita=new window.Audio());
  a.onplaying=()=>{if(id===op)clearTimeout(jaga)};a.onended=()=>{if(id===op){clearTimeout(jaga);if(o.selesai)o.selesai()}};a.onerror=batal;
  a.src='data:audio/mpeg;base64,'+isi[k];const p=a.play();if(p&&p.catch)p.catch(batal);
 }catch(_){batal()}};
 jaga=setTimeout(batal,4000);if(isi[k])main();else ambil(k).then(main,batal);
 return true;
}
/* Ambil rekaman lebih dulu supaya langsung bunyi saat diketuk. */
const siap=(teks,l='id-ID')=>{if(!window.document||window.navigator&&navigator.connection&&navigator.connection.saveData)return;
 for(const t of teks){const k=nama(t,l);if(k)ambil(k).catch(()=>{})}};
/* iPhone dan iPad baru mengizinkan suara otomatis setelah pemutarnya dipakai sekali lewat sentuhan. */
if(window.document&&window.navigator&&(/iphone|ipad/i.test(navigator.userAgent)||/macintosh/i.test(navigator.userAgent)&&navigator.maxTouchPoints>1))
 document.addEventListener('click',()=>{if(pita)return;try{pita=new window.Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=');const p=pita.play();if(p&&p.catch)p.catch(()=>{})}catch(_){}},{once:true,capture:true});
daftar();
return {ada,pilih,bagus,potong,putar,ucap,klip,siap,nama,pak,diam};
})();
