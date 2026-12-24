'use strict';
// The exact same test is used for both the HUD and the per-turn score.
function afterSetup(){
 const prev=previous();
 return prev?.id==='basicPass'||['small','straight'].includes(prev?.deviation);
}
// A big move written into a dedicated route is the story's own next step.
function plannedBig(){
 const b=s?.beat,iv=b?.iv;
 if(!iv||iv.early||b.final)return false;
 return !!iv.origin||iv.turn===6&&!!jobMove({id:'big',level:0},b);
}
function bigRoute(expect,tension){
 if(expect>=deviation.expect&&tension>=deviation.min)return 'release';
 return expect>=35&&afterSetup()?'setup':expect>=35&&plannedBig()?'planned':'';
}
function shouldRoar(res){
 return (!res.rhythm||res.gain>=23)&&!res.bad&&!res.heldGain&&!hasStep(res,/泳がせ：/)&&(res.gain>=30||hasStep(res,/緊張からの解放|自然な会話からの大きなズレ/));
}
function guidePicks(){
 const options=[];
 s.hand.forEach((card,i)=>{
  if(!card||(boldMove(card.id)&&!readyForBig())||!quickRead(card).fits)return;
  const o=partnerResponse(card,performCard(card)),r=outcome(card,o,true);
  if(!r.bad)options.push({i,id:card.id,gain:r.gain});
 });
 options.sort((a,b)=>b.gain-a.gain);
 return options.filter((o,i)=>!i||o.id!==options[0].id&&o.gain>=options[0].gain-4).slice(0,2).map(o=>o.i);
}
function handSignal(c,r){
 if(c===s.riffSlot?.one)return {label:'今だけ',tone:'now',note:effectOf(c.id)};
 if(r.rhythm)return {label:rhythmLabel(r.rhythm),tone:'fading',note:rhythmHint(r.rhythm)};
 if(r.rescued)return {label:'拾える',tone:'assist',note:'次は「'+r.subject+'」の話へ。相方の余力−1。'};
 if(c.id==='reopen')return r.fit>=.6?{label:'今だけ',tone:'now',note:'直前のスベりを笑いに。ズレ−10、期待＋8。'}:{label:'条件外',tone:'off',note:'スベった直後の1ターンだけ有効。'};
 if(c.id==='zureCash')return r.fit>=.6?{label:'回収可',tone:'now',note:'ズレ'+Math.round(s.tension)+'を笑いに変え、ズレを0に戻す。'}:{label:'ズレ不足',tone:'off',note:'ズレ23から使える。今は'+Math.round(s.tension)+'なので、あと'+(23-Math.round(s.tension))+'。'};
 if(r.echo)return {label:'再演',tone:'now',note:'相方が拾った「'+r.subject+'」を今の話に重ねる。'};
 if(r.event==='release')return {label:'回収可',tone:'now',note:'相方が泳がせていた話をここで回収できる。'};
 if(r.threadFit==='shift')return {label:'話が変わる',tone:'off',note:'質問には答えるが、ここまでの話から離れる。ウケは少し控えめ。'};
 if(r.threadFit==='aside'&&r.kind==='setup')return {label:'フリになる',tone:'assist',note:effectOf(c.id)};
 if(r.threadFit==='aside')return {label:'脱線気味',tone:'off',note:effectOf(c.id)+'質問には答えないので、ウケは控えめ。'};
 if(r.event==='hold')return {label:'泳がす',tone:'assist',note:'相方はツッコミを保留。続きの話で回収を狙える。'};
 return null;
}
function showExplanation(i,c,read){
 const tell=handSignal(c,read);
 const early=boldMove(c.id)&&!readyForBig();
 const word=tell?tell.label:early?'まだ早い':read.rescued?'拾えそう':read.repeated?'重複注意':read.fits?'合いそう':read.fit<.6?'唐突かも':'様子見';
 const tray=$('explain');
 tray.dataset.slot=i;tray.dataset.title=name(c);tray.classList.toggle('caution',!!read.rhythm||early||read.repeated||(!read.rescued&&read.fit<.6));
 tray.style.setProperty('--slot',i+1);
 $('likelihood').textContent=word;
 $('playLabel').textContent=s.phase==='talk'?'割り込む':'使う';
 const angle=ivHint(c);
 // A big move can suit the story and still be early. Say both.
 const timing=early?(read.fits?'話には合っている。':'')+'受けて続けるか軽いボケの直後なら、大きく笑える。':'';
 $('cardTip').innerHTML='<b>'+esc(name(c)+(angle&&angle!=='今だけ'?'・'+angle:''))+'</b> '+esc(tell?.note||timing||effectOf(c.id));
 $('doPlay').setAttribute('aria-label',word+'　'+name(c)+'を'+(s.phase==='talk'?'割り込んで':'')+'使う');
}
const definitions={
 expectInfo:'期待は、次のボケを待つ客席のワクワク。自然な小ボケや相方との掛け合いで高まります。大ボケにはフリの直後なら35以上、通常は50以上とズレ23以上が必要です。',
 tensionInfo:()=>{
  const t=s.tension, boost=t>=deviation.min;
  const intro=s.turn>=TOTAL_TURNS-1?'最終ターン。補充した札は次に使えません。':
   boost?'大ボケ・回収系が出やすい！ 抽選の重み ×'+Number(deviation.weight(t).toFixed(2)):'あと'+(deviation.min-t)+'で大ボケ・回収系が出やすくなります。';
  const line=boost?(s.expect>=deviation.expect?'話に合う大ボケで、約＋'+Math.round(deviation.bonus(t))+'点':'ズレ23以上のまま期待をあと'+Math.ceil(deviation.expect-s.expect)+'上げると、大ボケの好機。'):'期待50以上・ズレ23以上がそろうと、大ボケに最大＋26点。';
  const hint=s.hand?.some(c=>c?.id==='zureCash')?'「ぜんぶ伏線でした」はズレ23以上なら期待不問。':!s.discoveries?.has('zureCash')&&s.turn<9?'初めて23に届くと「ぜんぶ伏線でした」が手札へ。':'「真顔で続ける」で＋11、「受けて続ける」で−6。';
  return intro+'\n'+line+'\n'+hint;
 },
 condition:'「受けて続ける」や自然な小ボケの直後は期待35以上で大ボケに＋9点。期待50以上・ズレ23以上なら、代わりにズレに応じて最大＋26点。どちらも今の話に合う札で狙おう。',
 duoState:()=>({instant:'正統派は、話に合うボケにすぐツッコんで加点。',pickup:'拾う余力は、唐突なボケを相方が救える回数。自然な会話で回復。',wait:'泳がせは、今の笑いを一部取っておき、同じ話題で回収する技。'})[run.duo.partner],
 memoryStrip:'前に出した設定をもう一度ネタにすると、伏線回収で笑いが増えます。',
 feedback:()=>{
  const r=s.phase==='reaction'?s.pending?.res?.rhythm:null;
  if(r)return (r.pattern?'同じ流れが'+r.pattern.cycle+'周目。':r.name+'が'+r.streak+'連続。')+(r.callback?'伏線回収で加点。客席の慣れによる減点も少し軽くなりました。':'違う手を挟むと、客席の意表を突けます。');
  return '前に出した設定がもう一度ウケて、伏線回収の加点！';
 }
};
function hideHint(){
 const hint=$('meterHint');
 if(hint.dataset.from)$(hint.dataset.from)?.setAttribute('aria-expanded','false');
 hint.hidden=true;delete hint.dataset.from;
}
function toggleHint(id){
 const hint=$('meterHint'),same=hint.dataset.from===id;
 hideHint();if(same)return;
 $(id).setAttribute('aria-expanded','true');
 hint.dataset.from=id;
 const info=definitions[id];hint.textContent=typeof info==='function'?info():info;
 hint.hidden=false;
}
function wireCoach(){
 for(const id of Object.keys(definitions)){
  const el=$(id);el.setAttribute('aria-controls','meterHint');
  if(el.tagName==='BUTTON')el.onclick=()=>toggleHint(id);
  else el.addEventListener('click',()=>{if(el.hasAttribute('role'))toggleHint(id)});
  if(el.tagName!=='BUTTON')el.addEventListener('keydown',e=>{
   if(el.hasAttribute('role')&&['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();toggleHint(id)}
  });
 }
 $('meterHint').onclick=hideHint;
 document.addEventListener('pointerdown',e=>{
  if(!$('meterHint').hidden&&!e.target.closest('[aria-controls="meterHint"],#meterHint'))hideHint();
 });
}
function updateMeters(live){
 const route=bigRoute(s.expect,s.tension);
 const ribbon=$('condition'),hasBig=s.hand.some(c=>c&&boldMove(c.id));
 const prompt=route==='release'?'期待50 ＋ ズレ23':route==='setup'?'フリ直後・期待35以上':route==='planned'?'話の流れ・期待35以上':'フリ後に期待35 ／ 期待50＋ズレ23';
 ribbon.textContent=route?prompt+(hasBig?'　大ボケOK！':'　好機！'):prompt;
 ribbon.classList.toggle('go',!!route);
 ribbon.setAttribute('aria-label',ribbon.textContent+'。大ボケの条件を見る');
 $('expectInfo').classList.toggle('primed',route==='setup'||route==='planned');

 for(const id of ['feedback','memoryStrip']){
  const active=id==='memoryStrip'?!s.opening:(/伏線回収/.test($('feedback').textContent)||!!(s.phase==='reaction'&&s.pending?.res?.rhythm));
  const el=$(id);
  if(id==='feedback'&&$('meterHint').dataset.from===id){if(active)$('meterHint').textContent=definitions.feedback();else hideHint()}
  if(active){el.tabIndex=0;el.setAttribute('role','button')}
  else{el.removeAttribute('role');el.removeAttribute('tabindex')}
 }
 $('duoState').title=definitions.duoState();
 $('duoState').setAttribute('aria-label',$('duoState').textContent+'。詳しく見る');
 if(!live&&s.opening)hideHint();
 const hint=$('meterHint');
 if(!hint.hidden&&hint.dataset.from==='tensionInfo')hint.textContent=definitions.tensionInfo();
}
function openPlaybook(){
 const close=s?'舞台に戻る':'タイトルに戻る';
 modal(`<div class="guideTitle"><h2>遊び方</h2><button class="quiet" id="exitGuide" aria-label="遊び方を閉じる">閉じる ×</button></div>
 <div class="book">
 <div class="how-goal"><strong>あなたはボケ担当。目指せ、優勝！</strong>
 <p>客席を笑わせて、予選・準決勝を突破！<br>決勝は得点トップのコンビが優勝だ！</p></div>
 <div class="steps"><span>${glyph('basicPass')}フリを聞く</span><i>▶</i><span>${glyph('hand')}返しを選ぶ</span><i>▶</i><span>${glyph('small')}客席を見る</span></div>
 <p>各舞台は<b>全${TOTAL_TURNS}ターン</b>。返しを選ぶたびに１ターン進むよ。時間制限はないよ。</p>
 <h3>相方のフリ、どう返す？</h3>
 <div class="how-choice">${glyph('basicBoke')}<div><b>軽くボケる</b><span>迷ったらこれ。話に沿ってひと笑い。</span></div></div>
 <div class="how-choice">${glyph('basicPass')}<div><b>受けて続ける</b><span>相方の話に乗って、会話の続きを引き出す。</span></div></div>
 <div class="how-choice">${glyph('deck')}<div><b>手札を使う</b><span>「好機！」が出たら大ボケを狙おう。<br>${cardNotes?'タップで効果を確認、もう一度で決定。':'今は解説OFF。札をタップするとすぐに使うよ。'}</span></div></div>
 <p class="how-foot">「軽くボケる」「受けて続ける」は何度でも。手札は使った札だけ入れ替わるよ。</p>
 <div class="how-crowd"><b>客席の顔を見てみよう</b><p>ウケた分だけ得点アップ！ 真顔が続いたら、話を受けてリズムを変えてみよう。</p></div>
 <details><summary>ネタ合わせで何が変わる？</summary>
 <p>同じお題でも、選んだ方向に合わせて相方の最初のフリと、あなたのボケの中身が変わるよ。楽屋では何度でも試せるから、返してみたいフリを探そう。</p>
 <p>本番でどう返すかは自由。話が広がると、その場限りの札が出ることも。出だしから即興でやるなら「成り行きでいく」を選ぼう。</p></details>
 <details><summary>大ボケはいつ狙う？</summary>
 <p>小ボケやふたりの掛け合いに、客席の<b>期待</b>が高まったら手札に注目。「好機！」が出たら、話の流れに乗って大ボケを狙えるよ。</p>
 <p>「乗っかる」などで話が意外な方向に進むと、<b>ズレ</b>がたまる。大ボケや回収の札を引きやすくなり、期待も高ければ大きな笑いに！</p>
 <p>ゲージを押すと、今の状況や詳しい条件が分かるよ。</p></details>
 <details><summary>真顔のお客さんが増えてきたら？</summary>
 <p>同じリズムが続くと、客席は次のボケを先読みするよ。「軽くボケる」と手札の「小ボケ」も同じリズム。相方をいじったり、さっきの話を拾ったりしてみよう。</p>
 <p>唐突な行動でスベったら、相方の次のひと言に注目。拾い上手な相方なら、その行動を次の話題にしてくれることも。</p></details>
 <details><summary>前の話をもう一度笑いにするには？</summary>
 <p>たとえば無人島に持っていく物を「家の鍵」と答えたら、次はその鍵がフリになるかも。<b>客席の記憶</b>に残った話をあとで拾うと、伏線回収で笑いが増えるよ。</p>
 <p>泳がせ型の相方は、ツッコミを少し待ってくれる。同じ話題が続くうちにもうひとボケ！</p></details>
 <details><summary>審査と次の舞台</summary>
 <p>笑いに加えて審査員の好みも得点に影響するよ。終盤は合計点が隠れて、結果発表で公開！</p>
 <p>笑いがふたりの経験値になり、成長するとスキルを覚えるよ。通過したら持ちネタを選ぼう。次の舞台の最初の手札に加わるよ。</p></details>
 <details><summary>操作とショートカット</summary>
 <p>「割り込みOK」なら、相方の話を遮ってボケられるよ。「あなたの番」では選ぶまで待ってくれる。</p>
 <p>解説中は「使う」か、同じ札をもう一度押すと決定。解説OFFならタップですぐ使えるよ。</p>
 <p>Q・W で基本行動、1〜5 で手札を選択。Esc で札の解説を閉じる。</p></details>
 <details><summary>プレイ記録とシェア</summary><p>ガイドと解説の設定はこのブラウザに保存されます。シェア画像と投稿文にはコンビ名が入ります。「結果だけ」ならネタとセリフは載りません。</p><p>リンクの画像にはコンビと大会結果が表示されます。セリフや得点を画像に入れたい場合は、縦長の画像を添付してください。一幕を選ぶと、リンク先で同じネタに挑戦できます。手札や会話は毎回変わります。</p></details>
 ${s&&!s.ended&&s.phase==='ready'&&!paused?'<button class="primary" id="tourAgain">画面の説明をもう一度見る</button>':''}
 ${s&&!s.ended?'<button class="secondary" id="guideAgain">'+(s.guided?'この舞台のガイドを終了':'この舞台でガイドを再開')+'</button>':!s?'<button class="secondary" id="guideAgain">次のコンビで初回ガイドを見る</button>':''}
 <button class="primary" id="back">${close}</button></div>`,'help');
 $('exitGuide').onclick=$('back').onclick=goBack;
 if($('tourAgain'))$('tourAgain').onclick=()=>{goBack();showStageTour()};
 if($('guideAgain'))$('guideAgain').onclick=()=>{
  if(!s){askGuide();goBack();return}
  if(s.guided){s.guided=false;if(s.introTour){s.introTour=false;rememberGuide()}goBack()}else resumeLessons();
 };
}
