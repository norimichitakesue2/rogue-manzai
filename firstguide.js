'use strict';
// Hints live inside the desk so players can always choose a different move.
function guideReaction(){
 const p=s.pending,r=p?.res;
 if(!r||s.phase!=='reaction')return '';
 if(p.guideNote!==undefined)return p.guideNote;
 const seen=s.seenTips??=new Set();
 let note='';
 const once=(key,txt)=>{if(!note&&!seen.has(key)){seen.add(key);note=txt}};
 if(p.o.partnerEvent==='pickup')once('pickup','相方が拾った！ 次のフリにつながるよ');
 if(r.rhythm)once('rhythm','客席が慣れてきた。次は違うリズムで！');
 if(r.bad)once('miss','話がかみ合わなかった。次のフリに注目！');
 if(r.steps.some(q=>q.label.includes('伏線回収')))once('link','前の話がまたウケた！ これが伏線回収');
 if(!r.bad&&r.gain>0&&!blindScore())once('points','笑いが得点に！ '+(isFinal()?'決勝は順位勝負':stageTargets[run.stage]+'点で通過'));
 if(!p.c.id.startsWith('riff')&&!p.fixed&&s.lastDraw>=0&&s.turn<TOTAL_TURNS-1&&!s.drawExplained)once('draw','使った札の場所に、新しい札が入った！');
 if(note)s.phaseLeft=Math.max(s.phaseLeft,2.3);
 p.guideNote=note;
 return note;
}
function paintGuide(live,chance,tip){
 const desk=$('desk'),coach=$('coach'),line=$('guideText'),hint=$('handHint');
 const enabled=s.guided&&!paused&&!modalMode&&!s.opening&&!s.closing&&!s.ended&&!window.festival?.demo;
 const choosing=enabled&&live&&s.phase==='ready'&&s.dismissedTurn!==s.turn;
 const first=choosing&&s.turn===0&&!tip;
 const second=choosing&&s.turn===1;
 const last=TOTAL_TURNS-s.turn;
 let text='',detail='',flash='';
 if(choosing){
  if(tip&&s.turn<2)text='もう一度タップで決定';
  else if(first){
   text='まずは「軽くボケる」';
   detail=s.beat?.planStart?'楽屋の「'+currentApproach(packIdx()).title+'」でひとボケ':s.beat?.iv?'どんな返しで始める？ 札の上の言葉に注目':'行動を１つ選ぶと１ターン。全'+TOTAL_TURNS+'ターン！';
   flash='first';
  }else if(second&&s.riffSlot){
   text='話が広がった！';detail='「'+name(s.riffSlot.one)+'」は今だけ。別の札でもOK';
  }else if(second&&chance){
   text='大ボケのチャンス！';
   detail=cardNotes?'光る札をタップして、効果を見てみよう':'光る札がチャンス！ タップですぐ使う';
   flash='chance';
  }else if(second){
   text='手札も見てみよう';
   detail=cardNotes?'札をタップで説明、もう一度で決定':'解説OFFなら、札は１回タップで決定';
  }else if(last===1)text='最後の一手！';
  else if(last===3)text='残り３ターン！';
  else if(s.tension>=deviation.min&&last>1){
   const seen=s.seenTips??=new Set();
   if(!seen.has('tension')){seen.add('tension');s.zureTip=s.turn}
   if(s.zureTip===s.turn){
    text='ズレがたまった！';
    detail='話が広がり、大ボケ・回収系の札が来やすい';
    flash='tension';
   }
  }
  if(!text&&s.reviewTurn===s.turn){text='１回の選択で１ターン';detail='基本行動は何度でも。札は使うと入れ替わる'}
 }else if(enabled&&s.phase==='reaction'){
  detail=guideReaction();
  if(s.seenTips?.has('points')&&detail.startsWith('笑いが'))flash='points';
  if(s.pending&&!s.pending.c.id.startsWith('riff')&&!s.pending.fixed&&s.lastDraw>=0&&last>1&&!s.drawExplained){
   s.drawExplained=true;s.drawTurn=s.turn;
  }
  if(s.drawTurn===s.turn&&detail&&!detail.startsWith('使った札'))s.nextDrawTip=s.turn+1;
 }else if(enabled&&s.phase==='acceptReply')detail='相方がどう返すか、次のひと言に注目！';
 if(choosing&&!tip&&s.beat?.iv&&s.riffSlot&&s.turn>1){text='今だけの札！';detail='「'+name(s.riffSlot.one)+'」'+(/を回収$/.test(name(s.riffSlot.one))?'で、前の話をオチにできるよ':'でもっと話を広げられるよ')}
 if(choosing&&s.nextDrawTip===s.turn&&!detail&&!tip)detail='使った札は入れ替わるよ。基本行動は何度でも';
 if(choosing&&s.turn===2&&!detail&&!tip)detail='基本行動は何度でも使えるよ。次はどう返す？';
 $('basicPass').classList.remove('suggest');
 $('basicBoke').classList.toggle('suggest',first);
 desk.dataset.lesson=flash;
 $('game').dataset.lesson=flash;
 coach.hidden=!text;
 line.textContent=text;
 line.setAttribute('aria-label',text+'。この案内を閉じる');
 if(detail&&!tip){
  $('selection').hidden=false;
  hint.textContent=detail;
 }
 hint.classList.toggle('lesson-note',!!detail&&!tip);
}
function resumeLessons(){
 if(!s||s.ended)return;
 s.guided=true;s.reviewTurn=s.turn;s.dismissedTurn=-1;
 s.seenTips=new Set();s.zureTip=null;s.drawExplained=false;
 goBack();
}


// The first setup has finished speaking. The live table is visible, and the
// game is already waiting for a choice, so the tour consumes no turns.
function showStageTour(){
 if($('stageTour')||!s||s.ended||s.phase!=='ready'||modalMode||paused)return;
 const initial=s.introTour;
 s.introTour=false;
 const tour=document.createElement('dialog');
 if(typeof tour.showModal!=='function'){if(initial)rememberGuide();return}
 const rows=[
  ['#actorL','mic','あなたはボケ担当！',
    '左の<b>'+esc(actorName('L'))+'</b>があなた。右の'+esc(actorName('R'))+'が相方だよ。<br>相方のフリに、どう返すか選ぼう！'],
  ['.basicbar','basicBoke','いつでも使える基本行動',
    '「<b>軽くボケる</b>」で、まずはひと笑い。<br>「<b>受けて続ける</b>」で、相方の話に乗る。'],
  ['#hand','deck','手札で大胆にボケよう',
    '大ボケや相方いじりにも挑戦！<br><b>使った札だけ</b>が入れ替わるよ。<br>'+(cardNotes?'タップで効果を確認、もう一度で決定！':'今は解説OFF。タップですぐ使えるよ。')],
  ['#expectInfo','basicPass','期待は「次、何が来る？」',
    '次のボケを待つ、客席のワクワク。<br>小ボケや、ふたりの掛け合いで高まるよ。<br>札に「<b>好機！</b>」が出たら大ボケの出番！'],
  ['#tensionInfo','big','ズレは話の意外さ',
    '「乗っかる」などで話を広げるとたまるよ。大ボケや回収の札が来やすくなり、<b>期待も高ければ爆笑のチャンス！</b>'],
  ['.scoring','small','笑いが得点に！',
    '客席がウケるほど笑いポイントが増えるよ。'+(isFinal()?'決勝は<b>得点トップ</b>で優勝！':'この舞台は<b>'+stageTargets[run.stage]+'点以上</b>で通過。決勝で優勝を目指そう！')],
  ['.stagetop .turn','hand','ひとつの返しで１ターン',
    '各舞台は<b>全'+TOTAL_TURNS+'ターン</b>。時間制限はないよ。'+(s.turn===0?'迷ったら「<b>軽くボケる</b>」から試してみよう！':'客席の反応を見ながら、次の返しを選ぼう！')]
 ];
 let step=0,frame=0;
 tour.id='stageTour';
 tour.setAttribute('aria-labelledby','tourTitle');
 tour.setAttribute('aria-describedby','tourCopy');
 tour.innerHTML='<div class="tour-ring" aria-hidden="true"></div>'+
 '<section class="tour-note"><div class="tour-top"><span class="tour-count"></span><span class="tour-dots" aria-hidden="true">'+rows.map(()=>'<i></i>').join('')+'</span><button class="tour-skip">説明をスキップ</button></div>'+
 '<div aria-live="polite" aria-atomic="true"><h2 id="tourTitle"></h2><p id="tourCopy"></p></div>'+
 '<div class="tour-nav"><button class="tour-prev">‹ 戻る</button><button class="tour-next" autofocus></button></div></section>';
 const q=k=>tour.querySelector(k),ring=q('.tour-ring'),note=q('.tour-note'),next=q('.tour-next'),prev=q('.tour-prev');
 const target=()=>document.querySelector('#game '+rows[step][0]);
 const px=n=>Math.round(n)+'px';
 const clamp=(lo,x,hi)=>Math.min(hi,Math.max(lo,x));
 function align(){
  if(!tour.open)return;
  const box=target().getBoundingClientRect(),base=tour.getBoundingClientRect();
  const w=base.width,h=base.height,pad=step===0?5:4;
  const left=Math.max(3,box.left-base.left-pad),right=Math.min(w-3,box.right-base.left+pad);
  const top=Math.max(3,box.top-base.top-pad),bottom=Math.min(h-3,box.bottom-base.top+pad);
  Object.assign(ring.style,{left:px(left),top:px(top),width:px(right-left),height:px(bottom-top)});
  const center=(left+right)/2,margin=12,gap=16;
  const x=clamp(margin,center-note.offsetWidth/2,w-margin-note.offsetWidth);
  const above=top-margin-gap,below=h-bottom-margin-gap;
  const up=below<note.scrollHeight+6&&above>below;
  note.dataset.side=up?'above':'below';
  note.style.maxHeight=px(Math.max(90,up?above:below));
  note.classList.toggle('tour-scroll',note.scrollHeight>note.clientHeight+13);
  note.style.left=px(x);
  note.style.top=px(up?top-gap-note.offsetHeight:bottom+gap);
  note.style.setProperty('--aim',px(clamp(23,center-x,note.offsetWidth-23)));
 }
 function follow(){
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(align);
 }
 function draw(){
  const [,icon,title,copy]=rows[step];
  q('.tour-count').textContent='遊び方　'+(step+1)+' / '+rows.length;
  q('.tour-dots').childNodes.forEach((dot,i)=>dot.className=i===step?'here':i<step?'past':'');
  q('#tourTitle').innerHTML=glyph(icon)+title;
  q('#tourCopy').innerHTML=copy;
  prev.disabled=!step;
  next.textContent=step===rows.length-1?(initial?'返しを選ぶ！':'舞台に戻る'):'次へ ▸';
  note.scrollTop=0;
  note.style.maxHeight='';note.classList.remove('tour-scroll');
  const el=target(),r=el.getBoundingClientRect();
  if(r.top<7||r.bottom>innerHeight-7)el.scrollIntoView({block:'center',behavior:'instant'});
  align();follow();
  if(!step&&document.activeElement===prev)next.focus({preventScroll:true});
 }
 function close(){
  cancelAnimationFrame(frame);
  window.removeEventListener('resize',follow);
  window.removeEventListener('scroll',follow,true);
  window.visualViewport?.removeEventListener('resize',follow);
  observer?.disconnect();
  if(initial)rememberGuide();
  tour.close();tour.remove();
  const action=$('basicBoke');
  if(initial&&action.getBoundingClientRect().bottom>innerHeight)action.scrollIntoView({block:'center',behavior:'instant'});
  action.focus({preventScroll:true});
 }
 function advance(){if(step===rows.length-1)close();else{step++;draw()}}
 prev.onclick=()=>{if(step){step--;draw()}};
 next.onclick=advance;
 q('.tour-skip').onclick=close;
 tour.oncancel=e=>{e.preventDefault();close()};
 tour.onkeydown=e=>{
  e.stopPropagation();
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();
   if(!e.repeat)(e.key==='ArrowRight'?advance():prev.click());
  }
 };
 document.body.append(tour);
 tour.showModal();
 const observer=window.ResizeObserver?new ResizeObserver(follow):null;
 observer?.observe($('game'));observer?.observe(note);
 window.addEventListener('resize',follow);
 window.addEventListener('scroll',follow,true);
 window.visualViewport?.addEventListener('resize',follow);
 draw();
}
