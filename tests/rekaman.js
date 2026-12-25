/* Rekaman suara AI: tiap kalimat Pre-school dan kata Kelas Buddy punya berkas, dan pemutarnya pindah ke suara perangkat kalau rekaman gagal. */
const fs=require('fs'),path=require('path'),D=require('./rekaman-daftar.js'),dir=path.join(__dirname,'../audio/kids');let n=0,bad=0;
const cek=(a,b,m)=>{n++;if(JSON.stringify(a)!==JSON.stringify(b)){bad++;console.log('SALAH',m,JSON.stringify(a),'seharusnya',JSON.stringify(b))}};
const isi=f=>fs.readFileSync(path.join(__dirname,'../js',f),'utf8');
delete global.REKAMAN;new Function(isi('rekaman.js'))();const R=global.REKAMAN;
function buat({audio='ok',tts=true}={}){
 const log=[],T=[];class Audio{set src(s){this._s=s}get src(){return this._s}pause(){log.push('jeda')}play(){log.push('klip '+this._s.split('/').pop().split('?')[0]);if(audio==='ok')this.onplaying();if(audio==='tolak')return {catch:f=>f()};if(audio==='hilang')this.onerror()}}
 const S={getVoices:()=>[{name:'Google Bahasa Indonesia',lang:'id-ID',localService:true}],cancel(){},resume(){},speak(u){log.push('baca '+u.text);u.onstart();u.onend()}},w={REKAMAN:R,Audio,navigator:{userAgent:'Windows',onLine:true}};
 if(tts){w.speechSynthesis=S;w.SpeechSynthesisUtterance=class{constructor(t){this.text=t}}}
 const B=new Function('window','navigator','setTimeout','clearTimeout',isi('bicara.js')+';return window.BICARA')(w,w.navigator,(f,ms)=>T.push(f),i=>{T[i-1]=()=>{}});
 return {B,log,waktu(){T.splice(0).forEach(f=>f())},lihat:()=>log.filter(x=>x!=='jeda')};
}
const {B}=buat(),nama=[...D.id.map(t=>[t,B.nama(t,'id-ID')]),...D.en.map(t=>[t,B.nama(t,'en-US')])];
cek(nama.filter(x=>!x[1]).map(x=>x[0]),[],'teks tanpa rekaman');
cek([...R].filter(k=>!/^[a-z0-9-]+$/.test(k)||!fs.existsSync(path.join(dir,k+'.mp3'))||fs.statSync(path.join(dir,k+'.mp3')).size<1000),[],'berkas hilang atau rusak');
const ada=new Set(nama.map(x=>x[1]));cek([...R].filter(k=>!ada.has(k)),[],'rekaman yang tidak dipakai');cek(fs.readdirSync(dir).filter(f=>!R.has(f.replace('.mp3',''))),[],'berkas di luar daftar');
{const x=buat();let s=0;x.B.klip('Hebat!','id-ID',{selesai:()=>s++});cek(x.lihat(),['klip id-hebat.mp3'],'memakai rekaman');x.waktu();cek(x.lihat().length,1,'tidak dibaca dua kali')}
for(const a of ['hilang','tolak']){const x=buat({audio:a});x.B.klip('Hebat!','id-ID');cek(x.lihat(),['klip id-hebat.mp3','baca Hebat!'],a+': suara perangkat')}
{const x=buat({audio:'macet'});x.B.klip('Hebat!','id-ID');x.waktu();cek(x.lihat(),['klip id-hebat.mp3','baca Hebat!'],'macet: suara perangkat')}
{const x=buat({audio:'macet'});x.B.klip('Hebat!','id-ID');x.B.diam();x.waktu();cek(x.lihat(),['klip id-hebat.mp3'],'dihentikan: tidak bersuara lagi');cek(x.log.at(-1),'jeda','rekaman ikut berhenti')}
{const x=buat();x.B.klip('Kalimat yang belum direkam.','id-ID');cek(x.lihat(),['baca Kalimat yang belum direkam.'],'tanpa rekaman')}
{const x=buat({audio:'hilang',tts:false});let g=0;x.B.klip('red','en-US',{gagal:()=>g++});cek([x.lihat(),g],[['klip red.mp3'],1],'tanpa suara sama sekali: gagal sekali')}
{const x=buat({tts:false});x.B.klip('red','en-US');cek(x.lihat(),['klip red.mp3'],'APK tanpa suara perangkat tetap bunyi')}
console.log(JSON.stringify({test:'rekaman',berkas:R.size,pemeriksaan:n,bad}));if(bad)process.exitCode=1;
