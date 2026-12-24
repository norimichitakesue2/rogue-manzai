'use strict';
// Each recurring bit remembers a real exchange. The name is stable across performances.
// The middle and last entries in each pair are the two possible future venues.
const callbacksByRoot={
 station:['駅まで５分','station',null,
  ['こちら、厨房から徒歩５分のハンバーグです。','店の中で物件の距離感出すな！'],
  ['うちの会社、駅から徒歩５分、南向き、角部屋です。','まだ物件紹介してるやないか！']],
 walls:['薄い壁','walls',null,
  ['追加の注文は、隣の席で小声で言うてください。壁、薄いんで。','前の部屋、ここに移築したんか！'],
  ['面接の結果は、隣の部屋で相談します。壁、薄いんで。','合否を壁越しに聞かすな！']],
 owner:['家賃交渉','owner',null,
  ['お席は月々８万円。最初の一皿は礼金です。','昼飯食うだけで入居さすな！'],
  ['お給料から、敷金と礼金を引いておきます。','入社や！ 入居やない！']],
 menu:['日替わり','menu',
  ['こちら、日替わり物件です。明日は和室になります。','定食みたいに間取り替えるな！'],null,
  ['当社は日替わりで配属が変わります。本日は経理定食です。','就職先をランチにするな！']],
 drink:['飲み放題','drink',
  ['この部屋、水道代込みなんで、ドリンクバーと一緒です。','蛇口の水で得した気にさせるな！'],null,
  ['福利厚生で、ドリンクバーと残業がおかわり自由です。','残業は一杯で結構です！']],
 robot:['配膳ロボ','robot',
  ['鍵は猫型ロボが玄関までお届けします。お盆にのせて。','前の店からずっと走ってきたんか！'],null,
  ['こちらが先輩です。お盆から資料を取ると、厨房へ戻ります。','あの配膳ロボ、転職しとる！']],
 boss:['社長登場','boss',
  ['この物件の大家さん、うちの社長です。家賃は給料日に回収します。','転職しても逃げられへん！'],
  ['本日のおすすめは社長です。あ、社長のおすすめです。','危うく社長一人前頼むとこや！'],null],
 chair:['面接椅子','chair',
  ['こちら家具つきです。まず椅子に志望動機をお願いします。','部屋借りるのに面接あるんか！'],
  ['空席はあります。椅子があなたを採用すれば座れます。','面接官、またその椅子か！'],null],
 resume:['履歴書','resume',
  ['入居の志望動機を、履歴書の裏までびっしりお願いします。','住みたいから、の６文字でええやろ！'],
  ['ご注文は履歴書の特技欄に。写真も一枚お願いします。','唐揚げ頼むのに証明写真いる！？'],null]
};
const specialBits={
 station:['歩く駅',null,['お料理の到着まで５分です。駅が歩いて運んできます。','駅に出前までさせてんの！？'],['交通費はいりません。駅のほうが毎朝、会社まで歩いてきます。','あの駅、今度は通勤しとる！']],
 walls:['筒抜け',null,['ご注文、もう隣の店で作り始めてます。壁が薄いので。','隣の店まで筒抜けなんか！'],['採用です。今、隣の役員室から拍手が聞こえました。','あの薄い壁、面接に活用すな！']],
 owner:['駅員大家',null,['お会計は大家さんが改札で。定期券、拝見します。','あの駅員の大家、ここも持っとんか！'],['大家さんが面接の終了ベルを鳴らします。駆け込み入社はおやめください。','駅員の仕事に戻っとる！']],
 menu:['30秒定食',['この間取り、30秒で次に替わります。内見はお早めに。','あの日替わり定食と同じ速さや！'],null,['うちの社長、定食と一緒で30秒ごとに替わります。','面接中に何代目になるねん！']],
 drink:['飲料面接',['ここの水道、面接に受かった方から飲めます。','ドリンクバーの審査、家でもやるんか！'],null,['では本題です。なぜ数ある飲料の中から麦茶を？','またドリンクバーの面接やないか！']],
 robot:['偏食ロボ',['管理人は配膳ロボです。嫌いな荷物は持ってくれません。','まだ好き嫌い直ってへん！'],null,['採用は配膳ロボが決めます。好みじゃないと運んでくれません。','好き嫌いで人事まで任せるな！']],
 boss:['新人社長',['大家は新人です。昨日まで社長やってました。','新人の社長、もう転職したんか！'],['店長を呼びますね。新人研修中なので、横に先輩がつきます。','前の社長、ここでも新人や！'],null],
 chair:['椅子面接',['入居審査はこちらの椅子が。座ると合否が分かります。','あの椅子、まだ面接官なんか！'],['お客様一名、椅子の最終面接に進まれます！','座って飯食うだけやぞ！'],null],
 resume:['未来の履歴書',['来年の履歴書にここの住所があるので、もう入居済みですね。','あの履歴書で契約を先取りするな！'],['来年の履歴書に「当店で勤務」とあったので、エプロンどうぞ。','未来の俺、ここで働くんかい！'],null]
};
const motifs=[
 {id:'act',tag:'期待50↑',name:'看板ネタ',condition:'期待50以上',hint:'前のネタを別のお題で披露',ready:()=>s.expect>=50},
 {id:'echo',tag:'受けた後',name:'おかわり',condition:'「受けて続ける」の直後',hint:'あのひと言をもう一度',ready:()=>previous()?.id==='basicPass'},
 {id:'duet',tag:'7手目〜',name:'相方の逆襲',condition:'7ターン目以降',hint:'相方が前のツッコミを再現',ready:()=>s.turn>=6}
];
function composeBits(turns){
 const pack=packIdx(),prior=routines[pack];
 const raw=turns.filter(e=>!D(e.result.chosen.id).bit);
 // The first nine beats have three distinct scenes, even if the player only used basics.
 const pool=raw.map(e=>{
  const h=s.history[e.turn],chapter=prior.find(ch=>ch.root===h.root);
  return {pack,onTopic:['basicBoke','small','big','ride','exaggerate','rush','tease'].includes(h.id)&&h.fit>=.65&&h.deviation!=='rescued',turn:e.turn,points:e.result.gain,root:h.root,chapter,seed:chapter&&h.fact===chapter.fact&&sharedHas(chapter.fact),
   line:castText(h.line),reply:castText(h.reply),action:e.result.chosen.label,source:s.pack.title,stage:run.stage};
 }).sort((a,b)=>b.points-a.points);
 const headline=pool.find(x=>x.seed&&x.points>0)||pool.find(x=>x.chapter&&x.onTopic&&x.points>0)||pool.find(x=>x.chapter&&x.points>0)||pool.find(x=>x.chapter);
 const again=pool.find(x=>x!==headline&&x.points>0&&x.line!==headline.line&&x.line.length<=36&&!x.line.startsWith('（'))||pool.find(x=>x!==headline);
 const last=pool.find(x=>x!==headline&&x!==again&&x.points>0&&x.reply!==again.reply&&x.reply.length<=29)||pool.find(x=>x!==headline&&x!==again);
 return [headline,again,last].map((e,i)=>{
  const topic=callbacksByRoot[e.root];
  const memory=s.history[e.turn]?.cue?.iv&&s.history[e.turn]?.fact;
  const title=i===0&&memory?memory:i===0?(e.seed?specialBits[e.root][0]:topic[0]):motifs[i].name;
  const repeat=run.deck.some(c=>D(c.id)?.bit?.title===title);
  const icon=i===0?topic[1]:i===1?'encore':'tease';
  return {...e,custom:!!memory,kind:i,title:repeat?(i===1?'おかわり②':'相方の逆襲②'):title,icon,id:'bit'+run.stage+'_'+i};
 });
}
function bitText(bit,dest){
 if(bit.custom&&bit.kind===0)return [bit.line,'面接の続き、ここでやるんかい！'];
 if(dest>=4||bit.pack>=4)return touringBit(bit,dest);
 if(bit.kind===0)return bit.seed?specialBits[bit.root][dest+1]:callbacksByRoot[bit.root][dest+2];
 if(bit.kind===1){
  if(bit.pack===3)return [bit.line,'それ旅館で聞いたわ！ まだチェックアウトできへんのか！'];
  if(dest===3)return [bit.line,['内見の続きやないか！ 今夜は泊まるねん！','ファミレスから出前来たんか！','面接はもう終わったやろ！'][bit.pack]];
  const retort=[
   ['さっきの内見の続きやないか！','それ、前の店で聞いたぞ！','それ面接のときのやつ！ 家の話して！'],
   ['また内見の説明してる！ ここファミレスや！','それさっき注文したわ！','面接の続きいらん！ ごはん食べさせて！'],
   ['まだ内見してるんか！ もう面接やぞ！','それ、さっきのファミレスのやつや！','さっきも聞いたわ！']
  ];
  return [bit.line,retort[dest][bit.pack]];
 }
 const ends=['……あかん、物件見たらまた言うてもうた！','……って、店変わっても言わすんかい！','……って、面接でも同じツッコミかい！','……って、温泉来ても休まらんわ！'];
 return [['この部屋、前にあなたが言った一言が響くんです。','本日のサービスです。前のツッコミ、もう一杯どうぞ。','特技の実演をお願いします。前のツッコミ、どうぞ。','当館名物、前のツッコミがこだまする露天風呂です。'][dest],
  '「'+bit.reply.replace(/[。！]$/,'')+'」'+ends[dest]];
}
function bitMove(bit){
 const ready=motifs[bit.kind].ready(),[line,reply]=bitText(bit,packIdx());
 return {line,reply,kind:ready?'link':'hit',pose:'',next:s.scene,fit:ready?.96:.73,aligned:true,bit,ready,
  context:{matched:true,deviation:'tour',required:[],missing:[],recalled:ready?bit.source+'「'+bit.title+'」':null,commit:null}};
}
function bitBack(bit){
 return `<div class="memory-line"><b>${esc(bit.source)} ・ ${bit.turn+1}ターン目</b><p>${bit.kind===2?'相方':'自分'}「${esc(bit.kind===2?bit.reply:bit.line)}」</p></div>`
}
function pickMaterial(){
 if(!run||!s?.ended)return;
 const v=resultOfStage();
 if(!v?.bits||v.received)return;
 modal(`<div class="prep-top"><h2>持ちネタを選ぶ</h2><button class="quiet" id="backResult">結果に戻る</button></div>
 <p class="pick-desc">次の舞台のお題は、ルーレットで決まります。1枚選ぶとデッキに加わり、最初の手札に必ず入ります。</p>
 <div class="bit-options">${v.bits.map((bit,i)=>`<button class="bit-option" data-bit="${i}">
 <span class="art-frame">${glyph(bit.icon)}</span><div><small>${motifs[i].hint}</small><b>${esc(bit.title)}</b>
 <span class="bit-quote">${esc(bit.kind===2?bit.reply:bit.line)}</span>
 <span class="bit-when">${motifs[i].condition}が使いどき</span></div>
 <span class="bit-points">${bit.turn+1}ターン目<b>${bit.points}点</b></span></button>`).join('')}</div>
 <small class="pick-foot">右上は、前の舞台で使ったターンと得点。次の舞台で札が光ったら使いどき！</small>`,'material');
 $('backResult').onclick=showResult;
 for(const el of $('modal').querySelectorAll('[data-bit]'))el.onclick=()=>receiveBit(+el.dataset.bit);
}
function receiveBit(i){
 if(modalMode!=='material')return;
 const v=resultOfStage(),bit=v?.bits?.[i];
 if(!bit||v.received)return;
 v.received=bit;run.pinned=bit.id;
 def(bit.id,bit.title,'★','持ちネタ','recall',9,'','');
 defs[bit.id].bit=bit;
 run.deck.push({id:bit.id,level:0});
 chime('draw');nextVenue();
}
function bitBanner(){
 const bit=D(run.pinned)?.bit;
 return bit?`<button type="button" id="bitExplain" class="bit-banner" aria-expanded="false">${glyph(bit.icon)}<div><small>持ちネタ ・ 最初の手札に入ります　？</small><b>${esc(bit.title)}</b>　${motifs[bit.kind].condition}が使いどき<span id="bitHint" hidden>前の舞台で使ったネタ。使いどきにもう一度使うと加点！</span></div></button>`:'';
}
function carryCards(cards){
 const list=cards.filter(c=>c&&D(c.id)?.bit);
 if(!list.length)return '';
 return '<div class="carry-list">'+list.map(c=>{
  const bit=D(c.id).bit;
  return `<div class="carry-item"><div>${glyph(bit.icon)}<b>${esc(bit.title)}</b><small>${motifs[bit.kind].condition}が使いどき</small></div>${bitBack(bit)}</div>`;
 }).join('')+'</div>'
}
function updateBits(){
 const available=s.hand.map((c,i)=>({bit:c&&D(c.id).bit,button:$('hand').children[i]})).filter(x=>x.bit);
 for(const {bit,button} of available){
  const rule=motifs[bit.kind],ready=canAct()&&rule.ready();
  button.classList.toggle('bit-ready',ready);
  button.querySelector('.tag').textContent=ready?'回収！':rule.tag;
  button.setAttribute('aria-label',bit.title+'、持ちネタ。'+rule.condition+'で回収'+(ready?'。今がチャンス':''));
 }
 if(canAct()&&available.length&&!s.beat.pickup&&!(s.held&&s.beat.requires.includes(s.held.fact))){
  const active=available.filter(x=>motifs[x.bit.kind].ready());
  // 毎ターン言い続けると、相方のフリへの案内が隠れる。光り始めたターンだけ知らせる
  if(active.length&&(s.bitTold??=s.turn)===s.turn)$('prompt').textContent=active.length===1?'「'+innerQuote(active[0].bit.title)+'」で伏線回収！':'光っている持ちネタで伏線回収！';
  else if(!s.turn)$('prompt').textContent='「'+innerQuote(available[0].bit.title)+'」は'+motifs[available[0].bit.kind].condition+'が使いどき';
 }
}

