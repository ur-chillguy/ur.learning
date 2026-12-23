const fs=require('node:fs');
global.window=global;
require('../js/kids-data.js');
require('../js/school.js');
const korean=fs.readFileSync('korean.html','utf8').split('const lessons=')[1].split('];')[0]+']';
const rows=JSON.parse(korean.replaceAll("'",'"'));
const entries=new Map();
function add(lang,s){if(s)entries.set(lang+'|'+s,[lang,s])}
add('en','Hello, little explorer!');
add('id','Pilih mata pelajaran.');
add('ko','안녕하세요');
for(const row of rows){
 for(const item of row.slice(2,5))add('ko',item.split('|')[0]);
 add('ko',row[5]);
}
for(const w of KK.KIDS.worlds)for(const v of w.words){
 add('en',v.en);
 if(v.example)add('en',v.en+' — '+v.example);
}
for(const s of ['Pasangkan dari kiri ke kanan.','Susun menjadi satu kalimat.','Pilih jenjang belajarmu.','Mau belajar apa hari ini?','Baca soal','Pilih satu','Ketuk sesuai urutan','Isi jawaban','Halo, selamat datang di kelas Buddy!','Ayo belajar bersama Buddy!','Tepat! Lanjutkan saat kamu siap.'])add('id',s);
const mainCount=entries.size;
for(const [subject,[,,rows]] of KK.school.subjects.entries())for(const q of rows.flat()){
 const english=/^(What|By what|Who|Why|How|Which|Find|Buddy|One|My|Yesterday|I have|The bridge)/;
 if(q.story&&!q.story.startsWith('@')&&/[a-z]/i.test(q.story))add(subject===0?'en':'id',q.story);
 if(!/[0-9_×.…]/.test(q.prompt.slice(0,-1))&&q.prompt.length<80)add(subject===0&&english.test(q.prompt)?'en':'id',q.prompt);
}
const data=Array.from(entries.values());
console.log(mainCount,data.length);
fs.writeFileSync('lines.json',JSON.stringify(data));
