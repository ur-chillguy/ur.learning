/* Memaketkan audio/kids/*.mp3 jadi js/rekaman-N.js. Pengunduh seperti IDM mencegat permintaan .mp3, sedangkan berkas .js tidak,
   dan APK mengambil js/ langsung dari web. Jalankan ulang setiap rekaman diganti: node tests/rekaman-pak.js */
const fs=require('fs'),path=require('path'),D=require('./rekaman-daftar.js'),dir=path.join(__dirname,'../audio/kids'),js=path.join(__dirname,'../js'),MAKS=110000;
global.REKAMAN={has:()=>true};new Function(fs.readFileSync(path.join(js,'bicara.js'),'utf8'))();
const semua=new Set(fs.readdirSync(dir).filter(f=>f.endsWith('.mp3')).map(f=>f.slice(0,-4))),pakai={};
/* yang dipakai di banyak kegiatan disatukan di depan, sisanya urut kegiatan supaya satu kegiatan cukup mengambil sedikit paket */
const urut=[];for(const [l,isi] of [['id-ID',D.kegiatan],['en-US',D.dunia]]){const kel=isi.map(x=>[...new Set(x.map(t=>BICARA.nama(t,l)))].filter(k=>semua.has(k)));
 kel.flat().forEach(k=>pakai[k]=(pakai[k]||0)+1);const sering=Object.keys(pakai).filter(k=>pakai[k]>4&&kel.some(x=>x.includes(k))).sort((a,b)=>pakai[b]-pakai[a]);
 urut.push([...D.tetap.filter(t=>l==='id-ID').map(t=>BICARA.nama(t,l)).filter(k=>semua.has(k)),...sering,...kel.flat()])}
const pak=[],ada=new Set();for(const u of [...urut,[...semua]]){let p=null,n=0;for(const k of u){if(ada.has(k))continue;ada.add(k);const b=fs.readFileSync(path.join(dir,k+'.mp3')).toString('base64');if(!p||n+b.length>MAKS){p=[];pak.push(p);n=0}p.push([k,b]);n+=b.length}}
for(const f of fs.readdirSync(js))if(/^rekaman-\d+\.js$/.test(f))fs.unlinkSync(path.join(js,f));
pak.forEach((p,i)=>fs.writeFileSync(path.join(js,'rekaman-'+(i+1)+'.js'),'/* rekaman suara AI, dibuat dengan Supertonic 3 */\nif(window.BICARA&&BICARA.pak)BICARA.pak('+JSON.stringify(Object.fromEntries(p))+');\n'));
fs.writeFileSync(path.join(js,'rekaman.js'),'/* Daftar rekaman suara AI (dibuat dengan Supertonic 3): baris ke-N ada di rekaman-N.js. Dibuat oleh tests/rekaman-pak.js */\nwindow.REKAMAN=new Map(`'+pak.map(p=>p.map(x=>x[0]).join(' ')).join('\n')+'`.split(\'\\n\').flatMap((b,i)=>b.split(\' \').map(k=>[k,i+1])));\n');
console.log('rekaman',ada.size,'paket',pak.length);
