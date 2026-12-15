/* Real-time Chromium smoke runner, Node 22+, no npm dependencies.
 * Start HTTP server first, then node tests/run-browser.js /path/to/chrome
 */
'use strict';
const {spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'ur-learning-qa-'));
const chrome=spawn(process.argv[2]||'google-chrome',['--headless','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required','--remote-debugging-port=9222','--user-data-dir='+profile,'http://127.0.0.1:8000/.qa.html'],{stdio:'ignore'});
let ws;
(async()=>{
 try{
  let page;
  for(let i=0;i<100;i++){try{page=(await (await fetch('http://127.0.0.1:9222/json/list')).json()).find(p=>p.type==='page');if(page)break}catch(_){}await sleep(100)}
  if(!page)throw Error('Chromium debugging endpoint unavailable');
  ws=new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{ws.addEventListener('open',resolve,{once:true});ws.addEventListener('error',reject,{once:true})});
  let next=0;
  function evaluate(expression){return new Promise((resolve,reject)=>{
   const id=++next;
   const listen=e=>{const msg=JSON.parse(e.data);if(msg.id!==id)return;ws.removeEventListener('message',listen);if(msg.error||msg.result.exceptionDetails)reject(Error(JSON.stringify(msg.error||msg.result.exceptionDetails)));else resolve(msg.result.result.value)};
   ws.addEventListener('message',listen);ws.send(JSON.stringify({id,method:'Runtime.evaluate',params:{expression,returnByValue:true}}));
  })}
  for(let i=0;i<180;i++){
   const result=await evaluate('({status:document.body?.dataset.testStatus||"",text:document.getElementById("result")?.textContent||""})');
   if(result.status){console.log(result.text);if(result.status!=='PASS')throw Error(result.text);return}
   await sleep(250);
  }
  throw Error('Browser smoke timeout');
 }finally{
  if(ws)ws.close();chrome.kill();try{fs.rmSync(profile,{recursive:true,force:true})}catch(_){}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
