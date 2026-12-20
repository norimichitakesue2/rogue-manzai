'use strict';
// Only preferences and guide completion are stored. Names, scores and skills stay in the current game.
const gameURL='https://norimichitakesue2.github.io/rogue-manzai/?v=3';
function readOption(key){try{return localStorage.getItem('manzai.'+key)}catch{return null}}
function saveOption(key,value){try{localStorage.setItem('manzai.'+key,value)}catch{}}
let guidePending=readOption('intro1')!=='done',cardNotes=readOption('explain')!=='off';
function needsGuide(){return guidePending}
function askGuide(){guidePending=true;cardNotes=true;saveOption('intro1','again');saveOption('explain','on')}
function rememberGuide(){guidePending=false;saveOption('intro1','done')}
const styleAction={orthodox:'small',absurd:'big',schemer:'rewind',instant:'anger',pickup:'ride',wait:'silence'};
function styleIcon(type){return glyph(styleAction[type])}
const favoured={
 orthodox:['basicBoke','small','ride','tease'],
 absurd:['big','exaggerate','rush'],
 schemer:['serious','ask','rewind','repeat','encore','whisper']
};
const cardNotesById={
 basicBoke:'手札の「小ボケ」と合わせて3連続目から、少しずつ客席が慣れる。',
 basicPass:'期待を上げて、ズレを6下げる。手札はそのまま。',
 small:'「軽くボケる」より基礎点は2点高い。客席には同じリズムで聞こえる。',
 big:'フリ直後に＋9点。ズレ解放なら最大＋26点。',
 ride:'相方の話に乗って設定を広げ、ズレをためる。',
 serious:'真面目に答えて期待とズレを上げる。次の大ボケの準備に。',
 tease:'今の質問に絡めて相方をいじる。話が進むと効果的。',
 rewind:'最初の話題を別の場面に持ち込んで伏線を回収。',
 repeat:'同じ話題が続く間に、直前のひと言をもう一度。',
 change:'話題の終わりに切り替えて、次のフリを作る。',
 exaggerate:'話のスケールを一気に広げる。フリの直後が狙い目。',
 reverse:'契約や注文、面接の途中で立場を入れ替える。',
 retract:'同じ話題の中で直前に作った設定を取り消す。',
 anger:'不安や苦情に逆ギレ。普通に答えた直後が狙い目。',
 praise:'履歴書や採用の話で相方を大げさに褒める。',
 cry:'別れや不採用に涙ぐむ。最後のひと言にも使える。',
 bossy:'仕事や契約の話で、相方より上の立場に立つ。',
 lecture:'仕事や暮らしへのこだわりを熱く語る。',
 fear:'音や審査の話で怖がってみせる。',
 song:'おすすめや自己紹介をメロディーに乗せる。',
 dance:'移動や配膳、座り方をダンスで再現。',
 sleep:'寝室や夜の話に合わせて、寝心地を実演。',
 leave:'帰り道や別れの話で、答える前に帰ろうとする。',
 mic:'聞こえ方や声の話で、マイクを相手に謝る。',
 stare:'人目や審査の話で、客席の反応を確かめる。',
 persona:'大家や社長の話で、本人になりきる。',
 exist:'将来や自分の話で、自分がいるか疑い始める。',
 clap:'採用や合格の話に、早まって拍手を送る。',
 silence:'少し休んで期待を上げる。笑いが残っていると有利。',
 ask:'質問を聞き返して次のボケへの期待とズレを上げる。',
 whisper:'家賃や合否など、秘密にしたい話でフリを作る。',
 explain:'説明を求められたときに、笑いどころまで解説。',
 restart:'話題が終わるところで、最初からやり直す。',
 selflaugh:'面白さや好みを聞かれたら、先に自分で笑う。',
 bow:'不安や苦情に、ズレが20以上で全力の謝罪。',
 audience:'客席に質問を振って次の笑いを仕込む。',
 ignore:'聴こえ方や返事の話で、わざと無視する。',
 count:'金額や時間を指で数えて次のフリを作る。',
 imitate:'相方の質問をそっくり真似して返す。',
 apologize:'不安や苦情に、ズレが20以上で平謝り。',
 confess:'仕事や手続きの話で、隠していた事情を打ち明ける。',
 sleepAgain:'さっきの居眠りを、同じ流れでもう一度。',
 rageWake:'寝た直後に起き上がって逆ギレする。',rageSong:'怒りを直前の歌に乗せてもう一度。',
 pillow:'寝る流れで相方の肩を枕にする。',rush:'大きなボケを重ねる。直前のフリを活かそう。',
 musical:'注文や自己紹介の続きを歌い上げる。',rageFlip:'真面目な受け答えから急にキレる。',
 danceBow:'踊りや謝罪の直後に二つを合わせる。',micSolo:'マイクに謝った直後に、そのまま漫才を始める。',
 encore:'前の話題を呼び戻して、もう一度笑いを狙う。',freeze:'静かさの話で完全に動きを止める。',
 neverStop:'歌の流れのまま、さらに歌い続ける。'
};
function effectOf(id){
 const bit=D(id)?.bit;
 return bit?bit.source+'の持ちネタ。'+motifs[bit.kind].condition+'で回収！':cardNotesById[id]||'今の話に合わせて使おう。';
}
// Extra physical comedy still needs a connection to what the partner actually asked.
const acts={
 dance:{
  station:['（その場で足踏み）駅までの道順です。右、左、右、左。','それ道順やなくて歩き方や！'],
  chair:['（くるっと一回転して着席）着席までは自由演技です。','いつから採点競技になってん！'],
  robot:['（ターンしながら）こちらが配膳ロボの小回りです。','皿ごと回すな！']
 },
 sleep:{chair:['（目を閉じる）この椅子、二次面接まで寝て待てます。','そこまで座り心地よくせんでええ！']},
 cry:{owner:['（涙ぐんで）家賃の話になると、大家さんの涙が止まらなくて。','泣きたいの払う方や！']},
 mic:{
  walls:['（マイクに）すみません。壁が薄いので今日からお休みです。','この部屋、マイクいらんのか！'],
  boss:['（マイクに）すみません。社長、声が大きくて。','マイクにもパワハラか！']
 },
 ignore:{walls:['（相方を無視）ほら、防音は完璧です。','聞こえへんふりやろ！']},
 leave:{station:['駅までの時間、ちょっと計ってきます。ほなまた！','案内する人が先に帰るな！']},
 persona:{
  owner:['（急に声を変えて）私が大家です。今の話、隣で聞いとりました。','あんた一人で何役すんねん！'],
  boss:['（低い声で）私が社長だ。たった今、昇進した。','面接中に出世すな！']
 },
 stare:{chair:['（客席を凝視）一番緊張してない方の座り方を真似してください。','お客さんまで面接に巻き込むな！']},
 exist:{resume:['履歴書の本人欄が空白ですね。ひょっとして僕も実在しませんか？','心配するのはこっちの存在や！']},
 explain:{menu:['日替わりの説明をします。ここで一回、笑いが起きる予定です。','メニューに台本は要らん！']},
 freeze:{walls:['（ぴたりと静止）これが当物件で推奨する騒音対策です。','生活できんわ！']},
 fear:{walls:['（震えて）次は隣の家のくしゃみが来る時間です。','音におびえて暮らすんか！'],chair:['（震えて）面接で一番怖いのは、この椅子のきしみです。','座る前に落ちそうやな！']},
 selflaugh:{menu:['（吹き出して）この日替わり、何回見てもおもろいですわ。','味で勝負してくれ！']}
};
function sceneAct(c,o,b){
 const pair=acts[c.id]?.[b.root];if(!pair||b.pickup||s.seen.has(pair[0]))return o;
 return {...o,line:pair[0],reply:pair[1],fit:.84,kind:'hit',fact:D(c.id).n+'で見せた「'+b.name+'」',aligned:true,context:{matched:true,required:[],missing:[],deviation:'physical'}};
}
function missReason(c,o){
 if(o.context?.missing?.length)return 'まだその話が客席に伝わっていない';
 const reasons={repeat:'直前と話題が違った',rewind:'まだ戻せる話がない',encore:'まだ戻せる話がない',retract:'直前に取り消せる設定がない',anger:'先に普通の受け答えが必要',sleep:'寝るなら夜や寝心地の話で',dance:'今の質問は踊りで表しにくい',song:'注文や自己紹介なら歌にできる',bow:'謝る流れとズレ20が必要',apologize:'謝る流れとズレ20が必要',cry:'お別れの話にはまだ早い',whisper:'秘密にしたい話が出ていない',count:'まだ数えるものがない',leave:'帰る流れにはまだ早い'};
 return reasons[c.id]||('「'+D(c.id).n+'」は今の質問とつながらない');
}
function quickRead(c){
 if(!canAct())return null;
 const o=partnerResponse(c,performCard(c));
 const rescued=o.partnerEvent==='pickup',repeated=s.seen.has(o.line)&&o.kind!=='link';
 return {rhythm:crowdRhythm(c.id,o),fits:!rescued&&!repeated&&o.fit>=.8&&o.kind!=='rest',rescued,subject:castText(o.thread?.data.fact||o.context?.recalled||''),event:o.partnerEvent,echo:o.echo,repeated,fit:o.fit,link:o.kind==='link',kind:o.kind};
}
function currentTip(){const q=s?.inspected;return q&&canAct()&&q.turn===s.turn&&s.hand[q.slot]?.uid===q.uid?q:null}
function tapHand(slot){
 if(!canAct()||!s.hand[slot])return;
 if(!cardNotes||currentTip()?.slot===slot){act(slot);return}
 s.inspected={slot,uid:s.hand[slot].uid,turn:s.turn};chime('tap');renderFirst();
}
function clearTip(){if(!s)return;s.inspected=null;renderFirst()}
function playTip(){const q=currentTip();if(q)act(q.slot)}
function wireFirst(){
 $('crowd').innerHTML=Array.from({length:13},(_,i)=>`<i style="--delay:-${(i*133)%650}ms;--tilt:${i%2?-1:1};--size:${i%3===0?1.12:i%3===1?.97:.9}"></i>`).join('');
 $('doPlay').onclick=playTip;$('dismissTip').onclick=clearTip;
 $('guideText').onclick=()=>{s.dismissedTurn=s.turn;renderFirst()};
 $('guideSkip').onclick=()=>{s.guided=false;renderFirst()};
 $('howCards').onclick=()=>{cardNotes=!cardNotes;saveOption('explain',cardNotes?'on':'off');clearTip()};
}
function readyForBig(){return !!bigRoute(s.expect,s.tension)}
function tutorial(big,chance){
 if(!canAct()||!s.guided||s.turn>2||s.dismissedTurn===s.turn)return '';
 if(!s.turn)return '話を受けて期待をためよう';
 if(chance)return 'フリ成功！ 大ボケへ';
 if(s.turn===1)return big?'ここは「軽くボケる」':'「受けて続ける」でフリを作ろう';
 return '光る札で話を広げよう';
}
// The same history is used to warn before a move and score it after the choice.
function lightCue(){
 if(!canAct())return null;
 return quickRead({id:'basicBoke',level:0})?.rhythm||null;
}
function rhythmLabel(r){
 return r.pattern?'読まれそう':r.streak>=5?'飽き気味':r.streak===4?'読まれ気味':'慣れ始め';
}
function rhythmHint(r){
 const why=r.pattern?r.pattern.period+'手の流れが'+r.pattern.cycle+'周目':r.name+'が'+r.streak+'連続';
 return why+'。'+(r.callback?'前の話を拾っても、リズムが同じだと笑いは控えめ。':'客席が慣れて笑いが小さくなる。');
}
function renderFirst(){
 const live=canAct(),desk=$('desk'),intro=s.opening,tip=currentTip(),big=readyForBig();
 const reads=s.hand.map(c=>c&&quickRead(c));
 const chance=big&&s.hand.some((c,i)=>c&&boldMove(c.id)&&reads[i]?.fits&&!reads[i].rhythm);
 const guide=tutorial(big,chance);
 const rhythm=lightCue(),fixed=$('basicBoke');
 const subtitle=fixed.querySelector('small');
 subtitle.textContent=rhythm?rhythmLabel(rhythm):'小さくズラす';
 if(rhythm)fixed.dataset.rhythm=rhythm.percent>=50?'bored':'fading';
 else delete fixed.dataset.rhythm;
 fixed.setAttribute('aria-label','軽くボケる。'+subtitle.textContent);
 if(!tip)s.inspected=null;
 desk.classList.toggle('intro',intro);
 $('prelude').hidden=!intro;
 if(intro)$('openingDots').innerHTML=s.openingQueue.map(()=>'<i></i>').join('')+'<i class="current"></i>';
 $('coach').hidden=!guide;
 $('selection').hidden=intro||!cardNotes;
 $('handHint').textContent=live?'札をタップで解説　·　もう一度で使う':'手札は次のフリで使えます';
 const boost=live&&s.tension>=deviation.min&&s.turn<TOTAL_TURNS-1;
 $('handHint').classList.toggle('boosted',boost);
 if(boost)$('handHint').textContent='ズレ23以上　大ボケ・回収系が来やすい！';
 $('guideText').textContent=guide;
 $('guideText').setAttribute('aria-label',guide+'。この案内を閉じる');
 $('explain').hidden=!tip;
 $('howCards').textContent='解説 '+(cardNotes?'ON':'OFF');
 $('howCards').setAttribute('aria-pressed',String(cardNotes));
 $('howCards').title=cardNotes?'タップで効果を確認。OFFならすぐに使えます':'手札をすぐに使う。ONで効果を確認できます';
 $('basicPass').classList.toggle('suggest',!!guide&&(!s.turn||s.turn===1&&!big));
 $('basicPass').title=effectOf('basicPass');fixed.title=rhythm?rhythmHint(rhythm):effectOf('basicBoke');
 const hints=guide&&!chance&&s.turn===2?guidePicks():[];
 for(const [i,c] of s.hand.entries()){
  if(!c)continue;
  const button=$('hand').children[i],d=D(c.id),read=reads[i];
  const favorite=favoured[run.duo.boke].includes(c.id)||run.duo.boke==='absurd'&&d.cat==='奇行'||run.duo.boke==='schemer'&&!!d.bit;
  if(favorite&&!button.querySelector('.affinity'))button.insertAdjacentHTML('beforeend','<span class="affinity" aria-hidden="true">'+styleIcon(run.duo.boke)+'</span>');
  const bold=boldMove(c.id),early=bold&&!big;
  const usable=chance&&bold&&read?.fits&&!read.rhythm;
  const fit=hints.includes(i);
  const light=usable||fit;
  button.classList.toggle('early',early);
  button.classList.toggle('suggest',!!light);
  button.classList.toggle('picked',tip?.slot===i);
  const tell=read&&!d.bit&&(read.rhythm||!(bold&&(early||usable)))?handSignal(c,read):null;
  if(tell)button.dataset.signal=tell.tone;else delete button.dataset.signal;
  if(!d.bit)button.querySelector('.tag').textContent=tell?tell.label:early?'まだ早い':usable?'好機！':fit?'合いそう':specials.has(c.id)?'特殊':d.cat;
  button.setAttribute('aria-label',name(c)+'、'+d.cat+(tell?'、'+tell.label:'')+(early?'、まだ早い':light?'、おすすめ':'')+(d.bit&&read?.link?'、回収チャンス':'')+'。'+(tell?.note||effectOf(c.id)));
  button.setAttribute('aria-pressed',String(tip?.slot===i));
  if(tip?.slot===i){
   showExplanation(i,c,read);

  }
 }
 const suggestSmall=!!guide&&!chance&&(s.turn===1&&big||s.turn===2&&!hints.length);
 $('basicBoke').classList.toggle('suggest',suggestSmall);
 if(suggestSmall&&s.turn===2){
  $('guideText').textContent='迷ったら「軽くボケる」';
  $('guideText').setAttribute('aria-label',$('guideText').textContent+'。この案内を閉じる');
 }
 if(live){
  if(!tip&&!s.beat.pickup&&!s.beat.final&&!(s.held&&s.beat.requires.includes(s.held.fact))&&s.phase==='ready'){
   if(rhythm&&chance&&!rhythm.pattern)$('prompt').textContent='リズムを変えるなら、今が大ボケの好機！';
   else if(!rhythm&&reads.some(r=>r?.rescued))$('prompt').textContent=actorName('R')+'が拾える　残り'+s.pickEnergy+'回';
   else if(!rhythm&&reads.some(r=>r?.echo))$('prompt').textContent='さっきの奇行をもう一度使える';
  }
  if(!tip&&s.beat.pickup)$('prompt').textContent='「'+castText(s.beat.recalled)+'」の続き、どうする？';
 }
 updateMeters(live);
 $('game').classList.toggle('big-time',big);
 $('ef').parentElement.parentElement.classList.toggle('at-goal',s.expect>=50);
 $('tf').parentElement.parentElement.classList.toggle('at-goal',s.tension>=23);
 const facts=allFacts().slice(0,3);
 $('memoryStrip').hidden=intro;
 $('memoryStrip').innerHTML='<b>客席の記憶</b><div>'+(facts.map(f=>'<span>'+esc(castText(f))+'</span>').join('')||'<small>これから話が広がります</small>')+'</div>';
 const action=s.phase==='reaction'?s.pending?.res:null;
 const muted=action?.rhythm&&!shouldRoar(action)&&!action.heldGain&&action.gain<18;
 const mood=action?.bad||s.expect<28&&s.tension>58?'lost':muted?(action.gain<9?'bored':'fading'):s.laugh>=65?'roar':s.laugh>=25?'laugh':s.tension>=23?'puzzled':s.expect>=50||s.turn>0&&previous()?.id==='basicPass'?'expect':s.laugh<12&&s.turn>0&&s.expect<30?'cold':'listening';
 $('crowd').dataset.mood=mood;
 $('stage').classList.toggle('fumble',!!action?.bad);
 if(['lost','puzzled','expect','cold','fading','bored'].includes(mood)&&!s.closing&&!intro)$('reaction').textContent=({bored:'……',fading:'ふふっ…',lost:'……？',puzzled:'ざわ…？',expect:'…！',cold:'しーん…'})[mood];
 if(!action)$('stage').classList.remove('big-hit');
 if(s.closing||s.ended){
  $('handHint').textContent='10ターン終了';
  $('reaction').textContent='パチパチパチ！';
 }
}
function stageReaction(res){
 if(!shouldRoar(res))return;
 $('stage').classList.add('big-hit');$('crowd').dataset.mood='roar';$('reaction').textContent='ドッハハハ！';
 if(blindScore()||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const start=$('stage').getBoundingClientRect(),end=$('score').getBoundingClientRect();
 const token=document.createElement('div');token.className='flying-score';token.textContent='+'+res.gain;
 const actors=$('stage').querySelector('.actors').getBoundingClientRect();
 const x=start.left+start.width*.5,y=actors.top+Math.min(21,actors.height*.16);
 Object.assign(token.style,{left:x+'px',top:y+'px'});document.body.append(token);
 // Keep the score in the gap above the microphone, then exit via the stage wing.
 const wing=end.left>start.right?start.right-7:start.left+7;
 const pose=(dx,dy,scale)=>`translate(-50%,-50%) translate(${dx}px,${dy}px) scale(${scale})`;
 const anim=token.animate([
  {opacity:0,transform:pose(0,0,.6)},
  {opacity:1,transform:pose(0,0,1.08),offset:.25},
  {opacity:1,transform:pose(0,0,1),offset:.42},
  {opacity:.95,transform:pose(wing-x,0,.42),offset:.63},
  {opacity:.8,transform:pose(wing-x,end.bottom-y,.35),offset:.88},
  {opacity:0,transform:pose(end.left+end.width/2-x,end.top-y,.45)}
 ],{duration:1030,easing:'ease-in-out'});
 anim.onfinish=anim.oncancel=()=>token.remove();
}

function retryMarkup(v){
 return `<section class="run-back">
 <button class="primary" id="sameDuo">同じコンビでもう一度</button>
 <small>Lv・スキル・デッキを引き継いで${venues[v.stage].name}から再挑戦</small>
 <div><button class="quiet" id="newDuo">新しいコンビで</button><button class="quiet" id="backHome">タイトルへ</button></div>
 </section>`;
}
function sameTeam(){
 if(!s?.ended||modalMode!=='result'||resultOfStage()?.pass)return;
 // Retain training, the deck, the topic and the independent final leaderboard.
 // Retire the old score before recreating a fresh ten-turn set.
 run.results.splice(run.stage);
 run.retries=(run.retries||0)+1;
 chime('buy');modalMode='duo';startStage();
}
function guardReveal(){
 const panel=$('modal'),container=panel.querySelector('.verdict');
 const guard=e=>{
  if(modalMode!=='result'||!container.isConnected)return;
  e.preventDefault();e.stopImmediatePropagation()
 };
 panel.addEventListener('click',guard,true);
 setTimeout(()=>panel.removeEventListener('click',guard,true),520);
}
function growthStrip(v){
 return `<div class="two-xp ${v.celebrated?'settled':''}">
 <header><b>ふたりの成長</b><button id="castProgress">スキル成長を見る ›</button></header>
 <div class="xp-cards">${castSides.map(side=>{
  const a=v.growth[side],up=a.before!==a.after,limit=levels[a.after];
  return `<div class="member-xp ${side}">
  <div class="grow-top"><b>${run.duo[side+'Name']}</b><span class="${up?'level-up':''}">Lv.${a.before}${up?' → '+a.after:''}</span></div>
  ${xpMeter(a.after,a.xp,a.old)}
  <div class="xp-number"><b>+${a.earned} EXP</b><small>${limit?a.xp+' / '+limit:'MAX'}</small></div>
  ${up?'<strong class="level-flash">LEVEL UP!</strong>':''}
  ${a.learned.map(t=>`<button class="get-talent" data-lesson="${t.id}"><small>獲得！</small>${talentInfo[t.id][0]} <i>?</i></button>`).join('')}
  </div>`
 }).join('')}</div>
 </div>`;
}
function bindResult(v){
 if(!v.pass){
  $('sameDuo').onclick=sameTeam;
  $('newDuo').onclick=()=>{startRecruit();chime('draw');recruit()};
  $('backHome').onclick=startRecruit;
 }
 for(const btn of $('modal').querySelectorAll('[data-lesson]')){
  btn.onclick=()=>{
   const [name,detail]=talentInfo[btn.dataset.lesson],top=$('modal').scrollTop;
   modal(`<div class="eyebrow">スキル獲得！</div><h2>${name}</h2><p>${detail}</p><button class="primary" id="closeLesson">結果に戻る</button>`,'lesson');
   $('closeLesson').onclick=()=>{showResult();$('modal').scrollTop=top};
  };
 }
 v.celebrated=true;
}

