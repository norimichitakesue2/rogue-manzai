'use strict';
// Tournament presentation. Only explicit rehearsal links bypass the title and scoring.
(()=>{
 const params=new URL(location.href).searchParams;
 const demo=params.get('try')==='24'&&/^[012]$/.test(params.get('stage')||'');
 const root=document.documentElement,stage=$('stage'),counter=$('clock').parentNode;
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const venuesArt=['art/club.webp','art/stage.webp','art/grand.webp'];
 const art=n=>venuesArt[n];
 const images=venuesArt.map(src=>{const img=new Image();img.src=src;return img});
 let which=demo?Number(params.get('stage')):0,entry=null,latest='',burstTimer;
 root.classList.add('festival');
 const bar=document.querySelector('#game .stagetop');
 const rack=document.createElement('div');
 rack.className='footlights';rack.setAttribute('aria-hidden','true');
 for(let i=0;i<TOTAL_TURNS;i++)rack.append(document.createElement('i'));
 bar.append(rack);
 counter.innerHTML='<strong>ターン</strong><b id="clock"></b><em>/ '+TOTAL_TURNS+'</em>';
 counter.setAttribute('role','status');counter.setAttribute('aria-live','polite');counter.setAttribute('aria-atomic','true');
 const number=counter.querySelector('b'),title=counter.querySelector('strong');
 const strip=document.createElement('div');
 strip.setAttribute('aria-hidden','true');strip.className='turn-jump';
 $('feedback').parentElement.append(strip);
 const nav=document.createElement('nav');
 if(demo){
  root.classList.add('stage-demo');
  nav.className='venue-switch';nav.setAttribute('aria-label','舞台の見比べ');
  nav.innerHTML='<small>舞台切替</small>'+venues.map((v,i)=>'<button data-venue="'+i+'">'+v.name+'</button>').join('')+'<button class="run-again" aria-label="登場をもう一度見る" title="登場をもう一度見る">↻</button><a href="./">本編へ ›</a>';
  $('game').querySelector('header').after(nav);
  nav.onclick=e=>{
   const b=e.target.closest('button');
   if(!b||modalMode||!s||s.ended)return;
   if(b.hasAttribute('data-venue'))which=Number(b.dataset.venue);
   finishEntrance();setVenue(which);enter();
  };
 }
 function setVenue(i){
  if(!demo)which=i;
  root.dataset.hall=which;
  root.style.setProperty('--stage-art','url("'+art(which)+'")');
  for(const b of nav.querySelectorAll('[data-venue]'))b.setAttribute('aria-pressed',String(+b.dataset.venue===which));
 }
 function turn(){
  const intro=s.opening,closing=s.closing||s.ended;
  const n=intro?0:Math.min(s.turn+1,TOTAL_TURNS);
  const key=closing?'end':String(n);
  if(key===latest)return;
  latest=key;
  const last=n===TOTAL_TURNS&&!closing;
  title.textContent=intro?'開 演':closing?'終 演':last?'ラスト':'ターン';
  number.textContent=intro||closing?'':n;
  counter.classList.toggle('no-count',intro||closing);
  counter.classList.toggle('last-turn',last);
  counter.setAttribute('aria-label',intro?'導入':closing?'終演':n+'ターン目、全'+TOTAL_TURNS+'ターン');
  [...rack.children].forEach((p,i)=>p.className=closing||i+1<n?'lit':i+1===n?'now':'');
  clearTimeout(burstTimer);bar.classList.remove('rolling');strip.classList.remove('jumping');
  if(intro||closing)return;
  strip.textContent=last?'★ 最終ターン ★':n===TOTAL_TURNS-2?'残り３ターン！':n+' ターン目';
  if(!reduced()){
   void bar.offsetWidth;
   bar.classList.add('rolling');strip.classList.add('jumping');
   burstTimer=setTimeout(()=>{bar.classList.remove('rolling');strip.classList.remove('jumping')},930);
  }
  if(last)chime('ready');
 }
 function finishEntrance(){
  if(!entry)return;
  clearTimeout(entry.end);
  entry.layer.remove();stage.classList.remove('walking-in');
  $('desk').inert=false;
  entry=null;lastTime=performance.now();
  if(canAct()){updateCue();renderHand()}
 }
 // Each foot lands on one of the ten illuminated risers. The final two strides
 // take the performers forward on the flat stage, to the actual mic positions.
 function walk(layer,side){
  const front=which===2,dir=side==='L'?-1:1;
  const actor=$('actor'+side),size=actor.offsetHeight,W=stage.clientWidth,H=stage.clientHeight;
  const x=actor.offsetLeft+actor.offsetWidth/2;
  const y=actor.parentNode.offsetTop+actor.offsetTop+size;
  const player=document.createElement('div');player.className='walk-actor';
  player.style.cssText='width:'+size+'px;height:'+size+'px;left:'+(x-size/2)+'px;top:'+(y-size)+'px;--sheet:'+actor.style.getPropertyValue('--sheet');
  player.innerHTML='<i></i><i></i><i></i>';
  layer.append(player);
  const levels=front?[.358,.384,.415,.449,.483,.522,.561,.602,.647,.697,.736,.736+(y/H-.736)*.53,y/H]:null;
  const steps=front?12:7,frames=[],feet=[[],[]];
  const stride=front?158:122;
  for(let j=0;j<=steps*2;j++){
   const u=j/2,p=u/steps,lift=j%2,foot=Math.floor(u)%2,ending=j===steps*2;
   let dx,dy,scale;
   if(front){
    const k=Math.floor(u);
    const level=lift?(levels[k]+levels[k+1])*.5:levels[k];
    scale=.41+.59*p;
    dx=(W*.5+dir*W*.032-x)*(1-p);
    dy=H*level-y;
   }else{
    dx=dir*(W*.5+size*.55-Math.abs(x-W*.5))*(1-p);
    dy=0;scale=1;
   }
   const angle=lift?(foot?3:-3)*dir:0;
   frames.push({offset:p,transform:'translate('+dx+'px,'+(dy-lift*size*.042*scale)+'px) scale('+scale+') rotate('+angle+'deg)',opacity:j===0?0:1});
   feet.forEach((group,f)=>group.push({offset:p,transform:lift&&foot===f&&!ending?'translateY(-6%)':'none'}));
  }
  const timing={duration:stride*steps,delay:side==='L'?60:135,easing:'linear',fill:'both'};
  player.animate(frames,timing);
  feet.forEach((group,i)=>player.children[i+1].animate(group,timing));
  return stride*steps+180;
 }
 function enter(){
  finishEntrance();
  if(!s||reduced()||!stage.animate)return;
  const layer=document.createElement('div');
  layer.className='entrance';layer.setAttribute('aria-hidden','true');
  stage.append(layer);stage.classList.add('walking-in');$('desk').inert=true;
  const ticket=entry={layer};
  const play=()=>{
   if(ticket!==entry)return;
   try{
    walk(layer,'L');
    const duration=walk(layer,'R');
    if(which===2){confetti(stage,24);chime('draw')}
    else chime('tap');
    ticket.end=setTimeout(finishEntrance,duration);
   }catch{finishEntrance()}
  };
  const img=images[which];
  if(img.complete)play();
  else Promise.race([img.decode().catch(()=>{}),new Promise(ok=>setTimeout(ok,1300))]).then(play);
 }
 stage.addEventListener('click',e=>{if(entry){e.stopPropagation();finishEntrance()}},true);
 window.festival={demo,setVenue,turn,art,enter,finishEntrance,get busy(){return !!entry}};
 setVenue(which);
 if(!demo)return;
 // This rehearsal is isolated from the tournament, tutorial and public counters.
 guidePending=false;
 logStart=team=>{team.ticket=Promise.resolve(null)};
 const realScore=liveScore;
 liveScore=()=>{
  realScore();
  $('score').closest('.scoring').querySelector('.scorehead').textContent='試演スコア';
  $('score').textContent=s.score;$('goal').textContent='点';
  $('score').closest('.scoring').classList.remove('blind');
  $('progress').style.width=Math.min(100,s.score/3)+'%';
 };
 revealResult=()=>{
  modal('<div class="eyebrow">舞台プレビュー</div><h2>ご来場ありがとうございました！</h2><div class="score-stage">'+duoArt()+'<h3>'+esc(duoName())+'　'+s.score+'点</h3><p>'+esc(resultOfStage().style.title)+'</p></div><button id="tryTour" class="primary">この演出で本編を遊ぶ</button><button class="secondary" id="tryAgain">もう一度試演する</button>','trial');
  $('tryTour').onclick=()=>location.assign('/');
  $('tryAgain').onclick=()=>location.assign('?try=24&stage='+which);
 };
 startRecruit=()=>location.assign('/');
 newRun(makeDuo(performers.boke[0],performers.partner[0]));
 run.name='深夜レコード';run.order[0]=packs[1];run._stSeen={0:true};
 if(params.get('crowd')==='1'){window.audience.compare(stage,nav,which,i=>{which=i;setVenue(i)},params.get('rhythm')==='1');return}
 startStage();
})();
