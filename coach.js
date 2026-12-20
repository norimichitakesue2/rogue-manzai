'use strict';
// The exact same test is used for both the HUD and the per-turn score.
function afterSetup(){
 const prev=previous();
 return prev?.id==='basicPass'||['small','straight'].includes(prev?.deviation);
}
function bigRoute(expect,tension){
 if(expect>=deviation.expect&&tension>=deviation.min)return 'release';
 return expect>=35&&afterSetup()?'setup':'';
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
 if(r.rhythm)return {label:rhythmLabel(r.rhythm),tone:'fading',note:rhythmHint(r.rhythm)};
 if(r.rescued)return {label:'拾える',tone:'assist',note:'次は「'+r.subject+'」の話へ。相方の余力−1。'};
 if(c.id==='reopen')return r.fit>=.6?{label:'今だけ',tone:'now',note:'直前のスベりを笑いに。ズレ−10、期待＋8。'}:{label:'条件外',tone:'off',note:'スベった直後の1ターンだけ有効。'};
 if(c.id==='zureCash')return r.fit>=.6?{label:'回収可',tone:'now',note:'ズレ'+Math.round(s.tension)+'を笑いに変え、ズレを0に戻す。'}:{label:'あと'+(23-Math.round(s.tension)),tone:'off',note:'ズレ23から使いどき。今はズレが足りない。'};
 if(r.echo)return {label:'再演',tone:'now',note:'相方が拾った「'+r.subject+'」を今の話に重ねる。'};
 if(r.event==='release')return {label:'回収可',tone:'now',note:'相方が泳がせていた話をここで回収できる。'};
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
 $('cardTip').innerHTML='<b>'+esc(name(c))+'</b> '+esc(tell?.note||effectOf(c.id));
 $('doPlay').setAttribute('aria-label',word+'　'+name(c)+'を'+(s.phase==='talk'?'割り込んで':'')+'使う');
}
const definitions={
 expectInfo:'期待は次のボケを待つ気持ち。「受けて続ける」で上がります。大ボケにはフリの直後なら35以上、通常は50以上とズレ23以上が必要です。',
 tensionInfo:()=>{
  const t=s.tension, boost=t>=deviation.min;
  const intro=s.turn>=TOTAL_TURNS-1?'最終ターン。補充した札は次に使えません。':
   boost?'大ボケ・回収系が出やすい！ 抽選の重み ×'+Number(deviation.weight(t).toFixed(2)):'あと'+(deviation.min-t)+'で大ボケ・回収系が出やすくなります。';
  const line=boost?(s.expect>=deviation.expect?'話に合う大ボケで解放！ 約＋'+Math.round(deviation.bonus(t))+'点':'ズレ23以上のまま期待をあと'+(deviation.expect-s.expect)+'上げると解放。'):'期待50以上・ズレ23以上で解放。最大＋26点。';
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
 const prompt=route==='release'?'期待50 ＋ ズレ23':route==='setup'?'フリ直後・期待35以上':'フリ後に期待35 ／ 期待50＋ズレ23';
 ribbon.textContent=route?prompt+(hasBig?'　大ボケOK！':'　好機！'):prompt;
 ribbon.classList.toggle('go',!!route);
 ribbon.setAttribute('aria-label',ribbon.textContent+'。大ボケの条件を見る');
 $('expectInfo').classList.toggle('primed',route==='setup');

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
 <p>あなたはボケ担当。相方の話に合う札で、10ターンの漫才を盛り上げよう。時間は無制限！</p>
 <div class="steps"><span>${glyph('basicPass')}受けて続ける</span><i>▶</i><span>${glyph('hand')}期待35以上</span><i>▶</i><span>${glyph('big')}大ボケ</span></div>
 <p>「受けて続ける」や自然な小ボケの直後は、期待35以上で話に合う大ボケに<b>＋9点</b>。</p>
 <p>「軽くボケる」と手札の「小ボケ」は同じリズム。<b>3連続目から</b>客席が慣れ、笑いが小さくなります。真顔が増えたら、いったん話を受けるか、違うボケで意表を突こう。</p>
 <b class="secondRoute">ズレを笑いに変える　期待50以上 ＋ ズレ23以上</b>
 <p><b>ズレ</b>は、話が意外な方向に進んだときの客席のざわつき。「乗っかる」などで話を広げるとたまり、「受けて続ける」で6下がります。</p>
 <p><b>ズレ23以上</b>で、手札の補充時に大ボケ・回収系の札が出やすくなります。さらに<b>期待50以上</b>なら、話に合う大ボケでズレを解放。＋9点の代わりに<b>最大＋26点</b>を狙えます。</p>
 <p>札を押すと解説。「使う」か同じ札をもう一度押して決定。<b>解説 OFF</b> なら一発で出せます。</p>
 <details><summary>用語・勝ち方・キー操作</summary>
 <p>同じ2手・3手の並びを繰り返すと、3周目から先を読まれます。たとえば「小ボケ → 小ボケ → 受ける」を2周したら、次は違う手を試そう。伏線回収は加点があり、慣れによる減点も少し軽くなります。</p>
 <p>ボタンの「軽くボケる」は基礎点9。手札の「小ボケ」は基礎点11で、使うと次の札を引けます。どちらも審査前の点数です。</p>
 <p>「割り込みOK」の間は話を遮れます。「あなたの番」では選ぶまで相方が待ちます。基本行動はいつでも一度押し。</p>
 <p>札を使った後のズレで補充を判定。山札にある対象札の抽選の重みは、ズレ25で2倍、50以上で3倍。基本行動では通常の補充なし。「受けて続ける」はズレ−6。次のターンに進むときも通常は−1。解放の加点は「ズレ（上限50）×0.4＋6」なので、25で＋16点、50で＋26点。スベるとズレが上がっても期待は下がります。</p><p>上の加点は審査前の基礎点。ウケたら半分が客席の点、残り半分は審査員の好みで上下します。審査員は予選で1人、準決勝で2人、決勝で5人です。</p><p>「真顔で続ける」でズレ＋11。初めて23に届くと「ぜんぶ伏線でした」が手札へ。ズレ23以上なら期待に関係なく最大＋30点分を回収し、ズレは0に。初めてスベると「開き直り」が手札へ。直後の一手で使おう。どちらも最終手での誕生はありません。</p><p>「泳がせ」は今の笑いをあとで回収する技です。</p>
 <p>「伏線回収」は前の設定で再び笑いを取ること。通過時に選んだ「持ちネタ」は次の初手に入り、光ると回収のチャンスです。</p>
 <p>予選、準決勝を通過し、決勝で5組中1位を目指そう。8ターン目か通過ラインの8割から点数は秘密。同点は同順位。</p>
 <p>Q・W は基本行動。手札は1〜5、解説中に同じ数字で決定。Esc で解説を閉じます。</p></details>
 <details><summary>プレイ記録とシェアについて</summary><p>ゲームではプレイ回数とステージ別の得点分布を集計します。重複集計を防ぐため、一時的な番号を使います。コンビ名や会話は集計先に送りません。</p><p>ガイドの表示状況や札の解説設定はブラウザに保存します。シェアする文章や画像にはコンビ名が入るので、公開してよい名前で遊んでください。場面をシェアすると、リンク先でも同じネタに挑戦できます。手札や会話はプレイごとに変わります。「結果だけ」を選ぶとネタとセリフは載りません。</p></details>
 ${s?'':'<button class="secondary" id="guideAgain">次のコンビでガイドをもう一度</button>'}
 <button class="primary" id="back">${close}</button></div>`,'help');
 $('exitGuide').onclick=$('back').onclick=goBack;
 if($('guideAgain'))$('guideAgain').onclick=()=>{askGuide();goBack()};
}
