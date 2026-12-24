'use strict';
// 審査員（showtime.js の後に読み込む）
// ・挑戦の始めに、8人の中から5人の審査員をランダムに選ぶ（初めての挑戦だけは分かりやすい顔ぶれに固定）
//   予選は1人、準決勝は2人、決勝は5人全員が審査する
// ・ウケたボケの点数は、お客さんのウケと審査員の評価が半分ずつ。審査員はそれぞれ好みがあり、好みに合うボケほど高く評価する
// ・顔ぶれと好みは、ステージ紹介の幕間（showtime.js）で、そのステージの審査員だけを見せる。結果画面では審査員ごとの評価（足した点）を出す
//   好みは「わかりやすいお笑い好き」のような人物像（type）と、ひとことの説明（desc）で伝える
(function(){
 const K='#241737',SK='#f4c08a',SK2='#e3a66d';
 const r=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
 const face=extra=>'<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">'+r(2,3,12,12,K)+r(3,4,10,10,SK)+r(3,12,10,2,SK2)+r(5,8,1,2,K)+r(10,8,1,2,K)+r(6,11,4,1,'#b04a3a')+extra+'</svg>';
 const has=(res,re)=>res.steps.some(x=>x.delta>0&&re.test(x.label));
 const isBig=res=>has(res,/緊張からの解放|自然な会話からの大きなズレ/);
 // like(res,card)：そのボケが好みに合うか。rate：合ったときの点数の倍率
 const POOL=[
  {id:'goro',name:'轟 ゴロウ',role:'熱量重視のベテラン',type:'わかりやすいお笑い好き',desc:'ドカンと来る大ボケに弱い。でかい笑いが正義',likes:'大ボケ',rate:1.35,like:res=>isBig(res),
   icon:face(r(3,4,10,2,'#d8343a')+r(2,4,1,2,K)+r(13,4,1,2,K)+r(12,4,2,1,'#d8343a')+r(4,7,2,1,K)+r(10,7,2,1,K))},
  {id:'michiru',name:'筋書 ミチル',role:'構成作家',type:'筋の通った笑い好き',desc:'話の流れに沿って、きれいにハマるボケを評価する',likes:'話に沿ったボケ',rate:1.15,like:(res,c)=>res.fit>=.82&&!isBig(res)&&!res.bad,
   icon:face(r(2,1,12,4,'#3a2a4a')+r(2,5,2,6,'#3a2a4a')+r(12,5,2,6,'#3a2a4a')+r(4,7,3,3,K)+r(9,7,3,3,K)+r(5,8,1,1,'#bfe6ff')+r(10,8,1,1,'#bfe6ff')+r(7,8,2,1,K))},
  {id:'kai',name:'伏見 カイ',role:'伏線好きの評論家',type:'伏線マニア',desc:'前に出た話がもう一度出てくると大喜び',likes:'伏線回収',rate:1.6,like:res=>has(res,/伏線回収|持ちネタ|前の設定|実際に共有した設定/),
   icon:face(r(2,1,12,4,'#7a4fc0')+r(2,5,2,10,'#7a4fc0')+r(12,5,2,10,'#7a4fc0')+r(9,7,3,3,'#ffd54a')+r(10,8,1,1,K))},
  {id:'shu',name:'斜 シュウ',role:'シュール評論家',type:'シュール好きのへそ曲がり',desc:'変な空気がたまって、一気に弾ける瞬間がたまらない',likes:'ズレの解放・奇行',rate:1.6,like:(res,c)=>has(res,/緊張からの解放/)||D(c.id).cat==='奇行'&&res.fit>=.65,
   icon:face(r(1,1,11,3,'#3fa66b')+r(11,0,2,2,'#3fa66b')+r(1,3,12,1,K)+r(5,10,6,1,'#5a3a2a')+r(4,7,2,1,K))},
  {id:'mamoru',name:'仲良 マモル',role:'コンビ愛の師匠',type:'コンビ愛の人',desc:'ふたりの掛け合いや、相方のフォローが光ると笑う',likes:'相方との連携',rate:1.35,like:res=>has(res,/相方|ツッコミ|泳がせ/),
   icon:face(r(3,2,10,2,'#eeeaf6')+r(2,3,2,5,'#eeeaf6')+r(12,3,2,5,'#eeeaf6')+r(4,7,2,1,'#eeeaf6')+r(10,7,2,1,'#eeeaf6')+r(5,10,1,1,'#b04a3a')+r(10,10,1,1,'#b04a3a'))},
  {id:'shizuka',name:'間宮 シズカ',role:'間の名人',type:'間（ま）にうるさい職人',desc:'静かなフリからの一撃にしびれる',likes:'フリからの大ボケ',rate:1.45,like:res=>has(res,/自然な会話からの大きなズレ/),
   icon:face(r(2,1,12,4,'#1f2a44')+r(2,5,2,10,'#1f2a44')+r(12,5,2,10,'#1f2a44')+r(4,8,3,1,K)+r(9,8,3,1,K)+r(5,8,1,2,SK)+r(10,8,1,2,SK))},
  {id:'hayate',name:'早瀬 ハヤテ',role:'テンポ重視の司会者',type:'テンポ命',desc:'笑いが続けて起きると止まらなくなる',likes:'笑いの連鎖',rate:1.35,like:res=>/笑いの連鎖/.test(res.tag||''),
   icon:face(r(3,1,2,3,'#ffcf3a')+r(6,0,2,4,'#ffcf3a')+r(9,1,2,3,'#ffcf3a')+r(12,2,2,2,'#ffcf3a')+r(3,4,10,1,'#ffcf3a')+r(1,7,2,4,K)+r(13,7,2,4,K))},
  {id:'hikari',name:'白石 ヒカリ',role:'若手代表',type:'新しもの好き',desc:'まだ見たことのない設定に食いつく',likes:'新しい設定',rate:1.2,like:res=>has(res,/新しい設定/),
   icon:face(r(2,1,12,4,'#ff8fb6')+r(2,5,3,6,'#ff8fb6')+r(11,5,3,6,'#ff8fb6')+r(11,2,2,2,'#ffe14d')+r(12,1,1,1,'#ffe14d'))}
 ];
 const PER=[1,2,5]; // 予選・準決勝・決勝の審査員の人数
 const byId=id=>POOL.find(j=>j.id===id);
 function lineup(){
  if(!run)return [];
  if(!run.judgeIds){
   let first=false;try{first=localStorage.getItem('manzai.judgesSeen')!=='1';localStorage.setItem('manzai.judgesSeen','1')}catch(e){}
   const ids=first?['goro','mamoru','michiru','kai','shu']:shuffle(POOL.map(j=>j.id)).slice(0,5);
   run.judgeIds=ids;
  }
  return run.judgeIds.map(byId);
 }
 const active=()=>lineup().slice(0,PER[run?.stage??0]||1);
 window.judgesNow=active;
 // ---- 点数：お客さんのウケと審査員の評価を半々 ----
 // ウケたボケ（スベり以外で点が出たもの）の点数を、お客さん分と審査員分の半分ずつに分ける。
 // お客さん分＝もとの点数の半分。審査員分＝もとの点数の半分を審査員の人数で割り、その審査員の評価の倍率を掛ける。
 // 倍率＝1＋1.2×（好みに合えば1、合わなければ0 − その審査員の好みに合う割合の平均）。0.2〜2倍。
 // 好みに合う割合（BASE）は自動プレイで測った値。どの審査員でも平均すると倍率1になるので、審査員の引き運で通りやすさが偏らず、
 // 通過ラインやライバルの点数もそのまま使える。好みに合うボケを選ぶほど得をする
 const BASE={goro:.09,michiru:.72,kai:.3,shu:.11,mamoru:.53,shizuka:.03,hayate:.12,hikari:.42};
 const AMP=1.2;
 const mult=(j,like)=>Math.max(.2,Math.min(2,1+AMP*((like?1:0)-(BASE[j.id]??.3))));
 const base=outcome;
 outcome=function(c,o,preview){
  const res=base(c,o,preview);
  if(!res||res.bad||!(res.gain>0)||!s||!run)return res;
  const g0=res.gain,js=active(),n=js.length,aud=Math.round(g0*0.5);
  const likes=js.map(j=>!!j.like(res,c)); // 好みの判定は、内訳を半分にする前に行う
  // お客さん分：もとの内訳を半分にする（合計が aud になるように、端数は一番大きい行で調整）
  const steps=res.steps||[];let sum=0,big=null;
  for(const x of steps){x.delta=Math.round(x.delta*0.5);sum+=x.delta;if(x.delta>0&&(!big||x.delta>big.delta))big=x}
  if(big)big.delta+=aud-sum;else steps.push({label:'お客さんのウケ',delta:aud});
  let judge=0;const hits=[];
  js.forEach((j,i)=>{
   const b=Math.round(g0*0.5/n*mult(j,likes[i]));
   judge+=b;hits.push([j.id,b,likes[i]]);
   if(b>0)steps.push({label:'審査員：'+j.name+(likes[i]?'の好み（'+j.likes+'）':'の評価'),delta:b});
  });
  res.steps=steps;res.gain=aud+judge;res.judges=hits;
  const liked=hits.filter(h=>h[2]);
  res.tag=String(res.tag||'').replace(/＋\d+ 笑い$/,'')+(liked.length?' ✦ '+liked.map(h=>byId(h[0]).name.split(' ')[1]).join('・')+'の好み':'')+' ＋'+res.gain+' 笑い';
  if(!preview){
   s.judgeHits=s.judgeHits||{};s.audPt=(s.audPt||0)+aud;
   for(const [id,b,like] of hits){const t=s.judgeHits[id]||(s.judgeHits[id]={n:0,pt:0,turns:0,fair:0});t.turns++;t.pt+=b;t.fair+=g0*0.5/n;if(like){
    t.n++;
    if(!t.favorite||b>t.favorite.points)t.favorite={turn:s.turn,label:name(c),points:b};
   }}
  }
  return res;
 };
 // ---- 見せ方 ----
 const card=j=>'<li class="jd-card"><span class="jd-face">'+j.icon+'</span><div><b>'+esc(j.name)+'<em>'+esc(j.type)+'</em></b><small>'+esc(j.desc)+'</small></div></li>';
 // 幕間シーケンス（showtime.js）が出たら、今のステージの審査員を並べる
 new MutationObserver(()=>{
  const seq=document.querySelector('.st-seq:not(.jd-done)');if(!seq||!run)return;
  seq.classList.add('jd-done');
  const js=active();
  const box=seq.querySelector('.st-judges');if(!box)return;
  box.innerHTML='<div class="jd-seq"><p>今日の審査員'+(js.length>1?'（'+js.length+'人）':'')+'</p><small class="jd-rule">得点の半分は審査員の評価。好みに合うボケほど高く評価します</small><ol>'+js.map(j=>card(j)).join('')+'</ol></div>';
 }).observe(document.body,{childList:true});

 // ゲーム本体の「審査員のひとこと」（次に試すことの助言と「◯ターン目を見る」）を、審査員の採点にまとめる。
 // 助言の中身に合う好みの審査員が、自分の行でその助言を言う（その人の決まり文句の代わり）。
 const TIP=[
  [/回収|伏線|前の話|前のフリ|もう一回使|もう一度使|天丼|設定を一つ置/,['kai','michiru','hikari']],
  [/同じ手|先を読まれ|連発|間を変え/,['shu','hayate','shizuka']],
  [/フリが浅|フリから|ズレが笑い|大きくズラ/,['shizuka','shu','goro']],
  [/置いてきちゃ|答えてみて|フリに乗って/,['michiru','mamoru']],
  [/相方|受け答え/,['mamoru','michiru']],
  [/笑いを取りにいけ|もうひと押し|締め/,['goro','hayate']]
 ];
 function mergeTip(panelEl,ids,ranks){
  const tip=document.querySelector('section.judge');if(!tip||!panelEl)return;
  const note=(tip.querySelector('p')||{}).textContent||'',label=(tip.querySelector('.judge-title small')||{}).textContent||'次はここを試そう';
  const btn=tip.querySelector('#judgeMoment');
  let idx=-1;
  for(const [re,list] of TIP){if(!re.test(note))continue;for(const id of list){const i=ids.indexOf(id);if(i>=0){idx=i;break}}if(idx>=0)break}
  if(idx<0)for(const k of 'CBA'){idx=ranks.indexOf(k);if(idx>=0)break}
  if(idx<0)idx=0;
  const row=panelEl.querySelectorAll('.jg-row')[idx];
  if(row&&note){
   row.classList.add('jg-tip');
   const say=row.querySelector('.jg-say');
   say.insertAdjacentHTML('beforebegin','<small class="jg-tip-label">'+esc(label)+'</small>');
   say.textContent=note; // 助言は「」で囲まない（中に「」が入るため）
   if(btn){btn.className='jg-tip-btn';row.querySelector('.jg-text').append(btn)}
  }
  tip.remove();
 }
 // 結果画面：審査員ごとの評価（「審査員のひとこと」があった場所に出し、ひとことと項目別の評価を1つにまとめる）
 // 審査員の行には、その審査員が足した点（＋N点）とランクを出す。全員の＋を足すと、内訳の「審査員の評価」になる。
 // 満点は、好みに関係なく普通に評価したとき（倍率1）の点の2倍（＝倍率の上限2倍で評価されたときの点）。どの審査員も同じ基準なので、ランクが審査員の好みの出やすさに左右されない。
 // ランクは満点に対する割合で決める：65%以上でA、45%以上でB、それ未満でC
 const full=t=>Math.max(1,Math.round((t&&t.fair||0)*2));
 function rank(t){if(!t||!t.fair)return 'C';const q=t.pt/full(t);return q>=.65?'A':q>=.45?'B':'C'}
 // ひとことは、ランクと、好みでウケたかどうかの組み合わせで選ぶ
 const SAY2={A:{hit:'好みど真ん中、文句なし！',none:'強いね。次は私の好きなボケも見せて'},B:{hit:'好みは突いてた。あと一押し',none:'悪くない。私の好みも狙ってみて'},C:{hit:'好きなボケはあった。もっと続けて',none:'私の好みには、まだ届いてないな'}};
 const comments={
  goro:['あの一発、後ろの席まで届いたよ。','次は一度、フリの直後に大ボケを見せてくれ。'],
  michiru:['あのフリに、その返し。話がすっと入ってきた。','一度「軽くボケる」で、話の筋を残してみて。'],
  kai:['前の話がここで効くのか、って膝を打ったよ。','客席が覚えてる話、もう一度使ってみて。'],
  shu:['今の何？ って思った瞬間、もう笑ってた。','ズレがたまったところで、一発でかいのが欲しい。'],
  mamoru:['あそこで相方がいてくれてよかったなあ。','一度、相方に見せ場を譲ってみたら？'],
  shizuka:['直前の静かな間、あれがあるから笑えた。','一度普通に受けて、次のフリで大きく外してみて。'],
  hayate:['笑いが残ってるうちに、もう一個来たね。','ひと笑い取ったあと、もうひとつ重ねてほしいな。'],
  hikari:['そこから新しい景色が見えたよ。','序盤で一つ、二人だけの設定を作ってみて。']
 };
 const result=showResult;
 showResult=function(...a){
  result.apply(this,a);
  const anchor=document.querySelector('section.judge')||document.querySelector('.grades');if(!anchor||!run)return;
  const v=resultOfStage();if(!v)return;
  const hits=s?.judgeHits||{},js=active();
  const ranks=js.map(j=>rank(hits[j.id]));
  const rows=js.map((j,i)=>{const h=hits[j.id]||{n:0,pt:0},k=ranks[i],say=comments[j.id]?.[h.n?0:1]||SAY2[k][h.n?'hit':'none'];
   const scene=h.favorite?(h.favorite.turn+1)+'ターン目「'+esc(h.favorite.label)+'」':'';
   return '<li class="jg-row"><span class="jg-face" aria-hidden="true">'+j.icon+'</span>'
    +'<div class="jg-name"><b>'+esc(j.name)+'</b><small>'+esc(j.type)+'</small></div>'
    +'<div class="jg-mark"><span class="jg-score"><b>＋'+h.pt+'</b>点<small>満点'+full(h)+'</small></span>'+badge(k)+'</div>'
    +'<div class="jg-text"><p class="jg-say">「'+esc(say)+'」</p>'
    +'<small class="jg-item">'+(scene?'<span>'+scene+'</span>':'')+'<span>'+esc(j.likes)+' × '+h.n+'回</span></small></div></li>'}).join('');
  // 得点の内訳：お客さんのウケ＋審査員の評価＝合計
  const judge=js.reduce((sum,j)=>sum+((hits[j.id]||{pt:0}).pt),0);
  const head='<div class="jg-break"><h3>得点の内訳</h3><dl>'
   +'<div><dt>お客さんのウケ</dt><dd>'+(v.score-judge)+'点</dd></div>'
   +'<div><dt>審査員の評価</dt><dd>＋'+judge+'点</dd></div>'
   +'<div class="sum"><dt>合計</dt><dd>'+v.score+'点</dd></div></dl></div>';
  anchor.insertAdjacentHTML('beforebegin','<section class="judges">'+head+'<div class="jg-head"><h3>審査員の講評</h3><small>満点の65%でA、45%でB</small></div><ol class="jg-list">'+rows+'</ol></section>');
  mergeTip(document.querySelector('section.judges'),js.map(j=>j.id),ranks);
  // 項目別の評価は、審査員の評価と中身が重なるので出さない。下の「最大◯連鎖・特殊カード◯枚・受け答え◯回」の行だけ採点の下に残す
  const old=document.querySelector('.grades'),sum=old&&old.querySelector('.summary');
  if(sum){sum.classList.add('jg-summary');document.querySelector('section.judges').append(sum)}
  if(old)old.remove();
 };
})();
