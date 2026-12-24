'use strict';
// ズレの新しい札（showtime.js の後、judges.js の前に読み込む。審査員の評価が、回収の点も含めた点数にかかるように）
// ズレは「大ボケの札が来やすくなる」「ズレのルートの大ボケが大きくなる」以外に使い道がなかったので、
// ズレを安全にためる札と、たまったズレを点数に変える札を足す。
//
// ・真顔で続ける（ため札）：最初のデッキに1枚。笑いは小さいが、スベらずにズレを上げる（＋11）。期待は少し下がる
// ・ぜんぶ伏線でした（回収札）：初めてズレが23に届いたターンに「誕生！」して手札に入る。
//   ズレ23以上で出すと、たまったズレをまるごと点数に変え（ズレ×1.0、30まで）、ズレを0に戻す。期待の条件は要らない。
//   ズレが23未満で出すと、唐突になって小さい点しか取れない
// ・開き直り（取り返し札）：初めてスベったターンに「誕生！」して手札に入る。
//   スベった直後に出すと、スベりを少し笑いに変える（4＋ズレ×0.2）。ズレを10下げて、期待を8戻す。
//   スベった直後以外で出すと、唐突になる
// ・セリフは札ごとに3種類。使った回数で順に変わる（同じセリフの繰り返しで減点されないように）
// ・誕生した札は、その挑戦の間は進出ボーナスの候補にも出る（ゲーム本体の仕組みのまま）
(function(){
 const IDS=['poker','zureCash','reopen'];
 // def(id, 名前, 絵文字, 分類, 種類, 基礎点, セリフ, 返し)
 def('poker','真顔で続ける','😐','展開','build',3,'','');
 def('zureCash','ぜんぶ伏線でした','🧩','展開','hit',20,'','');
 def('reopen','開き直り','😤','感情','hit',14,'','');
 for(const id of IDS)specials.add(id);
 Object.assign(cardNotesById,{
  poker:'スベらずにズレをためる。笑いは小さい。',
  zureCash:'ズレ23以上で、たまったズレを点数に変えて0に戻す。',
  reopen:'スベった直後に出すと、スベりを笑いに変える。'
 });
 // セリフは札ごとに3種類（使った回数で順に変わる）。相方の返しは、相方の型ごとに書き分ける
 // [自分のセリフ, 正統派, 拾い上手型, 泳がせ型]
 const LINES={
  poker:[['（表情ひとつ変えずに）……はい。続けてください。','急に真顔になるな、怖いわ！','ほな俺も真顔で……って、漫才が止まるやろ！','急に真顔て、お通夜の受付か！'],
   ['（無言でうなずき続ける）','せめて何か言うて！','うんうん、わかってくれてる……って、一言もしゃべってへんやん！','無言でうなずき続けるて、赤べこか！'],
   ['（まばたきもせずに）それで？','圧がすごいねん！','話を聞いてくれる……って、目がこわいねん！','まばたきなしの「それで？」、取り調べ室やん！']],
  zureCash:[['ここまでのズレ、ぜんぶ伏線でしたー！','回収のしかた雑すぎるやろ！','全部つながってた……って、どこもつながってへんわ！','ズレを全部伏線て、散らかった部屋を「アート」言うてるのと一緒や！'],
   ['実は全部、今日のために仕込んでたんです。','嘘つけ、今思いついたやろ！','計算どおりか、すごい……って、今思いついたやろ！','今日のための仕込みて、全部後付けの言い訳やん！'],
   ['はい、これで全部つながりました。','どこもつながってへんわ！','すっきりした……って、何がつながったん！','全部つながった言い張るて、絡まったイヤホンをネックレス扱いか！']],
  reopen:[['今のはスベったんじゃなくて、お客さんを試したんです。','開き直り方が堂々としすぎや！','深い作戦……って、ただスベっただけや！','お客さんを試すて、あんた何様の面接官やねん！'],
   ['いや、あれはわざとです。間を作ってたんです。','間というか事故やったで！','間は大事……って、あれは放送事故や！','あの間をわざと言い張るて、遅刻を「重役出勤」言うてるのと一緒や！'],
   ['スベった僕を見て笑う、ここまでがネタです。','お客さんに責任転嫁すな！','笑いは笑い……って、客に丸投げすな！','スベりまでネタて、転んだのを「受け身の練習」言うてるやん！']]
 };
 const MISS={zureCash:'まだズレがたまっていない',reopen:'開き直るほどスベっていない'};
 const lastBad=()=>!!(s&&s._zBad);
 // セリフと「話に合うか」を決める
 const perform=performCard;
 performCard=function(c){
  if(!IDS.includes(c.id)||s.beat.iv&&(c.id==='poker'||c.id==='zureCash'&&s.tension>=23))return perform.apply(this,arguments);
  const lines=LINES[c.id],row=lines[(showVary()+count(c.id))%lines.length],line=row[0];
  const reply=row[{instant:1,pickup:2,wait:3}[run&&run.duo&&run.duo.partner]||1];
  const ok=c.id==='poker'||(c.id==='zureCash'?s.tension>=23:lastBad());
  if(c.id==='zureCash'&&ok&&s.beat.scripted&&s.beat.recalled&&!s.beat.pickup){
   const payoff=scriptedJoke(c.id,s.beat,true);
   return {...payoff,kind:'hit',fit:.9};
  }
  return {line,reply,next:s.scene,fact:null,kind:c.id==='poker'?'build':'hit',fit:ok?(c.id==='poker'?.8:.9):.3,pose:'',reason:ok?'':MISS[c.id],
   context:{deviation:c.id==='poker'?null:'large',recalled:null,matched:ok,required:[],missing:[]}};
 };
 // 点数と、期待・ズレの動き
 const score=outcome;
 outcome=function(c,o,preview){
  const res=score.apply(this,arguments);
  if(res&&IDS.includes(c.id)&&!res.bad){
   const T=s.tension;
   if(c.id==='poker'){
    res.gain=3+(c.level||0);res.steps=[{label:'真顔の間',delta:res.gain}];res.dt=11;res.de=-3;
    res.tag='真顔でズレをためた  ＋'+res.gain+' 笑い';
   }else if(c.id==='zureCash'){
    const add=Math.round(Math.min(30,T));
    res.gain+=add;res.steps.push({label:'ズレ回収：緊張からの解放',delta:add});res.dt=-T;res.de=Math.max(res.de,4);
    res.tag='ズレを一気に回収！  ＋'+res.gain+' 笑い';
   }else if(c.id==='reopen'){
    const add=Math.round(4+T*.2);
    res.gain+=add;res.steps.push({label:'スベりを笑いに変えた',delta:add});res.dt=-10;res.de=8;
    res.tag='開き直りでスベりを回収！  ＋'+res.gain+' 笑い';
   }
  }
  return res;
 };
 // 誕生：初めてズレが23に届いたとき／初めてスベったとき
 // 最初のデッキに「真顔で続ける」を1枚
 const start=newRun;
 newRun=function(){
  const r=start.apply(this,arguments);
  if(run&&!run.deck.some(c=>c.id==='poker'))run.deck.push({id:'poker',level:0});
  return r;
 };
 // 札の絵（24×24のドット）
 const K='#241737',W='#fffbdb',Y='#ffe24e',B='#50d7ff',R='#ff5055',G='#42e3ad',S='#ffc88b';
 const px=(x,y,w,h,c)=>'<path fill="'+c+'" d="M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z"/>';
 const ICON={
  poker:px(4,3,16,18,K)+px(5,4,14,16,S)+px(7,9,3,2,K)+px(14,9,3,2,K)+px(8,15,8,2,K),
  zureCash:px(3,3,9,9,K)+px(4,4,7,7,Y)+px(12,12,9,9,K)+px(13,13,7,7,G)+px(10,10,4,4,K)+px(11,11,2,2,W)+px(16,4,4,2,W)+px(4,18,4,2,W),
  reopen:px(4,4,16,16,K)+px(5,5,14,14,S)+px(7,9,4,2,K)+px(13,9,4,2,K)+px(8,14,8,2,K)+px(18,3,3,5,B)+px(19,8,1,2,B)+px(6,7,4,1,R)+px(14,7,4,1,R)
 };
 const icon=glyph;
 glyph=function(id){return ICON[id]?'<svg class="pix" aria-hidden="true" viewBox="0 0 24 24" shape-rendering="crispEdges">'+ICON[id]+'</svg>':icon.apply(this,arguments)};
})();

// Resolve both triggers after the ordinary draw. Keep displaced cards in the deck.
function dealDiscoveries(res,slot,notes){
 s._zBad=!!res.bad;
 if(s.turn>=TOTAL_TURNS-1)return;
 const available=[slot,...s.hand.map((_,i)=>i).reverse().filter(i=>i!==slot)].filter(i=>i!=null&&!D(s.hand[i]?.id)?.bit&&!['reopen','zureCash'].includes(s.hand[i]?.id));
 const born=[];
 function deliver(id){
  if(s.discoveries.has(id))return;
  s.discoveries.add(id);run.discoveries.add(id);
  if(s.hand.some(c=>c?.id===id))return;
  const i=available.shift();
  if(i==null)return;
  const k=s.deck.findIndex(c=>c.id===id);
  const next=k<0?card(id):s.deck.splice(k,1)[0];
  if(s.hand[i])s.deck.unshift(s.hand[i]);
  s.hand[i]=next;born.push(name(next));notes.push('「'+name(next)+'」誕生！');
  if(born.length===1)s.lastDraw=i;
 }
 if(res.bad)deliver('reopen');
 if(s.tension>=23){
  if(!s.discoveries.has('zureCash')&&s.tension<24)s.protectThreshold=true;
  deliver('zureCash');
 }
 if(born.length)s.cardNotice='手札に追加　'+born.join(' ／ ');
}
