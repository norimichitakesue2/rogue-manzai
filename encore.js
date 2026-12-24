'use strict';
const hideGain=t=>String(t||'').replace(/\s*＋\d+ 笑い/g,'');
function liveScore(){
 const hidden=blindScore(),final=isFinal();
 const meter=$('score').closest('.scoring');
 meter.classList.toggle('blind',hidden);
 meter.classList.toggle('ranked',final);
 meter.querySelector('.scorehead').textContent=hidden?'集計中':final?'決勝・5組対決':'笑いポイント';
 $('score').textContent=hidden?'???':s.score;
 $('goal').textContent=final?'点':'/ '+stageTargets[run.stage]+'点';
 $('progress').style.width=(hidden||final?0:Math.min(100,s.score/stageTargets[run.stage]*100))+'%';
 $('score').classList.toggle('passed',!hidden&&!final&&s.score>=stageTargets[run.stage]);
 if(hidden){
  $('pop').textContent='';$('pop').className='';
 }
}
function rivalLineup(){
 run.rivals??=inviteRivals();
 return '<div class="opponents"><b>決勝の対戦相手</b><div>'+run.rivals.map(x=>'<span>'+esc(x.name)+'</span>').join('')+'</div><small>目安は優勝 '+finalPace.first+'点、2位 '+finalPace.second+'点。相手の得点は毎回変わります。同点は同順位。</small></div>';
}
function duoArt(){
 return '<img class="cutout bot-left" src="'+sprite(run.duo.boke)+'" alt=""><img class="cutout bot-right" src="'+sprite(run.duo.partner)+'" alt="">';
}
function led(value,extra=''){
 return '<span class="led '+extra+'" aria-hidden="true">'+Array.from(String(value).padStart(3,' ')).map(c=>'<i>'+c+'</i>').join('')+'</span>';
}
function revealResult(){
 const v=resultOfStage();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){showResult();guardReveal();return}
 const line=isFinal()?'暫定首位　'+v.rows.find(x=>!x.self).name+'　'+v.target+'点':'通過ライン　'+v.target+'点';
 modal(`<div class="announce-top">${venues[run.stage].name}　◆　審査発表</div>
 <div class="score-stage">${duoArt()}<h2>${esc(duoName())}</h2><div id="rollLabel">獲得ポイントは…</div>
 ${led('???','rolling')}<div class="limit">${line}</div></div>
 <div role="status" class="announce-status" id="announceStatus">ただいま集計中</div>
 <button class="quiet" id="skipReveal">結果をすぐ見る</button>`,'announcement');
 const buttons=Array.from($('modal').querySelectorAll('.rolling i'));
 const digits=String(v.score).padStart(buttons.length,' ');
 let done=false,timer;
 function settle(){
  if(done)return;
  done=true;clearInterval(timer);stageAudio.silence();
  if(modalMode==='announcement'&&v===resultOfStage()){showResult();guardReveal()}
 }
 $('skipReveal').onclick=settle;
 const start=performance.now();let places=0,stamp=false,last=-1;
 timer=setInterval(()=>{
  if(modalMode!=='announcement'||v!==resultOfStage()){clearInterval(timer);return}
  const t=performance.now()-start;
  if(t>=3460){settle();return}
  const fixed=t>=2100?3:t>=1490?2:t>=1000?1:0;
  if(fixed>places){
   for(let i=places;i<fixed;i++){buttons[i].textContent=digits[i];buttons[i].classList.add('locked')}
   places=fixed;stageAudio.beat(true,places);
   if(places===3){$('rollLabel').textContent='獲得ポイント';$('announceStatus').textContent=v.score+'点'}
  }
  if(t<2000){
   const tick=Math.floor(t/(t<950?135:90));
   if(tick!==last){if(fixed<2)stageAudio.beat(false,tick);last=tick}
   for(let i=places;i<buttons.length;i++)buttons[i].textContent=(Math.floor(t/60)*7+i*3)%10;
  }
  if(t>=2560&&!stamp){
   stamp=true;
   $('announceStatus').textContent=verdictText(v);
   $('announceStatus').classList.add('land',v.pass?'win':'out');
   if(v.pass)confetti($('modal'),20);
   chime(v.pass?'burst':'miss');
  }
 },48);
}
function boardMarkup(v){
 return '<div class="standings"><h3>決勝順位</h3><ol>'+v.rows.map(x=>'<li class="'+(x.self?'mine':'')+'"><b>'+x.place+'位'+(x.tie?'タイ':'')+'</b><span>'+esc(x.name)+(x.self?'<small>自分</small>':'')+'</span><strong>'+x.score+'点</strong></li>').join('')+'</ol></div>';
}
function badgeJudge(){
 return `<svg aria-hidden="true" viewBox="0 0 26 26" shape-rendering="crispEdges"><path fill="#150e2a" d="M6 1h14v2h3v4h1v10h-3v3h3v2h2v4H0v-4h2v-2h4v-2H3v-3H1V9h1V5h2V3h2z"/><path fill="#f4b67c" d="M5 7h16v9h-2v2h-2v2H9v-2H7v-2H5v-1H3v-3h2z"/><path fill="#ffe1aa" d="M6 7h14v9H8v-2H6z"/><path fill="#88849c" d="M3 10V5h2V3h3V2h11v2h2v2h1v4h-2V8h-3V6h-5v2H7v2z"/><path fill="#eee1c9" d="M5 6V4h5V3h4v1h-3v2zm14 0h2v2h-2z"/><path fill="#271937" d="M4 10h18v2h-1v3h-6v-3h-3v3H6v-3H4zM10 17h6v1h-6z"/><path fill="#b2e6ed" d="M7 11h4v3H7zm9 0h4v3h-4z"/><path fill="#291936" d="M9 11h1v3H9zm8 0h1v3h-1z"/><path fill="#7062ab" d="M1 26v-3h2v-2h6l4 5zm24 0v-3h-2v-2h-6l-4 5z"/><path fill="#fff7dd" d="M9 21h8l-4 5z"/><path fill="#ef5156" d="M12 22h2v4h-2z"/></svg>`;
}
function highlightCard(best){
 const {turn,result}=best;
 const pair=s.history[turn];
 if(!pair||!result.gain||result.bad)return '';
 const speech=(side,text)=>'<span class="clip-line"><b>'+esc(actorName(side))+'</b><span>'+esc(castText(text))+'</span></span>';
 return '<button type="button" class="best" id="moment">'+
  '<span class="clip-head"><b>今日のベスト</b><small>'+(turn+1)+'ターン目</small><strong>＋'+result.gain+'点</strong></span>'+
  speech('L',pair.line)+speech('R',pair.reply)+
  '<span class="clip-foot"><b>'+esc(result.chosen.label)+'</b><span>▶ この場面を再生</span></span></button>';
}
function showResult(){
 const v=resultOfStage(),{pass,score,style,best,advice}=v;
 const next=pass&&!v.rows,recap=jobRecap(v);
 const judge=advice.alt?'ここを変えるなら':pass?(v.rows?'次に挑むときは':'次の舞台に向けて'):'次はここを試そう';
 modal(`<div class="verdict">
 <div class="announce-top">${venues[run.stage].name}　◆　${esc(v.topic)}</div>
 <div class="verdict-photo">${duoArt()}<h2>${verdictText(v)}</h2>
 <div class="verdict-score"><b>${score}</b>点</div>
 ${pass||v.rows?'<div class="margin-note">'+scoreMargin(v)+'</div>':''}
 <small>${v.rows?'決勝　全5組':'通過ライン　'+v.target+'点'}</small>
 </div></div>
 <div id="percentile" aria-live="polite">${standingLabel(v)}</div>
 ${next&&s.guided?'<p class="debut-result">持ちネタを選ぶと、次の舞台の最初の手札に加わります。</p>':''}
 ${pass?(next?'<button class="primary" id="nextReward">持ちネタを選ぶ</button>':''):retryMarkup(v)}
 ${recap}
 ${recap?'':`<div class="signature">
 <small>${esc(duoName())} の芸風</small><strong>${styleType(style)[0]}</strong>
 <span>${styleType(style)[1]}（${style.detail}）</span><span>人呼んで「${esc(style.title)}」</span></div>`}
 <button type="button" id="sharePeek"><img hidden alt=""><span><b>このネタをシェア</b><small>10往復の台本か、好きな一幕を画像に</small></span><i aria-hidden="true">›</i></button>
 ${v.rows?boardMarkup(v):''}
 ${recap.includes('job-gap')?'':highlightCard(best)}
 <section class="judge"><div class="judge-title">${badgeJudge()}<div><b>審査員のひとこと</b><small>${judge}</small></div><button id="judgeMoment">${advice.turn+1}ターン目を見る</button></div>
 <p>${esc(advice.note)}</p></section>
 ${s.guided?'<p class="debut-result">笑いがふたりの経験値に！ レベルが上がるとスキルを覚えます。</p>':''}
 ${growthStrip(v)}
 <div class="result-buttons">
 ${pass&&!next?'<button class="primary" id="again">タイトルに戻る</button>':''}
 <div><button id="scorebook" class="secondary">ターン別の点</button><button id="review" class="secondary">▶ リプレイ</button></div></div>
 <details class="grades"><summary>項目別の評価<span>${v.evaluation.map(x=>badge(x.rank)).join('')}</span></summary>
 <div class="eval-list">${v.evaluation.map(x=>`<div class="eval-row"><div><b>${x.label}</b><small>${x.detail}</small></div>${badge(x.rank)}</div>`).join('')}</div>
 <div class="summary">続けてウケた 最大 ${s.maxChain} 回　・　舞台で生まれた札 ${s.discoveries.size} 枚　・　受けて続けた ${s.accepts} 回</div></details>
`,'result');
 $('modal').classList.toggle('passed',pass);
 if(!s.applauded){s.applauded=true;if(pass){chime('win');confetti($('modal'),25)}}
 $('castProgress').onclick=()=>viewGrowth(true);
 if(next)$('nextReward').onclick=pickMaterial;else if($('again'))$('again').onclick=startRecruit;
 bindResult(v);bindSharing(v);
 document.querySelectorAll('#jobRecap [data-turn]').forEach(el=>el.onclick=()=>openReplay(Number(el.dataset.turn)));
 $('review').onclick=()=>openReplay();
 $('scorebook').onclick=()=>openReplay(best.turn,true);
 $('judgeMoment').onclick=()=>openReplay(advice.turn,true);
 if($('moment'))$('moment').onclick=()=>openReplay(best.turn);
}

// Score slip. Positive and negative steps always keep the original rounded deltas.
function scoreParts(r){
 const [first,...rest]=r.steps;
 const baseline=first?.delta||0;
 const gains=rest.filter(x=>x.delta>0),losses=rest.filter(x=>x.delta<0);
 const total=xs=>xs.reduce((y,x)=>y+x.delta,0);
 return {baseline,gains,losses,plus:total(gains),minus:-total(losses)};
}
function readableStep(x){
 const map={
 '文脈不一致による低評価':'話がつながらず、基礎点止まり',
 '文脈とのつながり補正':x.delta>0?'話の流れにぴったり':'話の流れから外れた',
 '普通の受け答えによる仕込み':'前の受け答えが効いた',
 '実際に共有した設定を活かす':'前に出た設定を使った',
 '伏線回収ボーナス':'伏線を回収した',
 '緊張からの解放':'ためたズレが笑いに変わった',
 'フリ不足':'大ボケの前のフリが足りない',
 '小ボケの連続で客席が慣れた':'小ボケが読まれた',
 '同じリズムへの慣れ':'客席がリズムに慣れた',
 '同じネタの繰り返し':'同じネタを繰り返した',
 '泳がせ：笑いを温存':'相方が次の回収まで温存',
 '泳がせたフリの解放':'相方が寝かせたフリを回収',
 '直前のひと言を反復':'同じひと言で天丼が決まった'
 };
 if(x.label.includes('的確なツッコミ'))return '相方のツッコミが決まった';
 if(x.label.includes('拾うだけでは'))return '相方が拾える上限を超えた';
 return map[x.label]||x.label;
}
function scoreReason(r){
 if(r.chosen.id==='basicPass'){
  const boost=Math.round(r.after.expect)-Math.round(r.before.expect);
  return boost>0?'このターンは仕込み。期待が '+boost+' 上がった。':'このターンは仕込み。期待はすでに最大。';
 }
 if(r.fit<.6)return '話がつながらず、基礎点は最大2点。';
 if(hasStep(r,/仕込みの基礎点/))return '次のボケへの期待を高めた。';
 if(r.rhythm){
  const {pattern,streak,name,callback}=r.rhythm;
  const what=pattern?pattern.period+'手の流れが'+pattern.cycle+'周目':name+streak+'連続';
  const cost=r.steps.find(x=>x.label==='同じリズムへの慣れ');
  if(cost)return what+'。'+(callback?'伏線回収で軽減、':'')+'客席の慣れ '+replaySigned(cost.delta)+'点';
 }
 const fatigue=r.steps.filter(x=>x.delta<0&&/慣れ|繰り返し/.test(x.label));
 if(fatigue.length>1)return '同じボケが続いて客席が慣れた（計'+replaySigned(fatigue.reduce((v,x)=>v+x.delta,0))+'点）';
 const key=r.steps.find(x=>/泳がせ|相方が新しい意味/.test(x.label))||
  r.steps.slice(1).sort((a,b)=>Math.abs(b.delta)-Math.abs(a.delta))[0];
 return key?readableStep(key)+'（'+replaySigned(key.delta)+'点）':hideGain(r.tag);
}
function replayDetail(f){
 const r=f.result;
 if(!r)return '<div class="rep-empty">'+(f.turn>=TOTAL_TURNS?'終演。上の点数から好きな場面を見直せます。':f.choice?'「'+esc(f.choice.chosen.label)+'」を選択。客席の反応は…':f.turn<0?'挨拶とネタの導入を再生中':'相方のフリを再生中')+'</div>';
 const {baseline,plus,minus,losses}=scoreParts(r);
 const kept=losses.length&&losses.every(x=>/温存/.test(x.label));
 const component=(label,value,cls)=>'<div class="'+cls+'"><span>'+label+'</span><b>'+value+'</b></div>';
 const reason=scoreReason(r);
 const line=r.context?.recalled?'<div class="recall">活かした話　「'+esc(innerQuote(castText(r.context.recalled)))+'」</div>':'';
 const a=resultOfStage().advice;
 const tip=f.turn===a.turn&&a.alt?`<div class="what-if"><b>この一手を変えた場合</b>
 <div>${esc(r.chosen.label)}　${r.gain}点　／　${esc(a.alt.label)}　${a.alt.gain}点</div>
 <div class="alt-line">${a.sameLine?'同じセリフで比較　':''}「${esc(a.alt.line)}」</div>
 <small>当時の手札で、このターンだけを再採点。</small></div>`:'';
 return `<div class="slip-label"><b>${f.turn+1}ターン目　${esc(r.chosen.label)}</b><strong>+${r.gain}点</strong></div>
 <div class="sum-rule">${component('基礎点',baseline,'')}<i>＋</i>${component('加点',plus,'positive')}<i>−</i>${component(kept?'温存':'減点',minus,'negative')}<i>＝</i>${component('獲得',r.gain,'sum')}</div>
 <div class="why">${esc(reason)}</div>${line}
 <details id="rawScore"><summary>すべての加点・減点</summary>
 <div class="rep-breakdown">${r.steps.map(x=>'<div><span>'+esc(readableStep(x))+'</span><b class="'+(x.delta>0?'rep-pos':x.delta<0?'rep-neg':'')+'">'+replaySigned(x.delta)+'</b></div>').join('')}
 <div class="rep-total"><span>今回の得点</span><b>+${r.gain}点</b></div></div>
 ${r.cardNotice?'<div class="rep-card-change">'+esc(r.cardNotice)+'</div>':''}</details>
 ${tip}<button class="quiet replay-here" id="playOne">▶ このターンを再生</button>`;
}
function replaySummary(){
 const turns=s.replayEvents.filter(e=>e.type==='result');
 const top=resultOfStage().best;
 return '<div class="slip-head"><b>ターン別の得点</b><small>選ぶと採点で一時停止</small></div><div id="scoreTurns">'+turns.map(({turn,result:r})=>
  `<button type="button" data-turn="${turn}" class="${turn===top.turn&&r.gain?'peak':''}" aria-label="${turn+1}ターン目 ${esc(r.chosen.label)} ${r.gain}点の内訳"><small>${turn+1}</small><b>${r.gain}</b></button>`).join('')+'</div>';
}
function gotoScore(turn){
 replay.playing=false;
 $('modal').classList.add('ledger');
 replayGoto(replay.frames.findIndex(x=>x.turn===turn&&x.type==='result'));
 $('repSheet').textContent='舞台を見る';
 $('modal').scrollTop=0;
}
function initSheet(){
 $('scoreTurns').onclick=e=>{
  const btn=e.target.closest('button[data-turn]');if(btn)gotoScore(+btn.dataset.turn);
 };
 $('repSheet').onclick=()=>{
  if($('modal').classList.contains('ledger')){
   $('modal').classList.remove('ledger');$('repSheet').textContent='ターン別の点';$('modal').scrollTop=0;replayControls();
  }else gotoScore(clamp(replay.frames[replay.index].turn,0,TOTAL_TURNS-1));
 };
 $('repDetail').addEventListener('toggle',e=>{
  if(e.target.id!=='rawScore'||!e.target.open||!replay?.playing)return;
  replay.playing=false;stopVoice();replayControls();
 },true);
}
function showSheet(f){
 const r=f.result;
 $('scoreTurns').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.turn===f.turn)));
 const scored=Math.min(TOTAL_TURNS,Math.max(0,f.turn+(r?1:0)));
 $('repScore').previousElementSibling.textContent=scored?scored+'ターン終了時の累計':'累計ポイント';
 $('repStageTarget').textContent=isFinal()?'決勝・5組対決':'通過ライン '+stageTargets[run.stage]+'点';
 const detail=$('repDetail');
 if(detail.dataset.index!==String(replay.index)){
  detail.dataset.index=String(replay.index);detail.innerHTML=replayDetail(f);
 }
 if($('playOne'))$('playOne').onclick=()=>{
  replay.playing=true;
  $('modal').classList.remove('ledger');
  replayGoto(replay.frames.findIndex(x=>x.turn===f.turn));$('repSheet').textContent='ターン別の点';$('modal').scrollTop=0;
 };
 $('repMini').hidden=!r;
 if(r)$('repMini').innerHTML='<b>＋'+r.gain+'点</b><span>'+esc(scoreReason(r))+'</span><em>内訳</em>';
 $('repMini').onclick=()=>gotoScore(f.turn);
}
