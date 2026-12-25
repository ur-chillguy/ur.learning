'use strict';
// Jalankan: node tests/courses.js. Memeriksa bank soal dan pembuat soal semua kursus baru.
const fs=require('fs');global.window=global;global.localStorage={getItem(){return null},setItem(){}};global.document={};
const load=f=>new Function(fs.readFileSync(f,'utf8'))();load('js/ui.js');load('js/kids-data.js');load('js/gambar.js');load('js/course.js');
for(const f of fs.readdirSync('js').filter(f=>/^(lang|math|sains|komputer)/.test(f)).map(f=>f.slice(0,-3)).sort().map(f=>f+'.js'))load('js/'+f);
const T=KK.courseTools;let bad=0,nq=0,nu=0;const E=(...a)=>{bad++;console.log('BAD',...a)};
const strip=s=>String(s);
// nilai pecahan pada pilihan tidak boleh sama dengan jawaban benar
const val=s=>{const m=/^(−?)<span class="frac"><i>(−?\d+)<\/i><i>(\d+)<\/i><\/span>$/.exec(s);if(m)return (m[1]?-1:1)*Number(m[2].replace('−','-'))/m[3];return /^−?\d+(,\d+)?$/.test(s)?Number(s.replace('−','-').replace(',','.')):null};
for(const c of Object.values(KK.C)){const ids=new Set();for(const u of T.units(c)){nu++;if(ids.has(u.id))E('dup',u.id);ids.add(u.id);if(!u.th.length)E('theory',u.id);
 for(const s of [...(u.c||[]),...(u.q||[])]){const q=T.parse(s);nq++;if(q.type==='ord'){if(!q.e)E(u.id,q.q);continue}if(q.o.length<2||!q.e||new Set(q.o).size!==q.o.length||q.o.some(x=>!x))E(u.id,s)}
 if(u.v)for(const v of u.v)if(v.length<2||!v[0]||!v[1])E('v',u.id,v);
 if(u.d&&u.d.some(d=>d.length!==3))E('d',u.id);
 if(!u.v&&!u.g&&(u.c.length<3||u.q.length<5))E('bank',u.id,u.c.length,u.q.length);
 for(let i=0;i<(u.g?400:25);i++)for(const h of [false,true]){const m=T.make(c,u,5,h);if(h&&u.uji&&m.some(q=>q.type!=='lab'||!q.t&&q.lab!=='robot'))E('uji',u.id);if(m.length<5)E('short',u.id,h,m.length);
  for(const q of m){if(q.o){const r=val(String(q.o[0]));if(r!==null&&q.o.slice(1).some(x=>{const v=val(String(x));return v!==null&&Math.abs(v-r)<1e-9}))E('equal',u.id,q.q,q.o);if(q.o.length<2||new Set(q.o.map(strip)).size!==q.o.length||q.o.some(x=>x===undefined||x===''||/NaN|undefined|Infinity/.test(x)))E('opts',u.id,h,q.q,q.o)}else if(q.type==='ord'){if(!c.lang&&q.a.length<3||c.id==='komputer'&&new Set(q.a).size!==q.a.length)E('ord',u.id,q.q)}else if(q.type==='lab'){if(!KK.labs[q.lab])E('lab',u.id,q.lab)}else if(!Number.isInteger(q.a))E('num',u.id,q.q,q.a);if(!q.q||/NaN|undefined/.test(q.q+q.e+(q.vis||'')))E('txt',u.id,q.q,q.e)}if(bad>25)process.exit(1)}
 T.rec(c.id).last=[...T.rec(c.id).last,u.id].slice(-7);const k=T.checkin(c);if(k.length<10||k.length>15)E('ci',u.id,k.length)}}
console.log({units:nu,authored:nq,bad,courses:Object.fromEntries(Object.values(KK.C).map(c=>[c.id,c.levels.map(l=>l.id+':'+l.units.length).join(' ')]))});
if(bad)process.exit(1);
for(const f of ['komputer.js','bicara.js','rekaman.js','cadangan.js'])require('child_process').execFileSync(process.execPath,[require('path').join(__dirname,f)],{stdio:'inherit'});
