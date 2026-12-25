'use strict';
// 結果画面「ウケの波」。1ターンごとに、何を狙って・どれくらいウケて・何が効いたかを出す。
// 点と理由は、舞台中に記録した得点の内訳（replayEvents）だけを使う。
const laughAims={basicBoke:'小さくズラす',small:'小さくズラす',big:'大きく裏切る',exaggerate:'話を大げさにする',rush:'一気に畳みかける',ride:'相方の話に乗る',tease:'相方をいじる',praise:'相方をほめる',anger:'急に怒る',rageFlip:'急に怒る',poker:'真顔で言い切る',reverse:'立場を入れ替える',imitate:'相方をまねる',persona:'別人になりきる',confess:'秘密を打ち明ける',bossy:'偉そうに答える',lecture:'熱く語る',retract:'言ったことを取り消す',reopen:'スベりを笑いに変える'};
// 狙いの呼び名。[ウケた時, いまひとつの時]。1舞台の中では同じ呼び名を続けない
const laughNames={
 小さくズラす:[['すっとぼけ','しれっとボケ','ちょいズラし','さらっと変化球','真顔でひとボケ','すました顔でボケ','小ボケ、直撃','ひとさじのズレ','普通のフリして変','ボケの隠し味','油断したところに','半歩だけ変','小技が光る'],['そっとボケた','ボケ、控えめ','ズレ、数ミリ','小ボケ、素通り','ボケ、うす味','気づかれたかな']],
 大きく裏切る:[['まさかの大ボケ','予想の斜め上','フルスイング','ちゃぶ台返し','常識、どっか行った','特大の一発','ボケの大ジャンプ','話が宇宙へ'],['大振り、空を切る','飛びすぎ注意','大技、着地ミス','客席、置いてけぼり']],
 前の話をふくらます:[['話に尾ひれ','まだその話','話がどんどん育つ','さっきの話おかわり','悪ノリ増量','話、ふくらし粉入り','設定、住みつく','まさかの続編','話が雪だるま','引っぱって正解','そこ掘るんかい','ネタの二毛作','話、ひとり歩き','前の話が大活躍'],['話、少しだけ育つ','おかわり、小盛り','続編、静かに公開','引っぱり、ほどほど','話、まだ若葉']],
 前の話を回収する:[['忘れた頃にドン','ここで帰ってきた','伏線、大収穫','全部つながった','あの話が大化け','時間差で直撃','きれいに一周','覚えててよかった'],['伏線、そっと回収','思い出し笑い、少々']],
 同じひと言を重ねる:[['天丼、一丁！','もう一回言うた','しつこさの勝利','くり返しの魔力'],['天丼、並盛り','二杯目、薄め']],
 立場をひっくり返す:[['形勢逆転','あべこべ攻撃','まさかの下剋上'],['逆転、しきれず']],
 ためたズレを回収する:[['ズレ、大放出','ためて、ためて、ドン'],['ズレ、小出し']],
 話を大げさにする:[['盛りに盛った','話、特盛り','風呂敷ひろげすぎ','話のサイズ感、崩壊','大風呂敷、全開'],['盛り、足りず','話、並盛り']],
 一気に畳みかける:[['怒とうのボケ連打','息つぐヒマなし','ボケの大渋滞','ボケの特急列車'],['早口で通過','連打、軽め']],
 相方の話に乗る:[['乗っかり上手','悪ノリ発車','全力で便乗','ノリの良さ満点','話に相乗り','止める気ゼロ'],['そっと便乗','相乗り、近場まで','乗り遅れ気味']],
 相方をいじる:[['相方が餌食に','いじり倒し','流れ弾、相方へ','相方、逃げ場なし','愛あるいじり'],['いじり、軽め','いじり、甘がみ']],
 相方をほめる:[['ほめ殺し','まさかのべた褒め','よいしょの達人','ほめ言葉の大安売り'],['お世辞どまり','ほめ、空振り']],
 急に怒る:[['まさかの逆ギレ','急に沸騰','怒りどころ迷子','怒りの急発進'],['怒り、不発','怒り、とろ火']],
 真顔で言い切る:[['顔は大まじめ','堂々とウソ','一ミリも笑わず','まばたきせず'],['真顔のまま通過']],
 立場を入れ替える:[['勝手に選手交代','役、入れ替え'],['交代、伝わらず']],
 相方をまねる:[['ものまね炸裂','相方が二人いる'],['似てない、かも']],
 別人になりきる:[['誰やねん劇場','急に別の人'],['変身、中途半端']],
 秘密を打ち明ける:[['まさかの告白','爆弾発言'],['小さな告白']],
 偉そうに答える:[['なぜか上から','急に大物'],['大物、小さめ']],
 熱く語る:[['急に熱弁','誰も頼んでない熱弁'],['熱弁、空回り']],
 言ったことを取り消す:[['秒で手のひら返し','なかったことに'],['取り消し、間に合わず']],
 スベりを笑いに変える:[['スベってからが本番','転んでただで起きず'],['傷口、開く']],
 動きで笑わせる:[['体が先に動いた','急にどうした','奇行、炸裂','説明できない動き','言葉、いらず'],['客席ぽかん','動き、謎のまま','今の、何だった？']],
 その場でボケる:[['とっさのひとボケ','出たとこ勝負','ひらめき一発'],['ひとボケ、小声','ひらめき、弱火']],
 次のためのフリ:[['嵐の前の静けさ','ワナ、設置完了','まずは真人間','ボケ、充電中','助走、開始','爆笑の下ごしらえ','油断させる作戦','何も起きない怖さ']],
 気を引くフリ:[['聞き耳、立てさせた','思わせぶり','じらしの間','意味ありげ','客席、前のめり']]};
function laughName(aim,good,seed,used){
 const set=laughNames[aim];if(!set)return aim;
 const names=good?set[0]:set[1]||set[0],free=names.filter(x=>!used.has(x)),pool=free.length?free:names,name=pool[seed%pool.length];
 used.add(name);return name;
}
const laughFamily={link:['つなげる笑い','前の話を使う'],twist:['ズラす笑い','その場でボケる'],setup:['フリ','次に備える']};
const laughGrade=n=>n>=45?'ドッカン！':n>=30?'よくウケた':n>=17?'ウケた':n>=8?'クスッ':'いまひとつ';
const laughMarks={深掘り:'展開',広がり:'展開',発展:'展開',仕込み:'仕込み',見せ場:''};
// そのキャラだから入った点。得点の内訳に残った、型の得意技だけを数える
const laughTalent={orthodox:['自然な小ボケ',/^正統派：自然なズレ|得意技の実力/,'小ボケの札で出る'],absurd:['大胆な発想',/^不条理型：新しい意外性|得意技の実力/,'大ボケの札で出る'],schemer:['仕込みと回収',/^策略型：(仕込み|過去の設定)|得意技の実力/,'前の話で出る'],instant:['鋭いツッコミ',/的確なツッコミ/,'合うボケで出る'],pickup:['拾って広げる',/相方が新しい意味|相方が拾った設定/,'奇行の札で出る'],wait:['寝かせて回収',/^泳がせたフリの解放/,'寝かせた話が鍵']};
const laughWho=()=>[['boke',run.duo.boke,run.duo.bokeName],['partner',run.duo.partner,run.duo.partnerName]];
function laughTurns(items){
 const results=(s.replayEvents||[]).filter(x=>x.type==='result'&&x.result).map(x=>[x.turn,x.result]),by=new Map(results);
 const list=s.history.map((h,turn)=>{
  const r=by.get(turn),steps=r?.steps||[],has=re=>steps.some(x=>re.test(x.label)),sum=re=>steps.filter(x=>re.test(x.label)).reduce((n,x)=>n+x.delta,0);
  const setup=h.id==='basicPass'||has(/^仕込みの基礎点/),bad=!!r?.bad||h.fit<.6;
  const callback=has(/^伏線回収/),echo=has(/直前のひと言を反復/),flip=!!h.cue?.flip,used=has(/実際に共有した設定/)||!!h.recalled;
  const cat=D(h.id)?.cat,act=cat==='奇行'||sideHints[h.id]&&!laughAims[h.id];
  let kind=setup?'setup':callback||echo||flip||h.id==='zureCash'||used&&!act&&!bad?'link':'twist';
  const aim=setup?(h.id==='basicPass'||h.id==='serious'?'次のためのフリ':'気を引くフリ'):
   h.id==='zureCash'?'ためたズレを回収する':callback?'前の話を回収する':echo?'同じひと言を重ねる':flip?'立場をひっくり返す':
   kind==='link'?'前の話をふくらます':laughAims[h.id]||(act?'動きで笑わせる':'その場でボケる');
  const own=laughWho().map(([,type])=>steps.filter(x=>x.delta>0&&laughTalent[type][1].test(x.label)).reduce((n,x)=>n+x.delta,0));
  const talent=x=>x.delta>0&&laughWho().some(([,type])=>laughTalent[type][1].test(x.label));
  const skip=/基礎点|余韻|審査員|カード強化/;
  const rows=steps.filter(x=>x.delta&&!talent(x)&&!skip.test(x.label)&&!(x.label==='観客の期待'&&x.delta<4));
  const name=x=>x.label==='観客の期待'?'客席の期待が高まっていた':x.label==='文脈とのつながり補正'&&x.delta<0?'ここまでの話から離れた':readableStep(x);
  const merge=list=>{const m=new Map();for(const x of list){const k=name(x);m.set(k,(m.get(k)||0)+x.delta)}return [...m]};
  const good=merge(rows.filter(x=>x.delta>0)).sort((a,b)=>b[1]-a[1]).slice(0,2),poor=merge(rows.filter(x=>x.delta<0)).sort((a,b)=>a[1]-b[1]).slice(0,2);
  return {turn,h,own,kind,aim,bad,gain:h.gain,good,poor,fatigue:sum(/慣れ|繰り返し/),straight:sum(/^普通の受け答え/),step:items.find(x=>x.turn===turn)};
 });
 const used=new Set();for(const x of list)x.name=laughName(x.aim,x.kind==='setup'||!x.bad&&x.gain>=13,[...(x.h.line||'')].length+x.turn+Math.round(x.gain),used);
 const best=list.reduce((a,x)=>x.gain>a.gain?x:a,list[0]);if(best)best.top=true;
 // フリは、自分の点ではなく次のボケをどれだけ助けたかで見る
 for(const x of list)if(x.kind==='setup'){const next=list[x.turn+1];x.help=next&&next.kind!=='setup'?next.straight:0;x.helped=next}
 return list;
}
// 文章ではなく、客席の顔・手の絵・漫画のようなふきだしで見せる
const laughIcon=k=>window.audience?.sprites?.[k]||'';
const laughFace=x=>x.kind==='setup'?'still':x.gain>=45?'howl':x.gain>=30?'grin':x.gain>=17?'smile':x.gain>=8?'still':'cold';
const laughShort={'不条理型：小さなズレは控えめ':'小ボケは苦手','正統派：大胆な行動は苦手':'大ボケは苦手','策略型：単発の笑いは控えめ':'単発は苦手','自然な会話からの大きなズレ':'大きく裏切れた','客席の期待が高まっていた':'期待が満タン','話の流れにぴったり':'流れにぴったり','前の受け答えが効いた':'前フリが効いた','前に出た設定を使った':'前の話を使えた','伏線を回収した':'伏線を回収','ためたズレが笑いに変わった':'ズレが爆発','相方が寝かせたフリを回収':'寝かせたフリを回収','同じひと言で天丼が決まった':'天丼が決まった','相方のツッコミが決まった':'ツッコミが冴えた','話の流れから外れた':'話が飛んだ','ここまでの話から離れた':'話が飛んだ','話がつながらず、基礎点止まり':'話がつながらない','大ボケの前のフリが足りない':'フリ不足','小ボケが読まれた':'読まれた','客席がリズムに慣れた':'慣れられた','同じネタを繰り返した':'ネタの繰り返し','相方が次の回収まで温存':'次まで温存','相方が拾える上限を超えた':'相方が拾いきれない'};
const laughChip=(cls,t)=>`<span class="${cls}">${cls==='good'?'▲':cls==='poor'?'▼':'▶'} ${esc(laughShort[t]||t.replace(/^[^：]{2,5}型：/,''))}</span>`;
function laughCard(x){
 const h=x.h,setup=x.kind==='setup',face=who=>`<img src="${sprite(who)}" alt="">`,talk=(cls,who,t,own)=>t?`<p class="${cls}">${face(who)}<span>${own>0?`<em>★ ${laughTalent[who][0]}</em>`:''}${esc(castText(t))}</span></p>`:'';
 const mood=setup&&x.help>0?'grin':laughFace(x),grade=setup?(x.help>0?'効いた！':'フリ'):laughGrade(x.gain);
 const chips=setup?laughChip(x.help>0?'good':'hint',x.help>0?'次の笑いを後押し':'次のボケへ'):
  x.good.slice(0,1).map(([t])=>laughChip('good',t)).join('')+x.poor.slice(0,1).map(([t])=>laughChip('poor',t)).join('');
 return `<div class="lw-stamp"><b class="${x.kind}">${glyph(h.id)}${esc(x.name)}</b><strong class="${mood}">${laughIcon(mood)}${grade}</strong></div>
 <div class="lw-talk">${talk('ask',run.duo.partner,h.asked)}${talk('boke',run.duo.boke,h.line,x.own[0])}${talk('ask reply',run.duo.partner,h.reply,x.own[1])}</div>
 <div class="lw-foot"><div class="lw-chips">${chips}</div><button type="button" class="lw-play" data-turn="${x.turn}" aria-label="${x.turn+1}ターン目を再生">▶ 再生</button></div>`;
}
// ネタの構成。グラフのすぐ下で、設定からオチまでの中身を一度に見せる
function laughPlot(list){
 const rows=list.map(x=>[x,x.step&&(laughMarks[x.step.label]??x.step.label)]).filter(([,m])=>m);
 if(!rows.length)return '';
 return `<small class="lw-cap">ネタの構成</small><ol class="lw-plot">${rows.map(([x,m])=>`<li style="--n:${x.turn}"><button type="button" data-jump="${x.turn}" aria-label="${x.turn+1}ターン目 ${m} ${esc(x.step.text)}"><b>${m}</b><span>${esc(x.step.text)}</span>${laughIcon(laughFace(x))}</button></li>`).join('')}</ol>`;
}
// どちらの笑いで点を取ったか。色の説明も兼ねる
function laughShare(list){
 const sum=k=>list.filter(x=>x.kind===k).reduce((n,x)=>n+x.gain,0),link=sum('link'),twist=sum('twist'),all=link+twist,setups=list.filter(x=>x.kind==='setup').length;
 if(!all)return '';
 const pct=Math.round(link/all*100),part=(k,n)=>n?`<span class="${k}" style="flex:${n}">${laughFamily[k][0].replace('笑い','')}</span>`:'';
 return `<small class="lw-cap">笑いの内訳</small><div class="lw-share">${part('link',pct)}${part('twist',100-pct)}${setups?`<span class="setup">フリ</span>`:''}</div>`;
}
// ふたりの持ち味が、何回笑いになったか。押すと一番効いた場面へ
function laughDuo(list){
 return `<div class="lw-duo">${laughWho().map(([side,type,name],i)=>{
  const hits=list.filter(x=>x.own[i]>0),best=hits.reduce((a,x)=>!a||x.gain>a.gain?x:a,null);
  return `<button type="button" class="${side}"${best?` data-jump="${best.turn}"`:' disabled'}><img src="${sprite(type)}" alt=""><span><small>${esc(name)}の持ち味</small><b>${laughTalent[type][0]}</b><i>${hits.length?'★'.repeat(Math.min(5,hits.length))+` ${hits.length}回`:laughTalent[type][2]}</i></span></button>`}).join('')}</div>`;
}
function laughNext(list){
 const avg=k=>{const xs=list.filter(x=>x.kind===k);return xs.length?xs.reduce((n,x)=>n+x.gain,0)/xs.length:0},n=k=>list.filter(x=>x.kind===k).length;
 const tired=-list.reduce((n,x)=>n+x.fatigue,0),misses=list.filter(x=>x.bad&&x.kind!=='setup').length;
 return tired>=5?'違う種類の札をはさもう':misses>=2?'話に合う札を選ぼう':n('link')<3&&avg('link')>avg('twist')?'前の話にもっと戻ろう':!n('setup')?'大ボケの前にフリを1回':list.at(-1).gain<17?'最後に強い札を残そう':'';
}
// 設定→展開→オチを、棒の下の帯でつなぐ
function laughBand(list){
 const parts=[];
 for(const x of list){const m=x.step&&(laughMarks[x.step.label]??x.step.label);if(m&&m!==parts.at(-1)?.m||!parts.length)parts.push({m:m||'つかみ',n:1});else parts.at(-1).n++}
 return `<div class="lw-band">${parts.map(x=>`<span style="grid-column:span ${x.n}">${x.m}</span>`).join('')}</div>`;
}
function laughSection(items,peak){
 const list=laughTurns(items),max=Math.max(...list.map(x=>x.gain));
 if(max<=0)return '';
 const next=laughNext(list);
 return `<div class="lw">${laughPlot(list)}<small class="lw-cap">ウケの波</small><div class="lw-bars">${list.map(x=>`<button type="button" data-laugh="${x.turn}" style="--n:${x.turn}" class="${x.kind}${x.turn===peak?' peak':''}" aria-pressed="${x.turn===peak}" aria-label="${x.turn+1}ターン目 ${esc(x.name)} ${x.gain}点">${x.turn===peak?`<em>${x.gain}</em>`:''}${laughIcon(laughFace(x))}<i style="height:${Math.max(5,Math.round(x.gain/max*84))}px"></i>${glyph(x.h.id)}</button>`).join('')}</div>
 ${laughBand(list)}
 <div class="lw-card" aria-live="polite">${laughCard(list[peak])}</div>
 ${laughShare(list)}${laughDuo(list)}
 ${next?`<p class="lw-next"><b>次は</b>${next}</p>`:''}</div>`;
}
function wireLaugh(){
 const box=document.querySelector('#jobRecap .lw');if(!box)return;
 const list=laughTurns(stageReview()?.items||[]),card=box.querySelector('.lw-card');
 const play=()=>{card.querySelector('.lw-play').onclick=e=>openReplay(Number(e.currentTarget.dataset.turn))};
 play();
 box.querySelectorAll('[data-jump]').forEach(el=>el.onclick=()=>box.querySelector(`[data-laugh="${el.dataset.jump}"]`).click());
 laughPlay(box);
 box.querySelectorAll('[data-laugh]').forEach(el=>el.onclick=()=>{
  box.classList.remove('intro','go');
  box.querySelectorAll('[data-laugh]').forEach(x=>x.setAttribute('aria-pressed',x===el));
  card.innerHTML=laughCard(list[Number(el.dataset.laugh)]);play();chime('tap');
 });
}
// 初めて見えた時だけ、1ターン目から順に棒を伸ばす。途中で押せば、すぐ全部出る
const laughSeen=new WeakSet();
function laughPlay(box){
 if(laughSeen.has(s)||typeof IntersectionObserver==='undefined'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const show=s,timers=[],done=()=>{timers.forEach(clearTimeout);box.classList.remove('intro','go')};
 box.classList.add('intro');
 box.addEventListener('pointerdown',done,{once:true});
 const eye=new IntersectionObserver(seen=>{
  if(!seen.some(x=>x.isIntersecting))return;
  eye.disconnect();laughSeen.add(show);
  if(!box.classList.contains('intro'))return;
  box.classList.add('go');
  timers.push(setTimeout(()=>box.isConnected&&chime('hit'),2250),setTimeout(done,3700));
 },{threshold:.6});
 eye.observe(box.querySelector('.lw-bars'));
}
