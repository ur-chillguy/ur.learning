'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const players=[];
class Audio{
 constructor(src){this.src=src;players.push(this)}
 play(){return new Promise((_,reject)=>this.reject=reject)}
 pause(){this.paused=true}
}
const window={Audio,addEventListener(){},URVoiceBank:{'id|tes':'vs-0000000000000001','en|test':'vs-0000000000000002','ko|bad':'https://invalid.example/'}};
new Function('window','document',fs.readFileSync('js/voice.js','utf8'))(window,window);
const v=window.URVoice;
let ended=0,failed=0;
const play=(s,lang)=>v.play(s,lang,()=>ended++,()=>failed++);
(async()=>{
 play('test','en-US');
 assert.equal(players[0].src,'audio/kids/vs-0000000000000002.mp3');
 const stale=players[0].onended;
 play('tes','id-ID');
 stale();assert.equal(ended,0);assert(players[0].paused);
 players[1].onplaying();players[1].onended();
 assert.equal(ended,1);assert.equal(failed,0);
 play('test','en-US');players[2].reject(Error('unavailable'));players[2].onerror();
 await Promise.resolve();assert.equal(failed,1);
 play('test','en-US');v.stop();players[3].reject(Error('cancelled'));
 await Promise.resolve();assert.equal(failed,1);
 play('bad','ko-KR');play('tes','en-US');
 assert.equal(players.length,4);assert.equal(failed,3);
 console.log('PASS: local URLs, language, interruption, navigation, duplicate errors');
})();
