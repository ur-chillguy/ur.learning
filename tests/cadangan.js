'use strict';
// Jalankan: node tests/cadangan.js. Memeriksa kode progres: bolak-balik, gabungan yang tidak pernah mengurangi, kode rusak, dan isi jahat.
const fs=require('fs'),vm=require('vm'),assert=require('assert');
let isi={},penuh=null;
const localStorage={getItem:k=>k in isi?isi[k]:null,setItem(k,v){if(penuh&&k===penuh)throw Error('quota');isi[k]=String(v)},removeItem(k){delete isi[k]}};
const w={console,localStorage,Date,Math,JSON};w.window=w;vm.createContext(w);vm.runInContext(fs.readFileSync(__dirname+'/../js/cadangan.js','utf8'),w);
const C=w.KK.cadangan,J=x=>JSON.parse(JSON.stringify(x)),R=(n=>()=>(n=n*16807%2147483647)/2147483647)(7),acak=(a,b)=>a+Math.floor(R()*(b-a+1));let n=0;const ok=(x,m)=>{n++;assert(x,m)};
/* wadah kosong tidak ikut dipindah */
const padatkan=x=>{if(!x||typeof x!=='object'||Array.isArray(x))return x;const o={};for(const k in x){const v=padatkan(x[k]);if(!(v&&typeof v==='object'&&!Array.isArray(v)&&!Object.keys(v).length))o[k]=v}return o};
const pakai=d=>{isi={};for(const k in d)isi[k]=JSON.stringify(d[k])},lihat=()=>{const o={};for(const k in C.KUNCI)if(isi[k])o[k]=JSON.parse(isi[k]);return o};

/* progres tiruan memakai bentuk yang ditulis aplikasi */
const tgl=i=>'2026-'+String(1+i%12).padStart(2,'0')+'-'+String(1+i%28).padStart(2,'0');
const ci=()=>({date:tgl(acak(0,300)),streak:acak(1,40),score:acak(0,10),n:15});
const buat=()=>{const K={};for(const [id,p] of [['math','ma'],['science','sc'],['komputer','ko'],['arab','ar'],['mandarin','zh'],['jepang','ja']]){const o={},m=acak(1,36);for(let i=1;i<=m;i++)if(R()<.8)o[p+i]=acak(0,5);K[id]={p:o,last:Object.keys(o).slice(-4),ci:ci(),lv:'sd',seen:{ma1:['Berapa <b>3</b> + 4?']}}}
 const G={};for(const g of ['panen','balon','atom','kata','ph','jam'])if(R()<.7)G[g]={s:acak(0,3),n:acak(1,30),t:acak(0,2)};
 const P={t:{u:acak(4,6),b:'a',h:acak(0,9)}};for(const k of ['4a','5b','6c'])P[k]=Array.from({length:acak(1,10)},()=>[acak(0,3),acak(0,3),acak(0,3)]);
 const les={},stars={};for(let i=0;i<30;i++)les['l'+acak(1,80)]=acak(0,5);for(let i=0;i<12;i++)stars[acak(0,4)+'-kafe'+i]=acak(1,3);
 const ko={};for(let i=0;i<20;i++)if(R()<.5)ko[i]=true;
 return {'kotakata-v1':{lvl:acak(0,4),cl:acak(0,4),coins:acak(0,900),stars,les,fins:{0:acak(0,20)},ex:{toefl1:{last:'31/40',when:'25 Des 2026'},cefr:{last:'B1',when:'2 Jan 2026'}},hist:Object.keys(les),ci:ci()},
  'ur.learning-kids-v1':{'hewan|dengar':true,arc0:true,labLevel:acak(0,2),grade:acak(0,5),'class|1|math':{0:2,1:acak(0,2),7:1},'lab|hewan':{0:{score:acak(1,3),review:['cat','ice cream',"don't"]}}},
  'ur-ko-1':ko,'ur.learning-course-v1':K,'ur.learning-games-v1':G,'ur.learning-pra-v1':P,'ur.learning-komputer-v1':{kpm:{kata:acak(5,60)},menang:{kata:acak(1,6)}},
  'ur.learning-jelajah-v1':{f:{surya:['bumi','mars'],'planet/bumi':['inti']},q2:{surya:acak(1,8)},q:'hemat'},'ur.learning-ui-v1':{last:{h:'#/math/sd/3',t:'Math'},room:'kiddy',mute:true}}};

/* 1. pindah ke perangkat kosong: semua progres sampai utuh */
for(let i=0;i<60;i++){const d=buat();pakai(d);const k=C.buatKode();ok(/^UR1:[A-Za-z0-9+\/]+:[0-9a-z]{7}$/.test(k),'bentuk kode');const mau=J(C.saring(d));isi={};const r=C.bacaKode('Hai, ini kodenya:\n'+k.replace(/(.{70})/g,'$1\r\n')+'\n');assert.deepStrictEqual(J(r.d),mau);C.terapkan(r.d);assert.deepStrictEqual(lihat(),mau);n+=2;
 for(const q of Object.keys(d['ur.learning-course-v1']))assert.deepStrictEqual(lihat()['ur.learning-course-v1'][q].p||{},d['ur.learning-course-v1'][q].p);
 assert.deepStrictEqual(lihat()['kotakata-v1'],padatkan(d['kotakata-v1']));assert.deepStrictEqual(lihat()['ur.learning-kids-v1'],d['ur.learning-kids-v1']);assert.deepStrictEqual(lihat()['ur.learning-pra-v1'],d['ur.learning-pra-v1']);n+=3;
 if(i===0)console.log('panjang kode contoh:',k.length)}

/* 2. gabungan tidak pernah mengurangi milik perangkat ini, dan mengulang tidak mengubah apa pun */
const turun=(a,b,p)=>{if(typeof a==='number')return assert(typeof b==='number'&&b>=a,p+' turun '+a+' -> '+b);if(a===true)return assert(b===true,p);if(Array.isArray(a)){if(a.some(x=>typeof x==='string'))return a.forEach(x=>assert(b.includes(x),p+' kehilangan '+x));return a.forEach((x,i)=>turun(x,b[i],p+'.'+i))}
 if(a&&typeof a==='object'){for(const k in a){if(['ci','t','ex','last','seen'].includes(k)||k.startsWith('lab|'))continue;turun(a[k],b[k],p+'.'+k)}}else assert(b===a,p)};
for(let i=0;i<200;i++){const a=buat(),b=buat();pakai(b);const r=C.bacaKode(C.buatKode());pakai(a);C.terapkan(r.d);const z=lihat();turun(a,z,'ini');for(const k in r.d)if(k!=='ur.learning-ui-v1')turun(J(r.d[k]),z[k],'luar '+k);
 assert.deepStrictEqual(z['ur.learning-course-v1'].math.seen,a['ur.learning-course-v1'].math.seen);assert.deepStrictEqual(z['ur.learning-ui-v1'],a['ur.learning-ui-v1']);ok(z['ur.learning-jelajah-v1'].q==='hemat');
 const A=a['ur.learning-course-v1'].math.ci,B=b['ur.learning-course-v1'].math.ci,Z=z['ur.learning-course-v1'].math.ci;ok(Z.date===(A.date>B.date?A.date:B.date),'tanggal check-in');
 C.terapkan(r.d);assert.deepStrictEqual(lihat(),z);n+=4}

/* 3. batal mengembalikan persis seperti semula, termasuk kunci yang tadinya kosong */
{const a=buat();delete a['ur-ko-1'];pakai(a);const b4={...isi};const b=buat();C.terapkan(C.saring(b));ok(isi['ur-ko-1']!==undefined||!C.saring(b)['ur-ko-1']);ok(C.batalkan());const s={...isi};delete s[C.SEBELUM];assert.deepStrictEqual(s,b4);ok(!C.batalkan(),'batal dua kali')}
/* penyimpanan penuh di tengah jalan: tidak ada yang berubah */
for(const k of [C.SEBELUM,...Object.keys(C.KUNCI)]){const a=buat();pakai(a);const b4={...isi};penuh=k;let gagal=false;try{C.terapkan(C.saring(buat()))}catch(e){gagal=/penuh/.test(e.message)}
 penuh=null;ok(gagal,'penuh '+k);assert.deepStrictEqual({...isi},b4)}

/* 4. kode rusak, terpotong, atau bukan kode: ditolak dengan pesan, bukan diterapkan */
{pakai(buat());const k=C.buatKode();const tolak=(x,re)=>{let e=null;try{C.bacaKode(x)}catch(q){e=q}ok(e&&re.test(e.message),'harus ditolak: '+String(x).slice(0,30)+' | '+(e&&e.message))};
 tolak('',/Tempel/);tolak('halo bro',/bukan kode/);tolak(k.slice(0,200),/terpotong/);tolak(k.replace(/^UR1/,'UR2'),/lebih baru/);
 for(let i=0;i<300;i++){const p=acak(4,k.length-1),c=k[p];if(c===':')continue;const g='ABCxyz019'.split('').find(x=>x!==c);let e=null;try{C.bacaKode(k.slice(0,p)+g+k.slice(p+1))}catch(q){e=q}ok(e,'satu huruf berubah harus ketahuan '+p)}
 for(let i=0;i<60;i++){const p=acak(5,k.length-20);let e=null;try{C.bacaKode(k.slice(0,p)+k.slice(p+acak(1,9)))}catch(q){e=q}ok(e,'huruf hilang harus ketahuan')}}

/* 5. isi jahat dengan cap yang sah: hanya bentuk yang dikenal yang lolos */
{const X='<img src=x onerror=alert(1)>',jahat=JSON.parse('{"kotakata-v1":{"lvl":"'+X+'","coins":1e99,"stars":{"__proto__":{"polluted":1},"0-kafe":"3","1-kafe":99},"les":{"a\\"><script>":5,"ok1":4},"ex":{"t":{"last":"'+X+'","when":"'+X+'"}},"hist":["'+X+'","ok1",5],"ci":{"date":"'+X+'","streak":"'+X+'"},"baru":"'+X+'"},"ur.learning-course-v1":{"__proto__":{"x":1},"constructor":{"p":{"a":1}},"math":{"p":{"ma1":"'+X+'","ma2":-7,"ma3":77},"lv":"'+X+'","seen":{"a":["'+X+'"]}}},"ur.learning-kids-v1":{"lab|hewan":{"0":{"score":2,"review":["'+X+'","cat"]}}},"ur.learning-ui-v1":{"last":{"h":"javascript:alert(1)","t":"'+X+'"},"room":"'+X+'"},"kunci-lain":{"a":1},"ur-ko-1":[1,2],"ur.learning-pra-v1":{"4a":"x","5a":[["9",9,null]],"t":{"u":99,"b":"'+X+'"}}}');
 const s=C.saring(jahat),t=JSON.stringify(s);ok(!/[<>"'](img|script)|onerror|javascript/i.test(t),t);ok(!('kunci-lain' in s)&&!('ur-ko-1' in s));ok(({}).polluted===undefined);
 const z=J(s);ok(z['kotakata-v1'].coins===1e6&&z['kotakata-v1'].stars['1-kafe']===3&&!('0-kafe' in z['kotakata-v1'].stars));assert.deepStrictEqual(z['ur.learning-course-v1'],{math:{p:{ma2:0,ma3:5}}});assert.deepStrictEqual(z['ur.learning-pra-v1'],{'5a':[[0,3,0]]})}
console.log(JSON.stringify({test:'cadangan',pemeriksaan:n,bad:0}));
