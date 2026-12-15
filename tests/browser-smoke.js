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
 const fit=()=>assert(d.documentElement.scrollWidth<=frame.contentWindow.innerWidth+3,'horizontal overflow: '+frame.src);
 try{
  localStorage.clear();localStorage.setItem('kotakata-v1',JSON.stringify({coins:321,les:{}}));
  await load('./index.html');fit();assert($('.world.kids')&&$('.world.english'),'landing links');
  await load('./kids.html');fit();assert(all('.world').length===8,'kids worlds');
  out.textContent='Checking audio';
  const ctx=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,24000,24000);
  try{
   const words=new Set(['Hello, little explorer!']);
   for(const w of frame.contentWindow.KK.KIDS.worlds)for(const x of w.words){words.add(x.en);if(x.example)words.add(x.en+' — '+x.example)}
   assert(words.size===115,'audio clip count');
   await Promise.all([...words].map(async word=>{
    const slug=word.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    const response=await fetch('./audio/kids/'+slug+'.mp3');
    assert(response.ok,'missing clip '+slug);
    const decoded=await ctx.decodeAudioData(await response.arrayBuffer());
    assert(decoded.duration>.15&&decoded.getChannelData(0).some(x=>Math.abs(x)>.005),'silent clip '+slug);
   }));
  }finally{out.textContent='Checking Kids gameplay'}
  click('[data-act="world"][data-id="home"]');fit();assert(all('.mode').length===7,'kids modes');
  click('[data-act="start"][data-id="learn"]');for(let i=0;i<6;i++){assert($('.picture svg'),'playbook illustration');click('[data-act="next"]')}
  assert($('#stars').textContent==='1','learn star');
  click('[data-act="back-world"]');click('[data-act="start"][data-id="match"]');
  for(let i=0;i<6;i++){
   for(let j=0;j<4&&!$('[data-act="next"]');j++){click('.choice:not(:disabled)')}
   assert($('[data-act="next"]'),'match cannot complete');click('[data-act="next"]');
  }
  assert($('#stars').textContent==='2','match star');fit();
  out.textContent='Checking sticker gestures';click('[data-act="back-world"]');click('[data-act="start"][data-id="sticker"]');fit();
  const pointer=(el,type,x,y,id=1)=>el.dispatchEvent(new frame.contentWindow.PointerEvent(type,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:id,pointerType:'touch',isPrimary:true,button:0,buttons:type==='pointerup'?0:1}));
  const center=el=>{const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
  const drag=(piece,target)=>{const a=center(piece),z=center(target);pointer(piece,'pointerdown',...a);pointer($('#main'),'pointermove',...z);pointer($('#main'),'pointerup',...z)};
  for(let round=0;round<6;round++){
   assert($('.sticker-level').textContent.includes('Stage '+(round+1)+' / 6'),'stage indicator');
   assert(all('.drop-target').length===2,'sticker targets');
   assert(all('.sticker-slot.hinted').length===(round<2?2:0),'incorrect silhouette count');
   assert(all('.sticker-slot.blank .slot-art svg').length===0,'blank box has visual hint');
   assert(all('.slot-label').every(e=>e.textContent.trim()),'missing English clue');
   const first=$('.sticker-piece[data-i="0"]'),wrong=$('.drop-target[data-i="1"]');
   drag(first,wrong);assert(all('.sticker-slot.filled').length===0,'wrong drag accepted');
   drag($('.sticker-piece[data-i="0"]'),$('.drop-target[data-i="0"]'));assert(all('.sticker-slot.filled').length===1,'drag did not snap');
   // Tap fallback: a fresh pointer down clears click suppression after drag.
   for(let i=1;i<2;i++){const piece=$('.sticker-piece[data-i="'+i+'"]');pointer(piece,'pointerdown',...center(piece));pointer(piece,'pointerup',...center(piece));piece.click();click('.drop-target[data-i="'+i+'"]')}
   assert(all('.sticker-slot.filled').length===2,'tap fallback failed');click('[data-act="sticker-next"]');
  }
  assert($('#stars').textContent==='3','sticker star');
  const rotationKey='ur.learning-kids-rotation-v1';
  const firstSet=JSON.parse(localStorage.getItem(rotationKey))['home|sticker-assisted'].slice(-4);
  click('[data-act="back-world"]');click('[data-act="start"][data-id="sticker"]');
  const secondSet=JSON.parse(localStorage.getItem(rotationKey))['home|sticker'].slice(-6);
  assert(secondSet.every(w=>!firstSet.includes(w)),'sticker replay repeated assisted words');
  await load('./kids.html');assert($('#stars').textContent==='3','Kids progress lost on reload');
  out.textContent='Checking tracing';click('[data-act="world"][data-id="colors"]');assert(all('.mode').length===8,'trace mode unavailable');
  click('[data-act="start"][data-id="trace"]');fit();
  const svg=$('#trace-svg'),p=$('#trace-guide-0'),box=svg.getBoundingClientRect(),scale=Math.min(box.width/160,box.height/140);
  const coords=f=>{const q=p.getPointAtLength(p.getTotalLength()*f);return [box.left+(box.width-160*scale)/2+q.x*scale,box.top+(box.height-140*scale)/2+q.y*scale]};
  pointer(svg,'pointerdown',...coords(0),2);
  for(let i=1;i<=100&&$('#trace-guide-0')===p;i++)pointer($('#main'),'pointermove',...coords(i/100),2);
  pointer($('#main'),'pointerup',...coords(1),2);
  assert($('[data-act="next"]'),'tracing gesture did not finish shape');
  click('[data-act="trace-reset"]');assert(!$('[data-act="next"]'),'trace reset failed');
  for(let j=0;j<4;j++){for(let k=0;k<40&&!$('[data-act="next"]');k++)click('[data-act="trace-step"]');assert($('[data-act="next"]'),'trace assist failed');click('[data-act="next"]')}
  assert($('#stars').textContent==='4','trace star');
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
  document.body.dataset.testStatus='PASS';out.textContent='PASS: real browser navigation, mobile and desktop width, kids games/persistence, senior mini quiz/locks.';
 }catch(e){document.body.dataset.testStatus='FAIL';out.textContent='FAIL: '+e.stack}
})();
