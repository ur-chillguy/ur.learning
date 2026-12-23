// Run against a localhost test site assembled with voice/pack.py.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,headless:true});
 try{
  const p=await browser.newPage({viewport:{width:375,height:790}});
  const base='http://127.0.0.1:8808/';
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
  await p.addInitScript(()=>{
   window.clips=[];
   const Original=window.Audio;
   window.Audio=class extends Original{
    constructor(src){
     super(src);window.clips.push(this);
     this.addEventListener('ended',()=>this.done=true);
    }
   };
  });
  await p.goto(base+'kids.html');
  const count=await p.evaluate(()=>Object.keys(window.URVoiceBank).length);
  assert(count);
  const list=await p.evaluate(async()=>{
   const bad=[],items=Object.entries(URVoiceBank);
   const ctx=new AudioContext();
   for(const [key,id] of items){
    try{
     const res=await fetch('audio/kids/'+id+'.mp3');
     const clip=await ctx.decodeAudioData(await res.arrayBuffer());
     if(clip.duration<.15||clip.duration>16||!clip.getChannelData(0).some(v=>Math.abs(v)>.01))bad.push(key);
    }catch{bad.push(key)}
   }
   await ctx.close();return bad;
  });
  assert.deepEqual(list,[]);
  console.log('Browser decoded',count,'local clips');
  const click=selector=>p.locator(selector).first().click({timeout:4000});
  const finish=async()=>{
   await p.waitForFunction(()=>window.clips.at(-1)?.done,null,{timeout:18000});
   assert.match(await p.evaluate(()=>window.clips.at(-1).src),/audio\/kids\/vs-[a-f0-9]+\.mp3$/);
  };
  if(await p.evaluate(()=>!!URVoiceBank['id|Mau belajar apa hari ini?'])){
   await click('[data-act=guide]');await finish();
  }
  await click('[data-act=buddy]');
  if(await p.evaluate(()=>!!URVoiceBank['en|Hello, little explorer!'])){
   await click('[data-act=welcome]');await click('[data-act=welcome]');await finish();
   assert(await p.evaluate(()=>window.clips.at(-2).paused));
  }
  await p.goto(base+'korean.html');
  for(const unit of [2,3,4,5,6,7,8,9,10,11,0,1]){
   await click('[data-a=unit][data-i="'+unit+'"]');
   const i=await p.evaluate(()=>[...document.querySelectorAll('[data-a=hear]')].findIndex(b=>URVoiceBank['ko|'+(b.querySelector('strong')?.textContent.slice(2)||document.querySelector('p.ko').textContent)]));
   if(i>=0){
    await click('[data-a=hear][data-i="'+i+'"]');await finish();
    await click('[data-a=hear][data-i="'+i+'"]');await click('[data-a=home]');
    assert(await p.evaluate(()=>window.clips.at(-1).paused));break;
   }
   await click('[data-a=home]');
  }
  await p.goto(base+'kids.html');
  await p.route('**/vs-*.mp3',r=>r.abort());
  await click('[data-act=buddy]');await click('[data-act=welcome]');
  await p.waitForFunction(()=>window.clips.at(-1)?.done,null,{timeout:9000});
  assert.match(await p.evaluate(()=>window.clips.at(-1).src),/hello-little-explorer\.mp3/);
  assert.deepEqual(errors,[]);
  console.log('PASS local playback and MP3 fallback');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
