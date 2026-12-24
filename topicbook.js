'use strict';
// お題を面接・内見と同じ仕組みに乗せるための共通の土台。
// お題ごとのデータは topic-*.js に書き、最後に topicBook(...) へ渡す。
//
// 行の書式（1行＝1つのやりとり）
//   狙い|設定名|今のふたり|ボケ|ツッコミ|次のフリへのつなぎ
//   ・今のふたり：強調する語を [ ] で囲む
//   ・ツッコミ：正統派/拾い上手型/泳がせ型。1つだけなら全員同じ
//   ・設定名の頭に * を付けると「立場逆転」になる
//   ・終わりの行（end）は、10ターン目・立場が逆転した時の2行。続けて10ターン目の札の行を書ける
//   ・札の行は先頭に「札id>」。前半の札は つなぎ の前に方向(0〜2)を入れる
const ivFlipFacts=new Set(),ivBookGroups=new Set(['near','landlord']),ivCallGroups=new Set(['near','landlord']);
function bookRow(raw,where){
 const m=raw.trim().match(/^(?:(\w+)>)?(.*)$/),a=m[2].split('|');
 let [hint,fact,scene,line,reply,...rest]=a;
 if(!reply)throw Error('お題データ '+where+' / '+raw);
 if(fact[0]==='*'){fact=fact.slice(1);ivFlipFacts.add(fact)}
 const p=scene.match(/^([^\[]*)\[([^\]]+)\]([^\[]*)$/);
 if(!p)throw Error('「今のふたり」の [ ] '+where+' / '+raw);
 if(situationFacts.has(fact)&&bookSeen.has(fact))throw Error('設定名の重複 '+fact);
 bookSeen.add(fact);sceneWords(p.slice(1).join('|'),fact);
 const [plain,pickup='',wait='']=reply.split('/');
 if(pickup||wait){
  if(voiceBook.has(plain))throw Error('ツッコミの重複 '+plain);
  voiceBook.set(plain,['',pickup,wait]);
  for(const x of [pickup,wait])if(x){voiceUsed.add(x);voicePlain.set(x,plain)}
 }
 return {id:m[1],hint,fact,line,reply:plain,rest};
}
const bookSeen=new Set();
const bookLines=text=>text.trim().split('\n').map(x=>x.trim()).filter(x=>x&&!x.startsWith('//'));
function bookCard(id,x,note){
 def(id,x.title,'★','展開','build',10,x.line,x.reply);
 specials.add(id);cardNotesById[id]=note;
}
function topicBook({topic,groups,free,choices}){
 ivGroupsByTopic[topic]=Object.keys(groups);
 for(const [key,g] of Object.entries(groups)){
  ivBookGroups.add(key);ivCallGroups.add(key);
  ivGroupText[key]=g.text;if(g.role)ivRoles[key]=g.role;(g.direct||[]).forEach(x=>ivDirect.add(x));ivThemes[key]=g.themes;
  jobLabels[key]=[];ivOpening[key]=[];ivFinish[key]=[];ivLateFacts[key]=[];
  // 1〜6ターン目：質問の行、3つの方向、札の行
  g.early.forEach((text,t)=>{
   const [head,...rows]=bookLines(text),r=rows.map(x=>bookRow(x,key+t)),lanes=r.filter(x=>!x.id);
   if(lanes.length!==3||head.split('|').length!==3)throw Error('前半の行数 '+key+t);
   ivOpening[key].push([head,...lanes.map(x=>[x.fact,x.line,x.reply,x.rest[0]||''].join('|'))].join('|'));
   jobLabels[key].push(lanes.map(x=>x.hint));
   for(const x of r.filter(x=>x.id)){
    const lane=Number(x.rest[0]);
    if(!(lane>=0&&lane<3))throw Error('方向 '+key+t+x.id);
    jobMoves.set(key+':'+t+':'+x.id,{hint:x.hint,fact:x.fact,line:x.line,reply:x.reply,lead:x.rest[1]||'',lane,flip:false,group:key});
   }
  });
  // 7〜9ターン目：方向ごとに、質問の行、2つの答え、札の行。10ターン目は終わりの行
  g.late.forEach((path,p)=>{
   ivFinish[key][p]=[];ivLateFacts[key][p]=[];jobLabels[key+p]=[];
   path.turns.forEach((text,i)=>{
    const [head,...rows]=bookLines(text),r=rows.map(x=>bookRow(x,key+p+'/'+(i+7))),lanes=r.filter(x=>!x.id);
    if(lanes.length!==2||head.split('|').length!==3)throw Error('後半の行数 '+key+p+i);
    ivFinish[key][p].push([head,...lanes.flatMap(x=>[x.line,x.reply])].join('|'));
    ivLateFacts[key][p].push(...lanes.map(x=>x.fact));jobLabels[key+p].push(...lanes.map(x=>x.hint));
    for(const x of r.filter(x=>x.id))jobMoves.set(key+p+':'+(i+6)+':'+x.id,{hint:x.hint,fact:x.fact,line:x.line,reply:x.reply,lead:x.rest[0]||'',lane:0,flip:ivFlipFacts.has(x.fact)});
   });
   const tail=bookLines(path.end),ends=tail.filter(x=>!/^\w+>/.test(x));
   for(const x of tail.filter(x=>/^\w+>/.test(x)).map(x=>bookRow(x,key+p+'/10')))jobMoves.set(key+p+':9:'+x.id,{hint:x.hint,fact:x.fact,line:x.line,reply:x.reply,lead:'',lane:0,flip:false});
   if(ends.length!==2||ends.some(x=>x.split('|').length!==7))throw Error('終わりの行 '+key+p);
   ivFinish[key][p].push(...ends);finishAngles[key+p]=path.angles;
  });
  ivExtras[key]=g.extras.map((text,k)=>bookLines(text).map((raw,i)=>{
   const x=bookRow(raw,key+'今だけ'+k),id='riffJob'+key+k+i,o={id,title:x.hint,fact:x.fact,line:x.line,reply:x.reply};
   bookCard(id,o,'このターン限定。今の話から「'+x.hint+'」で広げる。');
   return o;
  }));
  // 前半の設定を10ターン目で回収する札：設定名=短い呼び名|ボケ|ツッコミ
  bookLines(g.calls).forEach((raw,i)=>{
   const [fact,rest]=raw.split('='),[short,line,reply]=rest.split('|'),id='riffCall'+key+i;
   if(!bookSeen.has(fact)||!reply)throw Error('回収の行 '+raw);
   bookCard(id,{title:short+'を回収',line,reply},'前半の「'+short+'」をオチで回収する。このターンだけ。');
   firstHalfCalls[fact]={id,title:short+'を回収',short,line,reply,recall:fact};
  });
  naikenActs[key]=g.acts;g.acts.sleepAgain=g.acts.pillow=g.acts.sleep;
 }
 const keys=Object.keys(groups),lane=([g,i])=>ivOpening[g][0].split('|').slice(3+4*i,7+4*i);
 ivFreeTopics[topic]={
  groups:free.lanes.map(x=>x[0]),hints:free.lanes.map(([g,i])=>jobLabels[g][0][i]),note:free.note,fallback:free.lanes[0][0],
  rows:free.asks.map(q=>[q,...free.lanes.flatMap(lane)].join('|')),
  moves:Object.fromEntries(Object.entries(free.moves).map(([id,i])=>[id,jobMoves.get(keys[i]+':0:'+id)]))
 };
 choices.forEach(([title,idea,pitch],i)=>{(rehearsalBook[topic][i]||={}).title=title;rhIdeas[topic][i]=[idea,pitch]});
}
