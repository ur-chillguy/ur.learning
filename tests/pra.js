/* Periksa isi Pre-school: jumlah hari, ikon, jawaban, dan huruf yang bisa ditebalkan. */
const fs=require('fs'),path=require('path');global.window=global;
const el=()=>({style:{},append(){},appendChild(){},classList:{add(){},remove(){}}});
global.document={createElement:el,head:el(),body:el(),documentElement:el(),addEventListener(){},querySelector:()=>null};
const mem={};global.localStorage={getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=v};
for(const f of ['ui','kids-data','gambar','pra','pra-data'])new Function(fs.readFileSync(path.join(__dirname,'../js',f+'.js'),'utf8'))();
const Q=KK.pra,bad=[],jenis={};let n=0,langkah=0;
const tok=(s,w)=>{for(const t of String(s).split(' & ')){const c=t[0],r=t.slice(1);if(c===':'||c==='~'){if(!Q.has(r.split('*')[0]))bad.push(w+' ikon '+r)}else if(c==='#'){const m=r.match(/^(\d+)([a-z]+)$/);if(!m||!Q.has(m[2]))bad.push(w+' jumlah '+r)}else if(c==='^')for(const x of r.replace('^','').split(',')){const m=x.match(/^([a-z]+)(\d+)$/);if(!m||!Q.has(m[1]))bad.push(w+' carta '+x)}}};
for(const u of [4,5,6])for(const b of ['a','b','c']){const D=KK.PRA[u][b];if(D.length!==10)bad.push(u+b+' hari '+D.length);D.forEach((d,h)=>{const w0=u+b+(h+1);if(d.length!==5)bad.push(w0+' bukan 3 kegiatan');if(!Q.has(d[0]))bad.push(w0+' ikon hari '+d[0]);
 d.slice(2).forEach((a,k)=>{const w=w0+'.'+(k+1),[j,ins,...p]=a;n++;jenis[j]=(jenis[j]||0)+1;if(!Q.JENIS[j]||!ins||!p.length){bad.push(w+' jenis '+j);return}langkah+=p.length;
  for(const x of p){
   if(j==='pilih'||j==='cerita'&&Array.isArray(x)){const [q,...o]=x;if(q)tok(q,w);o.forEach(y=>tok(y,w));if(o.length<2||new Set(o).size!==o.length)bad.push(w+' pilihan kembar '+o)}
   else if(j==='cerita'){const [i,t]=x.split(' / ');if(!t)bad.push(w+' cerita');i.split(' ').forEach(y=>tok(':'+y,w))}
   else if(j==='padan')x.forEach(y=>{const z=y.split(' = ');if(z.length!==2)bad.push(w+' padan '+y);z.forEach(v=>tok(v,w))});
   else if(j==='urut'){x.forEach(v=>tok(v,w));if(new Set(x).size!==x.length)bad.push(w+' urut kembar')}
   else if(j==='susun'){if(x[0])tok(x[0],w);if(!x[1])bad.push(w+' susun')}
   else if(j==='garis'){if(!Q.POLA[x])bad.push(w+' pola '+x)}
   else if(j==='tebal'){const [t,i]=x.split('/');for(const c of t)if(c!==' '&&!Q.HR[c])bad.push(w+' huruf '+c);if(i)tok(':'+i,w)}
   else if(j==='titik'){if(!Q.TITIK[x.split('/')[0]])bad.push(w+' titik '+x)}
   else if(j==='warnai'){if(!Q.GAMBAR[x.split('/')[0]])bad.push(w+' warnai '+x)}
   else if(j==='gambar'){if(!(x in Q.TEMP))bad.push(w+' bingkai '+x)}
   else if(j==='cari'){tok(x[0],w);if(x[2].split(' ').includes(x[0]))bad.push(w+' cari '+x[0])}
   else if(j==='ambil'){if(!Q.has(x[0])||x[1]>10)bad.push(w+' ambil '+x)}
   else if(j==='pisah'){for(const k in x){if(k.split('/')[1])tok(k.split('/')[1],w);x[k].split(' ').forEach(v=>tok(v,w))}}
  }})})}
const teks=JSON.stringify(KK.PRA);if(/undefined|NaN/.test(teks))bad.push('undefined');
console.log({kegiatan:n,langkah,jenis,bad});if(n!==270||bad.length){console.log('FAIL');process.exit(1)}console.log('PASS');
