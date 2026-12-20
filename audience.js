'use strict';
// The speed, number, and placement are presentation only. No gameplay RNG.
(()=>{
 const palette={
  cold:['#9addff','#6577cb','#edfaff'],
  still:['#fff0bb','#df9d67','#fffce1'],
  grin:['#ffcf3f','#fa803b','#fff9b4'],
  smile:['#ffdf55','#fa913b','#fff8ae'],
  howl:['#ffb634','#e96039','#fff588']
 };
 const eyes={
  cold:'M4 7h4v1H7v1H5V8H4zM10 7h4v1h-1v1h-2V8h-1z',
  still:'M5 6h2v3H5zM11 6h2v3h-2z',
  grin:'M4 7h1V6h2v1h1v2H7V8H5v1H4zM10 7h1V6h2v1h1v2h-1V8h-2v1h-1z',
  smile:'M4 8h1V7h2v1h1v1H6V8H5v1H4zM10 8h1V7h2v1h1v1h-2V8h-1v1h-1z',
  howl:'M4 7h1V6h2v1h1v2H7V8H5v1H4zM10 7h1V6h2v1h1v2h-1V8h-2v1h-1z'
 };
 const mouths={
  cold:'M6 12h1v-1h4v1h1v1h-2v-1H8v1H6z',
  still:'M7 11h4v1H7z',
  grin:'M5 10h8v2h-1v1H6v-1H5z',
  smile:'M6 10h1v1h4v-1h1v2h-1v1H7v-1H6z',
  howl:'M5 10h8v2h-1v1h-1v1H7v-1H6v-1H5z'
 };
 function icon(kind){
  const [base,shadow,shine]=palette[kind];
  const cheeks=kind==='cold'?'#6c9de3':kind==='still'?'#ffca87':'#ff7860';
  return `<svg viewBox="0 0 18 18" shape-rendering="crispEdges" aria-hidden="true">
   <path fill="#1d102b" d="M6 0h6v1h2v1h1v1h1v1h1v2h1v6h-1v2h-1v1h-1v1h-1v1h-2v1H6v-1H4v-1H3v-1H2v-1H1v-2H0V6h1V4h1V3h1V2h1V1h2z"/>
   <path fill="${shadow}" d="M6 1h6v1h2v1h1v1h1v2h1v6h-1v2h-1v1h-1v1h-2v1H6v-1H4v-1H3v-1H2v-2H1V6h1V4h1V3h1V2h2z"/>
   <path fill="${base}" d="M6 1h6v1h2v1h1v1h1v2h1v4h-1v2h-1v1h-1v1h-2v1H6v-1H4v-1H3v-1H2v-2H1V6h1V4h1V3h1V2h2z"/>
   <path fill="${shine}" d="M6 1h6v1H6v1H4v1H3v2H2V4h1V3h1V2h2zM4 4h2v1H4z"/>
   <path fill="${cheeks}" d="M3 9h2v2H3zM13 9h2v2h-2z"/>
   <path fill="#301331" d="${eyes[kind]}${mouths[kind]}"/>
   ${kind==='howl'?'<path fill="#ff7088" d="M7 12h4v1H7z"/>':kind==='cold'?'<path fill="#fff" d="M14 3h1v1h1v3h-3V4h1z"/>':''}
  </svg>`
 }
 const sprites=Object.fromEntries(Object.keys(palette).map(k=>[k,icon(k)]));
 function response(r,heat){
  if(!r||r.chosen?.id==='basicPass')return null;
  if(r.bad&&(!r.rhythm||r.fit<.6))return ['cold','しーん…','cold','cold'];
  const holding=r.heldGain||hasStep(r,/泳がせ：/);
  if(holding||hasStep(r,/仕込みの基礎点|間をつなぐ笑い/))return ['expect','…！','still','still'];
  if(r.rhythm){
   // Use the penalty applied to this beat, including alternating patterns and callbacks.
   // A big payoff can still land even if a few people saw it coming.
   const rate=r.rhythm.percent;
   if(shouldRoar(r))return ['roar','ドッハハハ！','howl','still','smile','howl',rate>=25?'still':'smile','howl'];
   if(r.bad||r.gain<5||rate>=45&&r.gain<9)return ['bored','……','still','still','still','still'];
   if(rate>=25||r.gain<9)return ['fading','ふふっ…','smile','still','still','still'];
   return ['fading',r.gain>=12?'ハハッ…':'ふふっ…',r.gain>=12?'grin':'smile','still','still','smile'];
  }
  if(shouldRoar(r))return ['roar','ドッハハハ！','howl','smile','howl','howl','smile','howl'];
  if(r.gain>=23)return ['laugh','ワハハハ！','howl','smile','smile','howl',...(heat>=65?['smile']:[])];
  if(r.gain>=12)return ['laugh','ハハッ！','grin','smile',heat>=45?'howl':'grin',...(heat>=65?['smile']:[])];
  if(r.gain>=5)return ['fading','ふふっ…','smile',heat>=45?'smile':'still'];
  return ['listening','……','still','still'];
 }
 const last=new WeakMap();
 function show(stage,r,heat,turn,freeze=false){
  const crowd=stage.querySelector('.crowd'),caption=stage.querySelector('.reaction');
  let el=stage.querySelector('.audience-faces');
  const state=response(r,heat);
  if(!state){
   el?.remove();last.delete(stage);
   if(stage.id==='repStage')delete crowd.dataset.mood;
   return;
  }
  const [mood,words,...faces]=state;
  crowd.dataset.mood=mood;
  caption.textContent=words;
  if(el)el.classList.toggle('held',freeze);
  if(last.get(stage)===r&&el)return;
  last.set(stage,r);
  el?.remove();
  el=document.createElement('div');
  el.className='audience-faces '+mood+(freeze?' held':'');
  el.setAttribute('aria-hidden','true');
  // Alternate the first responding side. Keep the middle clear for the duo and text.
  const seats=faces.length>4?[22,85,14,94,6,78]:faces.length>2?[19,88,8,80]:[16,84];
  faces.forEach((kind,i)=>{
   const seat=document.createElement('span');
   seat.className=kind;
   const x=turn%2?100-seats[i]:seats[i];
   seat.style.cssText='left:'+x+'%;--order:'+i+';--lean:'+(x<50?-1:1)+';--row:'+([1,2,0,1,2,0][i])+';';
   seat.innerHTML=sprites[kind];
   el.append(seat);
  });
  stage.append(el);
 }
 window.audience={show,response,sprites};
})();

// Standalone comparison. Each button plays one sample response, without a run or score.
window.audience.compare=function(stage,nav,hall,setHall,rhythmDemo){
 const game=$('game'),controls=document.createElement('section');
 game.hidden=false;game.inert=false;$('welcome').hidden=true;$('overlay').classList.add('off');
 document.body.className='playing';game.classList.add('seats-demo');
 setCast();
 const rows=[['スベる','cold',1],['仕込み','still',2],['クスッ','smile',7],['ウケる','grin',17],['爆笑','howl',32],
  ['3連続目',null,14,15],['4連続目',null,10,34],['5連続目',null,7,55]];
 $('topic').textContent='客席のリアクション';
 $('scene').textContent='見本';
 $('dialogue').innerHTML='<div class="bubble previous"><small>ハル</small>お客様、僕の注文まだですか？</div><div class="bubble current partner retort"><small>リク（相方）</small>店員はお前や！</div>';
 for(const [id,who] of [['actorL',run.duo.boke],['actorR',run.duo.partner]]){
  const sheet=sprite(who).replace('player','poses').replace('.webp','.png');
  $(id).style.setProperty('--sheet','url("'+sheet+'")');
 }
 controls.className='seats-controls';
 controls.innerHTML='<div>'+rows.slice(0,5).map(([label,kind],i)=>'<button data-index="'+i+'">'+window.audience.sprites[kind]+'<span>'+label+'</span></button>').join('')+'</div>'+
  '<div class="rhythm-samples" role="group" aria-label="同じリズムを続けたとき">'+rows.slice(5).map(([label],i)=>'<button data-index="'+(i+5)+'">'+label+'</button>').join('')+'</div><a class="primary" id="onStage">この舞台で遊ぶ　▶</a>';
 game.querySelector('main').append(controls);
 const play=i=>{
  const [label,,gain,percent]=rows[i];
  const result={bad:i===0,gain,rhythm:percent?{percent,streak:i-2}:null,steps:i===1?[{label:'仕込みの基礎点'}]:[]};
  $('actorL').style.setProperty('--frame',i===0?6:i===4?8:4);
  $('actorR').style.setProperty('--frame',i===4?8:4);
  $('feedback').textContent=label+'　／　'+['客席が冷える','次のひと言を待っている','一部のお客さんに届いた','笑いが広がった','会場が一気に沸いた！','客席が慣れ始めた','次のボケを読まれた','客席が飽きてきた'][i];
  $('onStage').href='?try=24&stage='+hall;
  for(const b of controls.querySelectorAll('button'))b.setAttribute('aria-pressed',String(+b.dataset.index===i));
  window.audience.show(stage,result,gain*2.4,percent?0:i);
 };
 let current=rhythmDemo?6:4;
 controls.onclick=e=>{const b=e.target.closest('button');if(b)play(current=+b.dataset.index)};
 const again=nav.querySelector('.run-again');
 again.title='反応をもう一度見る';again.setAttribute('aria-label',again.title);
 nav.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-venue')){hall=+b.dataset.venue;setHall(hall)}
  play(current);
 };
 play(current);
};
