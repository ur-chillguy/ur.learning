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
  await load('./index.html');fit();assert($('.pintu')&&$('.pintas a[href="kids.html"]')&&$('.pintas a[href="english.html"]'),'landing links');
  await load('./kids.html');fit();click('[data-act=buddy]');fit();assert(all('.world').length===8,'kids worlds');
  // Full MP3 integrity is tested separately by the CI audio check, avoiding virtual-time decoder hangs.
  out.textContent='Checking Kids gameplay';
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
   assert(all('.drop-target').length===3,'sticker targets');
   assert(all('.sticker-slot.hinted').length===(round<2?3:0),'incorrect silhouette count');
   assert(all('.sticker-slot.blank .slot-art svg').length===0,'blank box has visual hint');
   assert(all('.slot-label').every(e=>e.textContent.trim()),'missing English clue');
   const first=$('.sticker-piece[data-i="0"]'),wrong=$('.drop-target[data-i="1"]');
   drag(first,wrong);assert(all('.sticker-slot.filled').length===0,'wrong drag accepted');
   drag($('.sticker-piece[data-i="0"]'),$('.drop-target[data-i="0"]'));assert(all('.sticker-slot.filled').length===1,'drag did not snap');
   // Tap fallback: a fresh pointer down clears click suppression after drag.
   for(let i=1;i<3;i++){const piece=$('.sticker-piece[data-i="'+i+'"]');pointer(piece,'pointerdown',...center(piece));pointer(piece,'pointerup',...center(piece));piece.click();click('.drop-target[data-i="'+i+'"]')}
   assert(all('.sticker-slot.filled').length===3,'tap fallback failed');click('[data-act="sticker-next"]');
  }
  assert($('#stars').textContent==='3','sticker star');
  const rotationKey='ur.learning-kids-rotation-v1';
  const firstSet=JSON.parse(localStorage.getItem(rotationKey))['home|sticker-assisted'].slice(-6);
  click('[data-act="back-world"]');click('[data-act="start"][data-id="sticker"]');
  const secondSet=JSON.parse(localStorage.getItem(rotationKey))['home|sticker-assisted'].slice(-6);
  assert(secondSet.every(w=>!firstSet.includes(w)),'sticker replay repeated assisted words');
  await load('./kids.html');assert($('#stars').textContent==='3','Kids progress lost on reload');
  click('[data-act=buddy]');click('[data-act="world"][data-id="home"]');click('.trip');fit();
  click('.level[data-i="2"]');click('.chapterBtn');fit();
  assert(all('.flash').length===3&&all('.sheet svg').length===3,'Buddy cards and print');
  click('[data-act="lab-begin"]');
  for(const word of ['BOOK','CHAIR','CUP']){
   fit();
   for(const letter of word)all('.orb:enabled').find(b=>b.textContent===letter).click();
   click('[data-act="lab-next"]');
  }
  for(let q=0;q<3;q++){
   const word=$('.clue button').textContent.slice(2);
   const answer=frame.contentWindow.KK.KIDS.worlds[0].words.find(w=>w.en===word);
   if(!q)all('.orb').find(b=>b.getAttribute('aria-label')!==answer.id).click();
   all('.orb').find(b=>b.getAttribute('aria-label')===answer.id).click();
   click('[data-act="lab-next"]');
  }
  assert($('.medal').textContent==='\u2605\u2605\u2606','Buddy score');fit();
  await load('./kids.html');click('#parents');fit();
  assert($('.report').textContent.includes('2/18')&&$('.report').textContent.includes('Ulangi'),'Buddy report');
  await load('./kids.html');
  out.textContent='Checking tracing';click('[data-act=buddy]');click('[data-act="world"][data-id="colors"]');assert(all('.mode').length===8,'trace mode unavailable');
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
  frame.width='360';await load('./kids.html');fit();
  const subject=i=>{click('[data-act=regular]');fit();assert(all('[data-act=subject]').length===5,'subjects');click('[data-act=subject][data-i="'+i+'"]');fit();assert(all('.grade').length===7,'grades')};
  subject(1);
  click('.grade[data-i="2"]');click('.stageCard');fit();
  const ids=[];
  const currentId=()=>Number($('.lesson .eyebrow').textContent.split('#').pop())-1;
  for(let i=0;i<3;i++){
   const id=currentId();ids.push(id);
   const q=frame.contentWindow.KK.school.subjects[1][2][2][id];
   if(q.type==='write'){
    const fill=v=>{$('#answerForm input').value=v;click('#answerForm button')};
    fill('99999');assert(!$('.lesson [data-act="school-next"]'),'incorrect passed');fill(q.answer);
   }else if(q.type==='pair'){
    for(let j=0;j<3;j++){click('[data-act="school-left"][data-i="'+j+'"]');click('[data-act="school-right"][data-i="'+j+'"]')}
   }else click('[data-act="school-pick"][data-i="0"]');
   fit();click('[data-act="school-next"]');
  }
  fit();await load('./kids.html');
  subject(1);assert($('.grade[aria-pressed=true]').dataset.i==='2','grade lost');
  click('#parents');assert($('.parent-panel').textContent.includes('3/18'),'report lost');
  await load('./kids.html');subject(1);click('.grade[data-i="2"]');click('.stageCard');
  assert(!ids.includes(currentId()),'replayed after reload');fit();
  await load('./kids.html');subject(0);click('.grade[data-i="6"]');
  click('.stageCard[data-stage="1"]');fit();
  await load('./kids.html');click('[data-act=buddy]');
  for(let i=0;i<6;i++){
   click('[data-act=arcade][data-i="'+i+'"]');fit();
   if(i===1)for(let r=0;r<3;r++){
    for(let j=0;j<3;j++)click('[data-act=do][data-i="'+j+'"]');
    click('[data-act=more]');
   }
   click('[data-act=buddy]');
  }
  await load('./korean.html');fit();assert(all('.catalog button').length===20,'Korean units');
  click('[data-a=unit][data-i="0"]');fit();click('[data-a=start]');
  for(let i=0;i<3;i++){click('[data-a=answer][data-i="'+i+'"]');click('[data-a=next]')}
  click('[data-a=tile][data-i="1"]');click('[data-a=tile][data-i="0"]');click('[data-a=next]');click('[data-a=answer][data-i="0"]');
  await load('./korean.html');assert($('#progress').textContent.startsWith('1 /'),'Korean progress');
  frame.width='1120';await load('./index.html');fit();await load('./kids.html');fit();
  document.body.dataset.testStatus='PASS';out.textContent='PASS: real browser navigation, mobile and desktop width, kids games/persistence, senior mini quiz/locks.';
 }catch(e){document.body.dataset.testStatus='FAIL';out.textContent='FAIL: '+e.stack}
})();
