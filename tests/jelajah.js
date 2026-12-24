'use strict';
// Jalankan: node tests/jelajah.js. Memeriksa isi Jelajah 3D tanpa menggambar: alamat, teks, dan pintu antar tempat.
const fs=require('fs'),vm=require('vm'),path=require('path'),dir=path.join(__dirname,'..','js');
const palsu=()=>{const f=function(){};const p=new Proxy(f,{get:(o,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:k==='prototype'?f.prototype:k==='length'?0:p,set:()=>true,apply:()=>p,construct:()=>p});return p};
const kembar=[],w={console:{...console,error:(...q)=>{if(/ID benda kembar/.test(q[0]))kembar.push(q[0].split(': ')[1]);console.error(...q)}},atob,performance,setTimeout,clearTimeout,navigator:{hardwareConcurrency:8},innerWidth:1280,innerHeight:800,devicePixelRatio:1,location:{hash:''},localStorage:{getItem:()=>null,setItem(){}},document:palsu(),addEventListener(){},removeEventListener(){},requestAnimationFrame(){},cancelAnimationFrame(){},THREE:palsu(),KK:{ui:palsu()}};
w.window=w;vm.createContext(w);
const home=fs.readFileSync(path.join(dir,'home.js'),'utf8'),files=/jelajah:\[([^\]]+)\]/.exec(home)[1].match(/[\w-]+/g);
for(const f of files)vm.runInContext(fs.readFileSync(path.join(dir,f+'.js'),'utf8'),w,{filename:f+'.js'});
let bad=0;const salah=(...a)=>{console.error('BAD',...a);bad++};
const J=w.KK.J,ids=Object.keys(J.SP),teks=s=>typeof s==='string'&&s.trim().length>1&&!/undefined|NaN|\[object/.test(s);
const ada=h=>{const [a,b]=h.split('/');if(!J.DEF[a])return false;return a!=='dekat'||!!J.SP[b]};
for(const id of ids){const s=J.SP[id];
 if(!teks(s.t))salah(id,'nama');if(typeof s.make!=='function')salah(id,'tanpa bentuk');
 if(!Array.isArray(s.info)||!s.info.length||!s.info.every(teks))salah(id,'penjelasan');
 for(const f of s.facts||[])if(!(Array.isArray(f)&&f.length===2&&f.every(x=>teks(x+' ')||/^\d+$/.test(x))))salah(id,'fakta',JSON.stringify(f));
 for(const p of Array.isArray(s.parts)?s.parts:[])if(!teks(p[0])||!Array.isArray(p[1])||p[1].length!==3||p[1].some(v=>typeof v!=='number'||v!==v)||!teks(p[2]))salah(id,'bagian',p[0])}
if(ids.length<140)salah('jumlah benda',ids.length);
/* data anatomi: tiap bagian yang ditunjuk harus ada, dan kredit lisensinya ikut */
for(const f of ['tulang','otot','organ','otak','pembuluh','kulit']){const t=fs.readFileSync(path.join(dir,'anatomi-'+f+'.js'),'utf8');if(!/BodyParts3D/.test(t.slice(0,600))||!/CC BY 4\.0/.test(t.slice(0,600)))salah('kredit anatomi',f);vm.runInContext(t,w,{filename:'anatomi-'+f+'.js'})}
for(const id of ids){const s=J.SP[id];for(const f of s.perlu||[])if(!w.KK.ANA[f])salah(id,'data anatomi',f);if(typeof s.parts==='function'){let p=[];try{p=s.parts()}catch(e){salah(id,'bagian',e.message)}if(p.length<3)salah(id,'bagian kurang');for(const q of p)if(!teks(q[0])||!Array.isArray(q[1])||q[1].some(v=>typeof v!=='number'||v!==v||Math.abs(v)>2)||!teks(q[2]))salah(id,'bagian',q[0])}}
if(kembar.length)salah('ID kembar',kembar.join(', '));
/* foto asli: tiap benda close-up punya foto, dan tiap foto punya pembuat, lisensi, dan sumber */
{const f=path.join(dir,'potret.js');vm.runInContext(fs.readFileSync(f,'utf8'),w,{filename:'potret.js'});const P=w.KK.POTRET,g=new Set(Object.values(P.k).map(m=>m[0]));for(const n of g)vm.runInContext(fs.readFileSync(path.join(dir,'potret-'+n+'.js'),'utf8'),w,{filename:'potret-'+n+'.js'});
for(const id of ids)if(!P.k[id]&&!P.k[P.alias[id]])salah('foto',id);for(const k in P.alias)if(!P.k[P.alias[k]])salah('alias foto',k);
for(const k in P.k){const m=P.k[k];if(!/^UklGR/.test(P.d[k]||''))salah('isi foto',k);if(!(m[1]>60&&m[2]>60)||!teks(m[4])||!/^File:/.test(m[6]))salah('data foto',k);if(/^CC BY/.test(m[4])&&(!teks(m[3])||!/^https:\/\/creativecommons\.org\//.test(m[5])))salah('kredit foto',k)}}
const nama={};for(const id of ids){const t=J.SP[id].t;if(nama[t])salah('nama kembar',t,nama[t],id);nama[t]=id}
/* semua pintu di kode harus menuju tempat yang ada, dan setiap tempat bisa naik sampai tata surya */
const src=files.map(f=>fs.readFileSync(path.join(dir,f+'.js'),'utf8')).join('\n');
for(const m of src.matchAll(/\bgo:'([a-z/]+)'/g))if(!ada(m[1]))salah('pintu',m[1]);
const lobi=fs.readFileSync(path.join(dir,'lobi.js'),'utf8'),tmp=[...(/const TEMPAT=(\[\[.*?\]\]\]\]);/.exec(lobi)||[])[1].matchAll(/\['([a-z/]+)','([^']+)'\]/g)];
if(tmp.length!==22)salah('ubin beranda',tmp.length);for(const m of tmp)if(!ada(m[1]))salah('ubin',m[1]);
for(const k in J.DEF){let d=J.DEF[k],n=0,a=k==='planet'?'bumi':ids[0];while(d&&d.up&&n++<9){const u=(typeof d.up==='function'?d.up(a):d.up).split('/');d=J.DEF[u[0]];a=u[1]}if(d!==J.DEF.surya)salah('jalan pulang',k)}
for(const id of ids){const u=J.DEF.dekat.up(id);if(!ada(u))salah('asal',id,u)}
const foto=path.join(dir,'jelajah-foto.js');
if(fs.existsSync(foto)){const x={KK:{}};x.window=x;vm.runInNewContext(fs.readFileSync(foto,'utf8'),x);for(const m of tmp){const v=x.KK.FOTO[m[1].replace(/[^a-z]/g,'')];if(!v||!/^UklGR/.test(v))salah('foto',m[1])}}else salah('foto beranda belum ada');
/* tiap tempat punya musik dan suara alamnya, dan tiap bunyi yang disebut memang ada */
{const Q=w.KK.suara;for(const k in J.DEF){if(k==='dekat')continue;const L=Q.LK[k];if(!Q.LAGU[Q.tema[k]])salah('musik',k);if(!L){salah('suara alam',k);continue}for(const e of L().e)if(!Q.S[e[0]])salah('bunyi',k,e[0])}for(const [n,b] of [['Harimau Sumatra','auman'],['Burung Camar','camar'],['Kuda Laut','gelembung'],['Karang Tanduk Rusa','gelembung'],['Gajah Sumatra','gajah'],['Ambulans','sirene'],['Kuda','kuda']])if(Q.khasnya(n)!==b)salah('bunyi benda',n,Q.khasnya(n))}
console.log(JSON.stringify({status:bad?'FAIL':'PASS',tempat:Object.keys(J.DEF).length,benda:ids.length,bad}));process.exit(bad?1:0);
