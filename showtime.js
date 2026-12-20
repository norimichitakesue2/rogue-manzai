'use strict';
// 舞台の始まりの演出（firstguide.js の後に読み込む）
// ・コンビ結成／開演前の画面で「開演へ進む」を押すと、専用の幕間シーケンスで「予選 ▶ 準決勝 ▶ 決勝」を見せ、今のステージを示す
//   （3つの看板が順に出る → 今のステージにスポットライト → お題と通過ラインを出す → 「舞台に立つ」ボタンで舞台へ）
//   演出の途中で画面をタップすると、演出を最後まで飛ばしてボタンを出す
// ・コンビ結成／開演前の画面のボタンは「開演へ進む」にする（舞台に立つのは幕間で）
// ・シーケンスのあと舞台が始まり、ふたりが袖から歩いて登場する（「どうも〜」はゲーム本体の導入のセリフ）
// ・同じステージの再挑戦では、シーケンスは出さない
//点数や進行には触れない。見た目だけ。
(function(){
 function sequence(done){
  const stage=run.stage,v=venues[stage],topic=run.order?.[stage]?.title||'';
  const sub=i=>i===2?'5組で優勝争い':'通過ライン '+stageTargets[i]+'点';
  const el=document.createElement('div');
  el.className='st-seq';el.setAttribute('aria-modal','true');$('modal').inert=true;el.setAttribute('role','dialog');el.setAttribute('aria-label',v.name+'　'+topic+'　開演');
  el.innerHTML='<div class="st-light" style="--at:'+stage+'"></div>'
   +'<p class="st-kicker">'+(run.guide&&!stage?'目指せ、漫才の頂点！':(stage+1)+' / 3 ステージ')+'</p>'
   +'<ol class="st-plates">'+venues.map((x,i)=>'<li class="'+(i<stage?'done':i===stage?'now':'next')+'" style="--i:'+i+'"><b>'+(i<stage?'✓ ':'')+esc(x.name)+'</b><small>'+(i===stage?'いまここ':sub(i))+'</small></li>').join('')+'</ol>'
   +'<div class="st-title"><strong>'+esc(v.name)+'</strong><span>「'+esc(topic)+'」</span><small>'+sub(stage)+'</small></div>'
   +stageBrief()
   +'<div class="st-judges"></div>'
   +'<button type="button" class="st-go">舞台に立つ</button>'
   +(run.guide&&!stage?'<button class="st-skip" type="button">ガイドをスキップ</button>':'');
  document.body.append(el);
  try{chime('card')}catch(e){}
  const tA=setTimeout(()=>{try{chime('ready')}catch(e){}},950);
  const go=el.querySelector('.st-go');
  const skip=()=>{clearTimeout(tA);el.getAnimations({subtree:true}).forEach(a=>{try{a.finish()}catch(e){}})};
  const busy=()=>el.getAnimations({subtree:true}).some(a=>a.playState==='running');
  let ended=false;
  const end=()=>{if(ended)return;ended=true;clearTimeout(tA);removeEventListener('keydown',key,true);el.classList.add('st-out');setTimeout(()=>{el.remove();$('modal').inert=false;done()},260)};
  go.addEventListener('click',e=>{e.stopPropagation();if(Number(getComputedStyle(go).opacity)<.2)skip();else end()});
  const optOut=el.querySelector('.st-skip');
  if(optOut)optOut.onclick=e=>{
   e.stopPropagation();run.guide=false;rememberGuide();skip();end();
  };
  el.addEventListener('click',()=>{if(busy())skip()});
  const key=e=>{
   if(e.key==='Tab'&&optOut){e.preventDefault();e.stopPropagation();skip();(document.activeElement===go?optOut:go).focus();return}
   if(e.target===optOut&&['Enter',' '].includes(e.key)){e.stopPropagation();return}
   if(['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();busy()?skip():end()}
   else if(e.key==='Escape'||e.key==='Tab'){e.preventDefault();e.stopPropagation();skip();go.focus()}
  };
  addEventListener('keydown',key,true);
  setTimeout(()=>{if(!ended&&document.activeElement!==optOut)go.focus({preventScroll:true})},1700);
 }
 const lobby=showLobby;
 showLobby=function(...a){
  lobby.apply(this,a);
  const b=$('stageStart');if(b)b.textContent='開演へ進む';
 };
 const begin=startStage;
 startStage=function(...a){
  if(!run||modalMode!=='duo')return begin.apply(this,a);
  run._stSeen=run._stSeen||{};
  if(run._stSeen[run.stage])return walkIn(begin.apply(this,a));
  run._stSeen[run.stage]=true;
  const self=this;
  sequence(()=>{if(modalMode==='duo')walkIn(begin.apply(self,a))});
 };
 function walkIn(r){
  if(window.festival){window.festival.enter();return r}
  const stage=$('stage');
  if(s&&s.opening&&stage){
   stage.classList.remove('st-enter');void stage.offsetWidth;stage.classList.add('st-enter');
   clearTimeout(stage._stT);stage._stT=setTimeout(()=>stage.classList.remove('st-enter'),1300);
  }
  return r;
 }
})();
