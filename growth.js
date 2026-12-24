'use strict';
// A run has one name, two independent growth records, and at most two souvenirs.
const castSides=['boke','partner'];
const castRole=side=>side==='boke'?'ボケ':'ツッコミ';
const nameParts=[
 ['ラムネ','月曜','深夜','純喫茶','ナナイロ','こたつ','真夜中','各駅','夕焼け','まばたき','放課後','となりの','からくり','午前二時','ひだまり','なにわ','うっかり','どしゃ降り','早起き','空飛ぶ'],
 ['万博','ロケット','会議','ふたり旅','レコード','ペンギン','番長','兄弟','ソーダ','劇場','バス停','特急','ピンポン','カステラ','大作戦','デパート','横丁','食堂','パレード','倶楽部']
];
function drawName(old=''){
 const candidate=pick(nameParts[0])+pick(nameParts[1]);
 return candidate===old?(candidate==='ねぼすけ急行'?'お昼のラジオ':'ねぼすけ急行'):candidate;
}
const nameSegments=typeof Intl!=='undefined'&&Intl.Segmenter?new Intl.Segmenter('ja',{granularity:'grapheme'}):null;
function cleanName(raw){
 const input=String(raw||'').slice(0,512).replace(/[\u0000-\u001f\u007f-\u009f\u200b\u202a-\u202e\u2066-\u2069\ufeff]/g,'');
 const chars=nameSegments?Array.from(nameSegments.segment(input),x=>x.segment):Array.from(input);
 return chars.slice(0,16).map(ch=>Array.from(ch).length>16?'':ch).join('');
}
function nameField(){
 return `<div class="group-field"><label for="duoInput">コンビ名<small>シェアに表示・16文字まで</small></label>
 <div><input id="duoInput" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="自由入力（16文字まで）" aria-label="コンビ名、16文字まで" value="${esc(run.name)}">
 <button class="quiet" id="rollName">${glyph('dice')}おまかせ</button></div></div>`;
}
function wireName(){
 const field=$('duoInput');if(!field)return;
 const update=()=>{
  const clean=cleanName(field.value);
  if(clean!==field.value)field.value=clean;
  run.name=clean;
 };
 field.oninput=e=>{if(!e.isComposing)update()};
 field.oncompositionend=update;
 field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();field.blur()}};
 field.onfocus=()=>{if(run.autoName)field.select()};
 field.onclick=()=>{if(run.autoName){field.select();run.autoName=false}};
 $('rollName').onclick=()=>{
  field.value=drawName(field.value);update();run.autoName=true;
  chime('tap');field.classList.remove('name-pop');void field.offsetWidth;field.classList.add('name-pop');
 };
 field.addEventListener('input',()=>{run.autoName=false});
}
function confirmName(){
 run.name=cleanName($('duoInput')?.value??run.name).trim()||drawName();
}
const levels=[0,100,230,380,560];
const rateFor=rank=>({A:100,B:110,C:120})[rank];
const newArtist=()=>({level:1,xp:0,learned:[]});
const talentInfo={
 craft:['職人芸','ボタンと手札を合わせて小ボケの3連発目だけ、客席の慣れによる減点を半分取り戻す。'],
 cut:['食い気味','前と違う手で割り込み、話がつながると笑い＋3。'],
 tease:['内輪の呼吸','相方をいじると、本人もノリツッコミに参加。笑い＋4。'],
 risk:['大風呂敷','期待が50以上のとき、大ボケがつながると笑い＋3。'],
 odd:['奇想天外','話に合う奇行、または相方が拾った奇行で笑い＋3。'],
 bFlow1:['フリ上手','「受けて続ける」で上がる期待がさらに＋3。'],
 bFlow2:['ネタをつなぐ','前に出た設定を活かすと笑い＋3。'],
 bTalent1:['ここ一番','自分の芸風に合う得意技で笑い＋2。'],
 pTalent1:['ツッコミのキレ','話にぴったりのボケへのツッコミで、笑い＋2。'],
 pickupPlus:['全肯定','「帰ろうとする」も拾えるようになる。各舞台で拾う余力が1回分増える。'],
 fastPick:['助け舟','拾う余力が戻るまでの受け答えが1回減り、拾ったときの得点上限が＋2。'],
 waitPlus:['泳がせの間','泳がせたフリをもう1ターン残せる。回収時はさらに＋4。'],
 pFlow1:['記憶力','前に二人で作った設定を使うと、相方が覚えていて笑い＋2。'],
 pFlow2:['名コンビ','伏線を回収すると、相方のひと押しで笑い＋4。'],
 volley:['追いツッコミ','話の流れに合う大ボケに、相方がもうひと言。笑い＋3。'],
 cover:['助け合い','話に合わない奇行を各舞台で1回だけ拾い、次の話につなぐ。'],
 answer:['即答力','小ボケ以外の行動から小ボケに切り替えると、ツッコミで笑い＋2。']
};
// Order of learning reflects what this duo actually did on stage.
function performanceProfile(turns){
 const rows=turns.map(e=>e.result),num=f=>rows.filter(f).length;
 const small=num(r=>['basicBoke','small'].includes(r.chosen.id));
 const large=num(r=>['big','exaggerate','rush'].includes(r.chosen.id));
 const tease=num(r=>r.chosen.id==='tease'),cuts=num(r=>r.interrupted);
 const chaos=num(r=>r.chosen.cat==='奇行'),linked=num(r=>!!r.context?.recalled);
 const echoes=num(r=>hasStep(r,/伏線回収|直前のひと言を反復/));
 const direct=num(r=>r.fit>=.82&&!r.bad);
 const links=num(r=>hasStep(r,/的確なツッコミ|新しい意味|泳がせたフリの解放|拾った設定|伏線回収/));
 let b=[],p=[];
 function offer(list,id,priority,reason){list.push({id,priority,reason})}
 const times=(label,n)=>label+' '+n+'回';
 offer(b,'craft',small>=2?Math.min(8,small)+1:0,small?times('小ボケ',small):'演じ切った経験');
 if(cuts)offer(b,'cut',Math.min(8,cuts)*1.3,times('割り込み',cuts));
 if(tease)offer(b,'tease',4+tease*2,times('相方いじり',tease));
 if(large)offer(b,'risk',1+large*1.7,times('大きなボケ',large));
 if(chaos)offer(b,'odd',2+chaos*2,times('奇行に挑戦',chaos));
 offer(b,'bFlow1',s.accepts*1.8,s.accepts?times('受け答え',s.accepts):'掛け合いの経験');
 offer(b,'bFlow2',linked*.7+echoes,linked?times('前の話を活用',linked):'ネタを最後まで披露');
 offer(b,'bTalent1',1,bokeProfile().name+'の経験');
 if(run.duo.partner==='pickup'){
  offer(p,'pickupPlus',s.pickCount?10:3,s.pickCount?times('奇行を救った',s.pickCount):'拾い上手の経験');
  offer(p,'fastPick',s.pickCount+1,'拾い上手の経験');
 }else if(run.duo.partner==='wait'){
  offer(p,'waitPlus',s.heldCount?10:3,s.heldCount?times('ボケを泳がせた',s.heldCount):'泳がせ型の経験');
 }else offer(p,'pTalent1',Math.min(5,direct*.6),direct?times('話に合う返し',direct):'正統派の経験');
 if(run.duo.partner!=='pickup')offer(p,'cover',Math.min(8,chaos*2.5),chaos?times('奇行に対応',chaos):'コンビの経験');
 offer(p,'volley',large*1.9,large?times('大ボケに対応',large):'掛け合いの経験');
 offer(p,'pFlow2',echoes*2.3,echoes?times('伏線回収・天丼',echoes):'ネタを最後まで披露');
 offer(p,'pFlow1',linked*.86,linked?times('前の話を活用',linked):'コンビの経験');
 offer(p,'answer',small*.58,small?times('小ボケに対応',small):'掛け合いの経験');
 for(const list of [b,p])list.sort((x,y)=>y.priority-x.priority);
 return {boke:{options:b,bonus:Math.min(12,2*direct)},partner:{options:p,bonus:Math.min(12,2*links)}};
}
function trainCast(turns){
 const profile=performanceProfile(turns);
 const result={};
 for(const side of castSides){
  const member=run.artists[side],before=member.level,old=member.xp;
  const speed=rateFor(run.duo[side+'Rank']);
  const {options,bonus}=profile[side],earned=Math.round(s.score*speed/100)+bonus;
  const learned=[];
  member.xp+=earned;
  while(member.level<levels.length&&member.xp>=levels[member.level]){
   const lesson=options.find(x=>!skill(x.id));
   member.level++;
   run.skills.add(lesson.id);
   const acquired={id:lesson.id,reason:lesson.reason,level:member.level,stage:run.stage};
   learned.push(acquired);member.learned.push(acquired);
  }
  result[side]={before,after:member.level,old,xp:member.xp,earned,bonus,speed,learned};
 }
 return result;
}
function xpMeter(level,xp,old=xp){
 const min=0,max=levels[level];
 const percent=n=>max?clamp(100*(n-min)/(max-min),0,100):100;
 return `<div class="xp-meter" aria-hidden="true" style="--to:${percent(xp)}%;--from:${percent(old)}%"><i></i></div>`
}
function growthPanel(){
 const latest=run.lastTraining||run.results.at(-1),over=latest&&s?.ended&&(latest.rows||!latest.pass);
 return `<div class="artist-grid">${castSides.map(side=>{
  const d=run.duo,a=run.artists[side],rank=d[side+'Rank'],report=latest?.growth?.[side],goal=levels[a.level];
  return `<section class="artist ${side}">
  <div class="artist-face"><img src="${sprite(d[side])}" alt=""><div><small>${castRole(side)}</small><h3>${d[side+'Name']}</h3></div>${badge(rank)}</div>
  <div class="grow-top"><b>Lv.${a.level}</b><span>${a.xp} ${goal?'/ '+goal:'・ MAX'} EXP</span></div>
  ${xpMeter(a.level,a.xp)}
  <small class="xp-rate">もらえる経験値 ${rateFor(rank)}％ ・ ${goal?(over?'今回の最終記録':'次まで '+(goal-a.xp)):'最高レベル'}</small>
  ${report?`<div class="xp-math">${venues[latest.stage].name}　＋${report.earned} EXP<small>笑い ${latest.score} × ${report.speed}％ ＋ 活躍 ${report.bonus}</small></div>`:''}
  <p class="natural"><b>持ち味</b>　${rankDetail(side,{rank,type:d[side]})}</p>
  ${a.learned.length?[...a.learned].reverse().map(t=>`<div class="learned"><div><b>${talentInfo[t.id][0]}</b><small>Lv.${t.level}</small></div><p>${talentInfo[t.id][1]}</p><small>${venues[t.stage].name} ・ ${t.reason}</small></div>`).join(''):`<div class="to-learn"><b>Lv.2 で最初のスキル</b><p>${side==='boke'?'小ボケを重ねて「職人芸」、割り込みを続けて「食い気味」など。':'相方の芸風や、前の話を拾った回数などで覚える技が変わります。'}</p></div>`}
  </section>`
 }).join('')}</div>
 <p class="growth-note">終演後に二人がそれぞれ笑いポイントを経験値に変換。自分は話に合う返し、相方はツッコミや回収などの連携で、最大12 EXPを上乗せします。Lv.が上がるたびに芸風に合うスキルを1つ習得。同じコンビで再挑戦すれば、成長を引き継げます。</p>`;
}
function viewGrowth(fromResult=false){
 modal('<div class="prep-top"><h2>スキル成長</h2><button class="quiet" id="backGrowth">'+(fromResult?'結果に戻る':'舞台に戻る')+'</button></div>'+growthPanel()+backButton(),'skills');
 const close=fromResult?showResult:goBack;
 if(fromResult)$('back').textContent='結果に戻る';
 $('backGrowth').onclick=$('back').onclick=close;
}


// These replies also appear in the replay. Do not mutate state when estimating a choice.
const exitLines=[
 PE('帰り道つき物件','もう帰るんか！ 帰り道まで内見に入っとんの？','帰り道も案内してくれるんですか？','駅までご案内します。','そこまでが内見なんですね。','ええ。家に着くまでが内見です。','遠足みたいに言うな！','お宅の査定も済ませました。','俺の家まで売る気や！'),
 PE('出口のメニュー','帰るの早いわ！ 出口にもメニューあるんか？','出口で何が頼めるんですか？','お持ち帰りの料理です。','それなら便利やね。','帰る方限定で、お冷やのおかわりです。','もう席立ったわ！','出口では次の店の予約ができます。','よその店に送るな！'),
 PE('退社の実演','いきなり帰るんか！ 退社の実演ですか？','退社するときの決まりもありますか？','上司にひと言、挨拶をお願いします。','挨拶は大切ですね。','まずタイムカードにお礼を言います。','そっちに挨拶するんか！','次の会社の面接を受けてから帰ります。','毎日転職するんかい！')
];
const playAlong={
 station:'せやねん。始発で会うて終電で別れる……通勤や！',
 walls:'ほな来月の総会は……まだ契約もしてへんわ！',
 owner:'領収書は全部こちらに……誰が調べに来たんや！',
 menu:'星三つです！ ……まだ何も食べてへん！',
 drink:'こちら、今年の水道水です。……水やないか！',
 robot:'シフト週三で……俺、客やぞ！',
 boss:'ほな君、明日から来てくれ。……採ってほしいの俺や！',
 chair:'ほな、まず自己紹介を……立場逆や！',
 resume:'ここ、もうちょっとハネて……何の試験や！',
 final:'最後ぐらい決めさして！ ……もう終わりかい！'
};
const extraLines={
 station:'もう駅で住むわ！', walls:'お隣さんも聞いてるぞ！',owner:'契約書いったん返して！',
 menu:'メニュー閉じるぞ！',drink:'もう水でええ！',robot:'人間の店員さん呼んで！',
 boss:'社長、それでええんか！',chair:'立ったまま受けるわ！',resume:'履歴書返して！',final:'最後に何言うてんねん！'
};
const boldMove=id=>['big','exaggerate','rush'].includes(id);
function learnedRetort(c,o){
 if(o.fit<.6||s.seen.has(o.line)||o.kind==='setup'||o.kind==='rest')return o;
 if(s.beat.iv)return o;
 const root=s.beat.root;
 if(skill('tease')&&c.id==='tease'&&playAlong[root])return {...o,reply:playAlong[root],retort:'tease'};
 if(skill('volley')&&boldMove(c.id)&&!s.beat.pickup&&extraLines[root]){
  const end=extraLines[root];
  if(!s.history.some(x=>x.reply.endsWith(end)))return {...o,reply:o.reply+' '+end,retort:'volley'};
 }
 return o;
}
function skillScores(c,o,steps,fit,expect){
 const awards=[],small=['basicBoke','small'].includes(c.id);
 const add=(id,amount)=>{if(skill(id)&&amount>0)awards.push([id,amount])};
 if(fit<.6)return awards;
 if(small){
  const lost=steps.reduce((n,x)=>n+(/慣れ/.test(x.label)?Math.max(0,-x.delta):0),0);
  if(consecutiveUses(c.id)===2)add('craft',Math.round(lost*.5));
  if(fit>=.82&&previous()&&!['basicBoke','small'].includes(previous().id))add('answer',2);
 }
 if(s.phase==='talk'&&previous()?.id!==c.id&&o.partnerEvent!=='pickup')add('cut',3);
 if(o.retort)add(o.retort,o.retort==='volley'?3:4);
 if(boldMove(c.id)&&expect>=50)add('risk',3);
 if(D(c.id).cat==='奇行')add('odd',3);
 return awards;
}
