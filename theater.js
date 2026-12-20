'use strict';
// Each row contains paired 64px keyframes: wait, talk, punch, surprise, laugh, bow.
function stagePoses(replayFrame){
 const f=replayFrame,watch=!!f;
 const opening=watch?f.turn<0:s.opening;
 const ending=watch?f.turn>=TOTAL_TURNS:s.closing;
 const speaking=watch?(f.type==='speech'?f.u.who:''):s.speaking;
 const greeting=opening&&(watch?f.u?.id:s.speechId)<=2;
 const u=watch?f.u:s.transcript.at(-1);
 const phase=watch?u?.phase:s.phase;
 const retort=phase==='reply';
 const action=phase==='own'?pickupKey(u?.act):'';
 let mark='',motion='';
 const res=watch?f.result:s.phase==='reaction'?s.pending?.res:null;
 let l=0,r=0;
 if(ending||greeting){l=r=5}
 else if(res){
  if(res.bad){l=3;r=0}
  else if(res.gain>=23){l=r=4}
  else if(res.gain>=10){l=2;r=1}
  if(res.bad)mark='？';
 }else if(retort){
  if(u.event==='pickup'){l=1;r=1;mark='✦';motion='join'}
  else if(u.event==='hold'){l=0;r=0;mark='…';motion='wait'}
  else if(u.plan.hit){l=3;r=2;motion='snap';mark=u.event==='release'?'!!':'！'}
  else {l=0;r=1;motion='ask'}
 }else if(speaking==='L'){
  l=phase==='own'?2:1;
  if(action==='mic'||action==='bow')l=5;
  if(action==='sleep'||action==='freeze'||action==='poker'||action==='stare')l=0;
  if(action==='cry')l=3;
  if(action==='dance'||action==='song')l=4;
  if(offBeat[action])r=3;
 }
 else if(speaking==='R')r=1;
 for(const [side,pose,type] of [['L',l,run.duo.boke],['R',r,run.duo.partner]]){
  const actor=$((watch?'repActor':'actor')+side);
  if(!actor)continue;
  const right=side==='R';
  const beat=right?motion:motion==='snap'?'recoil':action;
  if(beat)actor.dataset.beat=beat;else delete actor.dataset.beat;
  const symbol=right?mark:({song:'♪',sleep:'Zz',dance:'♫',cry:'〃'})[action]||'';
  let accent=actor.querySelector('.aside-fx');
  if(symbol){
   if(!accent){
    accent=document.createElement('i');accent.className='aside-fx';accent.setAttribute('aria-hidden','true');actor.append(accent);
   }
   accent.textContent=symbol;
  }else accent?.remove();
  const pic=sprite(type).replace('player','poses').replace('.webp','.png');
  actor.style.setProperty('--sheet','url("'+pic+'")');
  actor.style.setProperty('--frame',pose*2);
  actor.style.setProperty('--cadence',[1.4,.34,.5,.46,.32,.94][pose]+'s');
  actor.toggleAttribute('data-paused',watch?!replay.playing:paused);
 }
}
