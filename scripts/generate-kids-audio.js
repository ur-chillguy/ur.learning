/* Generate static US-English Kids audio (developer tool only).
 * Requires Node and FFmpeg with libflite and libmp3lame.
 * Run: node scripts/generate-kids-audio.js
 */
'use strict';
const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),output=path.join(root,'assets','kids-audio');
const W={KK:{}};
new Function('window','KK',fs.readFileSync(path.join(root,'js/kids-data.js'),'utf8'))(W,W.KK);
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const names={A:'ay',B:'bee',C:'see',D:'dee',E:'ee',F:'eff'};
const clips=new Map([['hello-little-explorer','Hello, little explorer!']]);
for(const world of W.KK.KIDS.worlds)for(const w of world.words){
 clips.set(slug(w.en),names[w.en]||w.en);
 if(w.example)clips.set(slug(w.en+' — '+w.example), (names[w.en]||w.en)+'. '+w.example+'.');
}
fs.mkdirSync(output,{recursive:true});
for(const [key,phrase] of clips){
 const dest=path.join(output,key+'.mp3');
 // Lesson text is trusted, local, fixed English only.
 if(!/^[a-zA-Z .,!?]+$/.test(phrase))throw Error('Unexpected text '+phrase);
 execFileSync('ffmpeg',['-nostdin','-hide_banner','-loglevel','error','-y','-f','lavfi','-i',"flite=voice=slt:text='"+phrase+"'",'-af','atempo=0.90,volume=1.5,alimiter=limit=0.9,apad=pad_dur=0.15','-ar','24000','-ac','1','-codec:a','libmp3lame','-b:a','48k',dest]);
 const duration=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',dest],{encoding:'utf8'}));
 if(!Number.isFinite(duration)||duration<0.3||duration>8||fs.statSync(dest).size<1000)throw Error('Invalid audio '+key);
}
fs.writeFileSync(path.join(output,'manifest.json'),JSON.stringify({voice:'Flite SLT (US English, synthetic)',count:clips.size,clips:[...clips.keys()].sort()},null,2)+'\n');
console.log('Generated and verified '+clips.size+' MP3 clips.');
