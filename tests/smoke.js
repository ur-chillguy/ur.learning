'use strict';
// Run: node tests/smoke.js (no dependencies or build step)
const fs=require('node:fs'),path=require('node:path');
function smoke(read,log){

function assert(ok,message){if(!ok)throw new Error(message)}
const dataPaths=['town-data','lessons','lessons-a2','lessons-b1','lessons-c1','lessons-hard','lessons-more','lessons-exam','lessons-eim','exams'].map(x=>'js/'+x+'.js');
const store={'kotakata-v1':'{"coins":321,"les":{}}'};
const localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=String(v)}};
const W={KK:{}};const KK=W.KK;
new Function('window','KK',dataPaths.map(read).join('\n'))(W,KK);
const original=JSON.stringify(KK.COURSE);
const gen=()=>new Function('KK','localStorage',read('js/mini-generator.js'))(KK,localStorage);
gen();
let ids=new Set(),num=0,min=Infinity,attempts=0;
const fingerprint=q=>JSON.stringify([q.q||'',q.s||'',q.o||[]]);
for(const course of KK.COURSE)for(const l of course.les){
 assert(!ids.has(l.id),'duplicate id '+l.id);ids.add(l.id);
 assert(l.q.length===5&&l.c.length===5,'wrong bank size '+l.id);
 const pool=KK.miniPool(l);num+=pool.length;min=Math.min(min,pool.length);
 for(const q of [...l.c,...pool]){
  assert(q.q&&q.w&&(q.s||q.o),'malformed question '+l.id);
  if(q.o)assert(q.o.length>=2&&q.o.every(Boolean)&&new Set(q.o).size===q.o.length,'duplicate options '+l.id);
 }
 let last=[];
 for(let n=0;n<30;n++){
  if(n===15)gen();
  const quiz=KK.buildMini(l),keys=quiz.map(fingerprint);
  assert(quiz.length===5&&new Set(keys).size===5,'not five distinct questions '+l.id);
  assert(!keys.some(k=>last.includes(k)),'consecutive repeated question '+l.id);
  last=keys;attempts++;
 }
}
assert(ids.size===80,'wrong lesson count');assert(KK.COURSE.map(c=>c.les.length).join(',')==='17,18,18,13,14','changed course structure');
for(const m of KK.MAP)for(const [label,refs] of m.items)for(const id of refs)assert(ids.has(id),'invalid map reference '+id);
assert(original===JSON.stringify(KK.COURSE),'generator mutated original data');assert(store['kotakata-v1']==='{"coins":321,"les":{}}','generator touched original progress');
log({test:'mini-generator',lessons:ids.size,pool:num,minPerLesson:min,attempts,consecutiveOverlap:0});
for(const path of ['index.html','english.html','kids.html']){
 const html=read(path);for(const m of html.matchAll(/<script[^>]+src="(js\/[^"]+)"/g)){const s=read(m[1].split('?')[0]);assert(s.length>0,'missing script '+m[1]);new Function(s)}
}
assert(read('index.html').includes('href="kids.html"')&&read('index.html').includes('href="english.html"'),'landing navigation missing');
assert(read('english.html').indexOf('js/mini-generator.js')<read('english.html').indexOf('js/app.js'),'generator script order');
function dom(){
 const nodes={};const node=()=>({innerHTML:'',textContent:'',hidden:false,style:{setProperty(){}},dataset:{},classList:{add(){},remove(){},toggle(){}},focus(){},scrollIntoView(){},addEventListener(type,fn){this['on'+type]=fn},querySelectorAll(){return []},querySelector(){return null}});
 const document={getElementById(id){return nodes[id]||(nodes[id]=node())},querySelectorAll(){return []},addEventListener(){}};
 return {document,nodes,node};
}
const senior=dom(),sw={claude:{hot:{ready(){},snapshot(){}}}},events=()=>{};
const APP_HOOK="\n quickQuiz=(el,items,o)=>{probe.items=items;probe.done=o.onDone};\n renderCI=()=>{};renderSide=()=>{};renderLearnHead=()=>{};\n const probe=window.probe={S,lvOpen,lesOpen,finOpen,runMini,buildCI,markStudied,save};\n}\n",KIDS_HOOK="\nwindow.probe={modes,modesFor,view:()=>view,game:()=>game,stars,actualMode,lab:()=>lab,lesson:()=>lesson,arc:()=>play,completed};\n}\n";

const app=read('js/app.js').replace(/\n}\s*$/,APP_HOOK);
new Function('window','document','KK','localStorage','addEventListener',app)(sw,senior.document,KK,localStorage,events);
const p=sw.probe,first=KK.COURSE[0].les[0].id,second=KK.COURSE[0].les[1].id;
assert(p.lvOpen(0)&&!p.lvOpen(1)&&!p.lvOpen(4),'initial level locks');
assert(p.lesOpen(0,0)&&!p.lesOpen(0,1)&&!p.finOpen(0),'initial lesson locks');
p.runMini(1);assert(!p.items,'locked lesson started');
p.runMini(0);assert(p.items.length===5,'mini not linked to generator');const qa=p.items.map(fingerprint);
p.done(3,5);assert(!p.lesOpen(0,1)&&p.S.les[first]===3,'3/5 incorrectly passed');
p.runMini(0);assert(!p.items.some(q=>qa.includes(fingerprint(q))),'retry repeats');
p.done(4,5);assert(p.lesOpen(0,1)&&p.S.les[first]===4,'4/5 failed unlock');
p.runMini(0);p.done(1,5);assert(p.S.les[first]===4,'best score lowered');
for(const l of KK.COURSE[0].les)p.S.les[l.id]=4;
assert(p.finOpen(0),'final should unlock');p.S.fins[0]=14;assert(!p.lvOpen(1),'14/20 opened level');p.S.fins[0]=15;assert(p.lvOpen(1),'15/20 did not open next level');
p.S.fins[2]=15;assert(p.lvOpen(3)&&p.lvOpen(4),'advanced/strategy unlock changed');
p.S.hist=[first,second];const c1=p.buildCI('2026-12-15|'+second),c2=p.buildCI('2026-12-15|'+second);
assert(c1.length>=10&&c1.length<=15&&JSON.stringify(c1)===JSON.stringify(c2),'daily check-in seed changed');
assert(c1.some(q=>q._l===first)&&c1.some(q=>q._l===second),'check-in missing review');
log({test:'senior',mini:true,lessonLocks:true,levelLocks:true,checkInDeterministic:true});
const kidsWindow={KK:{},scrollTo(){},confirm(){return true},addEventListener(){}};
new Function('window','KK',read('js/kids-data.js'))(kidsWindow,kidsWindow.KK);
new Function('window','KK',read('js/school.js'))(kidsWindow,kidsWindow.KK);
const D=kidsWindow.KK.KIDS;
assert(D.worlds.length===8,'kids world count');
assert(D.worlds.reduce((n,w)=>n+w.words.length,0)===144,'vocabulary total');
for(const w of D.worlds){assert(w.words.length>=18,'world pool too small');assert(new Set(w.words.map(x=>x.en)).size===w.words.length,'duplicate kids word '+w.id);for(const x of w.words){assert(D.icons[x.icon]&&D.icons[x.icon].startsWith('<svg'),'missing icon '+x.icon);if(x.exampleIcon)assert(D.icons[x.exampleIcon],'missing letter example')}}
const kd=dom(),root=kd.document.getElementById('main');
root.querySelectorAll=function(sel){return sel==='.choice'?Array.from({length:3},()=>kd.node()):[]};
root.querySelector=function(){return kd.node()};
const oldProgress=store['kotakata-v1'];
const kidCode=read('js/kids.js').replace(/\n}\s*$/,KIDS_HOOK);
new Function('window','document','KK','localStorage','setTimeout','clearTimeout',kidCode)(kidsWindow,kd.document,kidsWindow.KK,localStorage,fn=>{fn();return 1},()=>{});
const x=kidsWindow.probe;
const click=(act,extra={})=>root.onclick({target:{closest:()=>({dataset:{act,...extra},disabled:false})}});
let games=0;
for(const w of D.worlds){
 click('world',{id:w.id});assert(x.view()==='world','world navigation failed');
 for(const m of x.modesFor(w)){
  click('start',{id:m.id});assert(x.view()==='game','game start failed '+m.id);const g=x.game();
  assert(new Set(g.words.map(w=>w.en)).size===g.words.length,'duplicate targets');
  if(m.id==='sticker'){
   click('finish');assert(x.view()==='game','sticker completed early');
   for(let round=0;round<6;round++){
    assert(g.slots.length===3,'wrong stage size');
    assert(g.hints.length===(round<2?3:0),'wrong silhouette quota');
    click('sticker-pick',{i:'0'});click('sticker-drop',{i:'1'});assert(g.placed.length===0,'wrong sticker accepted');
    for(let i=0;i<3;i++){if(g.selected!==i)click('sticker-pick',{i:String(i)});click('sticker-drop',{i:String(i)});assert(g.placed.length===i+1,'sticker did not snap')}
    click('sticker-next');
   }
  }else if(m.id==='trace'){
   for(let j=0;j<g.words.length;j++){assert(!g.ready,'trace starts complete');for(let k=0;k<40&&!g.ready;k++)click('trace-step');assert(g.ready,'trace did not complete');click('next')}
  }else if(m.id==='memory'){
   click('finish');assert(x.view()==='game','memory completed early');
   const bad=g.mem.findIndex((v,i)=>i!==0&&v.pair!==g.mem[0].pair);
   click('flip',{i:'0'});click('flip',{i:String(bad)});assert(!g.lock&&g.matched.length===0,'memory mismatch failed');
   for(let pair=0;pair<3;pair++){const found=g.mem.map((v,i)=>v.pair===pair?i:-1).filter(i=>i>=0);click('flip',{i:String(found[0])});click('flip',{i:String(found[1])})}
   assert(g.matched.length===6,'memory match failed');click('finish');
  }else{
   for(let j=0;j<g.words.length;j++){
    if(m.id==='learn'){click('hear')}
    else if(m.id==='speak'){click('mic');assert(!g.ready,'speaking passed without check');click('adult-check');assert(g.ready&&g.voiceResult==='manual','speaking manual fallback failed')}
    else{
     const good=g.choices.indexOf(g.words[j]),bad=(good+1)%3;
     if(x.actualMode()==='listen'){click('choose',{i:String(good)});assert(!g.ready,'listening accepted before audio');click('hear');assert(g.heard&&g.audioFallback,'no-audio fallback failed')}
     click('choose',{i:String(bad)});assert(!g.ready,'wrong choice passed');click('choose',{i:String(good)});assert(g.ready,'correct choice failed');
    }
    click('next');
   }
  }
  assert(x.view()==='finish','game completion failed '+w.id+' '+m.id);games++;
  assert(x.stars()===games,'incorrect unique star count');
  click('back-world');assert(x.view()==='world','return from game failed');
 }
 click('map');assert(x.view()==='map','map return failed');
}
// Exercise every Buddy chapter at each level, including retries and repeated letters.
for(const w of D.worlds){
 click('world',{id:w.id});click('lab-open');
 for(let level=0;level<3;level++){
  click('lab-level',{i:level});
  for(let n=0;n<6;n++){
   click('lab-chapter',{i:n});click('lab-begin');
   const l=x.lab();assert(l.words.length===3,'expected three words');
   for(let q=0;q<6;q++){
    const target=l.words[l.i];
    if(q===3&&level===0){
     click('lab-pick',{i:l.options.findIndex(v=>v!==target)});
     assert(!l.ok&&l.message.includes(target.id),'missing explanation');
    }
    if(q<3&&level){
     const answer=level===1?target.en[0]:(target.example||target.en);
     for(const letter of answer.toUpperCase().replaceAll(' ','')){
      const i=l.options.findIndex((v,index)=>v===letter&&!l.picked.includes(index));
      assert(i>=0,'missing tile');click('lab-pick',{i});
     }
    }else click('lab-pick',{i:l.options.indexOf(target)});
    assert(l.ok,'failed Buddy challenge');click('lab-next');
   }
   const record=JSON.parse(store['ur.learning-kids-v1'])['lab|'+w.id][n];
   assert(l.phase===3&&record.score===(level?3:2)&&record.review.length===(level?0:1),'incorrect report');
   click('lab-menu');
  }
 }
 click('map');
}
log({test:'Buddy',chapters:48,levels:3,rounds:864});
// Verify rotation across multiple replays and balanced distractors within each session.
for(const w of D.worlds){
 click('world',{id:w.id});let prev=[],assisted=[];
 for(let j=0;j<6;j++){
  click('start',{id:'sticker'});const words=x.game().words.map(w=>w.en);
  assert(words.length===18&&new Set(words).size===18,'sticker target repeat');
  assert(words.slice(0,6).every(w=>!assisted.includes(w)),'assisted words repeated '+w.id);
  assert(words.filter(w=>prev.includes(w)).length<=(prev.length?Math.max(0,36-w.words.length):0),'avoidable replay repeat '+w.id);
  prev=words;assisted=words.slice(0,6);click('back-world');
 }
 click('start',{id:'match'});const g=x.game(),seen=new Map();
 for(let j=0;j<6;j++){const target=g.words[j];for(const item of g.choices.filter(q=>q!==target)){assert(!g.words.includes(item),'distractor reused target');seen.set(item.en,(seen.get(item.en)||0)+1)}
  click('choose',{i:String(g.choices.indexOf(target))});click('next');
 }
 assert(Math.max(...seen.values())<=2,'excessive distractor repetition');click('map');
}
assert(games===59,'game count');assert(JSON.parse(store['ur.learning-kids-v1'])&&x.stars()===59,'progress not saved');
click('world',{id:D.worlds[0].id});click('start',{id:'learn'});for(let j=0;j<x.game().words.length;j++)click('next');assert(x.stars()===59,'replay awarded duplicate star');
assert(store['kotakata-v1']===oldProgress,'Kids touched English progress');
log({test:'kids',worlds:D.worlds.length,vocabulary:D.worlds.reduce((n,w)=>n+w.words.length,0),activities:games,stars:x.stars(),audioFallback:true,speakingManual:true,memory:true});
// Cover every class, task type, stage boundary, retry and separate progress ledger.
const school=kidsWindow.KK.school;
let rounds=0;
assert(school.subjects.length===5&&school.offline.length===7,'school scope');
for(let g=0;g<7;g++){
 click('school-grade',{i:g});
 for(let s=0;s<school.subjects.length;s++){
  const [,art,rows]=school.subjects[s],bank=rows[g];
  assert(D.icons[art]&&bank.length===(s===4?9:18),'school cards');
  assert(x.completed(s)===0,'grade progress leaked');
  click('school-subject',{i:s});
  for(let stage=0;stage<bank.length/9;stage++){
   let prev=[],seen=new Set();
   for(let turn=0;turn<12;turn++){
    click('school-stage',{i:s,stage});
    const hand=x.lesson().hand;
    assert(hand.length===3&&hand.every(id=>!prev.includes(id)),'repeated question on replay');
    hand.forEach(id=>seen.add(id));prev=hand;
    if(turn%3===2){assert(seen.size===9,'incomplete rotation');seen.clear()}
   }
  }
  for(let n=0;n<bank.length;n++){
   if(n%3===0)click('school-stage',{i:s,stage:Math.floor(n/9)});
   const l=x.lesson(),q=l.q;
   assert(q===bank[l.qid]&&q.prompt&&q.hint,'wrong task');
   for(const v of [q.story,...q.options||[]].filter(Boolean))if(v.startsWith('@'))assert(D.icons[v.slice(1)],'missing art '+v);
   if(q.options)assert(new Set(q.options).size===3,'expected three distinct choices');
   if(q.type==='write'){
    const submit=value=>root.onsubmit({preventDefault(){},target:{id:'answerForm',querySelector:()=>({value})}});
    submit(q.answer);
   }else if(q.type==='pair'){
    assert(new Set(q.right).size===3,'pair ambiguity');
    click('school-left',{i:0});click('school-right',{i:1});
    assert(!l.ok&&l.miss,'wrong pair passed');
    for(let i=0;i<3;i++){click('school-left',{i});click('school-right',{i})}
   }else{
    click('school-pick',{i:2});assert(!l.ok&&l.miss,'bad answer accepted');
    for(let i=0;i<(q.type==='order'?3:1);i++)click('school-pick',{i});
   }
   assert(l.ok&&x.completed(s)===n+1,'no completion '+g+'/'+s+'/'+n);
   click('school-next');rounds++;
  }
  click('map');
 }
}
assert(rounds===567&&x.stars()===59,'school changed legacy stars');
log({test:'school',rounds,levels:7});
// Complete each interactive game at every grade. Exercise replay and return paths.
for(let level=0;level<7;level++){
 click('regular');
 click('subject',{i:0});
 click('school-grade',{i:level});
 click('buddy');
 for(let i=0;i<6;i++){
  click('arcade',{i});
  for(let turn=0;turn<3;turn++){
   const p=x.arc();
   assert(p.n===turn,'arcade round');
   if(i===0)click('do',{i:p.opts.indexOf(p.v)});
   if(i===1)for(const t of [0,1,2])click('do',{i:t});
   if(i===2)for(const t of p.opts)click('do',{i:t});
   if(i===3||i===5)for(const t of p.text)click('do',{i:p.opts.findIndex((v,j)=>v===t&&!p.parts.includes(j))});
   if(i===4){for(let j=0;j<p.price;j++)click('do',{i:1});click('check')}
   assert(p.ok,'game failed '+i);
   click('more');
  }
  click('buddy');
 }
}
log({test:'arcade',rounds:126});
kd.document.getElementById('parents').onclick();click('reset');assert(x.completed(0,6)===0,'class reset failed');assert(x.stars()===0&&store['kotakata-v1']===oldProgress,'reset changed wrong progress');
log({test:'all',status:'PASS',note:'Logic and DOM mock only; real browser audio, microphone and layout require browser test.'});

}
smoke(p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8'),console.log);
