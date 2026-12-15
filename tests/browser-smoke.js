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
  const ctx=new (window.AudioContext||window.webkitAudioContext)();
  try{
   const words=new Set(['Hello, little explorer!']);
   for(const w of frame.contentWindow.KK.KIDS.worlds)for(const x of w.words){words.add(x.en);if(x.example)words.add(x.en+' — '+x.example)}
   assert(words.size===58,'audio clip count');
   await Promise.all([...words].map(async word=>{
    const slug=word.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    const response=await fetch('./audio/kids/'+slug+'.mp3');
    assert(response.ok,'missing clip '+slug);
    const decoded=await ctx.decodeAudioData(await response.arrayBuffer());
    assert(decoded.duration>.15&&decoded.getChannelData(0).some(x=>Math.abs(x)>.005),'silent clip '+slug);
   }));
  }finally{await ctx.close()}
  click('[data-act="world"][data-id="home"]');fit();assert(all('.mode').length===6,'kids modes');
  click('[data-act="start"][data-id="learn"]');for(let i=0;i<6;i++){assert($('.picture svg'),'playbook illustration');click('[data-act="next"]')}
  assert($('#stars').textContent==='1','learn star');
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
  document.body.dataset.testStatus='PASS';out.textContent='PASS: real browser navigation, mobile and desktop width, kids games/persistence, senior mini quiz/locks.';
 }catch(e){document.body.dataset.testStatus='FAIL';out.textContent='FAIL: '+e.stack}
})();
