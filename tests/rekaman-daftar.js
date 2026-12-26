/* Semua teks yang diucapkan Pre-school (id) dan Kelas Buddy (en). Dipakai pembuat rekaman dan tes rekaman. */
const fs=require('fs'),path=require('path');global.window=global;
const el=()=>({style:{},append(){},appendChild(){},classList:{add(){},remove(){}}});
global.document={createElement:el,head:el(),body:el(),documentElement:el(),addEventListener(){},querySelector:()=>null};
const mem={};global.localStorage={getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=v};
const baca=f=>fs.readFileSync(path.join(__dirname,'../js',f+'.js'),'utf8');
for(const f of ['ui','kids-data','gambar','pra','pra-data'])new Function(baca(f))();
const id=new Set(),en=new Set(['Hello, little explorer!']),kegiatan=[],dunia=[];let kini=null;
const lisan=s=>/^[:~#@%_|$¤^!]/.test(s)?'':s,tambah=(...a)=>a.forEach(t=>{t=String(t||'').trim();if(t){id.add(t);if(kini)kini.push(t)}});
/* kalimat tetap: tiap say('…') di mesin kegiatan, kata pujian, warna, angka, dan benda di taman */
const S=baca('pra'),kutip=s=>[...s.matchAll(/'((?:[^'\\]|\\.)+)'/g)].map(m=>m[1]);
for(const m of S.matchAll(/say\(([^;}]*)\)/g))tambah(...kutip(m[1]).filter(t=>/[.!]$/.test(t)));
tambah(...kutip(S.match(/puji=\(\)=>pick\(\[(.*?)\]\)/)[1]),...[...S.match(/WARNA=\[(.*?)\]\];/)[1].matchAll(/\['([^']+)'/g)].map(m=>m[1]),...kutip(S.match(/ANGKA=\[(.*?)\]/)[1]));
for(const m of baca('pra-taman').matchAll(/^ \w+:\['([^']+)','[-\d. ]+'/gm))tambah(m[1]+'!');
const tetap=[...id];
for(const u of [4,5,6])for(const b of ['a','b','c'])for(const d of KK.PRA[u][b])for(const [j,ins,...p] of d.slice(2)){kegiatan.push(kini=[]);tambah(ins);for(const x of p){
 if(Array.isArray(x)&&(j==='pilih'||j==='cerita')){const m=String(x[0]||'').match(/!([^&]+)/);tambah(m&&m[1],lisan(x[1]))}
 else if(j==='cerita')tambah(x.split(' / ')[1]);
 else if(j==='padan')x.forEach(y=>tambah(lisan(y.split(' = ')[0])));
 else if(j==='urut')x.forEach(y=>tambah(lisan(y)));
 else if(j==='susun'){const a=x[1].split(' '),k=a.length>2&&a.some(y=>y.length>3)||/[.?!]$/.test(x[1]);tambah(...a,a.join(k?' ':''))}
 else if(j==='tebal')tambah(x.split('/')[0]);
 else if(j==='titik'){const [n,m]=x.split('/');KK.pra.TITIK[n].forEach((_,i)=>tambah(m==='abc'?'ABCDEFGHIJ'[i]:i+1))}
 else if(j==='cari')tambah(lisan(x[0]))}}
for(const w of KK.KIDS.worlds){const n=[];dunia.push(n);for(const x of w.words){n.push(x.en);if(x.example)n.push(x.en+' — '+x.example)}n.forEach(t=>en.add(t))}
module.exports={id:[...id],en:[...en],tetap,kegiatan,dunia};
if(require.main===module)console.log(JSON.stringify({id:[...id],en:[...en]}));
