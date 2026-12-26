/* Rekaman suara AI: tiap kalimat Pre-school dan kata Kelas Buddy punya berkas, dan pemutarnya pindah ke suara perangkat kalau rekaman gagal. */
const fs=require('fs'),path=require('path'),D=require('./rekaman-daftar.js'),dir=path.join(__dirname,'../audio/kids');let n=0,bad=0;
const cek=(a,b,m)=>{n++;if(JSON.stringify(a)!==JSON.stringify(b)){bad++;console.log('SALAH',m,JSON.stringify(a),'seharusnya',JSON.stringify(b))}};
const isi=f=>fs.readFileSync(path.join(__dirname,'../js',f),'utf8');
delete global.REKAMAN;new Function(isi('rekaman.js'))();const R=global.REKAMAN;
const paket={};for(const f of fs.readdirSync(path.join(__dirname,'../js')).filter(f=>/^rekaman-\d+\.js$/.test(f)))new Function('window','BICARA',isi(f))({BICARA:1},{pak:o=>paket[f]=o});
/* isi: 'ada' paket terunduh, 'kosong' APK mengirim berkas kosong, 'putus' gagal diunduh, 'macet' tidak pernah selesai */
function buat({audio='ok',tts=true,unduh='ada'}={}){
 const log=[],T=[],minta=[];class Audio{set src(s){this._s=s}get src(){return this._s}pause(){log.push('jeda')}play(){log.push('klip '+(NAMA.get(this._s.split(',')[1])||'?'));if(audio==='ok')this.onplaying();if(audio==='tolak')return {catch:f=>f()};if(audio==='hilang')this.onerror()}}
 const S={getVoices:()=>[{name:'Google Bahasa Indonesia',lang:'id-ID',localService:true}],cancel(){},resume(){},speak(u){log.push('baca '+u.text);u.onstart();u.onend()}},w={REKAMAN:R,Audio,navigator:{userAgent:'Windows',onLine:true},addEventListener(){}};
 if(tts){w.speechSynthesis=S;w.SpeechSynthesisUtterance=class{constructor(t){this.text=t}}}
 const doc={addEventListener(){},createElement:()=>({remove(){}}),head:{appendChild(s){const f=s.src.split('/').pop().split('?')[0];minta.push(s.src);Promise.resolve().then(()=>{if(unduh==='ada')w.BICARA.pak(paket[f]);if(unduh==='putus')s.onerror();else if(unduh!=='macet')s.onload()})}}};w.document=doc;
 const B=new Function('window','navigator','document','setTimeout','clearTimeout',isi('bicara.js')+';return window.BICARA')(w,w.navigator,doc,(f,ms)=>T.push(f),i=>{T[i-1]=()=>{}});
 return {B,log,minta,async tunggu(){for(let i=0;i<9;i++)await null},waktu(){T.splice(0).forEach(f=>f())},lihat:()=>log.filter(x=>x!=='jeda')};
}
const NAMA=new Map(Object.values(paket).flatMap(o=>Object.entries(o).map(([k,b])=>[b,k])));
(async()=>{
const {B}=buat(),nama=[...D.id.map(t=>[t,B.nama(t,'id-ID')]),...D.en.map(t=>[t,B.nama(t,'en-US')])];
cek(nama.filter(x=>!x[1]).map(x=>x[0]),[],'teks tanpa rekaman');
const K=[...R.keys()];
cek(K.filter(k=>!/^[a-z0-9-]+$/.test(k)||!fs.existsSync(path.join(dir,k+'.mp3'))||fs.statSync(path.join(dir,k+'.mp3')).size<1000),[],'berkas hilang atau rusak');
const ada=new Set(nama.map(x=>x[1]));cek(K.filter(k=>!ada.has(k)),[],'rekaman yang tidak dipakai');cek(fs.readdirSync(dir).filter(f=>!R.has(f.replace('.mp3',''))),[],'berkas di luar daftar');
cek(K.filter(k=>(paket['rekaman-'+R.get(k)+'.js']||{})[k]!==fs.readFileSync(path.join(dir,k+'.mp3')).toString('base64')),[],'paket tidak sama dengan rekamannya: jalankan node tests/rekaman-pak.js');
cek(fs.readdirSync(path.join(__dirname,'../js')).filter(f=>/audio\/kids/.test(isi(f))),[],'js/ meminta berkas .mp3');
{const x=buat();let s=0;x.B.klip('Hebat!','id-ID',{selesai:()=>s++});await x.tunggu();cek(x.lihat(),['klip id-hebat'],'memakai rekaman');x.waktu();cek(x.lihat().length,1,'tidak dibaca dua kali');x.B.klip('Hebat!','id-ID');cek([x.lihat().length,x.minta.length],[2,1],'kedua kali langsung bunyi tanpa mengunduh lagi')}
for(const a of ['hilang','tolak']){const x=buat({audio:a});x.B.klip('Hebat!','id-ID');await x.tunggu();cek(x.lihat(),['klip id-hebat','baca Hebat!'],a+': suara perangkat')}
for(const u of ['kosong','putus']){const x=buat({unduh:u});x.B.klip('Hebat!','id-ID');await x.tunggu();cek(x.lihat(),['baca Hebat!'],u+': suara perangkat');x.B.klip('Hebat!','id-ID');cek(x.minta.length,2,u+': dicoba lagi berikutnya')}
{const x=buat({audio:'macet'});x.B.klip('Hebat!','id-ID');await x.tunggu();x.waktu();cek(x.lihat(),['klip id-hebat','baca Hebat!'],'macet: suara perangkat')}
{const x=buat({unduh:'macet'});x.B.klip('Hebat!','id-ID');await x.tunggu();x.waktu();cek(x.lihat(),['baca Hebat!'],'unduhan macet: suara perangkat')}
{const x=buat({audio:'macet'});x.B.klip('Hebat!','id-ID');await x.tunggu();x.B.diam();x.waktu();cek(x.lihat(),['klip id-hebat'],'dihentikan: tidak bersuara lagi');cek(x.log.at(-1),'jeda','rekaman ikut berhenti')}
{const x=buat();x.B.klip('Hebat!','id-ID');x.B.diam();await x.tunggu();x.waktu();cek(x.lihat(),[],'dihentikan saat mengunduh: tidak bersuara')}
{const x=buat();x.B.klip('Kalimat yang belum direkam.','id-ID');cek(x.lihat(),['baca Kalimat yang belum direkam.'],'tanpa rekaman')}
{const x=buat({audio:'hilang',tts:false});let g=0;x.B.klip('red','en-US',{gagal:()=>g++});await x.tunggu();cek([x.lihat(),g],[['klip red'],1],'tanpa suara sama sekali: gagal sekali')}
{const x=buat({tts:false});x.B.klip('red','en-US');await x.tunggu();cek(x.lihat(),['klip red'],'APK tanpa suara perangkat tetap bunyi')}
{const x=buat();x.B.siap(['Hebat!','Betul!','tidak ada']);cek(x.minta.length,1,'satu paket cukup diunduh sekali');cek(x.minta.every(s=>/^js\/rekaman-\d+\.js\?v=[\d.]+$/.test(s)),true,'alamat paket')}
console.log(JSON.stringify({test:'rekaman',berkas:R.size,pemeriksaan:n,bad}));if(bad)process.exitCode=1;
})();
