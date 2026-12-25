/* Pemilih suara: daftar suara tiap perangkat, saat luring, saat suara daring macet, dan teks panjang. */
const fs=require('fs'),path=require('path'),src=fs.readFileSync(path.join(__dirname,'../js/bicara.js'),'utf8');let n=0,bad=0;
const cek=(a,b,m)=>{n++;if(JSON.stringify(a)!==JSON.stringify(b)){bad++;console.log('SALAH',m,JSON.stringify(a),'seharusnya',JSON.stringify(b))}};
function buat(vs,{luring,ua='Windows',macet,galat}={}){
 const log=[],jadwal=[];let gen=0;class U{constructor(t){this.text=t}}
 const S={getVoices:()=>vs,paused:false,cancel(){gen++},resume(){},speak(u){const g=gen;log.push([u.text,u.voice&&u.voice.name,u.pitch]);const r=u.voice&&u.voice.localService===false;
  if(r&&macet)return;jadwal.push(()=>{if(g!==gen)return;if(r&&galat)return u.onerror({error:'network'});u.onstart();u.onend()})}};
 const w={speechSynthesis:S,SpeechSynthesisUtterance:U,navigator:{userAgent:ua,onLine:!luring}},T=[];
 const B=new Function('window','navigator','setTimeout','clearTimeout',src+';return window.BICARA')(w,w.navigator,(f,ms)=>T.push([f,ms]),i=>{if(T[i-1])T[i-1][0]=()=>{}});
 return {B,log,habis(){while(jadwal.length)jadwal.shift()()},waktu(){for(const t of T.splice(0))t[0]();}};
}
const v=(name,lang,l=true)=>({name,lang,localService:l}),nm=x=>x&&x.name;
const chrome=[v('Microsoft David - English (United States)','en-US'),v('Microsoft Zira - English (United States)','en-US'),v('Microsoft Andika - Indonesian (Indonesia)','id-ID'),v('Google US English','en-US',false),v('Google UK English Female','en-GB',false),v('Google UK English Male','en-GB',false),v('Google Bahasa Indonesia','id-ID',false),v('Google 한국의','ko-KR',false)];
const edge=[v('Microsoft Andika - Indonesian (Indonesia)','id-ID'),v('Microsoft Ardi Online (Natural) - Indonesian (Indonesia)','id-ID',false),v('Microsoft Gadis Online (Natural) - Indonesian (Indonesia)','id-ID',false)];
{const {B}=buat(chrome);cek(nm(B.pilih('id-ID')),'Google Bahasa Indonesia','Chrome Indonesia');cek(nm(B.pilih('en-US')),'Google US English','Chrome Inggris');cek(nm(B.pilih('en-US',{pria:true})),'Google UK English Male','dialog laki-laki');cek(B.bagus('en-US'),true,'Buddy memakai suara alami');cek(B.pilih('ar-SA'),null,'Arab tidak ada')}
cek(nm(buat(edge).B.pilih('id-ID')),'Microsoft Gadis Online (Natural) - Indonesian (Indonesia)','Edge memilih suara perempuan');
{const {B}=buat(chrome,{luring:true});cek(nm(B.pilih('id-ID')),'Microsoft Andika - Indonesian (Indonesia)','luring');cek(nm(B.pilih('en-US')),'Microsoft Zira - English (United States)','luring Inggris');cek(B.bagus('en-US'),false,'luring memakai klip')}
cek(buat([v('English United States','en_US')],{ua:'Android 15'}).B.bagus('en-US'),true,'Android');
cek(nm(buat([v('Eddy','id-ID'),v('Damayanti','id-ID')],{ua:'iPhone'}).B.pilih('id-ID')),'Damayanti','iPhone');
for(const mode of ['macet','galat']){const x=buat(chrome,{[mode]:true});let g=0,s=0;x.B.ucap('Halo!','id-ID',{gagal:()=>g++,selesai:()=>s++});if(mode==='macet')x.waktu();x.habis();cek(x.log.map(l=>l[1]),['Google Bahasa Indonesia','Microsoft Andika - Indonesian (Indonesia)'],mode+': pindah ke lokal');cek([g,s],[0,1],mode+': selesai');x.log.length=0;x.B.ucap('Lagi','id-ID');cek(x.log[0][1],'Microsoft Andika - Indonesian (Indonesia)',mode+': tidak mencoba daring lagi');cek(x.log[0][2],1,mode+': nada laki-laki tetap')}
{const x=buat([v('Google 한국의','ko-KR',false)],{galat:true});let g=0;x.B.ucap('안녕','ko-KR',{gagal:()=>g++});x.habis();cek(g,1,'tanpa cadangan: gagal sekali')}
{const x=buat(chrome);let g=0;cek(x.B.ucap('مرحبا','ar-SA',{gagal:()=>g++}),false,'bahasa tak ada');cek(g,1,'bahasa tak ada: gagal')}
{const x=buat(chrome);let p=0,s=0;x.B.putar([{t:'Satu. ',l:'id-ID'},{t:'Two.',l:'en-US'}],{selesai:()=>s++});x.habis();cek(x.log.map(l=>l[1]),['Google Bahasa Indonesia','Google US English'],'dua bahasa berurutan');cek(s,1,'selesai sekali');
 x.B.ucap('Lama','id-ID',{putus:()=>p++,selesai:()=>s++});x.B.ucap('Baru','id-ID');x.waktu();x.habis();cek([p,s],[1,1],'ucapan lama diputus')}
{const {B}=buat(chrome),t='Daun membuat makanan dari cahaya, air, dan udara. Tingginya 3.50 meter! '.repeat(12)+'kata '.repeat(120),q=B.potong(t);cek(q.join(' ').replace(/\s+/g,''),t.replace(/\s+/g,''),'tidak ada kata hilang');cek(q.every(k=>k.length<=200),true,'potongan pendek');cek(B.potong(''),[],'kosong');cek(B.potong('안녕하세요'),['안녕하세요'],'Korea');cek(B.potong('...'.length?'Ayo...':'' ),['Ayo...'],'titik tiga')}
console.log(JSON.stringify({test:'bicara',pemeriksaan:n,bad}));if(bad)process.exitCode=1;
