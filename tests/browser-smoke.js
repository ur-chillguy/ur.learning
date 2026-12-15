/* Browser QA. Loaded only by a disposable local test harness, never by app pages. */
(async()=>{
 const out=document.getElementById('result');
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const frame=document.createElement('iframe');frame.width='390';frame.height='800';document.body.appendChild(frame);
 let d;
 function load(path){return new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('timeout: '+path)),15000);frame.onload=()=>{clearTimeout(timeout);d=frame.contentDocument;resolve()};frame.src=path})}
 const $=s=>d.querySelector(s);
 const all=s=>[...d.querySelectorAll(s)];
 const click=s=>{const b=$(s);assert(b&&!b.disabled,'missing/disabled: '+s);b.click()};
 const waitFor=async(predicate,label)=>{for(let i=0;i<80;i++){if(predicate())return;await new Promise(r=>setTimeout(r,100))}throw Error('Audio check: '+label)};
 const fit=()=>assert(d.documentElement.scrollWidth<=frame.contentWindow.innerWidth+3,'horizontal overflow: '+frame.src);
 try{
  localStorage.clear();localStorage.setItem('kotakata-v1',JSON.stringify({coins:321,les:{}}));
  await load('./index.html');fit();assert($('.world.kids')&&$('.world.english'),'landing links');
  await load('./kids.html');fit();assert(all('.world').length===8,'kids worlds');
  // Force browser speech synthesis to be unavailable: MP3 path must work independently.
  Object.defineProperty(frame.contentWindow,'speechSynthesis',{value:undefined,configurable:true});
  const manifest=await (await fetch('assets/kids-audio/manifest.json')).json();
  assert(manifest.count===58,'audio manifest count');
  const audioChecks=await Promise.all(manifest.clips.map(async key=>{const response=await fetch('assets/kids-audio/'+key+'.mp3');return response.ok&&(await response.arrayBuffer()).byteLength>=1000}));
  assert(audioChecks.every(Boolean),'missing MP3');
  // Decode actual audio bytes and verify the waveform is not silent.
  const audioContext=new OfflineAudioContext(1,24000,24000);
  const wav=await audioContext.decodeAudioData(await (await fetch('assets/kids-audio/hello-little-explorer.mp3')).arrayBuffer());
  assert(wav.duration>0.3&&wav.getChannelData(0).some(v=>Math.abs(v)>0.01),'MP3 silent or invalid');
  // Headless virtual time cannot reliably drive audio output. Verify the app's media routing separately.
  const played=[];
  frame.contentWindow.Audio=class{constructor(src){this.src=src}play(){played.push(this.src);return Promise.resolve()}pause(){}removeAttribute(){}load(){}};
  click('[data-act="welcome"]');await waitFor(()=>$('#status').textContent.includes('Hello, little explorer!'),'welcome playback');
  click('[data-act="world"][data-id="home"]');fit();assert(all('.mode').length===6,'kids modes');
  click('[data-act="start"][data-id="learn"]');click('[data-act="hear"]');await waitFor(()=>$('#status').textContent.includes('Dengarkan pengucapannya'),'playbook audio');
  for(let i=0;i<6;i++){assert($('.picture svg'),'playbook illustration');click('[data-act="next"]')}
  assert($('#stars').textContent==='1','learn star');
  click('[data-act="back-world"]');click('[data-act="start"][data-id="listen"]');
  assert(all('.choice').every(b=>b.disabled),'listening unlocked before playback');
  click('[data-act="hear"]');await waitFor(()=>$('#listen-tip').textContent==='Pilih gambar yang sesuai dengan suara.','listening playback');
  assert(all('.choice').some(b=>!b.disabled),'listening choices not enabled');assert(played[0].endsWith('hello-little-explorer.mp3')&&played[1].endsWith('book.mp3')&&played[2].endsWith('.mp3'),'incorrect audio routing');
  click('[data-act="back-world"]');click('[data-act="start"][data-id="match"]');
  for(let i=0;i<6;i++){
   for(let j=0;j<4&&!$('[data-act="next"]');j++){click('.choice:not(:disabled)')}
   assert($('[data-act="next"]'),'match cannot complete');click('[data-act="next"]');
  }
  assert($('#stars').textContent==='2','match star');fit();
  await load('./kids.html');assert($('#stars').textContent==='2','Kids progress lost on reload');
  assert(JSON.parse(localStorage.getItem('kotakata-v1')).coins===321,'Kids changed senior progress');
  await load('./english.html');fit();assert($('#hCoin').textContent.includes('321'),'senior progress not restored');
  assert($('#mtGo'),'senior mini-test unavailable');click('#mtGo');
  const questions=()=>{
   let stems=[];
   for(let i=0;i<5;i++){
    const mt=$('#mt');assert(mt&&mt.querySelector('.task'),'missing mini question');
    stems.push(mt.querySelector('.task').textContent+'|'+[...mt.querySelectorAll('.opt')].map(b=>b.textContent.slice(1)).sort().join('|'));
    if(mt.querySelector('.opt[data-j="0"]'))click('#mt .opt[data-j="0"]');
    else {const n=all('#mt .pool .chip').length;for(let j=0;j<n;j++)click('#mt .pool .chip[data-j="'+j+'"]:not(.used)');click('#mt [data-c]')}
    click('#mt .nx');
   }
   return stems;
  };
  const first=questions();assert($('#mt .big').textContent==='5/5','senior mini score');assert($('#mNext'),'next lesson locked after pass');
  click('#mAgain');const second=questions();assert(!second.some(x=>first.includes(x)),'mini question repeated');
  assert(JSON.parse(localStorage.getItem('kotakata-v1')).les.be===5,'mini progress not saved');
  frame.width='1120';await load('./index.html');fit();await load('./kids.html');fit();
  document.body.dataset.testStatus='PASS';out.textContent='PASS: real browser navigation, mobile and desktop width, kids games/persistence, senior mini quiz/locks, 58 MP3 files, non-silent audio decode, and media routing.';
 }catch(e){document.body.dataset.testStatus='FAIL';out.textContent='FAIL: '+e.stack}
})();
