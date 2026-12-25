'use strict';
// 札ごとの台詞の追加分を読み込む。
// 行の書式：札>今のふたり（[ ] が札に出る狙い）|ボケ|ツッコミ
//   札の記号：s 小ボケ / p 急に褒める / a 逆ギレ / e 話を盛る / r 畳みかける / v 立場を逆転 / x 乗っかる / k 真顔 / t いじる
//   見出し：@方向/ターン（1〜6）、@方向+展開/ターン（7〜10）、@方向+展開/逆（立場が入れ替わった終わり方）
const fillIds={s:'small',p:'praise',a:'anger',e:'exaggerate',r:'rush',v:'reverse',x:'ride',k:'poker',t:'tease'};
const fillLane={small:0,praise:2,anger:2,exaggerate:1,rush:1,reverse:2,ride:0,poker:0,tease:2};
const swapMoves=new Map(),fillKept=[];
function fillMoves(text){
 let slot=null;
 for(const raw of text.split('\n').map(x=>x.trim()).filter(x=>x&&!x.startsWith('//'))){
  if(raw[0]==='@'){
   const [key,t]=raw.slice(1).split('/');
   slot=t==='逆'?{map:swapMoves,key}:{map:jobMoves,key:key+':'+(t-1),early:t<7,group:key};
   continue;
  }
  const id=fillIds[raw[0]],[scene,line,reply]=raw.slice(2).split('|'),p=scene.match(/^([^\[]*)\[([^\]]+)\]([^\[]*)$/);
  if(!id||!reply||!p)throw Error('追加の台詞 '+raw);
  const key=slot.key+':'+id,fact=p.slice(1).join('');
  if(slot.map.has(key)){fillKept.push(key);continue}
  sceneWords(p.slice(1).join('|'),fact);
  slot.map.set(key,{hint:p[2],fact,line,reply,lead:'',lane:slot.early?fillLane[id]:0,flip:false,...(slot.early?{group:slot.group}:{}),fill:true});
 }
}
// 人柄の札と予備の台詞。@方向 ごとに、記号>ひと言|ツッコミ（n だけは 声|ひと言|ツッコミ）
const voiceIds={i:'imitate',n:'persona',c:'confess',b:'bossy',l:'lecture',f:'rageFlip',...fillIds};
const voiceHints={imitate:'声をまねる',persona:'別の人が出る',confess:'実は、と話す',bossy:'上から答える',lecture:'熱く語る',rageFlip:'急に怒鳴る',small:'ひと言足す',praise:'相方をほめる',anger:'言い返す',exaggerate:'大きく言う',rush:'三つ並べる',reverse:'逆に頼む',ride:'話に乗る',poker:'真顔で続ける',tease:'相方を突く'};
// 立場が入れ替わった終わり方では、人柄の札も「入れ替わった役」のひと言にする
const voiceSwap={imitate:'tease',persona:'reverse',confess:'ride',bossy:'poker',lecture:'praise',rageFlip:'anger'};
const voiceMoves=new Map();
function fillVoices(text){
 let group=null;
 for(const raw of text.split('\n').map(x=>x.trim()).filter(x=>x&&!x.startsWith('//'))){
  if(raw[0]==='@'){group=raw.slice(1);continue}
  const id=voiceIds[raw[0]],a=raw.slice(2).split('|');
  if(!id||a.length!==(raw[0]==='n'?3:2))throw Error('人柄の台詞 '+raw);
  const key=group+':'+id;
  if(!voiceMoves.has(key))voiceMoves.set(key,[]);
  voiceMoves.get(key).push(raw[0]==='n'?{pre:a[0],post:a[1],reply:a[2]}:{pre:'',post:a[0],reply:a[1]});
 }
}
function voiceMove(c,b,lane){
 const iv=b.iv,id=c.id;
 if(id==='zureCash')return threadMove(b,lane);
 const swap=iv.pivot,group=swap?(['plan','linger'].includes(iv.key)?'逆別れ':'逆'):iv.free?freeGroup(lane):iv.key;
 const rows=voiceMoves.get(group+':'+(swap&&voiceSwap[id]||id));
 if(!rows)return;
 const x=rows[(showVary()+count(swap&&voiceSwap[id]||id)+(swap&&voiceSwap[id]?1:0))%rows.length],acted=b.normal.startsWith('（');
 const pre=x.pre||(swap?'':id==='imitate'?shortMimic(b):acted?'':({bossy:'（偉そうに）',lecture:'（指を一本立てて）',rageFlip:'（にこやかに）'})[id]||'');
 // 「〜です。」のあとは「……」で受ける。声色を変える札は、答えごとその声で言う
 const post=x.post.startsWith('……')?x.post:'……'+x.post;
 return {hint:voiceHints[id],fact:null,line:pre+b.normal.replace(/……$/,'')+post,reply:x.reply,lead:'',lane,flip:false,fill:true,...(iv.free?{group}:{})};
}
const freeGroup=lane=>(ivFreeTopics[packIdx()]?.groups||['family','rest','family'])[lane];
// 長い質問はまるごと繰り返さない
function shortMimic(b){const m=ivMimic(b);return [...m].length<=18&&m.includes('「')?m.replace(/……$/,''):'（相方の口調で）'}
// ぜんぶ伏線でした：この舞台で実際にウケた話を並べて、いまの答えにつなげる
const threadReplies={instant:['つながってへんわ！','どこを通ってそうなった！','今つなげたやろ、力ずくで！'],pickup:['そうか、あれがここに……って、来るか！','なるほど、最初から……ほんまか！？','すごい、全部線に……ぐちゃぐちゃや！'],wait:['……ちょっと信じかけたわ。','……言うてる本人が一番驚いてるやん。','……メモ取ってへんかったな、俺。']};
function threadMove(b,lane){
 const seen=new Set(),rows=s.history.filter(x=>x.fact&&x.cue?.iv&&x.fit>=.65&&x.gain>0&&!seen.has(x.fact)&&seen.add(x.fact));
 const best=new Set([...rows].sort((a,b2)=>b2.gain-a.gain).slice(0,2)),facts=rows.filter(x=>best.has(x)).map(x=>'「'+x.fact.replace(/「/g,'『').replace(/」/g,'』')+'」');
 let head=facts.length?facts.join('も')+(facts.length>1?'も、ぜんぶ伏線です。':'は、伏線です。'):'ここまで黙ってたの、ぜんぶ伏線です。';
 if(facts.length>1&&[...head].length+[...b.normal].length>50)head=facts[1]+'は、伏線です。';
 const set=threadReplies[run.duo.partner]||threadReplies.instant;
 return {hint:'話をつなげる',fact:null,line:head+'つまり……'+b.normal.replace(/^……/,''),reply:set[(showVary()+count('zureCash'))%3],lead:'',lane,flip:false,fill:true,...(b.iv.free?{group:freeGroup(lane)}:{})};
}
// 相方が奇行を拾って生まれた寄り道の質問でも、札ごとにひと言を持つ
const pickupPerform=performCard;
performCard=function(c){
 const b=s?.beat,id=c.id;
 if(!b?.pickup||b.iv||!voiceIdSet.has(id))return pickupPerform.apply(this,arguments);
 const rows=voiceMoves.get('拾い:'+id),x=rows[(showVary()+count(id))%rows.length],name='「'+b.recalled+'」';
 const say=t=>t.replaceAll('{F}',name),post=say(x.post);
 const line=(x.pre||(id==='imitate'?'（相方の口調で）':''))+b.normal+(post.startsWith('……')?post:'……'+post);
 return certify({line,reply:x.reply,pose:'',fact:null,kind:'hit',next:s.scene},b,{deviation:'act',commit:null,recalled:b.recalled});
};
