'use strict';
const sprite=type=>'art/player'+['orthodox','absurd','schemer','instant','pickup','wait'].indexOf(type)+'.webp?v=3';
const teaseReplies={station:'毎朝会いたいのは電車や！',walls:'まだ住んでもないのに当選したんか！',owner:'家賃を経費で落とす気ないわ！',menu:'星より先にご飯くれ！',drink:'水一杯で肩書きついたわ！',robot:'ここで働くとしても、人間の枠で頼むわ！',boss:'面接受けに来てもう役員かい！',chair:'ほな、君の志望動機から聞こか。',resume:'履歴書で個展開く気ないねん！',final:'終わりが見えてきたからや！'};
const stageBusiness={
 station:['（足踏みしながら）このペースで測りますね。','もう一回ここで歩くんかい！'],
 walls:['（壁に耳を当てて）ちょっと待って。お隣さんにも聞いてみます。','その時点で丸聞こえや！'],
 owner:['（封筒を両手で差し出す）これ、大家さんからのラブレターです。','請求書やないか！'],
 menu:['（お皿を差し出す）先にお皿だけ温めておきました。','食べる方の気持ちが冷めるわ！'],
 drink:['（シャツの袖をまくる）本気で注ぎますんで、見といてください。','ドリンクバーは自分でやんねん！'],
 robot:['（機械の声で）ショウショウ、オマチ、クダサイ。','店員の方がロボに寄せてきた！'],
 boss:['（急に声をひそめて）社長の前では今の質問、僕がしたことにして。','面接中に手柄だけ取るな！'],
 chair:['（椅子をそっと引く）では、一度立ってから、もう一度どうぞ。','座り直すたびに面接やり直しか！'],
 resume:['（履歴書を額に当てる）ちょっと待って、いま読み込んでます。','目で読んだ方が早いやろ！']
};
function rideLine(original,b){
 if(b.root==='menu'&&b.active&&sharedHas('定食は30秒で替わる')){
  return certify({line:'（皿を持って走る）唐揚げです！ ……そばです！ ……お待たせ、唐揚げです！',reply:'一周して戻ってきた！',kind:'build',pose:'',fact:'配膳中に定食が一周'},b,{deviation:'act',requires:b.requires,recalled:b.fact,commit:'配膳中に定食が一周'});
 }
 if(!b.recalled&&!b.active){
  const [line,reply]=stageBusiness[b.root];
  return {line,reply,fit:.68,kind:'build',fact:null,pose:'',context:{deviation:'act',required:[],missing:[],matched:true}};
 }
 const [first,reply]=stageBusiness[b.root];
 if(s.seen.has(first))return original;
 return certify({line:b.normal+' '+first,reply,kind:'build',pose:'',fact:b.ordinary},b,{deviation:'act',requires:b.requires,recalled:b.recalled||b.fact,commit:b.ordinary});
}
const crossScenes={
 walls:['駅までの道、覚えてます？　迷ったら壁に聞いてください。お隣が道案内してくれます。','壁越しに案内所を開くな！'],
 owner:['駅から近いのが売りでしたよね。家賃の引き落とし日だけ、僕は遠くへ行きたいです。','逃げたいのは払う方や！'],
 drink:['さっきのお食事に合う一杯です。ハンバーグにも煮魚にも合います。お水です。','散々迷って水かい！'],
 robot:['さっきのお料理、ロボに感想を伝えてあげてください。褒めるとおかわり持ってきます。','注文もしてへんのに？'],
 chair:['さっきの社長の話、覚えてます？ この椅子に座ると、みんな一回あの人の顔になります。','ここで社長のモノマネ面接すんのか！'],
 resume:['さっき会社の説明しましたよね。履歴書の志望動機に、そのまま書いてええですよ。','面接官がカンニング手伝うな！']
};
function returnLine(id,b,prev){
 if(b.final||b.pickup)return authored(id==='rewind'?'big':'small');
 if(id==='rewind'||id==='encore'){
  const first=routines[packIdx()][0].root;
  const last=s.shared.findLast(x=>x.root===first&&x.root!==b.root&&!x.withdrawn&&sharedHas(x.label));
  const line=crossScenes[b.root];
  if(last&&line&&!s.seen.has(line[0]))return certify({line:line[0],reply:line[1],kind:'link',pose:'',fact:null},b,{deviation:'link',requires:[last.label],recalled:last.label});
 }
 let last=s.shared.findLast(x=>x.turn===s.turn-1&&!x.withdrawn&&sharedHas(x.label));
 // Only a joke is worth saying twice. A plain answer is not quoted back.
 if(prev&&prev.root===b.root&&last&&(prev.fit<.65||['basicPass','serious'].includes(prev.id)))return authored('small');
 if(prev&&prev.root===b.root&&last){
  const echo=prev.line.replace(/（.*?）/g,'').split(/[。！]/).filter(Boolean).at(-1);
  if(echo&&echo.length<=26&&!/[「」『』]/.test(echo)){
   const retorts={station:'駅までに同じ話、何周してんねん！',walls:'隣の人も二回聞いとるぞ！',owner:'家賃みたいに毎月その話すんの？',menu:'その話のおかわりは頼んでへん！',drink:'飲み放題にそのくだりも入ってんの？',robot:'お前の方がリピート再生しとるやん！',boss:'社長の話は長いって、こういうことか！',chair:'同じ話で座り直さすな！',resume:'その一行、太字にしといたらええやろ！'};
   return certify({line:(/です$/.test(echo)?'「'+echo.slice(0,-2)+'」ですからね。':'もう一回言いますけど、「'+echo+'」。')+b.normal,reply:retorts[b.root]||'そこ、もう一回言うほど大事やったん？',kind:'build',pose:'',fact:b.ordinary},b,{deviation:'echo',requires:[last.label],recalled:last.label,commit:b.ordinary});
  }
  return authored('small');
 }
 if(prev)return {line:'もう一回言いますよ。'+prev.line.replace(/^(もう一回言いますよ。)+/,'').split(/(?<=[。！？])/)[0],reply:'その話はさっき終わったやろ！',fit:.28,kind:'recall',pose:''};
 return {line:'さっきも言いましたけどね。',reply:'今、始まったとこや！',fit:.14,kind:'recall',pose:''};
}

function modal(html,mode){
 sample=null;
 stopVoice();if(mode!=='review')replay=null;
 let panel=$('modal'),old=modalMode,scroll=panel.scrollTop;
 modalMode=mode;panel.className='modal '+mode;panel.innerHTML=html;
 panel.setAttribute('aria-label',panel.querySelector('h2')?.textContent||'メニュー');
 $('overlay').classList.remove('off');
 $('game').inert=true;$('welcome').inert=true;
 panel.focus({preventScroll:true});panel.scrollTop=old===mode&&mode==='prep'&&panel.dataset.prepTab===prepTab?scroll:0;
}
function closeModal(){
 sample=null;
 replay=null;modalMode='';$('overlay').classList.add('off');$('welcome').hidden=!!s;$('game').hidden=!s;
 document.body.className=s?'playing':'home';$('game').inert=false;$('welcome').inert=false;lastTime=performance.now();$('modal').replaceChildren()
}
function backButton(){return '<button class="primary" id="back">'+(s?'舞台に戻る':'タイトルに戻る')+'</button>'}
function goBack(){stopVoice();if(s){closeModal();render()}else duoSelection()}
function help(){openPlaybook()}
function odds(){
 modal(`<div class="eyebrow">コンビ結成</div><h2>ランクごとの抽選確率</h2><p>ボケとツッコミを1人ずつ無料で抽選。この2人で3つの舞台に挑みます。</p>
 ${['A','B','C'].map(r=>`<div class="setting"><span class="rank-chip rank-${r}">${r}</span><span>${rankInfo[r].label}</span><b>${rankInfo[r].chance}%</b></div>`).join('')}
 <p>ランクはそれぞれ独立に抽選します。初回ガイドはボケが正統派か策略型、相方が正統派か拾い上手型です。それ以外は各ランクで3つの芸風が同じ確率で出ます。Aは初めから得意技が強く、Cは経験値が多めです。</p>${backButton()}`,'odds');$('back').onclick=goBack;
}
function performerCard(side,x,fresh){
 const b=side==='boke',p=(b?bokeTypes:partnerTypes)[x.type];
 return `<div class="performer ${b?'left':'right'} ${fresh?'reveal':''}"><div class="row"><span class="rank-chip rank-${x.rank}">${x.rank}</span><small>${rankInfo[x.rank].label}</small><span>${b?'ボケ・自分':'ツッコミ・相方'}</span></div>
 <img src="${sprite(x.type)}" alt=""><h3>${x.name} <small class="cast-lv">Lv.${run.artists[side].level}</small></h3><strong class="style-name">${styleIcon(x.type)}${p.name}</strong>
 <div class="detail"><p>${p.strength}</p><small>${p.weak}</small></div></div>`;
}
function duoSelection(){
 const r=recruitment;
 if(!r.drawn){welcomeInvite();closeModal();return}
 newRun(makeDuo(r.boke,r.partner))
}
function glyph(id){return pixelIcon(D(id)?.bit?.icon||id)}
function showLobby(fresh=false){
 const d=run.duo,venue=venues[run.stage];
 document.body.className='casting';$('welcome').hidden=true;$('game').hidden=true;
 const person=side=>performerCard(side,{name:d[side+'Name'],type:d[side],rank:d[side+'Rank']},fresh);
 modal(`<h2>${run.stage?venue.name+' 開演前':'コンビ結成！'}</h2>
 ${run.stage?`<div class="marquee-name">${esc(duoName())}</div>`:nameField()}
 <div class="duo-grid">${person('boke')}${person('partner')}</div>
 <div class="rank-note">Aは得意技が強く、Cは成長が速い${run.guide?'　<span>初回ガイド付き</span>':''}</div>
 <div class="ticket"><div><small>${venue.name}　10ターン　お題</small><strong>${wheelDone()?esc(run.order[run.stage].title):'ルーレットで決定！'}</strong></div><div>${isFinal()?'<small>優勝条件</small><strong>5組中1位</strong>':'<small>通過ライン</small><strong>'+stageTargets[run.stage]+'点</strong>'}</div></div>
 ${bitBanner()}
 ${isFinal()?rivalLineup():''}
 ${run.bonus?'<button class="bonus" id="getBonus">'+glyph('gift')+'進出ボーナスを選ぶ<small>今回の開演前まで</small></button>':run.bonusText?'<div class="bonus-done">'+esc(run.bonusText)+'</div>':''}
 <button class="primary" id="stageStart">舞台に立つ</button>
 <div class="sub-actions"><button class="secondary" id="viewDeck">${glyph('deck')}デッキ確認</button><button class="secondary" id="viewSkills">${glyph('growth')}スキル成長</button></div>
 `,'duo');
 wireName();

 if($('bitExplain'))$('bitExplain').onclick=()=>{const t=$('bitHint');t.hidden=!t.hidden;$('bitExplain').setAttribute('aria-expanded',String(!t.hidden))};
 $('viewDeck').onclick=()=>showPreparation('deck');
 $('viewSkills').onclick=()=>showPreparation('skills');
 $('stageStart').onclick=()=>{if(!run.stage)confirmName();chime('tap');showRehearsal()};
 if($('getBonus'))$('getBonus').onclick=rewards;
 if(fresh){$('modal').classList.add('dealing');confetti($('modal'),22)}
}
function badge(rank){return '<span class="rank-chip rank-'+rank+'">'+rank+'</span>'}
function mini(side){
 const b=side==='boke',d=run.duo;
 return `<div class="mini-member"><img alt="" src="${sprite(d[side])}"><div><b>${d[side+'Name']}</b><small><span class="role">${b?'ボケ':'ツッコミ'}・</span>${b?bokeProfile().name:partnerProfile().name}</small></div>${badge(d[side+'Rank'])}</div>`;
}
function listCards(cards,initial=false){
 let grouped=new Map(),seen=new Set();
 for(let c of cards){if(!c)continue;let k=c.id+':'+c.level;let item=grouped.get(k)||{...c,count:0};item.count++;grouped.set(k,item)}
 return '<div class="prep-deck">'+([...grouped.values()].map(c=>{
  const d=D(c.id),starter=initial&&(c.id===run.pinned||bokeProfile().starter.includes(c.id)||run.guide&&c.id==='big')&&!seen.has(c.id);seen.add(c.id);
  return `<div class="prep-card" data-cat="${d.cat}"><span class="prep-card-icon">${glyph(c.id)}</span><div><b>${esc(name(c))}</b><small>${d.cat}${starter?' ★':''}</small></div><strong>×${c.count}</strong></div>`
 }).join('')||'<small>なし</small>')+'</div>'
}
function deckMarkup(){return `<div class="prep-deck-head"><h3>全${run.deck.length}枚</h3><small>★ 初手に各1枚</small></div>${carryCards(run.deck)}${listCards(run.deck,true)}`}
function showPreparation(tab=prepTab){
 prepTab=tab;
 modal(`<div class="prep-top"><h2>${tab==='deck'?'デッキ確認':'スキル成長'}</h2><button id="backLobby" class="quiet">開演前に戻る</button></div>
 <div class="prep-tabs"><button id="prepDeck" class="${tab==='deck'?'active':''}">デッキ</button><button id="prepTree" class="${tab==='skills'?'active':''}">スキル成長</button></div>
 ${tab==='deck'?deckMarkup():growthPanel()}
 <button class="secondary" id="donePrep">開演前に戻る</button>`,'prep');
 $('modal').dataset.prepTab=tab;
 $('backLobby').onclick=$('donePrep').onclick=()=>showLobby();
 $('prepDeck').onclick=()=>showPreparation('deck');
 $('prepTree').onclick=()=>showPreparation('skills')
}
function setCast(){
 window.festival?.setVenue(run.stage);
 for(let side of ['L','R'])$('sprite'+side).src=sprite(side==='L'?run.duo.boke:run.duo.partner);
 $('route').innerHTML=venues.map((v,i)=>'<span class="'+(i===run.stage?'active':i<run.stage?'done':'')+'">'+(i<run.stage?'✓ ':'')+v.name+'</span>').join('');
 $('topic').textContent=run.order[run.stage].title;
 $('profile').innerHTML=mini('boke')+mini('partner');
 $('actorNameL').textContent=actorName('L');$('actorNameR').textContent=actorName('R');
 $('pop').innerHTML='';$('pop').className='';
}
function updateAir(){
 if(!s)return;
 const L=s.laugh,E=s.expect,T=s.tension,show=Math.min(TOTAL_TURNS,s.turn+1);
 let label=E<28&&T>58?'困惑ぎみ':L>=82?'爆笑中！':T>=23&&E>=50?'爆発の予感！':L>=52?'笑いが続く':E>=60?'期待が高まる':L<15&&E<30?'冷えぎみ':L>=22?'クスクス…':'様子見';
 const hot=L>=82||T>=23&&E>=50;
 $('airLabel').classList.toggle('fever',hot);$('airLabel').parentNode.parentNode.classList.toggle('fever',hot);
 if($('airLabel').textContent!==label)$('airLabel').textContent=label;
 if(window.festival)window.festival.turn();
 else $('clock').textContent=(s.opening?'0':show)+' / '+TOTAL_TURNS;
 for(let [v,x] of [[L,'l'],[T,'t'],[E,'e']]){$(x+'f').style.width=v+'%';$(x+'v').textContent=Math.round(v)}
 liveScore();
 $('crowd').className='crowd '+(L>=65?'hot':L>=25?'warm':'');
 $('stage').classList.toggle('hot',L>=78);
 $('reaction').textContent=s.opening||s.closing?'パチパチパチ！':L>=80?'ドッハハハ！':L>=54?'ワハハハ！':L>=25?'クスクス…':T>58&&E<28?'ざわ…':'';
}
const allFacts=()=>[...new Set([...s.facts,...s.shared.filter(x=>!x.withdrawn).map(x=>x.label)].filter(x=>!s.retracted.has(x)).reverse())];
function cue(){
 if(s.ended)return ['終演','ありがとうございました！'];
 if(paused)return ['休憩中','再開すると、続きから始まります'];
 if(s.opening)return ['導入',s.speechId<=3?'ふたりのご挨拶':'ネタの導入'];
 if(s.closing)return ['締め','最後のご挨拶'];
 if(s.flowRequested)return ['掛け合い中','受けて続ける'];
 if(s.introTour&&s.phase==='talk')return ['相方のフリ','話を聞いたら、返し方を見てみよう'];
 if(!canAct())return ['掛け合い中',s.pending?.c?name(s.pending.c):'客席の反応を待とう'];
 let key=s.phase==='talk'?'割り込みOK':'あなたの番';

 const rhythm=lightCue();
 if(s.beat.final)return [key,rhythm?'小ボケは読まれ気味。どう締める？':'最後のひと言。どんなオチで締める？'];
 if(s.beat.pickup)return [key,'相方が拾った「'+innerQuote(castText(s.beat.recalled))+'」を広げるチャンス'];
 if(s.held&&s.beat.requires.includes(s.held.fact))return [key,'「'+innerQuote(castText(s.held.fact))+'」を泳がせ中！'];
 if(s.tension>58&&s.expect<28)return [key,'客席が困惑ぎみ。自然な会話で立て直せる'];
 if(s.phase==='talk')return [key,'話の途中から選べます'];
 if(s.beat.iv?.turn===6)return [key,jobQuestion(s.beat.iv)];
 if(rhythm?.pattern)return [key,'同じ流れの'+rhythm.pattern.cycle+'周目。次はどう崩す？'];
 if(rhythm)return [key,'小ボケ'+rhythm.streak+'連続になるよ。間を変える？'];
 if(s.beat.recalled||s.beat.active)return [key,'「'+innerQuote(castText(s.beat.recalled||s.beat.fact))+'」の続き、どう返す？'];
 if(s.straight)return [key,'フリが効いている。次はどうズラす？'];
 if(!s.turn)return [key,'相方のフリにどう返す？'];
 return [key,'基本行動か、手札を1枚選ぼう'];
}
function render(){
 if(!s)return;
 const b=s.beat,mode=run.duo.partner;
 renderSituation();
 $('stage').dataset.phase=s.phase;
 $('actorL').className='actor '+s.pose+(s.speaking==='L'?' speaking':'');
 $('actorR').className='actor right'+(s.speaking==='R'?' speaking':'')+(s.opening&&s.speechId<=2?' bow':'');
 stagePoses();renderSpeech();updateAir();
 const held=s.held;
 $('duoState').textContent=mode==='pickup'?'拾う余力 '+('●'.repeat(s.pickEnergy)+'○'.repeat(skillMax()-s.pickEnergy))+(s.pickEnergy<skillMax()?'　自然な会話あと'+(rechargeNeed()-s.pickGround)+'回で回復':'　思わぬボケも拾える'):mode==='wait'?(held?'泳がせ中　'+(blindScore()?'回収待ち ・ ':held.bank+'点 温存 ・ ')+Math.min(TOTAL_TURNS,held.turn+holdLimit()+1)+'ターン目まで':'泳がせ型　フリを寝かせて回収'):blindScore()?'正統派　的確なツッコミが得意':'正統派　的確なツッコミで＋'+(partnerRank().instant+(skill('pTalent1')?2:0))+'点';
 const facts=allFacts();
 $('facts').innerHTML=facts.slice(0,3).map((f,i)=>'<span>'+esc(castText(f))+'</span>').join('')||'<small>最初のフリを待っています</small>';
 let fb=blindScore()?hideGain(s.feedback):s.feedback;
 if(!fb&&s.opening)fb='導入が終わると選べます';
 if(!fb&&s.phase==='talk')fb='相方が話しています';
 if(!fb&&s.phase==='ready')fb='考える時間は無制限';
 if(s.phase==='reply'&&s.pending?.o.partnerEvent){
  const notes={pickup:'相方が拾った！　次のフリに注目',hold:'相方が泳がせている…',release:'ここでツッコミ！'};
  fb=notes[s.pending.o.partnerEvent]||fb;
 }
 if(!fb&&s.pending)fb=s.speaking==='L'?'ボケに客席が注目…':'相方の返しに注目…';
 $('feedback').textContent=fb;$('feedback').className='feedback '+s.feedbackKind;
 updateCue();
 $('pause').textContent=paused?'再開':'一時停止';
 $('deckN').textContent=s.deck.length;$('discardN').textContent=s.discard.length;
 renderHand();updateBits();renderFirst();
 if(s.introTour&&s.phase==='ready'&&canAct())showStageTour();
 if(window.festival)window.audience.show($('stage'),s.phase==='reaction'?s.pending?.res:null,s.laugh,s.turn,paused);
}
function confetti(target,n){
 if(!target||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let fx=document.createElement('div');fx.className='confetti';fx.setAttribute('aria-hidden','true');
 for(let i=0;i<n;i++){
  const chip=document.createElement('i');
  chip.style.cssText='left:'+((3+71*i)%100)+'%;--dx:'+(i%2?-1:1)*(10+i%7*6)+'px;--dur:'+(1.15+(i%6)*.15)+'s;--delay:'+((i*5)%11*.045)+'s;--color:'+['#fff6d7','#ffcf44','#ff7878','#7ef8e2','#b69bfd'][i%5];
  fx.append(chip);
 }
 target.append(fx);setTimeout(()=>fx.remove(),2600)
}
function updateCue(){
 const [label,desc]=cue(),live=canAct();
 const tag=$('promptTag'),status=label;
 if(tag.dataset.status!==status){
  tag.dataset.status=status;
  tag.innerHTML=glyph(live?'hand':s.opening||s.closing?'mic':'silence')+'<span>'+esc(status)+'</span>';
 }
 tag.classList.toggle('actionable',live);
 $('prompt').textContent=desc;
 $('skipIntro').hidden=!s.opening;$('nextLine').hidden=!!(s.opening||live||s.ended);
}
function celebrate(res){
 stageReaction(res);
 if(!res.gain)return;
 if(blindScore()){if(res.gain>=23&&!res.bad)confetti($('stage'),12);chime(res.bad?'miss':res.gain>=23?'burst':'hit');return}
 if(res.gain>=23&&!res.bad)confetti($('stage'),15);
 $('score').classList.remove('score-bump');void $('score').offsetWidth;$('score').classList.add('score-bump');
 if($('stage').classList.contains('big-hit')){chime('burst');return}
 let pop=$('pop');pop.className='';void pop.offsetWidth;pop.textContent='+'+res.gain;
 pop.className=res.bad?'flash miss':res.gain>=23?'flash big':'flash';
 chime(res.bad?'miss':res.gain>=23?'burst':'hit');
}
function advanceSpeech(){
 if(s&&!s.ended&&!modalMode&&!paused&&!canAct()){if(revealOnStage())return;stopVoice();tick((s.phaseLeft+.01)/pace)}
}
function skipOpening(){
 window.festival?.finishEntrance();
 if(!s||!s.opening||modalMode||paused)return;
 stopVoice();s.skipIntro=true;
 while(s.opening&&!s.ended)openingNext();
 s.skipIntro=false
}
function showDeck(){
 modal(`<div class="eyebrow">演技カード</div><h2>現在のデッキ</h2>${carryCards([...s.hand,...s.deck,...s.discard])}${[['手札',s.hand.filter(Boolean)],['山札（順不同）',[...s.deck].sort((a,b)=>name(a).localeCompare(name(b),'ja'))],['捨て札',s.discard]].map(([n,c])=>`<h3>${n}　${c.length}枚</h3>${listCards(c)}`).join('')}${backButton()}`,'deck');
 $('back').onclick=goBack;
}
function showActiveSkills(){viewGrowth(false)}
function showLog(){
 modal(`<h2>会話履歴</h2><h3>客席が覚えていること</h3><div class="pills">${allFacts().map(x=>'<span>'+esc(castText(x))+'</span>').join('')||'まだありません'}</div><div class="log">${[...s.transcript].reverse().map(u=>`<div class="speechline ${u.who==='R'?'right':''}"><b>${actorName(u.who)}</b><span>${esc(spoken(u))}${u.cut?'（割り込み）':''}${u.feedback?'<small>'+esc(blindScore()?hideGain(u.feedback):u.feedback)+'</small>':''}</span></div>`).join('')}</div>${backButton()}`,'history');
 $('back').onclick=goBack;
}
function togglePause(){
 if(!s||s.ended||modalMode&&modalMode!=='pause')return;
 if(paused){paused=false;goBack();return}
 paused=true;stopVoice();render();
 modal(`<div class="eyebrow">${venues[run.stage].name}・${s.pack.title}</div><h2>一時停止</h2><button class="primary" id="resume">舞台に戻る</button><button class="secondary" id="restart">最初からやり直す</button>`,'pause');
 $('resume').onclick=togglePause;$('restart').onclick=()=>{modal('<h2>今回の挑戦を終了しますか？</h2><p>コンビと育成がリセットされます。</p><button class="primary" id="resetNo">舞台に戻る</button><button class="secondary" id="resetYes">終了してタイトルに戻る</button>','reset');$('resetYes').onclick=startRecruit;$('resetNo').onclick=()=>{paused=false;goBack()}};
}
function nextVenue(){
 if(modalMode!=='material'||isFinal()||!resultOfStage()?.received)return;
 let unlocked=[...s.discoveries].filter(x=>!['freeze','neverStop'].includes(x)&&!run.deck.some(c=>c.id===x));
 const pool=shuffle(baseIds.filter(x=>!run.deck.some(c=>c.id===x))),upgrade=run.deck.findIndex(c=>c.level<2&&s.history.some(h=>h.id===c.id));
 rewardOptions=[{type:'add',id:unlocked[0]||pool[0]},{type:'add',id:pool[1]},{type:'upgrade',idx:upgrade>=0?upgrade:run.deck.findIndex(c=>c.level<2)},{type:'remove',idx:run.deck.findIndex(c=>D(c.id).cat==='奇行')}].filter(x=>x.type==='add'?x.id:x.idx>=0);
 run.stage++;run.bonus=rewardOptions;run.bonusText='';chime('buy');rewards()
}
function rewards(){
 if(!run.bonus)return;
 rewardOptions=run.bonus;
 modal(`<div class="eyebrow">進出ボーナス</div><h2>デッキを整える</h2><p>${venues[run.stage].name}のお題は${wheelDone()?'「'+run.order[run.stage].title+'」':'ルーレットで決まります'}。開演前にひとつ選べます。</p>
 ${rewardOptions.map((r,i)=>{const id=r.id||run.deck[r.idx].id;return `<button class="reward" data-cat="${D(id).cat}" data-r="${i}"><span>${glyph(id)}</span><div>${D(id).n}<small>${r.type==='add'?D(id).cat+' ｜ '+esc(effectOf(id)):r.type==='upgrade'?'札を1枚強化。話に合うと獲得点がアップ。':'この札を1枚外し、ほかの札を引きやすくする。'}</small></div><b>${r.type==='add'?'追加':r.type==='upgrade'?'強化':'削除'}</b></button>`}).join('')}
 <button class="secondary" id="skip">今は選ばずに開演前へ</button>`,'reward');
 $('modal').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>reward(+b.dataset.r));$('skip').onclick=()=>showLobby()
}
function boot(){
 invitedTopic=topicFromLink(location.href);
 wireFirst();wireCoach();loadCount();
 for(let id of ['basicBoke','basicPass'])$(id).insertAdjacentHTML('afterbegin',glyph(id));
 $('stars').innerHTML=Array.from({length:26},(_,i)=>`<i class="twinkle" style="left:${11+i*37%78}%;top:${12+i*17%55}%;--delay:-${i*.35}s;--shine:${i%3?'#ffda65':'#faf2ff'};--sz:${7+i%4*4}px"></i>`).join('');
 $('duoHelp').onclick=help;$('recruitDraw').onclick=()=>{chime('draw');recruit()};$('rates').onclick=odds;
 $('welcomeSound').onclick=$('voice').onclick=soundPanel;
 syncSound();startRecruit()
}
installInn();
installStories();
installImprovisations();
boot()
$('pause').onclick=togglePause;$('help').onclick=help;$('deckBtn').onclick=showDeck;$('skillBtn').onclick=showActiveSkills;$('logBtn').onclick=showLog;
$('dialogue').onclick=e=>{if(e.target.closest('.current'))revealOnStage()};
$('skipIntro').onclick=skipOpening;$('nextLine').onclick=advanceSpeech;
$('basicBoke').onclick=()=>fixedAct('basicBoke');$('basicPass').onclick=()=>fixedAct('basicPass');
document.addEventListener('keydown',e=>{
 if($('stageTour')||e.isComposing||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='Escape'){
  if(!modalMode&&!$('meterHint').hidden){hideHint();return}
  if(modalMode==='rehearsal'){$('rhBack').click();return}
  if(modalMode==='wheel'){$('twBack').click();return}
  if(modalMode==='lesson'){showResult();return}
  if(!modalMode&&s?.inspected){clearTip();return}
  if(modalMode==='announcement')$('skipReveal').click();
  else if(['review','material'].includes(modalMode)||modalMode==='skills'&&s?.ended)showResult();
  else if(modalMode==='prep'||modalMode==='reward')showLobby();
  else if(['sound','help','skills','deck','odds','history'].includes(modalMode))goBack();
  else if(modalMode==='reset')$('resetNo').click();
  else if(s)togglePause();
  return
 }
 if(modalMode)return;
 if(e.key==='Enter'&&s?.inspected&&e.target.tagName!=='BUTTON'){e.preventDefault();playTip();return}
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();togglePause()}
 else if(/^[1-5]$/.test(e.key)){e.preventDefault();tapHand(+e.key-1)}
 else if(e.key.toLowerCase()==='q')fixedAct('basicBoke');
 else if(e.key.toLowerCase()==='w')fixedAct('basicPass')
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&modalMode==='review'&&replay?.playing){toggleReplay();return}if(document.hidden&&!$('stageTour')&&s&&!s.ended&&!paused&&!modalMode)togglePause()});
function performanceFrame(n){
 const dt=clamp((n-lastTime)/1000,0,.1);
 lastTime=n;
 tick(dt);
 requestAnimationFrame(performanceFrame);
}
requestAnimationFrame(performanceFrame);
