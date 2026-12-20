'use strict';
// Keep the stage assignment stable when revisiting the lobby or retrying.
let invitedTopic=null;
function topicFromLink(href){
 const id=new URL(href).searchParams.get('n');
 return /^[0-9]$/.test(id)?packs[Number(id)]:null;
}
function welcomeInvite(){
 const genre=document.querySelector('#welcome .genre');
 genre.classList.toggle('invited',!!invitedTopic);
 genre.textContent=invitedTopic?(invitedTopic.finalOnly?'決勝で':'予選で')+'「'+invitedTopic.title+'」に挑戦':'即興漫才カードゲーム';
}
function tourOrder(){
 const list=shuffle(packs.slice(0,-1)).slice(0,3);
 if(Math.random()<1/3)list[2]=packs.at(-1);
 if(invitedTopic){
  const dest=invitedTopic.finalOnly?2:0,old=list.indexOf(invitedTopic);
  if(old>=0)list[old]=list[dest];
  list[dest]=invitedTopic;
  invitedTopic=null;
 }
 return list;
}
function topicSelector(){
 const played=run.order.slice(0,run.stage);
 const choices=packs.map((p,i)=>played.includes(p)||p.finalOnly&&!isFinal()?'':`<option value="${i}" ${p===run.order[run.stage]?'selected':''}>${p.finalOnly?'【決勝限定】':''}${esc(p.title)}</option>`);
 return `<label class="pick-topic"><strong id="playTitle">${esc(run.order[run.stage].title)}</strong><select id="pickTopic" aria-label="今回のネタを変更">${choices.join('')}</select></label>`;
}
function wireTopic(){
 $('pickTopic').onchange=e=>{
  const p=packs[+e.target.value],i=run.order.indexOf(p);
  if(!p||p.finalOnly&&!isFinal()||i>=0&&i<run.stage)return;
  if(i>run.stage)run.order[i]=run.order[run.stage];
  run.order[run.stage]=p;$('playTitle').textContent=p.title;chime('card');
 };
}
function openingFor(pack){
 const pi=packs.indexOf(pack),entry=pick(repertoire[pi].opens);
 if(!entry)return openingLines[pi];
 const lines=entry.split('|').map((line,i)=>[i%2?'L':'R',line]);
 if(pi<4)lines.push(...openingLines[pi].slice(-2));
 return lines;
}
function installStories(){
 for(const [pi,a] of repertoire.entries()){
  if(pi>=4){
   packs.push({title:a.title,start:'start',nodes:{start:{}},finalOnly:pi===9});
   const chapters=a.chapters.map(([root,name,fact,tease,retort,move,line,response],i)=>{
    callbacksByRoot[root]=[name,'ride'];specialBits[root]=[fact];
    innTeasing[root]=tease;teaseReplies[root]=retort.split('/')[0];
    playAlong[root]=retort.split('/')[1];extraLines[root]=a.extra[i];
    return {root,name,fact,tease,retort,move,line,response};
   });
   routines.push(chapters);
   const rescues={};
   for(const row of a.rescues){
    const [key,...args]=row.split('|');
    if(key==='leave')exitLines[pi]=PE(...args);else rescues[key]=PE(...args);
   }
   pickups[pi]=rescues;
  }
  a.light??=routines[pi][0].name+'の小ボケ';
 }
}
// A beat has one straight answer and two departures. Only chosen lines enter shared memory.
function partnerLine(text){
 const variants=text.split('/');
 return variants[{instant:0,pickup:1,wait:2}[run.duo.partner]]||variants[0];
}
// The next question may have been skipped by a partner's improvised scene.
function returnToStory(pi,t,line){
 const setting=[
  ['駅からの道ですけど、','この部屋ですけど、','契約の話ですけど、'],
  ['定食のことですけど、','飲み物の話ですけど、','あの配膳ロボですけど、'],
  ['会社のことですけど、','面接の続きですけど、','履歴書の件ですけど、'],
  ['お部屋のことですけど、','お風呂ですけど、','明日の朝ですけど、'],
  ['無人島の話に戻るで。','島での暮らしやけど、','島から帰って、'],
  ['式の話やけど、','祝辞やけど、','新婦の前やで。'],
  ['挨拶の話やけど、','「どうも」の練習や。','今の舞台やで。'],
  ['昨日のスーパー、','売り場に戻って、','昨日の買い物やけど、'],
  ['ほな、競技に戻ろか。','試合再開や。','決勝の続きや。'],
  ['解散の話やけど、','今までの話やけど、','明日からの話や。']
 ][pi][Math.min(2,Math.floor(t/3))];
 if(pi===6&&/十秒前|十年前|喫茶店|戻す|戻った|挨拶|「ど」|もう一人/.test(line))return line;
 if(t===8&&pi===7&&sawCue('tanaka'))return '田中さんのことやけど、'+line;
 if(t===8&&pi===7&&sharedHas(repertoire[7].light)&&!sharedHas(routines[7][0].fact)&&!sharedHas(routines[7][2].fact))return '半額シールの人やけど、'+line;
 if(/レシート|喫茶店|予選|準決勝|ズボン|靴|船長|配膳ロボ|証拠|朝は|退去|部屋の鍵|昇進|騒音|合否|家の前|マイクに向き|ごちそうさま|画面|映像|背中|カード一周/.test(line))return line;
 if(t===2&&pi===8&&!sawCue('shoes')&&!sharedHas(routines[8][0].fact))return '靴をそろえる速さで勝負やな。'+line;
 return setting+line;
}
function sawCue(cue){
 return s.history.some(h=>h.cue===cue&&(!h.fact||!s.retracted.has(h.fact)));
}
function scriptedBeat(pi,t){
 const a=repertoire[pi],chs=routines[pi],last=t===9,n=last?2:Math.floor(t/3),ch=chs[n];
 let row,key,anchor=null;
 const facts=[chs[0].fact,chs[1].fact,chs[2].fact,a.light];
 if(last){
  const branches=pi===9?farewellEndings(a):a.ends;
  key=facts.findIndex((f,i)=>branches[i]&&sharedHas(f));
  row=branches[key]||branches[4];anchor=facts[key];
  if(pi===1&&key===3&&!sawCue('tasting'))row=alternateScenes.check;
  if(pi===2&&key===3&&sawCue('callBack'))
   row=sawCue('seatBallot')?alternateScenes.ballot:alternateScenes.phone;
  if(pi===4&&key===3&&sawCue('pushDoor')&&!sawCue('keyGiven'))row=alternateScenes.lockCheck;
  if(pi===5&&key===3&&sawCue('leftHand')&&sawCue('weddingQuiet'))row=alternateScenes.wedding;
  if(pi===7&&key===-1&&(sawCue('receiptNote')||sawCue('scriptNote')))row=alternateScenes.note;
  if(pi===8&&key===3){
   if(sawCue('slippers'))row=alternateScenes.slippers;
   else if(sawCue('askedForCredit')&&sawCue('cleanShoes'))row=alternateScenes.modest;
  }
  if(pi===9&&key===3&&sawCue('wakeCall')&&!sawCue('micHabit')&&sawCue('smile'))row=alternateScenes.wakeUp;
  if(pi===4&&sawCue('keyGiven')){
   row=sawCue('beach')?alternateScenes.beach:alternateScenes.captain;
   if(sawCue('locked'))row=row.replace('家の鍵、船長さんから返してもろた？','ちゃんと閉まってたやん。ほな鍵出して。').replace('……まだです。','……船長さんに渡したままです。');
   if(sawCue('pushDoor'))
    row='（ドアを押す）ほんまや、鍵かかってる。鍵、貸して。|……あ、船長さんに渡した。|取りに戻ろか。|（海に向かって）すみませーん！ そっちの船、最終ですかー！|心配してたんと逆の締め出され方！/次、何時ですかー！ ……家の前で遭難した！/無人島から帰って来て玄関で野宿か！|（ドアの向こうから）右に二回ですねー！|船長、もう中におるやん！';
  }
  if(pi===6&&key===2&&sawCue('sentBack'))row=alternateScenes.returned;
  if(pi===7&&key===3&&sawCue('noticed'))
   row='で、今日は何貼ってもらったん？|半額です。|よかったな。|「お取り置き」。僕の胸に。|脈あるやん！/お幸せに。……俺いま何の話聞いた？/値引きの話が急に定価で売れたな！|レシートの裏に電話番号が。……お客様相談室。|距離とられた！';
 }else if(t===3||t===6){
  // Don't let a premise which was only previewed leak into a later chapter.
  for(const k of [0,3,1]){
   const branch=a.bridges[k]?.[n-1];
   if(branch&&sharedHas(facts[k])){row=branch;key='bridge'+k;anchor=facts[k];break}
  }
 }
 if(!row&&smallRuns[pi]?.[t]&&sharedHas(a.light)&&!sharedHas(chs[0].fact)&&!sharedHas(ch.fact)){
  row=smallRuns[pi][t];key='smallRun';anchor=a.light;
 }
 if(!row&&pi<4)return null;
 if(!row){
  row=a.beats[t];key='scene';
  if(pi===9)row=memoryLine(t,row);
  if(t%3&&sharedHas(ch.fact)){
   anchor=ch.fact;
   if(a.follow?.[t])row=a.follow[t];
   else if(pi===9&&t<3)row='ちょっと台本置いて。'+row;
   else anchor=null;
  }
 }
 // A detour can replace the preceding turn. Check the setup actually performed.
 if(key==='smallRun'){
  if(pi===0&&t===7&&!sawCue('atStation'))row=row.replace('（駅から戻った営業に）','');
  if(pi===1&&t===8&&!sawCue('robotDislikes'))row=row.replace('配膳ロボの嫌いな料理を完食したので、ロボが払うそうです。','あの配膳ロボ、これ苦手なんです。代わりに食べてくれたお礼にロボが払います。');
  if(pi===2&&t===4&&!sawCue('seatVote'))row=alternateScenes.vote;
  if(pi===3&&t===7&&!sawCue('redPen'))row=alternateScenes.pillow;
  if(pi===4&&t===2&&s.thread?.turn===1)row=row.replace('（鍵を返す）','家の鍵やけど、');
  if(pi===5&&t===8&&!sawCue('leftHand'))row=alternateScenes.hand;
  if(pi===7&&t===7&&!sawCue('tanaka'))row=row.replace('財布の透明なとこに、名前が見える向きで。','「担当 田中」って、あの人の名前が見える向きで財布に。');
  if(pi===9&&t===8&&!sawCue('micHabit'))row=alternateScenes.habit;
 }
 if(pi===7&&(t===7||t===8)){
  const proof=Object.keys(evidenceScenes).find(sawCue);
  if(proof){
   row=evidenceScenes[proof][t-7];key=proof;anchor=chs[0].fact;
  }else if(key==='scene'&&!anchor){
   if(t===7&&sawCue('newReceipt'))row=row.replace('時間、何時って書いてる？','今日買い直した方、何時って書いてる？');
   if(!sawCue('receipt')&&!sawCue('newReceipt'))row=row.replace('時間、何時って書いてる？','レシート出してみ。何時って書いてる？').replace('ちょっと貸して。','レシート、ちょっと貸して。');
  }
 }
 // The ten-year jump puts both performers in the café until the return cue.
 if(pi===6&&key==='scene'&&!anchor&&(t===4||t===5)&&sharedHas(facts[0])){
  row=a.follow[t];anchor=facts[0];
 }
 if(pi===8&&t===3&&key==='scene'&&!sawCue('shoes'))row=row.replace('人の靴をわざと崩したら反則？','先に靴そろえた方が勝ちやな。相手の靴崩したら反則？');
 if(pi===8&&t<3&&key==='scene'&&!anchor&&!sawCue('shoes')){
  row=row.replace('上級は、靴を直そうと動いたら負け。','一歩でも動いたら負け。').replace('上級は靴を直そうと動いたら負け。','動いたら負けです。');
 }
 if(pi===8&&t===6&&key==='scene'&&sawCue('still'))row=row.replace('決勝や。靴はどこにそろえるん？','決勝は靴そろえる方で勝負や。どこに置く？');
 const cues=answerCues[pi]?.[t+1]?.[key]||[];
 const [prompt,normal,reply,micro,lightReply,large,heavyReply]=row.split('|');
 const name=last?'オチ':ch.name,root=last?'final':ch.root;
 const main=!last&&(key==='scene'||key==='smallRun');
 const memory=text=>{
  const first=text.replace(/（.*?）/g,'').split(/[。！？]/).find(x=>x.length>2)||text;
  return first.length<=14?first:first.slice(0,13)+'…';
 };
 const label=last?null:main?ch.fact:memory(large);
 const detail=last?null:t===0?a.light:memory(micro);
 return {prompt,normal,reply,name,root,part:t%3,final:last,active:!!anchor,recalled:anchor||null,requires:anchor?[anchor]:[],
  scripted:true,questionKey:root+':'+t+':'+key,ordinary:last?null:memory(normal),fact:main?ch.fact:null,
  normalCue:cues[0],micro:{...J(micro,partnerLine(lightReply),detail),cue:cues[1]},large:{...J(large,partnerLine(heavyReply),label),cue:cues[2]}};
}
function scriptedJoke(id,b,large){
 const j=large?b.large:b.micro;
 const payoff=b.recalled&&(b.final||b.part===0||['encore','rewind'].includes(id));
 const kind=payoff?'link':large&&!b.recalled?'seed':id==='ride'?'build':'hit';
 return certify({...j,kind,pose:'',next:s.scene},b,{deviation:large?'large':'small',commit:j.fact,setupMissing:id==='ride'&&!b.recalled});
}
function stageImprovisation(id,b){
 if(!b.scripted||b.pickup)return null;
 if(b.final){
  if(['encore','rewind','repeat','zureCash'].includes(id))return scriptedJoke(id,b,id!=='repeat');
  if(id==='leave'&&packIdx()===9)return certify({line:'ほな、お先に。……帰り、いつものとこで待ってます。',reply:'解散しても一緒に帰るんかい！',pose:'leave',kind:'link'},b);
  return null;
 }
 const ch=routines[packIdx()][Math.floor(s.turn/3)];
 if(id==='tease'&&ch.tease&&s.seen.has(ch.tease))return {line:'あ、今またその顔してます。',reply:'お前がこっち見るからや！',kind:'hit',pose:'',fit:.72};
 if(id==='tease'&&ch.tease)return certify({line:ch.tease,reply:partnerLine(ch.retort),pose:'',kind:'hit',fact:'相方の癖'},b,{deviation:'act',requires:[],recalled:null});
 if(id===ch.move&&!s.seen.has(ch.line))return certify({line:ch.line,reply:partnerLine(ch.response),kind:'hit',pose:D(id).pose||'',fact:ch.name+'の実演'},b,{deviation:'physical',requires:[],recalled:null});
 if(['encore','rewind'].includes(id)&&b.recalled)return scriptedJoke(id,b,true);
 return null;
}
function touringBit(bit,dest){
 const quote=bit.kind===2?bit.reply:bit.line;
 const ret=['その声、隣の部屋から聞こえるぞ！','そのくだり、単品で頼んでへんぞ！','それ特技欄に書いたんか！','露天風呂でこだますな！','島に持ち込む一個、それか！','お祝いの席でその話掘り返すな！','そこまで巻き戻したんか！','昨日の話に別の本番混ぜるな！','それが反則の見本や！','……覚えてるわ。お前、あの時もこっち見てた。'][dest];
 const cue=['隣の部屋から聞こえません？','本日のおかわりです。','得意なもの、実演しますね。','お風呂で叫ぶなら、これです。','島で寂しくなったら、これ言います。','祝電が一通。','ちょっとだけ、戻りますね。','そしたら、後ろから聞いたことある声で。','選手宣誓、いきます。','解散する前に、これだけもう一回。'][dest];
 if(bit.kind===2)return [cue+'あの時のツッコミ、どうぞ。','「'+quote+'」……言わせるなや！'];
 if(bit.kind===1)return [quote,ret];
 return [cue+'「'+quote+'」',ret];
}
// Prior-stage quotes are copied after settlement. No stage previews or failed retries count.
function tourMemory(){
 const acts=run.memories.slice(0,2).flatMap((rows,stage)=>rows.map(x=>({...x,stage}))),n=key=>acts.filter(a=>pickupKey(a.id)===key).length;
 const best=acts.filter(x=>x.fit>=.65&&(x.gain??1)>0&&!['basicPass','serious','poker','freeze'].includes(x.id))
  .map(x=>({...x,quote:x.line.replace(/（.*?）/g,'').replace(/。$/,'').replaceAll('「','『').replaceAll('」','』').trim()}))
  .filter(x=>x.quote.length<=31&&/[ぁ-んァ-ヶ一-龯a-zA-Z0-9]{2}/.test(x.quote))
  .sort((a,b)=>(b.gain??0)-(a.gain??0)||b.stage-a.stage)[0];
 const rescued=acts.filter(a=>a.deviation==='rescued').length;
 const grievance=n('dance')>=2?'俺、漫才師になりたかったんよ。お前のバックダンサーちゃうねん。':
  rescued>=2?'お前が何言うても、俺がなんとかするやろって思ってるやろ。':
  n('song')>=2?'お前が歌いだすたびに、俺、立つ位置ちょっとずつ後ろになってんねん。':
  n('sleep')>=2?'本番で何回寝るねん。俺、お前の目覚ましちゃうぞ。':
  n('basicPass')>=5?'なんで俺だけ必死に話して、お前、楽しそうに聞いてんねん。':
  n('tease')>=2?'俺のこといじる時だけ、こっち見ずにお客さん見るやろ。':
  'お前、ウケたらすぐ次のこと考えてるやろ。俺まだ横で笑ってんのに。';
 const situations=['内見','ファミレス','面接','温泉旅館','無人島','結婚式','タイムマシン','スーパー','スポーツ'];
 const source=best?(best.stage?'準決勝':'予選')+'の'+situations[packs.indexOf(run.order[best.stage])]:null;
 return {grievance,source,quote:best?.quote};
}
function memoryLine(t,row){
 const {grievance,source,quote}=tourMemory();
 if(t===1)return [grievance,...row.split('|').slice(1)].join('|');
 if(t===2){
  if(quote)return [source+'で言うた「'+quote+'」あれ、好きやった。',...row.split('|').slice(1)].join('|');
  return row.replace('……覚えててくれたんだ。|そら覚えてるよ。','……そういうこと、初めて聞きました。|今言うとかな、と思って。');
 }
 if(t===5&&run.memories[0]?.length&&run.memories[1]?.length){
  const a=run.order[0].title,b=run.order[1].title;
  return '予選の「'+a+'」と準決勝の「'+b+'」。どっちが楽しかった？|両方ですよ。|俺もや。|その間です。二人で弁当食べた。|本番負けてるやん！/あの卵焼きな。舞台の話や！/俺らの全盛期、昼休みか。|両方、あなたの立ち位置からもう一回やりたいです。|俺の仕事取んな！/ほな俺がボケ……やめろ、ちょっと楽しそうや！/解散の話が人事異動になっとる。';
 }
 return row;
}
function farewellEndings(a){
 const {source,quote}=tourMemory();
 const line=quote?'「'+quote+'」……もう一回、笑ってくれます？':'明日もここで、僕の話、聞いてくれます？';
 const rows=a.ends.slice(),parts=rows[4].split('|');
 if(quote)parts[0]=source+'、楽しかったな。最後に、俺に言いたいことある？';
 parts[3]=line;rows[4]=parts.join('|');
 return rows;
}
