'use strict';
const hiddenFrom=TOTAL_TURNS-3;
// Scores never go down. Seal before a passing total can give the ending away.
const blindScore=()=>!!s&&(s.turn>=hiddenFrom||(!isFinal()&&s.score>=stageTargets[run.stage]*.80));
const isFinal=()=>run.stage===venues.length-1;
const duoName=()=>run?.name||actorName('L')+' × '+actorName('R');
const resultOfStage=()=>run.results[run.stage];
const hasStep=(r,re)=>r.steps.some(x=>re.test(x.label));

// The four invited duos perform before the player. Each has ten independent
// scoring beats with a different mean and variance. Never use the player's score.
const finalPace={first:345,second:290};
function inviteRivals(){
 const clubs=[
  ['ななめ横丁','トマト書房','昼寝特急','西口デパート'],
  ['となりの電波','おかわり定食','紙ひこうき部','赤白ボタン'],
  ['三時の号外','路地裏レコード','各駅ロケット','月曜ソーダ'],
  ['銀幕メガネ','深夜百貨店','純情ラジオ','まばたき座']
 ];
 return clubs.map((pool,i)=>{
  const avg=[155,175,finalPace.second,finalPace.first][i]/TOTAL_TURNS,spread=[12,11,12,12][i];
  const turns=Array.from({length:TOTAL_TURNS},()=>Math.round(avg+(Math.random()*2-1)*spread));
  return {name:pick(pool.filter(n=>n!==duoName())),score:turns.reduce((a,b)=>a+b,0),turns};
 });
}
function standings(rivals,score,team){
 const rows=[...rivals,{name:team,score,self:true}].sort((a,b)=>b.score-a.score);
 return rows.map(x=>({...x,place:1+rows.filter(y=>y.score>x.score).length,tie:rows.some(y=>y!==x&&y.score===x.score)}));
}
function stageVerdict(){
 if(!isFinal()){
  const target=stageTargets[run.stage];
  return {score:s.score,target,pass:s.score>=target};
 }
 const rows=standings(run.rivals,s.score,duoName()),me=rows.find(x=>x.self);
 return {score:s.score,rows,place:me.place,tie:me.tie,pass:me.place===1,target:Math.max(...run.rivals.map(x=>x.score))};
}
function rankText(v){
 return v.place===1?(v.tie?'同点優勝':'優勝'):('第'+v.place+'位'+(v.tie?'タイ':''));
}
function verdictText(v){
 return v.rows?rankText(v):v.pass?venues[run.stage+1].name+'進出！':'敗退　あと'+(v.target-v.score)+'点！';
}
function scoreMargin(v){
 const diff=v.score-v.target;
 if(v.rows)return diff>0?'2位に '+diff+'点差':diff===0?'首位と同点！':'首位まで '+(-diff)+'点';
 return diff===0?'通過ラインぴったり！':diff>0?'＋'+diff+'点で通過！':'通過まであと '+(-diff)+'点';
}
function stageReport(){
 const v=stageVerdict(),turns=s.replayEvents.filter(e=>e.type==='result');
 const best=turns.reduce((a,b)=>a.result.gain>=b.result.gain?a:b);
 const advice=judgeTurns(turns,best);
 const quote=castText(s.history[best.turn]?.reply||'');
 return {...v,stage:run.stage,quote,topic:s.pack.title,log:[...s.log],evaluation:stageEvaluation(v),best,advice,style:styleCopy(turns,best),bits:v.pass&&!v.rows?composeBits(turns):null,growth:trainCast(turns)};
}

// Compare only actions actually available before the player spends their card.
// This is a one-turn comparison. Previewing never advances combos or the deck.
function alternateFor(options,chosen){
 let best=null;
 for(const opt of options){
  if(opt.empty||opt.id==='basicPass'||opt.key===chosen.key||opt.id===chosen.id&&opt.level===chosen.level)continue;
  const c={id:opt.id,level:opt.level||0};
  const o=partnerResponse(c,performCard(c));
  if(o.threadFit==='aside'||o.threadFit==='shift'||o.fit<.65||o.kind==='setup'||o.kind==='rest')continue;
  const r=outcome(c,o,true);
  if(!r.bad&&!r.rhythm&&(!best||r.gain>best.gain))best={id:opt.id,label:opt.label,key:opt.key,gain:r.gain,steps:r.steps,recalled:o.context?.recalled,line:castText(o.line)};
 }
 return best;
}
function judgeTurns(turns,best){
 // Leave deliberate setup beats alone unless the routine never pays them off.
 const misses=turns.filter(({result:r,turn})=>r.alternative&&r.alternative.gain-r.gain>=4&&
  (!r.rhythm||rhythmGroup(r.chosen.id)!==rhythmGroup(r.alternative.id))&&
  (turn===TOTAL_TURNS-1||r.bad||hasStep(r,/フリ不足|繰り返し|慣れ|慣れた|観客の困惑/)||
   (r.chosen.id==='basicPass'&&s.accepts>=5&&turn>=5)));
 misses.sort((a,b)=>b.result.alternative.gain-b.result.gain-(a.result.alternative.gain-a.result.gain));
 if(misses.length){
  const {turn,result:r,topic}=misses[0],alt=r.alternative;
  let note=hasStep(r,/慣れ|繰り返し/)?'同じ手が続いて、客に先を読まれたね。':hasStep(r,/フリ不足/)?'大きく外すには、まだフリが浅いね。':r.bad?'「'+topic+'」の話で、客を置いてきちゃった。':r.chosen.id==='basicPass'?'ここはもう、笑いを取りにいけたよ。':'最後のひと言、もうひと押しできたね。';
  const sameLine=castText(s.history[turn].line)===alt.line;
  if(r.rhythm){
   const why=r.rhythm.pattern?'同じ流れが'+r.rhythm.pattern.cycle+'周目。':r.rhythm.name+'が'+r.rhythm.streak+'連続。';
   note=why+'客に先を読まれたね。ここで「'+alt.label+'」に変えたら、もうひと笑い取れたよ。';
  }
  else if(sameLine)note='セリフはそのままでいいよ。ここは「'+r.chosen.label+'」より「'+alt.label+'」の方が点が伸びるよ。';
  else if(hasStep(alt,/伏線回収|泳がせたフリ/))note+='「'+alt.label+'」で'+(alt.recalled?'「'+castText(alt.recalled)+'」を':'前のフリを')+'回収してみて。';
  else if(hasStep(alt,/緊張からの解放/))note+='ここで「'+alt.label+'」なら、たまったズレが笑いに変わるよ。';
  else if(hasStep(alt,/直前のひと言を反復/))note+='「'+alt.label+'」で直前のセリフを天丼にしてみて。';
  else if(hasStep(alt,/実際に共有した/))note+='「'+alt.label+'」でさっきの話をもう一回使おう。';
  else note+='「'+alt.label+'」に変えて、相方のフリに乗ってみて。';
  return {turn,note,alt,sameLine};
 }
 const weak=turns.find(e=>e.turn<TOTAL_TURNS-1&&(hasStep(e.result,/慣れ|繰り返し|フリ不足/)||e.result.bad));
 if(weak?.result.rhythm?.pattern)return {turn:weak.turn,note:'同じ流れが続いて先を読まれたね。いつもと違う手を一つ挟んでみて。'};
 if(weak)return {turn:weak.turn,note:weak.result.bad?'「'+weak.topic+'」の質問に一度答えてみて。そこからズラすと、客も一緒についてくるよ。':'ここは一度「受けて続ける」で間を変えよう。次のボケに期待が乗るよ。'};
 const r=best.result;
 const note=best.turn===TOTAL_TURNS-1&&hasStep(r,/伏線回収|泳がせたフリ/)?'最後に前の話を持ってきたのが効いたね。次は中盤でも一度拾って、オチでさらにひねってみて。':
  hasStep(r,/伏線回収|泳がせたフリ/)?'前の話が戻ってきた瞬間、客が沸いたね。次は序盤にも、最後に使いたい設定を一つ置いてみて。':
  hasStep(r,/緊張からの解放|自然な会話からの/)?'フリから一気に外すのがうまいね。次も期待が上がったところで、大きくズラしてみて。':
  s.accepts>3?'相方の話をよく聞けてる。次は受け答えの直後に「軽くボケる」で、期待を笑いに変えてみて。':
  best.turn===TOTAL_TURNS-1?'「'+r.chosen.label+'」で締めたのがよかったね。次は中盤でフリを置いて、最後に回収してみよう。':
  '「'+r.chosen.label+'」の間がいいね。次は、ここで出た話をオチでもう一度使ってみて。';
 return {turn:best.turn,note};
}

// Each family describes a specific choice pattern, independent of the score.
// A second line cites the evidence, so a nickname is more than a random title.
const headlines={
 silence:['沈黙まで二人前','しゃべり出したら、もうオチ','無言のほうが口達者','間を食べて育った二人','句読点で満員御礼'],
 sleep:['寝る子はウケる','夢の中でも営業中','起こすな、今が見せ場だ','立ち寝と立ち話の二刀流','布団いらずの二人組'],
 song:['話がこじれりゃサビに入る','漫才、ところどころ歌謡祭','ボケは歌う、相方は止める','台本に音符が多すぎる','オチより先にサビが来る'],
 dance:['口より先に足が出る','踊る阿呆に拾う阿呆','話の腰まで踊り出す','マイク一本、足は四本','振り付け多めの立ち話'],
 rescue:['拾う神と、散らかす神','どんな暴投も相方の胸へ','脱線してからが本線','相方のアドリブ保険つき','話の迷子、相方が保護'],
 wait:['寝かせたボケはよく笑う','忘れた頃が食べごろ','笑いの時限装置','ツッコミは遅れてやってくる','聞き流したと見せかけて'],
 echo:['二度言うところまでが一言','同じ話で二度おいしい','笑いのおかわり自由','さっきも聞いたが褒め言葉','忘れさせない二人組'],
 tease:['相方ひとりでネタが尽きない','隣の相方が今日のお題','身内びいきの逆をいく','相方の弱みで飯を食う','近すぎる二人の観察日記'],
 cut:['最後まで聞いたら負け','句点を待てない二人組','相方の語尾、行方不明','フリの途中で失礼します','話の腰を折る名人'],
 chaos:['台本は楽屋に置いてきた','次の一手は本人も知らない','筋書きよりも勢い重視','何が出るやら、口を開けば','常識は袖で待っている'],
 big:['話は大きいほどいい','風呂敷は広げてなんぼ','小さな話を大事件に','マイク一本、スケール無限','想像の二階から飛ぶ'],
 small:['小さなズレの大行列','日常を一ミリずつ狂わす','ちりも積もれば大爆笑？','平熱でおかしなことを言う','小ボケ千本ノック'],
 straight:['聞き上手にもほどがある','もはや普通に仲がいい','漫才の顔した立ち話','相づちだけは日本一','そのまま話がまとまった'],
 callback:['一言だって捨てられない','忘れ物はオチで回収','話はぐるっと一周する','全部つながる、最後に笑う','前の話にまだ用がある'],
 last:['最後の一言に全部乗せ','帰り際がいちばん強い','ラスト一発、記憶をさらう','のれんを下ろす直前が旬','オチから始まる伝説'],
 chain:['笑い終わる暇もない','一発当てたら止まらない','笑いが笑いを連れてくる','畳みかけて、もう一枚','拍手の隙間に次のボケ'],
 varied:['一席で七変化','引き出しは全部開ける派','昨日の芸風、もう飽きた','笑いの幕の内弁当','次の一手が読めない二人'],
 mix:['マイク一本、寄り道ふたり','いつもの会話にひとさじの嘘','息を合わせて、ちょっと外す','ふたり寄れば、ひと騒動','顔を見合わせ、また一言']
};
function styleCopy(turns,best){
 const rs=turns.map(t=>t.result);
 const countIds=(...ids)=>rs.filter(r=>ids.includes(r.chosen.id)).length;
 const styles=new Set(rs.map(r=>r.chosen.id)).size;
 const cuts=rs.filter(r=>r.interrupted).length,links=rs.filter(r=>hasStep(r,/伏線回収/)).length;
 const echo=rs.filter(r=>hasStep(r,/直前のひと言を反復/)).length;
 const chaos=rs.filter(r=>r.chosen.cat==='奇行').length;
 const candidates=[];
 function add(key,n,min,detail,weight=1){if(n>=min)candidates.push({key,detail,weight:weight+Math.min(3,n-min)*.3})}
 add('straight',s.accepts,5,'受けて続ける '+s.accepts+' 回',3.2);
 add('wait',s.releaseCount,1,'寝かせたフリの回収 '+s.releaseCount+' 回',3);
 add('rescue',s.pickCount,1,'相方が '+s.pickCount+' 回、脱線を拾った',2.6);
 add('cut',cuts,4,'相方の話に '+cuts+' 回割り込み',2.2);
 add('callback',links,2,'伏線回収 '+links+' 回',2.5);
 add('echo',echo,1,'天丼 '+echo+' 回',2.3);
 for(const [group,ids,caption] of [
  ['sleep',['sleep','sleepAgain','pillow'],'舞台で居眠り'],['dance',['dance','danceBow'],'ダンス'],
  ['song',['song','musical','neverStop','rageSong'],'歌ネタ'],['tease',['tease'],'相方いじり'],['silence',['silence','whisper','stare'],'無言・小声']
 ]){
  const n=countIds(...ids);
  add(group,n,ids.includes(best.result.chosen.id)&&best.result.gain>=12?1:2,caption+' '+n+' 回',2.9);
 }
 add('chaos',chaos,3,'奇行カード '+chaos+' 枚',2.6);
 const small=countIds('basicBoke','small'),big=countIds('big','rush','exaggerate');
 add('small',small,5,'小ボケ '+small+' 回',2.4);
 add('big',big,3,'大きなボケ '+big+' 回',2.5);
 add('varied',styles,7,'使った行動 '+styles+' 種類',2.2);
 add('chain',s.maxChain,4,'笑いが '+s.maxChain+' 連鎖',1.9);
 if(best.turn===TOTAL_TURNS-1)add('last',best.result.gain,20,'オチで '+best.result.gain+'点',1.45);
 add('mix',styles,1,styles+' 種類の掛け合い',0);
 const winner=candidates.sort((a,b)=>b.weight-a.weight)[0];
 const pool=headlines[winner.key];
 // Lock in the copy on the report, including when the replay is reopened.
 return {title:pick(pool),detail:winner.detail,key:winner.key};
}
