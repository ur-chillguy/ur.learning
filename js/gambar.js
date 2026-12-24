/* Perpustakaan gambar ur.learning: benda untuk berhitung, orang, adegan percakapan, dan alat diagram.
   Semua SVG digambar sendiri. Ikon Kids dipakai ulang kalau kids-data sudah dimuat. */
window.KK=window.KK||{};
KK.gb=(()=>{
const INK='#1d2145',R='#ff5a43',Y='#ffc533',B='#2b6bff',G='#12a77a',P='#ff8fb1',U='#7a52f4';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pt=(d,f,s,w=4)=>'<path d="'+d+'" fill="'+(f||'none')+'"'+(s?' stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"':'')+'/>';
const ci=(x,y,r,f,s,w=4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(f||'none')+'"'+(s?' stroke="'+s+'" stroke-width="'+w+'"':'')+'/>';
const el=(x,y,a,b,f,rot)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"'+(rot?' transform="rotate('+rot+' '+x+' '+y+')"':'')+'/>';
const rc=(x,y,w,h,r,f,s,l=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+(f||'none')+'"'+(s?' stroke="'+s+'" stroke-width="'+l+'"':'')+'/>';
const eye=(x,y,d=8,r=3.4)=>ci(x-d,y,r,INK)+ci(x+d,y,r,INK);
const smile=(x,y,w=7)=>pt('M'+(x-w)+' '+y+'q'+w+' '+w*.9+' '+w*2+' 0','',INK,3);

/* ---- benda 100 × 100 ---- */
const I={
 daun:pt('M50 94V52','',"#2f7d43",6)+pt('M50 8C88 28 86 68 50 80 14 68 12 28 50 8Z','#49b862')+pt('M50 20V74M50 40l18-12M50 40 32 28M50 58l20-13M50 58 30 45','',"#2f8f4a",4),
 bunga:pt('M50 96V56','',"#2f8f4a",6)+pt('M50 84q20-4 24-18-20 0-24 18','#49b862')+[0,72,144,216,288].map(a=>el(50,20,13,17,P,0).replace('/>',' transform="rotate('+a+' 50 40)"/>')).join('')+ci(50,40,11,Y),
 mangga:pt('M56 18q6-12 20-10','',"#7a5a34",6)+pt('M60 16C90 20 96 56 76 78 56 98 20 92 12 68 6 44 30 14 60 16Z','#ffb52e')+pt('M60 16C90 20 96 56 76 78 84 50 78 28 60 16Z','#ff7d3a')+pt('M24 52q4-16 18-22','',"#ffe08a",6),
 semangka:pt('M6 30H94A44 52 0 0 1 6 30Z','#2f9e4f')+pt('M14 30H86A36 43 0 0 1 14 30Z','#d9f5c8')+pt('M19 30H81A31 37 0 0 1 19 30Z','#ff5a55')+[[36,40],[50,48],[64,40],[44,58],[57,58]].map(p=>el(p[0],p[1],2.6,4.4,INK)).join(''),
 kepik:ci(50,28,15,INK)+pt('M42 16q-4-10-11-10M58 16q4-10 11-10','',INK,3)+ci(50,58,33,'#f0452f')+pt('M50 26V91','',INK,4)+[[35,46],[65,46],[33,68],[67,68]].map(p=>ci(p[0],p[1],6.5,INK)).join('')+ci(44,26,3,'#fff')+ci(56,26,3,'#fff'),
 lebah:el(38,30,14,21,'#cfeaff',-28)+el(60,28,14,21,'#e3f3ff',20)+el(50,60,35,24,Y)+pt('M38 38v44M54 36v48M69 43v34','',INK,7)+ci(82,54,3.4,INK)+pt('M84 38q6-10 12-8M15 60 4 60','',INK,3.5),
 balon:pt('M50 72q-8 10 0 24','',"#8a90b5",3)+pt('M50 6C76 6 84 26 82 40 79 58 62 70 50 70 38 70 21 58 18 40 16 26 24 6 50 6Z',R)+pt('M44 70h12l3 8H41Z','#d93a28')+pt('M32 34q0-14 12-18','',"#ffc4b8",6),
 permen:pt('M26 50 6 32v36ZM74 50 94 32v36Z',P)+ci(50,50,27,'#ff6f9b')+pt('M50 50q-6-14 6-20 18 2 18 20-2 20-24 20-20-2-20-20','',"#fff",5),
 kerang:pt('M50 90 34 82Q2 58 14 34 28 10 50 10T86 34Q98 58 66 82Z','#ffc39a')+pt('M50 86V18M44 82 26 28M56 82 74 28M39 78 14 46M61 78 86 46','',"#e8905c",4)+rc(34,80,32,12,6,'#f0a573'),
 jamur:pt('M36 52h28l5 36q0 7-19 7t-19-7Z','#fff1d8')+pt('M50 8C82 8 94 36 92 50q-1 8-42 8T8 50C6 36 18 8 50 8Z','#ee4d3d')+ci(34,30,8,'#fff')+ci(62,24,6,'#fff')+ci(72,42,7,'#fff')+eye(50,70,7,3)+smile(50,78,5),
 ayam:el(48,62,34,27,'#fff6e0')+pt('M18 52Q2 30 14 24q10 6 18 24Z','#ffe3a6')+ci(70,34,19,'#fff6e0')+pt('M60 18q2-12 9-6 5-9 9 0 8-2 5 9Z',R)+pt('M87 33l12 5-12 6Z','#ff9b2e')+ci(74,31,3.4,INK)+pt('M83 46q5 9-3 11-6-4-3-11Z',R)+pt('M40 88v8M56 88v8','',"#ff9b2e",5)+pt('M34 56q14 18 30 2','',"#f0cf92",5),
 semut:pt('M38 60 28 80M50 62v22M62 60l10 20M36 50 22 44M62 50l12-8','',INK,4)+el(24,52,17,13,'#7a3b2a')+el(50,54,12,10,'#8f4a36')+ci(75,46,14,'#7a3b2a')+pt('M80 34q4-12 12-12M72 33q0-12 6-16','',INK,3.4)+ci(79,44,3,'#fff'),
 pensil:pt('M20 80 26 58 74 10 90 26 42 74Z',Y)+pt('M66 18 82 34','',"#e39b00",4)+pt('M74 10 80 4q4-3 8 1l7 7q4 4 1 8l-6 6Z',P)+pt('M20 80 26 58 42 74Z','#ffe3bd')+pt('M20 80l3-10 7 7Z',INK),
 topi:el(50,76,46,12,'#2458e6')+pt('M20 74Q20 22 50 22T80 74Q50 84 20 74Z',B)+pt('M20 66q30 12 60 0v9q-30 11-60 0Z',Y)+ci(50,20,6,Y),
 donat:ci(50,50,42,'#e0a35c')+ci(50,48,38,'#ff8fb1')+ci(50,50,14,'#fff')+ci(50,50,14,'none','#c98645',4)+[[30,30,20],[66,26,-30],[76,52,60],[60,76,10],[28,64,-40]].map((p,i)=>'<rect x="'+(p[0]-5)+'" y="'+(p[1]-2)+'" width="10" height="4.5" rx="2" fill="'+[Y,B,'#fff',G,Y][i]+'" transform="rotate('+p[2]+' '+p[0]+' '+p[1]+')"/>').join(''),
 kancing:ci(50,50,42,'#23b6a4')+ci(50,50,31,'#4fd0bf')+[[40,40],[60,40],[40,60],[60,60]].map(p=>ci(p[0],p[1],5,'#0d7568')).join(''),
 bintanglaut:pt('M50 6 62 36 95 38 69 58 79 90 50 72 21 90 31 58 5 38 38 36Z','#ff9b57','#ff9b57',9)+[[50,24],[50,50],[74,45],[26,45],[63,73],[37,73]].map(p=>ci(p[0],p[1],3.4,'#ffd3ab')).join('')+eye(50,46,7,3)+smile(50,55,5),
 batu:pt('M12 74Q6 44 34 32 62 16 84 42 100 68 82 82 40 94 12 74Z','#9aa3bd')+pt('M30 48q12-12 26-9','',"#c6cce0",6),
 es:pt('M36 62h28L52 96h-4Z','#e0a35c')+ci(36,44,18,P)+ci(64,44,18,'#fff1c9')+ci(50,26,18,'#9be0ff')+ci(50,6,5,R)+pt('M41 70l14 14M58 68 47 86','',"#c98645",3),
 /* tempat dan alam */
 rumah:pt('M16 46h68v46H16Z','#fff1d8')+pt('M6 50 50 12 94 50Z',R)+rc(42,62,18,30,3,'#a8683a')+rc(23,58,13,14,2,'#8fd0ff')+rc(66,58,13,14,2,'#8fd0ff')+rc(68,16,9,18,2,'#c94a37'),
 sekolah:rc(8,44,84,46,3,'#ffd98a')+pt('M30 44 50 24 70 44Z',R)+rc(30,42,40,48,0,'#ffe9b8')+rc(43,64,14,26,2,'#a8683a')+[14,76].map(x=>rc(x,54,10,12,2,'#8fd0ff')+rc(x,72,10,10,2,'#8fd0ff')).join('')+pt('M50 24V6','',INK,3)+pt('M50 6h18l-5 5 5 5H50Z',R)+ci(50,52,6,'#fff',INK,2.5),
 toko:rc(12,42,76,50,3,'#fff1d8')+pt('M8 42 16 18h68l8 24Z',G)+[0,1,2].map(i=>pt('M'+(24+i*24)+' 18h12l4 24H'+(22+i*24)+'Z','#fff')).join('')+rc(20,54,34,22,2,'#8fd0ff')+rc(62,54,18,38,2,'#a8683a'),
 kantor:rc(24,8,52,86,3,'#5b7bd6')+[0,1,2,3].map(i=>[32,46,60].map(x=>rc(x,17+i*16,9,9,1,i%2&&x===46?Y:'#d8e6ff')).join('')).join('')+rc(42,80,16,14,1,INK),
 bank:pt('M8 38 50 12 92 38Z','#c9a24a')+rc(12,38,76,8,0,'#e6c878')+[18,38,56,74].map(x=>rc(x,48,8,32,1,'#fff1d8')).join('')+rc(8,80,84,10,2,'#c9a24a')+ci(50,28,6,'#fff'),
 klinik:rc(14,26,72,66,4,'#fff')+rc(14,26,72,66,4,'none','#c9d5ee',3)+rc(38,34,24,24,3,R)+pt('M50 39v14M43 46h14','',"#fff",5)+rc(42,68,16,24,1,'#8fd0ff')+rc(20,64,12,12,1,'#d8e6ff')+rc(68,64,12,12,1,'#d8e6ff'),
 masjid:rc(22,54,56,38,2,'#fff1d8')+pt('M26 54q0-26 24-34 24 8 24 34Z',G)+pt('M50 20v-9','',"#c9a24a",3)+pt('M53 4a5 5 0 1 0 0 9 6 6 0 0 1 0-9','#c9a24a')+rc(8,36,9,56,2,'#ffe3a6')+pt('M7 36 12.5 22 18 36Z',G)+pt('M42 92V74q0-9 8-9t8 9v18Z','#a8683a'),
 stasiun:pt('M4 34 50 12 96 34Z','#7a52f4')+rc(12,34,76,10,1,'#c7b8ff')+[16,78].map(x=>rc(x,44,6,48,0,'#8a90b5')).join('')+rc(28,48,44,32,8,R)+rc(33,53,15,13,2,'#d8f0ff')+rc(52,53,15,13,2,'#d8f0ff')+ci(38,74,3,Y)+ci(62,74,3,Y)+pt('M10 92h80','',INK,4),
 kota:rc(6,42,22,50,1,'#5b7bd6')+rc(32,18,24,74,1,'#7a93e6')+rc(60,34,30,58,1,'#4864b8')+[[11,50],[11,64],[38,28],[38,44],[38,60],[66,44],[78,44],[66,60],[78,60]].map(p=>rc(p[0],p[1],8,8,1,'#ffe08a')).join(''),
 gunung:pt('M2 88 38 24 60 62 72 44 98 88Z','#6f8f7a')+pt('M38 24 26 45l8-3 6 6 6-6 7 7Z','#fff')+ci(80,20,9,Y),
 pohon:rc(44,56,12,38,3,'#8a5a34')+ci(50,34,28,'#3fae5a')+ci(28,46,17,'#49b862')+ci(72,46,17,'#379a4f'),
 kayu:rc(8,38,72,30,15,'#a8683a')+el(80,53,13,15,'#e2b07a')+el(80,53,6,7.5,'#c98645')+pt('M20 48h36M28 58h30','',"#8a5230",3.4),
 matahari:[0,45,90,135,180,225,270,315].map(a=>'<path d="M50 5v13" stroke="#ff9b2e" stroke-width="7" stroke-linecap="round" transform="rotate('+a+' 50 50)"/>').join('')+ci(50,50,26,Y)+eye(50,47)+smile(50,55),
 bulan:pt('M66 10A42 42 0 1 0 90 66 34 34 0 1 1 66 10Z','#ffe08a')+ci(84,22,3,Y)+ci(72,40,2.4,Y),
 api:pt('M52 4C58 28 86 38 82 66 78 88 62 96 50 96 34 96 18 86 18 64 18 48 30 42 34 28 42 36 44 42 44 46 54 34 56 20 52 4Z','#ff7a2e')+pt('M52 46C54 58 68 62 66 76 64 90 56 92 50 92 42 92 34 86 34 76 34 66 44 62 52 46Z',Y),
 air:pt('M50 6C74 38 82 50 82 64A32 32 0 0 1 18 64C18 50 26 38 50 6Z','#3fa9f5')+pt('M32 64q2 14 14 18','',"#d5efff",6),
 awan:pt('M26 76a20 20 0 0 1 2-40 24 24 0 0 1 46-4 22 22 0 0 1 2 44Z','#dfeeff')+pt('M26 76a20 20 0 0 1 2-40','',"#b9d4f5",4),
 hujan:pt('M26 58a18 18 0 0 1 2-36 24 24 0 0 1 46-4 20 20 0 0 1 2 40Z','#a9bbd9')+pt('M30 68l-5 14M50 68l-5 14M70 68l-5 14M40 82l-4 12M60 82l-4 12','',"#3fa9f5",5),
 dingin:[0,60,120].map(a=>'<path d="M50 8v84M40 18l10 9 10-9M40 82l10-9 10 9" stroke="#3fa9f5" stroke-width="6" fill="none" stroke-linecap="round" transform="rotate('+a+' 50 50)"/>').join(''),
 panas:rc(40,8,20,60,10,'#fff',INK,4)+ci(50,76,17,R,INK,4)+rc(46,26,8,46,4,R)+pt('M72 20h12M72 34h8M72 48h12','',INK,4),
 bumi:ci(50,50,42,'#3fa9f5')+pt('M22 30q16-14 28-10 6 10-6 16-2 12-14 10-10-6-8-16ZM56 46q18-8 30 4-2 24-18 32-10-6-8-18-10-8-4-18Z','#49b862'),
 /* benda sehari-hari */
 meja:rc(8,36,84,12,4,'#c98645')+pt('M20 48v42M80 48v42','',"#a8683a",8),
 kopi:pt('M72 44h8a11 11 0 0 1 0 24h-8','',"#fff",7)+pt('M72 44h8a11 11 0 0 1 0 24h-8','',"#c9d0e8",3)+pt('M18 36h56l-5 38q-2 8-23 8t-23-8Z','#fff')+el(46,37,28,8,'#7a4a2a')+el(46,88,36,6,'#c9d0e8')+pt('M36 24q-6-8 0-16M52 24q-6-8 0-16','',"#b6bfdc",4),
 teh:pt('M72 44h8a11 11 0 0 1 0 24h-8','',"#4fb98a",6)+pt('M18 36h56l-5 38q-2 8-23 8t-23-8Z','#bdebd3')+el(46,37,28,8,'#d98a2e')+el(46,88,36,6,'#8fd6b5')+pt('M60 38v20','',"#8a90b5",2)+rc(55,56,11,13,2,'#fff'),
 mi:pt('M10 46h80q-2 40-40 42Q12 86 10 46Z',R)+pt('M18 46q8-14 16 0 8-14 16 0 8-14 16 0 8-14 16 0','',Y,6)+pt('M62 8 44 42M76 12 54 42','',"#a8683a",4),
 daging:pt('M14 46Q20 16 52 20 90 24 88 54 84 84 48 82 10 78 14 46Z','#d9534a')+pt('M26 50Q30 32 52 34 76 36 74 54 70 70 50 68 24 66 26 50Z','#f08a7c')+ci(42,48,8,'#fff1e0'),
 bakpao:pt('M12 74Q10 34 50 28 90 34 88 74 70 84 50 84T12 74Z','#fff6e6','#e8d3b0',3)+pt('M50 28q-6 14-2 22M42 32q-2 10-8 14M58 32q2 10 8 14','',"#e0c699",3),
 sushi:el(50,68,38,18,'#fff')+pt('M12 54q38-22 76 0 0 14-12 14H24q-12 0-12-14Z','#ff8a5c')+pt('M34 46l-6 18M52 44l-5 22M70 47l-4 18','',"#ffc4a6",4)+el(50,82,42,6,'#c9d0e8'),
 uang:rc(6,28,88,46,5,'#7fcf9a')+rc(12,34,76,34,3,'none','#2f8f5a',3)+ci(50,51,12,'#e8fbe9','#2f8f5a',3)+rc(18,46,8,8,4,'#2f8f5a')+rc(74,46,8,8,4,'#2f8f5a'),
 koin:ci(50,50,40,'#e39b00')+ci(50,48,38,Y)+ci(50,48,28,'none','#e39b00',4)+pt('M50 34v28M42 40h12a6 6 0 0 1 0 11H46a6 6 0 0 0 0 11h12','',"#c98200",4),
 mahal:pt('M8 46 46 8h36q8 0 8 8v36L52 92q-5 5-10 0L8 58q-5-6 0-12Z',R)+ci(74,26,7,'#fff')+pt('M30 52l20 20M38 44l20 20','',"#fff",5),
 murah:pt('M8 46 46 8h36q8 0 8 8v36L52 92q-5 5-10 0L8 58q-5-6 0-12Z',G)+ci(74,26,7,'#fff')+pt('M36 52l24 0','',"#fff",7),
 ponsel:rc(28,6,44,88,9,INK)+rc(33,15,34,66,3,'#8fd0ff')+ci(50,88,3,'#fff')+rc(38,24,24,8,4,'#fff')+rc(38,38,18,8,4,Y),
 laptop:rc(18,20,64,46,5,INK)+rc(23,25,54,36,2,'#8fd0ff')+pt('M6 72h88l-6 10H12Z','#aab2dd')+pt('M32 36h22M32 46h32','',"#fff",4),
 baju:pt('M34 12 10 26 20 46l10-5v49h40V41l10 5 10-20-24-14q-16 14-32 0Z',B)+pt('M34 12q16 16 32 0','',"#9dc0ff",5),
 kalender:rc(12,18,76,72,8,'#fff','#c9d0e8',3)+pt('M12 40V26q0-8 8-8h60q8 0 8 8v14Z',R)+pt('M32 10v14M68 10v14','',INK,6)+[0,1,2].map(r=>[0,1,2,3].map(c=>rc(21+c*16,48+r*13,10,8,2,r===1&&c===2?Y:'#dfe5f7')).join('')).join(''),
 koper:rc(12,32,76,54,8,'#c98645')+pt('M36 32V20q0-6 6-6h16q6 0 6 6v12','',"#7a4a2a",6)+pt('M28 32v54M72 32v54','',"#a8683a",6),
 paspor:rc(22,8,56,84,6,'#1f7a5a')+ci(50,42,15,'none',Y,3.4)+pt('M35 42h30M50 27v30','',Y,3)+rc(34,66,32,5,2,Y)+rc(38,76,24,4,2,Y),
 tiket:pt('M8 30h84v12a8 8 0 0 0 0 16v12H8V58a8 8 0 0 0 0-16Z',Y)+pt('M66 34v32','',INK,3)+pt('M20 44h32M20 56h22','',INK,4),
 peta:pt('M8 22 36 12 64 22 92 12v66L64 88 36 78 8 88Z','#c8f0c8')+pt('M36 12v66M64 22v66','',"#8fcf9a",3)+pt('M20 70q14-24 30-20t26-22','',R,4)+pt('M76 32c-9-12-7-20 0-20s9 8 0 20Z',R),
 obat:rc(12,38,76,28,14,'#fff')+pt('M50 38h24a14 14 0 0 1 0 28H50Z',R)+rc(12,38,76,28,14,'none','#c9d0e8',3),
 surat:rc(8,24,84,56,5,'#fff','#c9d0e8',3)+pt('M10 27 50 58 90 27','',R,5),
 kamera:rc(8,30,84,54,9,INK)+rc(34,20,30,14,4,INK)+ci(50,56,19,'#8fd0ff','#fff',5)+ci(50,56,8,B)+ci(80,42,4,Y),
 musik:pt('M36 74V22l42-10v50','',U,7)+el(26,76,13,10,U,-18)+el(68,64,13,10,U,-18),
 film:rc(10,34,80,54,5,INK)+pt('M10 32 88 16l3 14L13 46Z','#fff',INK,3)+pt('M28 29l8 12M46 25l8 12M64 21l8 13','',INK,6)+pt('M42 50v24l20-12Z',Y),
 tv:rc(8,18,84,58,7,INK)+rc(14,24,72,46,3,'#8fd0ff')+pt('M36 86h28','',INK,6)+pt('M42 38v18l16-9Z','#fff'),
 olahraga:ci(50,50,40,'#fff',INK,4)+pt('M50 32 66 44 60 63H40L34 44Z',INK)+pt('M50 32V12M66 44l20-8M60 63l12 17M40 63 28 80M34 44 14 36','',INK,4),
 lari:ci(62,16,10,'#e8b48a')+pt('M58 30 44 54l16 12-4 26M44 54 22 66M56 36l20 10 12-8M52 34 34 34 26 46','',B,9),
 renang:ci(70,42,11,'#e8b48a')+pt('M20 56 46 40 58 54','',R,9)+pt('M6 70q11-10 22 0t22 0 22 0 22 0M6 84q11-10 22 0t22 0 22 0 22 0','',"#3fa9f5",6),
 mulut:pt('M8 48Q30 22 50 34 70 22 92 48 70 84 50 84T8 48Z','#e84a5f')+pt('M20 50q30-8 60 0-12 20-30 20T20 50Z','#6d1230')+pt('M28 50q22-5 44 0l-3 7H31Z','#fff'),
 mata:pt('M4 50Q50 6 96 50 50 94 4 50Z','#fff',INK,4)+ci(50,50,20,'#3f7fd0')+ci(50,50,10,INK)+ci(44,43,4.5,'#fff'),
 telinga:pt('M30 84Q22 60 22 42 22 10 52 10T80 42Q78 58 66 64T56 82 40 94 30 84Z','#f0c09a')+pt('M38 44q0-18 15-18t14 16-12 15-10 13','',"#c98a60",5),
 hidung:pt('M46 8Q42 44 24 64 18 84 38 82q12 10 24 0 20 2 14-18Q58 44 54 8Z','#f0c09a')+el(40,76,5,3.4,'#a86a48')+el(60,76,5,3.4,'#a86a48'),
 lidah:pt('M28 14h44v44q0 32-22 32T28 58Z','#ff7d93')+pt('M50 20v50','',"#d9506a",5),
 tangan:pt('M30 94V62L14 44q-3-8 6-9l14 13V16q0-8 7-8t7 8v26V10q0-8 7-8t7 8v32V16q0-7 7-7t7 7v30-18q0-7 6-7t6 7v36q0 20-14 30Z','#f0c09a'),
 kaki:pt('M34 6h26v50q20 8 30 20 4 14-10 14H34Z','#f0c09a')+pt('M78 90v-8M68 90v-7','',"#c98a60",3),
 gigi:pt('M22 20Q34 8 50 16 66 8 78 20 88 40 74 62 72 92 64 92T56 66q-6-8-12 0 0 26-8 26T26 62Q12 40 22 20Z','#fff','#c9d0e8',4),
 otak:pt('M50 14Q34 4 24 18 8 22 12 40 2 54 16 64 18 84 38 82 46 92 50 82 54 92 62 82 82 84 84 64 98 54 88 40 92 22 76 18 66 4 50 14Z','#ff9db0')+pt('M50 14v68M30 30q10 0 10 10M70 30q-10 0-10 10M22 54q12-4 18 6M78 54q-12-4-18 6','',"#d9607c",4),
 jantung:pt('M50 90C-8 48 18 8 50 30 82 8 108 48 50 90Z','#e8324a')+pt('M50 30V10M62 26q6-14 18-14','',"#a81e36",7),
 paru:pt('M50 8v34M50 42 38 52M50 42 62 52','',"#d9607c",6)+pt('M40 34Q12 40 10 82q18 12 32-4ZM60 34q28 6 30 48-18 12-32-4Z','#ff9db0'),
 tulang:'<g transform="rotate(-38 50 50)">'+rc(24,43,52,14,5,'#fff')+ci(20,42,10,'#fff')+ci(20,58,10,'#fff')+ci(80,42,10,'#fff')+ci(80,58,10,'#fff')+'</g>',
 masak:rc(16,42,60,40,8,'#8a90b5')+pt('M76 52h18','',INK,8)+el(46,42,32,7,'#c9d0e8')+pt('M34 28q-6-8 0-16M50 28q-6-8 0-16','',"#b6bfdc",4)+pt('M26 94q4-8 8 0M42 94q4-8 8 0M58 94q4-8 8 0','',"#ff7a2e",5),
 mandi:pt('M18 92V22q0-12 12-12t12 12','',"#8a90b5",6)+pt('M28 24h28l6 12H22Z','#8a90b5')+pt('M28 46v8M42 46v8M56 46v8M35 62v8M49 62v8M63 62v8M28 78v8M42 78v8M56 78v8','',"#3fa9f5",5),
 belajar:pt('M50 32Q32 20 8 26v52q24-6 42 6 18-12 42-6V26Q68 20 50 32Z','#fff',INK,4)+pt('M50 32v52','',INK,4)+pt('M18 40q12-2 22 3M18 54q12-2 22 3M60 43q10-5 22-3M60 57q10-5 22-3','',"#9dabe0",4),
 bekerja:rc(10,34,80,50,7,'#7a4a2a')+pt('M36 34V24q0-6 6-6h16q6 0 6 6v10','',"#7a4a2a",6)+rc(10,52,80,7,0,'#a8683a')+rc(43,50,14,12,3,Y),
 tidur:rc(8,56,84,24,5,B)+rc(12,44,28,18,6,'#fff')+ci(30,42,11,'#e8b48a')+pt('M10 40v52M90 62v30','',"#7a4a2a",7)+pt('M56 34h10l-10 11h10M74 14h14L74 30h14','',U,4),
 tanya:ci(50,50,42,U)+pt('M36 40q0-15 15-15t14 13-15 16v6','',"#fff",8)+ci(50,75,5.5,'#fff'),
 pintar:pt('M50 6a30 30 0 0 1 18 54q-4 4-4 12H36q0-8-4-12A30 30 0 0 1 50 6Z',Y)+rc(37,76,26,7,3,'#8a90b5')+rc(41,86,18,6,3,'#8a90b5')+pt('M42 44l8 8 8-8M50 52v18','',"#c98200",4),
 kompas:ci(50,50,42,'#fff',INK,5)+pt('M50 16 60 50H40Z',R)+pt('M50 84 40 50h20Z','#aab2dd'),
 roket:pt('M50 4Q74 26 70 66H30Q26 26 50 4Z','#fff','#c9d0e8',3)+ci(50,36,10,'#8fd0ff',B,4)+pt('M30 50 14 74l16-4ZM70 50l16 24-16-4Z',R)+pt('M40 68h20l-10 28Z','#ff9b2e'),
 magnet:pt('M16 10h22v44a12 12 0 0 0 24 0V10h22v44a34 34 0 0 1-68 0Z',R)+rc(16,10,22,15,0,'#dfe5f7')+rc(62,10,22,15,0,'#dfe5f7'),
 lampu:pt('M50 8a28 28 0 0 1 16 51q-3 4-3 10H37q0-6-3-10A28 28 0 0 1 50 8Z','#fff3c4',INK,4)+pt('M42 40l8 8 8-8M50 48v20','',"#ff9b2e",4)+rc(37,72,26,7,3,'#8a90b5')+rc(41,82,18,6,3,'#8a90b5'),
 baterai:rc(10,32,72,38,5,INK)+rc(82,43,8,16,2,INK)+rc(15,37,34,28,2,Y)+rc(49,37,28,28,2,'#5b7bd6')+pt('M32 44v14M25 51h14M57 51h12','',"#fff",4),
 labu:pt('M38 8h24M42 8v28L16 80q-6 12 8 12h52q14 0 8-12L58 36V8','#eef6ff',INK,4)+pt('M30 60h40l12 22q3 8-6 8H24q-9 0-6-8Z',G)+ci(42,74,4,'#d9f7e8')+ci(58,80,3,'#d9f7e8'),
 mikroskop:pt('M22 90h56','',INK,8)+pt('M40 12l22 10-16 36-22-10Z',B)+pt('M62 30q24 8 18 34-6 18-24 20','',INK,7)+pt('M28 66h32','',"#8a90b5",7)+rc(32,4,18,10,3,INK),
 kuman:ci(50,50,28,'#7ccf4a')+[0,45,90,135,180,225,270,315].map(a=>'<path d="M50 20V8" stroke="#4a9b2f" stroke-width="5" stroke-linecap="round" transform="rotate('+a+' 50 50)"/>'+'<circle cx="50" cy="7" r="4.5" fill="#4a9b2f" transform="rotate('+a+' 50 50)"/>').join('')+eye(50,46,9,4)+pt('M41 62q9-7 18 0','',INK,3.4),
 daurulang:pt('M34 34 50 8 66 34M50 8 58 12M72 42 90 74H62M90 74l-7 6M38 74H10l18-32M10 74l-2-9','',G,8),
 pabrik:pt('M8 90V48l22 14V48l22 14V48l22 14V20h16v70Z','#8a90b5')+[18,40,62].map(x=>rc(x,70,10,10,1,'#ffe08a')).join('')+pt('M80 14q-4-12 8-10','',"#c9d0e8",7),
 sepatuk:pt('M10 40h30l10 16 32 8q10 4 8 18H10Z',R)+rc(8,80,84,9,3,'#fff')+pt('M42 50l8-5M50 57l8-6','',"#fff",4)
};
/* ---- ikon Kids 160 × 140 dipakai ulang ---- */
const ALIAS={apel:'apple',jeruk:'orange',pisang:'banana',anggur:'grapes',pir:'pear',stroberi:'strawberry',tomat:'tomato',wortel:'carrot',jagung:'corn',kentang:'potato',kue:'cookie',kuetar:'cake',telur:'egg',bebek:'duck',ikan:'fish',kupu:'butterfly',katak:'frog',siput:'snail',kucing:'cat',anjing:'dog',kelinci:'rabbit',burung:'bird',kura:'turtle',sapi:'cow',gajah:'elephant',domba:'sheep',hantu:'owl',bintang:'star',hati:'heart',layang:'kite',payung:'umbrella',mobil:'car',bus:'bus',perahu:'boat',buku:'book',cangkir:'cup',tas:'bag',kunci:'key',pintu:'door',kursi:'chair',ranjang:'bed',jam:'clock',sepatu:'shoes',roti:'bread',susu:'milk',nasi:'rice',kereta:'train',pesawat:'plane',sepeda:'bike',kapal:'ship',halo:'hello',dadah:'bye',terima:'thanks',ya:'yes',tidak:'no',maaf:'sorry',senang:'happy',sedih:'sad',lapar:'hungry',haus:'thirsty',ngantuk:'sleepy',stop:'stop',sini:'here',ayo:'come',bola:'ball',minuman:'juice',singa:'lion',beruang:'bear',jerapah:'giraffe',truk:'truck',helikopter:'helicopter',traktor:'tractor',ambulans:'ambulance',motor:'motorcycle',sendok:'spoon',piring:'plate',bantal:'pillow',handuk:'towel',sikat:'toothbrush',keju:'cheese',siang:'morning',malam:'night'};
const kids=n=>((KK.KIDS||{}).icons||{})[n];
const has=n=>!!(I[n]||kids(ALIAS[n]||n));
/* gambar n dengan pusat (x, y) selebar z */
const at=(n,x,y,z=60,rot=0)=>{const r=rot?' rotate('+rot+')':'';if(I[n])return '<g transform="translate('+x+' '+y+')'+r+' scale('+(z/100)+') translate(-50 -50)">'+I[n]+'</g>';const k=kids(ALIAS[n]||n);if(!k)return ci(x,y,z*.4,Y);return '<g transform="translate('+x+' '+y+')'+r+' scale('+(z/128)+') translate(-80 -68)">'+k.replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</g>'};
const svg=(w,h,s,cls='gbv')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" class="'+cls+'" aria-hidden="true" focusable="false">'+s+'</svg>';
const one=(n,cls='gb1')=>svg(100,100,at(n,50,50,94),cls);

/* ---- benda untuk berhitung: [kunci, nama, kata bantu bilangan] ---- */
const HITUNG=[['apel','apel','buah'],['mangga','mangga','buah'],['stroberi','stroberi','buah'],['jeruk','jeruk','buah'],['semangka','potong semangka',''],['pisang','pisang','buah'],['wortel','wortel','buah'],['daun','daun','lembar'],['bunga','bunga','tangkai'],['jamur','jamur','buah'],['kepik','kepik','ekor'],['lebah','lebah','ekor'],['semut','semut','ekor'],['kupu','kupu-kupu','ekor'],['ikan','ikan','ekor'],['bebek','bebek','ekor'],['ayam','ayam','ekor'],['katak','katak','ekor'],['siput','siput','ekor'],['kelinci','kelinci','ekor'],['kerang','kerang','buah'],['bintanglaut','bintang laut','ekor'],['balon','balon','buah'],['permen','permen','butir'],['donat','donat','buah'],['es','es krim','buah'],['kue','kue kering','keping'],['telur','telur','butir'],['topi','topi','buah'],['kancing','kancing','buah'],['pensil','pensil','batang'],['layang','layang-layang','buah'],['mobil','mobil','buah'],['perahu','perahu','buah']];
const ambil=(n=1,saring)=>{const a=HITUNG.filter(h=>has(h[0])&&(!saring||saring(h)));for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return n===1?a[0]:a.slice(0,n)};
const tanya=h=>(h[2]?h[2]+' ':'')+h[1];
/* susunan benda: baris w, dan c = banyak yang dicoret (dari belakang) */
const jajar=(k,n,w=5,o={})=>{const z=o.z||54,g=o.g||6,cols=Math.min(w,Math.max(n,o.min||1)),rows=Math.ceil(n/w);let s='';for(let i=0;i<n;i++){const x=(i%w)*(z+g)+z/2+4,y=Math.floor(i/w)*(z+g)+z/2+4;s+=at(Array.isArray(k)?k[i%k.length]:k,x,y,z);if(o.c&&i>=n-o.c)s+=pt('M'+(x-z*.38)+' '+(y-z*.38)+'l'+z*.76+' '+z*.76,'',R,5)}return svg(cols*(z+g)+8-g,rows*(z+g)+8-g,s,'gbj')};

/* ---- alat diagram ---- */
const T=(x,y,s,z=19,c=INK,a='middle',w=700)=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" font-weight="'+w+'" fill="'+c+'" text-anchor="'+a+'">'+esc(s).replace(/&lt;(\/?)(tspan[^&]*?|sup|sub)&gt;/g,'<$1$2>').replace(/&quot;/g,'"')+'</text>';
const L=(x,y,a,b,c=INK,w=3,d='')=>'<path d="M'+x+' '+y+'L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" fill="none"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';
const A=(x,y,a,b,c=INK,w=4)=>{const t=Math.atan2(b-y,a-x),k=w*2.6+3,q=.5,ex=a-Math.cos(t)*k*.7,ey=b-Math.sin(t)*k*.7;return L(x,y,ex.toFixed(1),ey.toFixed(1),c,w)+'<path d="M'+a+' '+b+'L'+(a-k*Math.cos(t-q)).toFixed(1)+' '+(b-k*Math.sin(t-q)).toFixed(1)+'L'+(a-k*Math.cos(t+q)).toFixed(1)+' '+(b-k*Math.sin(t+q)).toFixed(1)+'Z" fill="'+c+'"/>'};
/* panah melengkung: titik kendali digeser sejauh k ke kiri arah panah */
const AC=(x,y,a,b,k,c=INK,w=4)=>{const mx=(x+a)/2+(b-y)*k,my=(y+b)/2-(a-x)*k,t=Math.atan2(b-my,a-mx),h=w*2.6+3,q=.5;return '<path d="M'+x+' '+y+'Q'+mx.toFixed(1)+' '+my.toFixed(1)+' '+(a-Math.cos(t)*h*.7).toFixed(1)+' '+(b-Math.sin(t)*h*.7).toFixed(1)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/><path d="M'+a+' '+b+'L'+(a-h*Math.cos(t-q)).toFixed(1)+' '+(b-h*Math.sin(t-q)).toFixed(1)+'L'+(a-h*Math.cos(t+q)).toFixed(1)+' '+(b-h*Math.sin(t+q)).toFixed(1)+'Z" fill="'+c+'"/>'};
const lebar=(s,z)=>[...String(s)].reduce((a,c)=>a+(/[il.,'|!]/.test(c)?.32:/[mwMW]/.test(c)?.9:/[A-Z]/.test(c)?.68:/[\u2E80-\uFFDC]/.test(c)?1.05:.57),0)*z;
/* label di dalam kapsul */
const K=(x,y,s,f=INK,c='#fff',z=18)=>{const w=lebar(s,z)+z*1.1;return rc((x-w/2).toFixed(1),y-z*.85,w.toFixed(1),z*1.7,z*.85,f)+T(x,y+z*.34,s,z,c)};
/* penunjuk: titik di (x,y), tulisan di (a,b) */
const N=(x,y,a,b,s,an='start',c=INK)=>L(x,y,a+(an==='start'?-5:an==='end'?5:0),b-6,c,2.4)+ci(x,y,4.5,c)+T(a,b,s,18,c,an);
/* grafik fungsi pada kotak x,y,w,h */
const plot=(x,y,w,h,[x0,x1,y0,y1],fs,o={})=>{const X=v=>x+(v-x0)/(x1-x0)*w,Yy=v=>y+h-(v-y0)/(y1-y0)*h;let s='';if(o.grid!==0)for(let i=Math.ceil(x0);i<=x1;i+=o.sx||1)s+=L(X(i),y,X(i),y+h,'#e3e8f7',1.5);if(o.grid!==0)for(let i=Math.ceil(y0);i<=y1;i+=o.sy||1)s+=L(x,Yy(i),x+w,Yy(i),'#e3e8f7',1.5);const ax=Math.max(x0,Math.min(0,x1)),ay=Math.max(y0,Math.min(0,y1));s+=A(x,Yy(ay),x+w+10,Yy(ay),INK,2.6)+A(X(ax),y+h,X(ax),y-10,INK,2.6);
 for(const [f,c,a=x0,b=x1,d]of fs){let p='',on=0;for(let i=0;i<=80;i++){const v=a+(b-a)*i/80,q=f(v);if(q>=y0-.01&&q<=y1+.01&&Number.isFinite(q)){p+=(on?'L':'M')+X(v).toFixed(1)+' '+Yy(q).toFixed(1);on=1}else on=0}s+='<path d="'+p+'" fill="none" stroke="'+c+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"'+(d?' stroke-dasharray="'+d+'"':'')+'/>'}return {s,X,Y:Yy}};
/* deretan langkah dengan ikon: [[ikon, tulisan]...] */
const alur=(a,o={})=>{const n=a.length,z=o.z||74,g=n>4?112:n>3?126:150,w=n*g+10;return svg(w,z+62,a.map((x,i)=>ci(i*g+g/2+5,z/2+6,z/2+4,o.f||'#e8eeff')+at(x[0],i*g+g/2+5,z/2+6,z*.74)+String(x[1]).split('/').map((t,j)=>T(i*g+g/2+5,z+28+j*20,t,17)).join('')+(i<n-1?A(i*g+g/2+z/2+15,z/2+6,(i+1)*g+g/2-z/2-5,z/2+6,o.c||R,4):'')).join(''))};

/* ---- orang: s kulit, r rambut, c warna rambut, b baju, x tambahan ---- */
const orang=(o={})=>{const s=o.s||'#e8b48a',c=o.c||'#3a2a24',b=o.b||B,d=o.x||'',f=k=>d.includes(k);let h='';
 const badan=pt('M10 100Q12 72 38 70L50 76 62 70Q88 72 90 100Z',b)+pt('M42 58h16v14l-8 7-8-7Z',s);
 if(o.r==='hijab')h=pt('M50 8Q20 8 21 44 21 72 14 84 34 80 50 92 66 80 86 84 79 72 79 44 80 8 50 8Z',c)+el(50,40,20,24,s)+pt('M30 40Q30 14 50 14T70 40Q62 24 50 24T30 40Z',c);
 else{const back=o.r==='panjang'?pt('M24 38Q22 6 50 6T76 38l3 36H21Z',c):o.r==='kuncir'?ci(80,30,11,c):o.r==='sanggul'?ci(50,8,11,c):'';
  const top=o.r==='botak'?pt('M28 42q-3-10 0-16M72 42q3-10 0-16','',c,6):o.r==='poni'||o.r==='panjang'?pt('M27 38Q26 10 50 10T73 38Q64 26 50 28T27 38Z',c):pt('M27 36Q24 8 52 9T73 36Q70 26 60 24 40 30 32 24 28 28 27 36Z',c);
  h=back+el(50,40,22,25,s)+el(28,42,4,6,s)+el(72,42,4,6,s)+top}
 h+=ci(42,42,2.8,INK)+ci(58,42,2.8,INK)+pt(o.m==='sedih'?'M43 55q7-6 14 0':o.m==='o'?'M47 53a3 4 0 1 0 6 0 3 4 0 1 0-6 0':'M42 52q8 7 16 0','',INK,2.6)+ci(35,49,3.6,'rgba(255,90,67,.25)')+ci(65,49,3.6,'rgba(255,90,67,.25)');
 if(f('kacamata'))h+=ci(42,42,7.5,'none',INK,2.4)+ci(58,42,7.5,'none',INK,2.4)+pt('M49.5 42h1','',INK,2.4);
 if(f('kumis'))h+=pt('M41 50q9-5 18 0','',c,4);
 if(f('jas'))h+=pt('M38 70 50 92 62 70','',"#fff",7)+pt('M50 80l-3 6 3 12 3-12Z',R);
 if(f('dokter'))h+=pt('M36 71q-4 20 8 22M64 71q4 14-6 18','',INK,2.6)+ci(46,93,4,'#aab2dd',INK,2);
 if(f('koki'))h+=pt('M30 22q-12-14 4-18 6-8 16-2 10-6 16 2 16 4 4 18Z','#fff','#c9d0e8',2);
 if(f('topi'))h+=pt('M27 24Q28 4 50 4T73 24Z',o.t||R)+pt('M66 22h24q-2 7-24 5Z',o.t||R);
 return badan+h};
const orangDi=(o,x,y,z)=>'<g transform="translate('+(x-z/2)+' '+(y-z)+') scale('+z/100+')">'+orang(o)+'</g>';

/* ---- adegan percakapan: latar + dua orang + gelembung kata ---- */
const LATAR={
 rumah:['#ffe9c9','#d9a566',[['lamp',70,86,86],['ranjang',330,128,0]],()=>rc(256,24,130,90,8,'#bfe6ff','#fff',8)+pt('M321 26v86M258 70h126','',"#fff",5)+at('pohon',290,84,48)+rc(470,56,96,10,3,'#b87840')+at('buku',500,38,40)+at('jam',545,38,34)],
 kafe:['#ffdcc2','#8a5230',[['kopi',320,150,54]],()=>rc(230,26,180,64,10,'#7a4a2a')+T(320,66,'Kafe',34,'#ffe3bd')+rc(238,176,164,12,6,'#c98645')+rc(314,186,12,40,2,'#7a4a2a')+pt('M60 0v34M580 0v34','',INK,3)+pt('M40 52q20-34 40 0ZM560 52q20-34 40 0Z',Y)],
 restoran:['#ffe0d6','#b8573e',[['mi',290,150,50],['teh',350,152,42]],()=>rc(216,176,208,12,6,'#fff')+rc(312,186,16,40,2,'#c9d0e8')+[250,320,390].map((x,i)=>pt('M'+x+' 0v18','',INK,3)+el(x,34,18,20,[R,Y,R][i])).join('')],
 pasar:['#d9f3ff','#d9b98a',[['apel',248,150,40],['jeruk',290,150,40],['pisang',334,150,42],['mangga',380,150,38]],()=>pt('M200 62 222 22h196l22 40Z',R)+[0,1,2].map(i=>pt('M'+(236+i*62)+' 22h28l4 40H'+(230+i*62)+'Z','#fff')).join('')+rc(212,62,8,116,0,'#a8683a')+rc(420,62,8,116,0,'#a8683a')+rc(206,168,228,40,6,'#c98645')],
 toko:['#e8e4ff','#a9a2d9',[['baju',250,64,56],['topi',320,60,52],['tas',392,62,54]],()=>rc(216,20,210,8,4,'#7a52f4')+rc(216,98,210,8,4,'#7a52f4')+at('sepatu',262,128,52)+at('payung',330,130,50)+at('jam',392,128,48)+rc(216,156,210,8,4,'#7a52f4')],
 stasiun:['#dcebff','#9aa8cf',[],()=>rc(196,44,248,110,20,R)+rc(214,62,60,42,6,'#d8f0ff')+rc(290,62,60,42,6,'#d8f0ff')+rc(366,62,60,42,6,'#d8f0ff')+rc(196,118,248,10,0,'#fff')+pt('M170 164h300','',INK,6)+rc(262,8,116,26,6,INK)+T(320,28,'08.15',20,Y)],
 bandara:['#cfeeff','#b9c6e6',[['pesawat',330,72,110],['koper',320,168,56]],()=>el(230,40,40,12,'#fff')+el(430,110,46,12,'#fff')+rc(180,136,280,5,0,'#fff')],
 sekolah:['#dff5e6','#c9a36a',[],()=>rc(206,22,228,112,8,'#1f6b52','#c98645',8)+T(320,70,'A B C',34,'#fff')+T(320,110,'1 + 2 = 3',24,'#ffe08a')+rc(250,164,140,12,4,'#c98645')+at('buku',320,146,46)],
 kantor:['#e4ebff','#8f9cc9',[['laptop',320,140,74]],()=>rc(222,176,196,12,4,'#7a4a2a')+rc(244,20,152,76,6,'#fff')+pt('M260 82l28-22 26 10 34-34 32 12','',B,5)+rc(556,96,44,70,6,G)+pt('M578 96q-24-30-6-50 6 20 6 50 4-28 22-36 2 20-22 36','',"#2f8f4a",6)],
 taman:['#c9f0ff','#6cc06a',[['pohon',320,86,150],['bunga',250,172,44],['bunga',400,176,40]],()=>ci(560,44,26,Y)+el(110,40,50,15,'#fff')],
 jalan:['#d5ecff','#7f879f',[['kota',250,92,120],['toko',372,102,104]],()=>L(200,196,440,196,'#fff',6,'26 20')],
 hotel:['#fff0c9','#a8483a',[['kunci',360,150,34]],()=>rc(230,22,180,48,8,'#7a2f3f')+T(320,56,'Hotel',30,'#ffe08a')+rc(206,164,228,46,8,'#8a5230')+rc(206,158,228,10,5,'#c98645')+ci(286,150,12,Y)+rc(272,152,28,6,3,'#c98200')],
 klinik:['#e6f7f5','#a9d0ca',[['obat',360,148,42]],()=>rc(256,22,128,86,8,'#fff')+rc(304,34,32,62,3,R)+rc(289,49,62,32,3,R)+rc(230,168,180,12,5,'#7fbdb2')],
 dapur:['#fff0dc','#d0a77c',[['masak',320,138,82]],()=>rc(214,176,212,34,5,'#8a90b5')+rc(214,18,212,10,4,'#c98645')+at('cangkir',250,2,0)+at('wortel',270,54,46)+at('tomat',330,54,42)+at('ikan',392,56,52)],
 kamar:['#e6e0ff','#a98fd6',[['ranjang',330,130,120]],()=>rc(250,14,120,70,8,'#23306e')+at('bulan',330,48,44)+ci(276,34,3,'#fff')+ci(290,62,2.4,'#fff')],
 bioskop:['#3a2f6b','#6b2f4a',[],()=>rc(200,18,240,118,8,'#fff')+at('film',320,78,92)+[230,275,320,365,410].map(x=>rc(x-18,166,36,30,8,'#a8304a')).join('')],
 gunung:['#ffe0ea','#8fcf8a',[['gunung',330,88,190],['bunga',250,176,38]],()=>el(120,36,50,14,'#fff')],
 hujan:['#c3d3ea','#7f8fae',[['hujan',300,54,96],['rumah',380,116,100]],()=>[230,262,430,460].map((x,i)=>L(x,60+i*20,x-8,84+i*20,'#3fa9f5',4)).join('')]
};
const ORG={ani:{r:'hijab',c:'#2f8f8a',b:'#ffd9a0'},budi:{r:'pendek',b:'#2b6bff'},rina:{r:'panjang',c:'#4a2f22',b:'#ff8fb1',s:'#f0c09a'},leo:{r:'pendek',c:'#8a5230',b:'#12a77a',s:'#f3cda8'},guru:{r:'sanggul',c:'#2a2030',b:'#7a52f4',x:'kacamata'},dokter:{r:'pendek',b:'#fff',x:'dokter kacamata'},koki:{r:'pendek',b:'#fff',x:'koki'},kakek:{r:'botak',c:'#e3e6f2',b:'#8a6a4a',x:'kacamata kumis'},nenek:{r:'sanggul',c:'#e3e6f2',b:'#c9508a',x:'kacamata'},anak:{r:'pendek',c:'#2a2030',b:'#ffc533',s:'#f0c09a'},ibu:{r:'hijab',c:'#c9508a',b:'#7a52f4'},ayah:{r:'pendek',b:'#3f6f5a',x:'kumis'},bos:{r:'pendek',c:'#2a2030',b:'#2a3158',x:'jas'},kasir:{r:'kuncir',c:'#5a3524',b:'#e8432c',s:'#f0c09a'},sopir:{r:'pendek',b:'#2f7d8f',x:'topi',t:'#1d2145'},wira:{r:'panjang',c:'#1d1a24',b:'#1f7a8f',s:'#f3cda8',x:'jas'}};
/* o: {t latar, a, b orang, k: [[teks, arti, 0|1]], lang, rtl, cap} */
const adegan=o=>{const Q=LATAR[o.t]||LATAR.taman,k=o.k||[],two=k.some(x=>x[2]),A2=typeof o.a==='string'?ORG[o.a]:o.a,B2=typeof o.b==='string'?ORG[o.b]:o.b;
 const s=rc(0,0,640,226,0,Q[0])+rc(0,166,640,60,0,Q[1])+Q[3]()+Q[2].filter(p=>p[3]).map(p=>at(...p)).join('')+orangDi(A2||ORG.ani,110,226,176)+(B2?orangDi(B2,530,226,176):'');
 return '<figure class="adg" style="--w:'+Q[0]+'"><div class="gel'+(two?' dua':'')+'">'+k.map(x=>'<button type="button" class="'+(x[2]?'kn':'kr')+'" data-a="say" data-s="'+esc(x[0])+'"><bdi class="fl" lang="'+(o.lang||'id')+'" dir="'+(o.rtl?'rtl':'ltr')+'">'+esc(o.rapat?x[0].replace(/ /g,''):x[0].replace(/ (?=[.,!?])/g,''))+'</bdi><small>'+esc(x[1])+'</small></button>').join('')+'</div>'+svg(640,226,s,'adv')+(o.cap?'<figcaption>'+esc(o.cap)+'</figcaption>':'')+'</figure>'};

/* ---- diagram kalimat ---- */
const WRN={S:B,V:R,O:G,K:U,N:'#c9307a',Q:'#c97a00',A:'#0b7f8f',X:'#5a6188'};
/* blok kata: [[teks, peran, kode warna]...], baris-baris */
const blok=(rows,o={})=>'<div class="blk"'+(o.rtl?' dir="rtl"':'')+'>'+rows.map(r=>r==='v'?'<div class="blv" aria-hidden="true">'+svg(24,26,A(12,2,12,24,'#8a90b5',4),'')+'</div>':'<div class="blr">'+r.map(x=>'<span style="--b:'+(WRN[x[2]]||INK)+'"><b'+(o.lang?' lang="'+o.lang+'" class="fl"':'')+'>'+esc(x[0])+'</b><small>'+esc(x[1])+'</small></span>').join('')+'</div>').join('')+(o.cap?'<p class="gcap">'+esc(o.cap)+'</p>':'')+'</div>';
/* garis waktu: t = titik ['p', x, label, warna], rentang ['r', x1, x2, label, warna], kebiasaan ['u', x1, x2, label, warna] ; x 0..100, sekarang = n */
const waktu=(ev,o={})=>{const X=v=>30+v*4.4,n=o.n??55,up=ev.length;const y=70+(up-1)*46;let s=A(20,y,482,y,INK,4)+L(X(n),y-14,X(n),y+14,R,5)+T(X(n),y+36,o.now||'sekarang',17,R)+(n>22?T(30,y+36,o.l||'dulu',16,'#5a6188','start'):'')+(n<78?T(474,y+36,o.r||'nanti',16,'#5a6188','end'):'');
 ev.forEach((e,i)=>{const h=y-34-i*46,c=e[e.length-1];if(e[0]==='p'){s+=L(X(e[1]),h+12,X(e[1]),y-8,c,2.4,'3 6')+ci(X(e[1]),y,9,c)+K(Math.max(30+lebar(e[2],16)/2,Math.min(462-lebar(e[2],16)/2,X(e[1]))),h,e[2],c,'#fff',16)}
  else{const m=(X(e[1])+X(e[2]))/2;s+=e[0]==='r'?rc(X(e[1]),y-7,X(e[2])-X(e[1]),14,7,c)+L(m,h+12,m,y-8,c,2.4,'3 6'):Array.from({length:7},(_,j)=>ci(X(e[1]+(e[2]-e[1])*j/6),y,7,c)).join('')+L(m,h+12,m,y-8,c,2.4,'3 6');s+=K(Math.max(30+lebar(e[3],16)/2,Math.min(462-lebar(e[3],16)/2,m)),h,e[3],c,'#fff',16)}});
 return svg(500,y+48,s)+(o.cap?'<p class="gcap">'+esc(o.cap)+'</p>':'')};
/* skala 0–100 % */
const skala=(a,o={})=>{const w=500;let s=rc(24,16,452,20,10,'#e3e8f7')+a.map((x,i)=>{const X=24+x[1]*4.52,y=78+i%2*42;return L(X,26,X,y-16,x[2]||B,2.4)+ci(X,26,11,x[2]||B)+K(Math.max(26+lebar(x[0],16)/2+6,Math.min(472-lebar(x[0],16)/2-6,X)),y,x[0],x[2]||B,'#fff',16)}).join('');return svg(w,146,s+(o.l?T(24,10,'',1):''))+(o.cap?'<p class="gcap">'+esc(o.cap)+'</p>':'')};
/* dua atau tiga kolom berikon: [[ikon, judul, isi]] */
const kolom=(a,cap)=>'<div class="klm">'+a.map(x=>'<div>'+(x[0]?one(x[0]):'')+'<b>'+esc(x[1])+'</b><small>'+esc(x[2]||'')+'</small></div>').join('')+'</div>'+(cap?'<p class="gcap">'+esc(cap)+'</p>':'');

/* ---- cari gambar untuk arti sebuah kata ---- */
const KAMUS=[['kereta bawah tanah','kereta'],['kereta','kereta'],['naik pesawat','pesawat'],['pesawat','pesawat'],['sepeda','sepeda'],['bus','bus'],['mobil','mobil'],['kapal','kapal'],['rumah sakit','klinik'],['meja kerja','meja'],['sekolah','sekolah'],['masuk kelas','sekolah'],['stasiun','stasiun'],['kantor','kantor'],['bekerja','bekerja'],['berangkat kerja','bekerja'],['bank','bank'],['hotel','kunci'],['kunci','kunci'],['toko','toko'],['pasar','toko'],['kota','kota'],['rumah','rumah'],['pulang','rumah'],['kamar','ranjang'],['tempat tidur','ranjang'],['tidur','tidur'],['bangun','jam'],['pukul','jam'],['jam','jam'],['pintu','pintu'],['meja','meja'],['kursi','kursi'],['duduk','kursi'],['buku','buku'],['membaca','belajar'],['bacalah','belajar'],['baca','belajar'],['belajar','belajar'],['menulis','pensil'],['tulislah','pensil'],['tulis','pensil'],['pena','pensil'],['pensil','pensil'],['tas','tas'],['ponsel','ponsel'],['menelepon','ponsel'],['telepon','ponsel'],['payung','payung'],['kamera','kamera'],['foto','kamera'],['bersih','mandi'],['mandi','mandi'],['memasak','masak'],['masakan','masak'],['mi','mi'],['nasi','nasi'],['roti','roti'],['daging','daging'],['ikan','ikan'],['apel','apel'],['teh','teh'],['kopi','kopi'],['susu','susu'],['cangkir','cangkir'],['gelas','cangkir'],['minum','air'],['air','air'],['makan','nasi'],['enak','nasi'],['bebek panggang','bebek'],['lapar','lapar'],['haus','haus'],['uang','uang'],['mahal','mahal'],['murah','murah'],['berapa','koin'],['membeli','tas'],['menjual','toko'],['pakaian','baju'],['baju','baju'],['matahari','matahari'],['panas','matahari'],['musim panas','matahari'],['cuaca','awan'],['hujan','hujan'],['dingin','dingin'],['bulan','bulan'],['gunung','gunung'],['api','api'],['pohon','pohon'],['kayu','kayu'],['kucing','kucing'],['hewan','kucing'],['mulut','mulut'],['berbicara','mulut'],['lihat','mata'],['lihatlah','mata'],['melihat','mata'],['menonton','film'],['film','film'],['mendengarkan','musik'],['musik','musik'],['lagu','musik'],['olahraga','olahraga'],['bermain','bola'],['berenang','renang'],['berjalan kaki','lari'],['cepat','roket'],['lambat','siput'],['bepergian','koper'],['berwisata','koper'],['wisata','koper'],['paspor','paspor'],['tiket','tiket'],['peta','peta'],['obat','obat'],['demam','panas'],['sakit','obat'],['surat','surat'],['rapat','bekerja'],['laptop','laptop'],['hari','kalender'],['minggu','kalender'],['senin','kalender'],['jumat','kalender'],['sabtu','kalender'],['selasa','kalender'],['ahad','kalender'],['pekan','kalender'],['besok','kalender'],['kemarin','kalender'],['selamat pagi','matahari'],['pagi','matahari'],['selamat siang','matahari'],['selamat malam','bulan'],['selamat sore','bulan'],['malam','bulan'],['halo','halo'],['sampai jumpa','dadah'],['selamat jalan','dadah'],['selamat tinggal','dadah'],['terima kasih','terima'],['maaf','maaf'],['permisi','maaf'],['tolong','tangan'],['membantu','tangan'],['ya','ya'],['tidak','tidak'],['senang','senang'],['suka','hati'],['sedih','sedih'],['lelah','ngantuk'],['tunggu','stop'],['mengapa','tanya'],['apa','tanya'],['siapa','tanya'],['di mana','peta'],['bagaimana','tanya'],['yang mana','tanya'],['indah','bunga'],['cantik','bunga'],['besar','gajah'],['kecil','semut'],['tinggi','gunung'],['ujian','pensil'],['nama','paspor'],['emas','koin'],['tanah','bumi'],['bahasa','mulut'],['jepang','bumi'],['mudah','pintar'],['sehat','jantung']];
const ORGK=[['kakak laki-laki','budi'],['adik laki-laki','anak'],['saudara laki-laki','budi'],['anak laki-laki','anak'],['kakak perempuan','rina'],['adik perempuan','kasir'],['saudara perempuan','rina'],['kakek','kakek'],['nenek','nenek'],['ayah','ayah'],['ibu','ibu'],['guru','guru'],['dokter','dokter'],['pelajar','anak'],['direktur','bos'],['atasan','bos'],['rekan','leo'],['teman','leo'],['tamu','rina'],['pelayan','kasir'],['orang','leo'],['saya','ani'],['kamu (perempuan)','rina'],['kamu','budi'],['dia (perempuan)','rina'],['dia (pr)','rina'],['dia','leo'],['keluarga','ibu']];
const cari=m=>{if(!m)return '';const s=' '+String(m).toLowerCase().replace(/[;,/“”"]/g,' ')+' ';if(/\d/.test(s)||/^ (saya|kamu|dia|kami) (sudah|akan|ingin|ber|me|per|ma|mi)/.test(s)===false&&s.length>34)return '';
 const h=(a)=>a.find(([k])=>s.includes(' '+k+' '));const v=/^ (saya|dia \(lk\)|kami|sudah|akan|sedang|ingin) \S/.test(s);const o=!v&&h(ORGK);if(o)return svg(100,100,orang(ORG[o[1]]),'gb1');const i=h(KAMUS);return i&&has(i[1])?one(i[1]):''};

/* ---- gaya: dipakai beranda, English, dan Korean ---- */
if(document.head&&document.createElement){const c=document.createElement('style');c.textContent=`
.gbv{width:min(100%,600px);height:auto;display:block;margin:auto}.gbj{width:auto;max-width:100%;height:auto;max-height:240px}.gb1{width:64px;height:64px;display:block;margin:0 auto}
.gambar{background:#f3f6ff;border-radius:28px;padding:18px;margin:18px 0;text-align:center}.gambar svg text{font-family:inherit}.gambar .gcap{margin:12px auto 0;max-width:34em;font-size:16px;line-height:1.45;color:#434a73}.gambar.pol{padding:0;background:none}
.adg{margin:0;border-radius:28px;overflow:hidden;background:var(--w);text-align:left}.adv{display:block;width:100%;height:auto}.gel{display:grid;gap:10px;padding:18px 18px 6px}.gel.dua{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.gel button{position:relative;border:0;background:#fff;color:#1d2145;border-radius:20px;padding:11px 16px;text-align:left;font:inherit;cursor:pointer;justify-self:start;max-width:100%}.gel button.kn{justify-self:end}.gel button::after{content:"";position:absolute;bottom:-11px;left:34px;border:7px solid transparent;border-top-color:#fff;border-left-color:#fff}.gel .kn::after{left:auto;right:34px;border-left-color:transparent;border-right-color:#fff}.gel .fl{display:block;font-size:22px;line-height:1.4;font-weight:700}.gel small{display:block;font-size:15px;color:#5a6188;line-height:1.35}.adg figcaption{background:#fff;color:#434a73;padding:12px 18px 2px;font-size:16px}
.blk{display:grid;gap:9px;justify-items:center}.blr{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.blr span{background:var(--b);color:#fff;border-radius:16px;padding:8px 15px 9px;display:block;text-align:center}.blr b{display:block;font-size:20px;line-height:1.35;color:#fff}.blr small{display:block;font-size:14px;color:#fff;opacity:.92;line-height:1.25}.blv svg{width:22px;height:24px;display:block}
.gambar small,.adg small{text-transform:none;letter-spacing:normal;font-weight:500}.adg [lang=ko-KR]{word-break:keep-all}.klm{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:10px}.klm div{background:#fff;border-radius:20px;padding:13px 10px}.klm b{display:block;font-size:17px;line-height:1.25;margin-top:6px;color:#1d2145}.klm small{display:block;font-size:15px;line-height:1.35;color:#5a6188}
@media(max-width:560px){.gambar{padding:14px 10px;border-radius:24px}.gel{padding:12px 10px 5px;gap:8px}.gel .fl{font-size:18.5px}.gel button{padding:9px 12px}.blr b{font-size:17.5px}.blr span{padding:7px 11px 8px}}`;document.head.appendChild(c)}
return {INK,R,Y,B,G,P,U,esc,pt,ci,el,rc,I,has,at,svg,one,HITUNG,ambil,tanya,jajar,T,L,A,AC,K,N,plot,alur,orang,orangDi,ORG,LATAR,adegan,blok,waktu,skala,kolom,cari,lebar,eye,smile};
})();
KK.PICS=KK.PICS||{};

/* Alat bentuk tambahan yang dipakai berkas ilustrasi lain. */
if(window.KK&&KK.gb){
const F=n=>Math.round(n*10)/10,D=Math.PI/180;
Object.assign(KK.gb,{F,D,
 seq:(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),
 poli:(p,f,s,w=4)=>'<path d="M'+p.map(q=>q.join(' ')).join('L')+'Z" fill="'+f+'" stroke="'+(s||f)+'" stroke-width="'+w+'" stroke-linejoin="round"/>',
 busur:(x,y,r,a,b,c,w=4,f='none')=>{const p=t=>F(x+r*Math.cos(t*D))+' '+F(y-r*Math.sin(t*D));return '<path d="M'+p(a)+'A'+r+' '+r+' 0 '+(Math.abs(b-a)>180?1:0)+' '+(b>a?0:1)+' '+p(b)+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>'},
 juring:(x,y,r,a,b,f)=>{const p=t=>F(x+r*Math.cos(t*D))+' '+F(y-r*Math.sin(t*D));return '<path d="M'+x+' '+y+'L'+p(a)+'A'+r+' '+r+' 0 '+(Math.abs(b-a)>180?1:0)+' '+(b>a?0:1)+' '+p(b)+'Z" fill="'+f+'" stroke="#fff" stroke-width="3"/>'},
 /* lingkaran proses: ikon berputar searah jarum jam */
 putar:(a,mid='',o={})=>{const n=a.length,R0=o.r||92,cx=240,cy=R0+56,P=a.map((_,i)=>{const t=-90+i*360/n;return [cx+R0*1.55*Math.cos(t*D),cy+R0*Math.sin(t*D)]});let s=KK.gb.el(cx,cy,R0*1.55,R0,'none','#c9d5f5',5);for(let i=0;i<n;i++){const t=(-90+(i+.5)*360/n)*D,x=cx+R0*1.55*Math.cos(t),y=cy+R0*Math.sin(t),d=Math.atan2(R0*Math.cos(t),-R0*1.55*Math.sin(t))/D;s+='<path d="M-9 -9L9 0L-9 9Z" fill="'+(o.c||KK.gb.R)+'" transform="translate('+F(x)+' '+F(y)+') rotate('+F(d)+')"/>'}
  s+=a.map((x,i)=>KK.gb.ci(F(P[i][0]),F(P[i][1]),36,'#fff','#c9d5f5',3)+KK.gb.at(x[0],F(P[i][0]),F(P[i][1]),52)+KK.gb.K(F(P[i][0]),F(P[i][1]+46),x[1],KK.gb.INK,'#fff',16)).join('')+String(mid).split('/').map((q,i)=>KK.gb.T(cx,cy+6+i*22,q,18,'#5a6188')).join('');return KK.gb.svg(480,2*R0+122,s)}
});
}
/* jam dinding dengan jarum yang benar */
if(window.KK&&KK.gb)KK.gb.dinding=(x,y,r,h,m)=>{const g=KK.gb,H=(a,l,w,c)=>g.L(x,y,g.F(x+l*Math.sin(a)),g.F(y-l*Math.cos(a)),c,w);return g.ci(x,y,r,'#fff',g.INK,Math.max(3,r*.07))+g.seq(12,i=>g.T(g.F(x+r*.76*Math.sin((i+1)*Math.PI/6)),g.F(y+r*.07-r*.76*Math.cos((i+1)*Math.PI/6)),i+1,r*.2))+H((h%12+m/60)*Math.PI/6,r*.42,r*.09,g.INK)+H(m*Math.PI/30,r*.64,r*.055,g.R)+g.ci(x,y,r*.07,g.INK)};
/* satu pintu untuk menampilkan gambar materi: KK.gambarkan(id) */
if(window.KK&&KK.gb){Object.assign(KK.gb.I,{
 kotak:'<path d="M50 14L88 32V72L50 90L12 72V32Z" fill="#d9a066"/><path d="M50 14L88 32L50 50L12 32Z" fill="#f0c48c"/><path d="M50 50V90L12 72V32Z" fill="#c98a4b"/><path d="M31 23L69 41V54L60 50V45L22 27Z" fill="#fff" opacity=".75"/>',
 bendera:'<path d="M22 10V92" stroke="#8a5230" stroke-width="7" stroke-linecap="round"/><path d="M26 14Q48 4 66 16T92 16V54Q72 64 54 54T26 54Z" fill="#fff" stroke="#c9d5f5" stroke-width="3"/>',
 orang:KK.gb.orang(KK.gb.ORG.leo),anak:KK.gb.orang(KK.gb.ORG.anak)});
KK.gambarkan=(id,p)=>{try{p=p||KK.PICS[id];p=typeof p==='function'?p():p;if(!p)return '';return '<div class="gambar'+(/^<figure class="adg"/.test(Array.isArray(p)?p[0]:p)?' pol':'')+'">'+(Array.isArray(p)?p[0]+(p[1]?'<p class="gcap">'+p[1]+'</p>':''):p)+'</div>'}catch(e){return ''}}}
/* benda dan orang tambahan untuk Pre-school */
if(window.KK&&KK.gb){const {pt,ci,rc,INK,R,Y,B,G,P,U,ORG,orang,seq,I}=KK.gb;for(const k in ORG)if(!KK.gb.has(k))I[k]=orang(ORG[k]);Object.assign(I,{
 roda:ci(50,50,40,INK)+ci(50,50,27,'#dfe5f7')+seq(6,i=>'<path d="M50 50V25" transform="rotate('+i*60+' 50 50)" stroke="#8a90b5" stroke-width="5"/>')+ci(50,50,8,INK),
 dadu:rc(14,14,72,72,16,'#fff','#c9d5f5',4)+[[32,32],[68,32],[50,50],[32,68],[68,68]].map(q=>ci(q[0],q[1],7,R)).join(''),
 sabun:rc(14,40,72,42,20,'#8fd0f5')+rc(26,50,48,20,10,'#cfeeff')+ci(30,24,9,'#dff4ff','#8fd0f5',3)+ci(52,16,7,'#dff4ff','#8fd0f5',3)+ci(72,26,10,'#dff4ff','#8fd0f5',3),
 sisir:rc(12,26,76,18,9,U)+seq(9,i=>rc(16+i*8,42,4.6,32,2,U)),
 pot:pt('M22 52H78L70 92H30Z','#c9673d')+rc(16,42,68,14,5,'#e08455')+pt('M50 42V22M50 30C38 28 32 18 34 10C46 10 52 20 50 30C50 18 58 12 68 12C68 24 60 30 50 32','#4aa84f','#2f8a3a',4),
 kado:rc(14,38,72,52,8,R)+rc(10,28,80,18,6,'#ff8a78')+rc(43,28,14,62,0,Y)+pt('M50 28C30 28 26 8 40 10C48 12 50 22 50 28C50 22 52 12 60 10C74 8 70 28 50 28','none',Y,6),
 lilin:rc(36,40,28,52,8,'#8fd0f5')+pt('M36 56L64 46M36 72L64 62','',"#fff",5)+pt('M50 40V32','',INK,4)+pt('M50 8C60 20 60 32 50 34C40 32 40 20 50 8Z',Y,'#ff8a1f',3),
 gunting:pt('M34 62L76 14M66 62L24 14','','#9aa6c9',9)+ci(28,74,14,'none',R,8)+ci(72,74,14,'none',R,8),
 kubus:pt('M50 12L88 32V70L50 90L12 70V32Z',B)+pt('M50 12L88 32L50 52L12 32Z','#7fa6ff')+pt('M50 52V90L12 70V32Z','#1d4fd0'),
 tabung:pt('M20 24V78A30 12 0 0 0 80 78V24Z',G)+'<ellipse cx="50" cy="24" rx="30" ry="12" fill="#6fd6b2"/>',
 kerucut:pt('M50 8L84 80A34 11 0 0 1 16 80Z','#ff8a1f')+pt('M50 8L84 80A34 11 0 0 1 50 91Z','#e06f0a'),
 balok:pt('M8 40L30 24H92V62L70 80H8Z','#e4497a')+pt('M8 40H70V80H8Z','#ff8fb1')+pt('M8 40L30 24H92L70 40Z','#ffc4d6'),
 kapur:rc(24,20,20,62,8,'#fff','#c9d5f5',3)+rc(52,30,20,54,8,Y),
 awas:pt('M50 10L92 84H8Z',Y,INK,6)+pt('M50 36V58','',INK,8)+ci(50,71,5,INK),
 wc:rc(10,10,80,80,14,B)+ci(34,28,7,'#fff')+pt('M34 38V62M24 44H44M30 62V78M38 62V78','','#fff',7)+ci(66,28,7,'#fff')+pt('M66 38L54 62H78ZM62 62V78M70 62V78','#fff','#fff',5),
 zebra:rc(4,10,92,80,10,'#5a6188')+seq(4,i=>rc(12+i*20,20,12,60,2,'#fff')),
 rambu:rc(46,50,8,44,2,'#8a90b5')+rc(30,6,40,58,12,INK)+ci(50,18,7,R)+ci(50,35,7,Y)+ci(50,52,7,G),
 sampah:pt('M24 34H76L70 90H30Z',G)+rc(18,24,64,11,5,'#0b7f57')+rc(40,14,20,12,4,'#0b7f57')+pt('M40 46V78M50 46V78M60 46V78','','#fff',4),
 biji:pt('M50 18C80 34 80 72 50 84C20 72 20 34 50 18Z','#a8683a')+pt('M50 28C58 44 58 60 50 76','','#7d4a22',4),
 tunas:rc(8,76,84,16,8,'#8a5a2c')+pt('M50 78V44M50 54C30 54 24 40 26 30C42 30 50 40 50 54C50 40 58 28 74 28C76 42 68 54 50 56','#62b84e','#3f8f3a',4),
 istana:rc(18,44,64,46,4,'#e8b75a')+rc(10,30,22,60,4,'#f3c877')+rc(68,30,22,60,4,'#f3c877')+pt('M10 30L21 10L32 30ZM68 30L79 10L90 30Z',R)+pt('M42 90V72A8 8 0 0 1 58 72V90Z','#8a5a2c')+pt('M50 44V20L64 27L50 34','#2b6bff',INK,3),
 sayur:pt('M50 50C20 60 10 30 26 22C30 6 54 6 58 18C78 12 92 34 76 46C72 56 60 56 50 50Z','#4aa84f')+rc(42,48,16,40,6,'#a8d88f'),
 cacing:pt('M12 70C22 40 38 40 46 62S70 84 86 44','','#ff8fb1',15)+ci(87,40,2.8,INK),
 sarang:pt('M10 52H90C88 84 12 84 10 52Z','#a8683a')+pt('M16 60H84M22 70H78','','#7d4a22',4)+'<ellipse cx="36" cy="46" rx="11" ry="14" fill="#fff3dc"/><ellipse cx="60" cy="46" rx="11" ry="14" fill="#fff3dc"/>'
})}
