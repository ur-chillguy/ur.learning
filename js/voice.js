// Local prerecorded speech. The browser never connects to an inference server.
(()=>{
 let active=null;
 const stop=()=>{
  const a=active;
  active=null;
  if(!a)return;
  clearTimeout(a.timer);
  a.player.onended=a.player.onerror=a.player.onplaying=null;
  a.player.pause();
 };
 function play(text,lang,ended,missing){
  stop();
  const key=lang.slice(0,2).toLowerCase()+'|'+text;
  const file=window.URVoiceBank?.[key];
  if(!/^vs-[a-f0-9]{16}$/.test(file)||typeof window.Audio!=='function')return missing();
  let player;
  try{player=new window.Audio('audio/kids/'+file+'.mp3')}catch{return missing()}
  const a=active={player};
  function finish(callback){
   if(active!==a)return;
   stop();
   callback();
  }
  const fail=()=>finish(missing);
  player.onended=()=>finish(ended);
  player.onerror=fail;
  player.onplaying=()=>{
   if(active!==a)return;
   clearTimeout(a.timer);
   a.timer=setTimeout(fail,30000);
  };
  a.timer=setTimeout(fail,4500);
  try{player.play()?.catch(fail)}catch{fail()}
 }
 window.URVoice={play,stop};
 window.addEventListener('pagehide',stop);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
})();
