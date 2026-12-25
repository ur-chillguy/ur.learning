'use strict';
// Jalankan: node tests/komputer.js. Memeriksa tugas praktik Komputer: robot, rumus, teks ketikan, dan isi alat.
const fs=require('fs');global.window=global;global.localStorage={getItem(){return null},setItem(){}};global.document={};
for(const f of ['ui','kids-data','gambar','course','komputer','komputer-b','komputer-ketik','komputer-lab','gambar-komputer'])new Function(fs.readFileSync('js/'+f+'.js','utf8'))();
let bad=0,n=0;const E=(...a)=>{bad++;if(bad<30)console.log('BAD',...a)},ok=(x,...m)=>{n++;if(!x)E(...m)};
const T=KK.courseTools,C=KK.C.komputer,U=T.units(C);
ok(C.levels.map(l=>l.units.length).join()==='10,12,14','jumlah materi',C.levels.map(l=>l.units.length));
// robot: jawaban pembuat peta harus sampai, dan tidak ada jalan yang lebih pendek dari batasnya yang mustahil
const robot=(m,di)=>{const r=KK.robotJalan(m.peta,m.arah,m.jawab,m.kali);ok(r.sampai,'robot',di,m);ok(m.jawab.length<=m.blok,'blok',di);ok(m.jawab.every(c=>m.perintah.includes(c)),'perintah',di);ok(!m.ulang||m.ulang.includes(m.kali),'ulang',di,m.kali);ok(m.peta.join('').split('S').length===2&&m.peta.join('').split('F').length===2,'peta',di)};
for(const j of ['urut','ulang','jika'])for(const s of [0,1])for(let i=0;i<1500;i++)robot(KK.robotPeta(j,s),j+s);
ok(KK.robotJalan(['S#F'],0,['maju'],1).tabrak,'tabrak');ok(!KK.robotJalan(['S.F'],0,['kanan'],99).sampai,'berputar');
// rumus
const S={A1:10,A2:4,A3:6,B1:70,B2:80,B3:90};
for(const [f,v] of [['=A1-A2*2',2],['=SUM(A1:A3)',20],['=AVERAGE(B1:B3)',80],['=(A1+A2)/7',2],['=A1',10],['=A1+',null],['=SUM(A1',null],['=C9',null],['',null]])ok(KK.hitungRumus(f,S)===v,'rumus',f,KK.hitungRumus(f,S));
// sandi
ok(KK.nilaiSandi([['kucing','kata'],['Hujan','kata'],['roket','kata'],['7','angka'],['!','simbol']]).n===5,'sandi kuat');ok(KK.nilaiSandi([['Budi','tebak']]).b,'sandi tebak');
// semua huruf bisa diketik dari papan ketik
const ketik=(t,di)=>{for(const c of t)ok(KK.JARI.PETA[c],'huruf',di,JSON.stringify(c),t);ok(!/ {2}|^ | $/.test(t),'spasi',di,t)};
for(const [k,a] of Object.entries(KK.BAHAN))for(const t of a)ketik(t,k);
const RUMAH=/^[asdfghjkl]+$/;for(const w of KK.BAHAN.rumah)ok(RUMAH.test(w),'baris rumah',w);
for(const j of ['kata','kalimat','paragraf'])for(let h=0;h<KK.balap.HEWAN.length;h++)for(let i=0;i<30;i++){const t=KK.balap.naskah(j,h);ketik(t,j+h);ok(t.length>15&&t.length<260,'panjang',j,h,t.length)}
// setiap tugas praktik lengkap dan bisa selesai
const cek=(q,id)=>{ok(q.q&&!/undefined|NaN/.test(JSON.stringify(q)),'teks',id,q);if(q.type==='ord'){ok(q.a.length>2,'ord',id);return}ok(q.type==='lab'&&KK.labs[q.lab],'alat',id,q.lab);
 if(q.lab==='seret'){const w=q.wadah.map(x=>x[0]);ok(q.benda.every(b=>w.includes(b[2])),'wadah',id,q.q);ok(w.every(x=>q.benda.some(b=>b[2]===x)),'wadah kosong',id,q.q);for(const b of q.benda)ok(!b[1]||KK.gb.has(b[1]),'ikon',id,b[1])}
 if(q.lab==='ketik'){ketik(q.teks,id);ok(!q.t||q.t>=10,'waktu',id)}
 if(q.lab==='robot'&&q.peta)robot(q.peta,id);
 if(q.lab==='tunjuk'){const h=KK.labAdegan[q.adegan];for(const k in h.nama)ok(h.isi().includes('data-b="'+k+'"'),'bagian',q.adegan,k)}
 if(q.lab==='hasil')ok(q.hasil.filter(h=>h[3]).length===1&&q.hasil.every(h=>h[4]),'hasil',id);
 if(q.lab==='simpan')ok(q.folder.filter(f=>f[1]).length===1&&q.nama.filter(f=>f[1]).length===1,'simpan',id);
 if(q.lab==='piksel')ok(new Set(q.pola.map(r=>r.length)).size===1,'pola',id);
 if(q.lab==='biner')ok(q.angka>0&&q.angka<2**(q.n||4),'biner',id,q.angka);
 if(q.lab==='tabel'){const V={};q.data.forEach((r,y)=>r.forEach((v,x)=>V['ABCD'[x]+(y+1)]=v));ok(V[q.sel]==='','sel hasil',id);const k=q.sel[0],b=+q.sel.slice(1),f=['=SUM(B2:B'+(b-1)+')','=B2*C2','=B1-B2-B3','=AVERAGE(B2:B4)'];ok(f.some(x=>KK.hitungRumus(x,V)===q.hasil),'tabel',id,q)}
 if(q.lab==='pintas')ok(q.minta.every(k=>KK.PINTAS[k])&&(!q.cerita||q.cerita.length===q.minta.length&&q.cerita.every(Boolean)),'pintas',id)};
for(const u of U){for(let i=0;i<60;i++){if(u.lat)for(const q of u.lat())cek(q,u.id);if(u.uji){const a=u.uji();ok(a.length===5,'uji 5',u.id,a.length);for(const q of a){cek(q,u.id+'!');ok(q.t>0,'waktu uji',u.id)}}}ok(KK.gambarkan(u.id,KK.PICS[u.id]).includes('<svg'),'gambar',u.id)}
for(const k of ['a','b'])ok(KK.tebakMesin([{w:5,l:1,label:'apel'},{w:52,l:.36,label:'pisang'}],k==='a'?{w:9,l:1}:{w:50,l:.4})===(k==='a'?'apel':'pisang'),'mesin',k);
console.log({test:'komputer',materi:U.length,pemeriksaan:n,bad});if(bad)process.exit(1);
