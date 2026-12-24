'use strict';
// ゲージ表記の修正（show.js の後に読み込む）
// ・数字は「今の値 / 目標」、届いたら「✓」
// ・ゲージのラインを大ボケ札のアイコンにし、ラインの先を金色のゾーンにする
// ・ラインに届くとアイコンがはじけ、ゲージ・帯・使える札が同じ金色で光る
// ・帯は「届くと何が起きるか」だけを言い、やり方の答えは出さない
// 大ボケの判定（bigRoute）は変えていない
(function(){
 const icon=()=>glyph('big');
 const was={e:false,t:false},shown={html:'',go:false};
 function goal(meter){
  const track=meter.querySelector('.track');
  let g=track.querySelector('.goal');
  if(!g){g=document.createElement('span');g.className='goal';g.setAttribute('aria-hidden','true');g.innerHTML=icon();track.append(g)}
  return g;
 }
 function burst(meter){meter.classList.remove('burst');void meter.offsetWidth;meter.classList.add('burst')}
 function applyGauge(){
  if(!s||!$('expectInfo'))return;
  const E=Math.round(s.expect),T=Math.round(s.tension),setup=(afterSetup()||plannedBig())&&bigRoute(s.expect,s.tension)!=='release';
  const ei=$('expectInfo'),ti=$('tensionInfo'),ef=ei.querySelector('.flag'),tf=ti.querySelector('.flag');
  goal(ei);goal(ti);
  const eGoal=setup?35:50,eOk=E>=eGoal,tOk=T>=deviation.min;
  ei.style.setProperty('--target',eGoal+'%');
  ef.textContent=eOk?'✓':'/'+eGoal;
  ei.classList.toggle('reached',eOk);
  ti.classList.toggle('idle',setup&&!tOk);
  tf.textContent=tOk?'✓':'/23';
  ti.classList.toggle('reached',tOk);
  if(eOk&&!was.e)burst(ei);
  if(tOk&&!was.t)burst(ti);
  was.e=eOk;was.t=tOk;
  ei.setAttribute('aria-label','期待 '+E+(eOk?'、ライン到達':'、ラインは'+eGoal)+'。説明を見る');
  ti.setAttribute('aria-label','ズレ '+T+(tOk?'、補充効果あり':'、補充効果は23から')+'。説明を見る');

  const r=$('condition'),route=bigRoute(s.expect,s.tension);
  // 大ボケ系の札を出している最中（札が手札から抜けて、まだ結果が出ていない間）は帯をそのままにする。
  // そうしないと「でも合う札がない」に一瞬切り替わってしまう
  // （coach.js 側が毎回帯の文字を書き換えるので、直前に出していた内容を戻す）
  const playing=!canAct()&&s.phase!=='reaction'&&s.pending&&s.pending.c&&boldMove(s.pending.c.id)&&r.dataset.say;
  if(playing){
   if(r.innerHTML!==shown.html)r.innerHTML=shown.html;
   r.classList.toggle('go',shown.go);
   return;
  }
  const lit=[...$('hand').children].some((b,i)=>b.classList.contains('suggest')&&s.hand[i]&&boldMove(s.hand[i].id));
  const key=s.closing||s.ended?'end':route?(lit?'go':'wait'):'line';
  const holding=s.hand.some(c=>c&&boldMove(c.id)),lastTurn=s.turn>=TOTAL_TURNS-1;
  const text=key==='end'?'演技終了　審査中':key==='go'?
   (route==='release'?'大チャンス！ 光る札で大ボケ':'今が好機！ 光る札で大ボケ'):
   key==='wait'?!canAct()?'大ボケの準備OK':lastTurn?'最後は、今の話に合う札で':holding?'準備OK　今の大ボケ札は話に合わない':'準備OK　大ボケ札が来たら好機':
   (setup?'期待があと'+(35-E)+'で大ボケの好機':tOk?'期待があと'+(50-E)+'で大ボケの好機':eOk?'ズレがあと'+(23-T)+'で大ボケの好機':'期待50とズレ23で大ボケの好機');
  // coach.js 側が毎回 textContent を書き換えるので、文言で比べる
  if(r.dataset.say!==key||r.textContent!==text||!r.querySelector('.ri')){
   const wasGo=r.dataset.say==='go'||r.dataset.say==='wait';
   r.dataset.say=key;
   r.innerHTML='<span class="ri">'+icon()+'</span>'+esc(text);
   if(route&&!wasGo){r.classList.remove('pop');void r.offsetWidth;r.classList.add('pop')}
  }
  r.classList.toggle('go',!!route);
  shown.html=r.innerHTML;shown.go=!!route;
  r.setAttribute('aria-label',text+'。大ボケの条件を見る');
 }
 const original=updateMeters;
 // 呼び出し元（first.js）が直後に at-goal や札の光を付け直すので、描画の最後にもう一度合わせる
 updateMeters=function(live){original(live);applyGauge();queueMicrotask(applyGauge)};

})();
