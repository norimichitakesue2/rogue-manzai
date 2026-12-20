'use strict';
// Hints live inside the desk so players can always choose a different move.
function stageBrief(){
 if(!run.guide||run.stage!==0)return '';
 return '<section class="debut"><strong>あなたはボケ担当！</strong>'+
 '<p>各舞台は <b>'+TOTAL_TURNS+'ターン</b>。客席を笑わせて<br>予選で <b>'+stageTargets[0]+'点以上</b> を取ろう。</p>'+
 '<small>行動を１つ選ぶと１ターン。時間制限なし</small></section>';
}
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
 if(!p.fixed&&s.lastDraw>=0&&s.turn<TOTAL_TURNS-1&&!s.drawExplained)once('draw','使った札の場所に、新しい札が入った！');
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
   detail='行動を１つ選ぶと１ターン。全'+TOTAL_TURNS+'ターン！';
   flash='first';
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
  if(s.pending&&!s.pending.fixed&&s.lastDraw>=0&&last>1&&!s.drawExplained){
   s.drawExplained=true;s.drawTurn=s.turn;
  }
  if(s.drawTurn===s.turn&&detail&&!detail.startsWith('使った札'))s.nextDrawTip=s.turn+1;
 }else if(enabled&&s.phase==='acceptReply')detail='話を受けると期待が上がる。手札はそのまま';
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

