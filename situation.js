'use strict';
// Only a completed exchange can introduce a fact. The bars delimit the
// highlighted phrase. Several related exchanges may share one description.
const stagePremises=[
 '部屋を探す客と|不動産屋|',
 '注文したい客と|ファミレスの店員|',
 '仕事を探す応募者と|面接官|',
 '宿に着いた客と|旅館の仲居|',
 '無人島へ持っていけるのは|一つだけ|',
 '結婚する相方と|式に招かれた僕|',
 '|タイムマシン|で過去に戻れるふたり',
 '|昨日の出来事|を語り出すふたり',
 'ふたりで考える|新しいスポーツ|',
 '|解散の話|を切り出す相方'
];
const situationFacts=new Map();
function sceneWords(text,...facts){
 for(const fact of facts)situationFacts.set(fact,text);
}
sceneWords('初対面で|兄貴ヅラ|する面接官','弟を募集');
sceneWords('|兄の特権|で残業代をケチる面接官','残業は兄の頼み');
sceneWords('弟の|給料まで預かる|面接官','兄が給料を管理');
sceneWords('会社の決定権は|お母さん|にある','母が人事','母が社長','母が一番上');
sceneWords('弟に|家の用事|を頼みだす兄','兄の洗濯物','母のスマホ係');
sceneWords('兄が探していたのは|保証人|','兄の保証人','兄の借金');
sceneWords('全社員が|きょうだい|の会社','社員は全員きょうだい');
sceneWords('給料日がまるで|お正月|の会社','給料はお年玉','賞与はお年玉');
sceneWords('給料まで|実家の仕送り|扱い','給料は仕送り');
sceneWords('|冷蔵庫|が会社の掲示板に','休暇届は冷蔵庫');
sceneWords('社内の人間関係が|家系図|に','研修は法事','家系図が組織図');
sceneWords('この会社では|長男|が出世コース','昇進は長男','長男は順番待ち','三つ子に空き');
sceneWords('初対面なのに|昔を知ってる|面接官','幼い頃の記憶','仮病の癖','昔の自転車','兄弟の入学式','運動会の記憶','兄弟の遠足','兄弟の背比べ');
sceneWords('お金の話になると|他人に戻る兄|','前借りを拒否','金は出さない','鉛筆で兄');
sceneWords('いつの間にか|弟が兄を養う|側に','弟が兄を養う','弟が世帯主');
sceneWords('兄のほうが|弟になりたがる|','兄が弟を志願');
sceneWords('面接官の出世が|応募者次第|に','応募者が推薦人','応募者が社長');
sceneWords('採用の基準まで|家の子かどうか|','茶碗で内定','よその子通知');
sceneWords('兄と弟の|立場が逆転|','先に大人に','兄の夢を譲る');
sceneWords('ふたりの|思い出が重なりだす|','入学式のネクタイ','二人の証明写真');
sceneWords('会社ぐるみで|寝るのが仕事|','定時に寝る','睡眠が業務','朝礼は寝息','二度寝が社則');
sceneWords('|音を立てる|ほうが叱られる職場','起こしたら始末書','忍び足で出世','電話の前に出る','無音の道具','静かな目覚まし','無音の指導');
sceneWords('会社の仕事が|夢の中|で進んでいく','夢の会議室','会議は夢の中','名刺は夢の中','夢の備品','悪夢は経費','夢で納品','夢の出張');
sceneWords('|夢の肩書き|が現実にも通用する','夢で出世','部長と添い寝','夢が原本','二度寝で更新');
sceneWords('応募者を|寝かしつける|面接官','寝顔を見守る','添い寝研修','腕まくらの研修','子守歌で再挑戦','手作りの枕','寝相を記録','枕を採寸');
sceneWords('寝かしつけてほしいのは|面接官|','面接官を寝かす','面接官の昼寝','膝の空席待ち','背中を注文','寝言が内定','寝言で一次通過','トントンを録音','次の人も添い寝');
sceneWords('心の声まで|うるさい|職場','やる気の音','心の声が聞こえる');
sceneWords('今度は|応募者が上司|に','応募者が上司','夢の辞表','夢で退職');
sceneWords('最後まで|声を出せない|面接','耳元で通知','口の形で合否');
sceneWords('面接官は|椅子|だった','椅子が面接官');
sceneWords('面接する側の社長が|新人|','社長は新入社員');
sceneWords('履歴書に|未来|まで書かせる会社','未来の履歴書');

sceneWords('|駅と家|が近すぎる物件','一歩を節約','一歩で乗る');
sceneWords('物件より|大家|が近すぎる','大家のお迎え','見送らせる');
sceneWords('|営業マンの足|で測る徒歩時間','早歩きで徒歩5分','営業モードで早歩き','夜は営業モード終了');
sceneWords('客が歩かず|駅が迎えに来る|','駅が歩く','駅の遅延証明','駅の交通費');
sceneWords('|壁の向こう|も会話に参加する家','壁が薄すぎる','壁越しの苦情窓口','全戸同時消灯');
sceneWords('大家まで|鉄道関係者|の物件','大家は駅員');
sceneWords('安さのしわ寄せが|ごはんの量|に','一粒のごはん','米を運ぶ');
sceneWords('食べる前に|料理のご機嫌取り|','人見知りのバーグ','説得する');
sceneWords('客より先に|店員が味見|する店','昨日の日替わりを試食');
sceneWords('客がいつの間にか|味見係|に','今日の味見は客が先','客から味見の感想を聞く');
sceneWords('注文が追いつかない|日替わり定食|','定食は30秒で替わる','注文には証拠写真','空白の三十秒');
sceneWords('おかわりするにも|面接|が必要','ドリンクバーは面接制','面接中に定食が替わる');
sceneWords('客より|ロボの好み|が優先される店','ロボに好き嫌い','ロボが日替わりを決める');
sceneWords('|ひとり旅|に仲居がついてくる','仲居も一緒','荷物になる');
sceneWords('客室まで|温泉づくし|の宿','湯の出る部屋','桶で流す');
sceneWords('ひとり旅を|採点|される客','一人旅に花丸','二人なら三角');
sceneWords('客より|荷物|がくつろいでいる','先に泊まる荷物','窓辺の鞄の新展開','鞄と相部屋の新展開');
sceneWords('客を迎えに来るのは|温泉|','温泉が出張する','温泉のお迎えの新展開');
sceneWords('客より先に|布団がおやすみ|','布団が先に寝る','布団の寝顔の新展開');
sceneWords('無人島に行く前から|帰り支度|','帰りの切符','切符を切る');
sceneWords('客のいない島で|商売|を始める','営業中の札','客を呼ぶ');
sceneWords('無人島より|家の戸締まり|が心配','鍵をかけて出たか');
sceneWords('ひとつだけの荷物が|家まるごと|','家ごと持参');
sceneWords('無人島なのに|ご近所付き合い|','島に町内会');
sceneWords('脱出するより|島ごと引っ越し|','島ごと帰る');
sceneWords('結婚式でも|相方の隣|は譲れない','新郎の隣','相方の隣の席','相方も高砂へ','誓いを立てる');
sceneWords('ご祝儀の元を|料理で取る|気満々','料理の特等席','元を取る');
sceneWords('お祝いの言葉が|暴露話|に','祝辞が暴露本');
sceneWords('新郎新婦と相方で|三人の結婚式|','三人で誓う');
sceneWords('時を戻してまで|挨拶|にこだわる','どうもの一音','挨拶をやり直す','ハモってみる');
sceneWords('自分の代役は|未来の自分|','未来の自分','代役を呼ぶ');
sceneWords('戻りすぎて|コンビ結成前|に','結成前へ');
sceneWords('目の前の相方とは|まだ他人|','相方が他人');
sceneWords('漫才の出番に|自分がふたり|','自分がもう一人');
sceneWords('いつものスーパーが|事件現場|に','スーパーの事件','証拠を隠す');
sceneWords('お弁当相手に|恋バナ|が始まる','弁当に一目惚れ','告白する');
sceneWords('|半額シール|をめぐる駆け引き','半額シール待ち');
sceneWords('レジ待ちの行列が|一周|している','行列が一周');
sceneWords('昨日の買い物が|全国ニュース|に','全国中継');
sceneWords('|レシート|に人生が詰まっている','レシートが自伝');
sceneWords('運動する前に|座る|スポーツ','座って勝負','席を譲る');
sceneWords('勝負よりも|審判のご機嫌取り|','審判を褒める','笛を褒める');
sceneWords('運動神経より|行儀|を競うふたり','靴をそろえる');
sceneWords('動かないのが|勝利の条件|','動いたら負け');
sceneWords('判定する|審判まで退場|の危機','審判にもカード');
sceneWords('表彰台の上でも|試合が続く|','表彰台がゴール');
sceneWords('解散の話まで|台本どおり|','解散の進行表','カンペを出す','解散もネタ合わせ');
sceneWords('強がるほど|未練|が漏れてくる','平気なふり','袖をつかむ');
sceneWords('別れ話まで|予約制|のコンビ','解散の予約');
sceneWords('別れる前に|ツッコミの取り合い|','ツッコミの親権');
sceneWords('解散しても|毎日会いたい|ふたり','解散後も毎日会う');

const storyCues={
 tasting:'客がいつの間にか|味見係|に',robotDislikes:'客より|ロボの好み|が優先される店',
 atStation:'離れていても|声が届く|物件',redPen:'ひとり旅を|採点|される客',
 keyGiven:'戸締まりを|船長に託す|ふたり',pushDoor:'島より|家の玄関|が気になるふたり',
 leftHand:'新郎の|緊張のサイン|を知る相方',handOver:'相方の役目を|新婦に引き継ぐ|',
 tanaka:'気になるのは|シールを貼る人|',noticed:'気になるのは|シールを貼る人|',
 askedForCredit:'親切も|アピールすると減点|',slippers:'靴をそろえる勝負が|おもてなし|に',
 wakeCall:'解散しても|朝は起こし合う|気満々',micHabit:'相方の|小さな癖|まで覚えている',
 smile:'別れ話の最中に|笑いそうなふたり|'
};
// Record a change of roles introduced by a question only once it has been
// delivered. An interruption before the end of the question does not qualify.
const partnerTurns=new WeakMap();
function heardPartner(state){
 const iv=state.beat?.iv,t=state.turn;
 if(!iv||iv.early||!iv.seeds.length||!state.prompt.endsWith(state.beat.prompt))return;
 let next;
 if(t===6){
  next=iv.key==='family'?[
   '今度は応募者が|弟の特権|を使う','応募者の希望職種は|長男|','ふたりの昔話が|記憶力テスト|に'
  ][iv.path]:iv.key==='rest'?[
   '面接で試されるのは|静かさ|','応募者はすでに|夢で面接済み|','眠そうなのは|面接官のほう|'
  ][iv.path]:ivGroupText[iv.key]?.heard?.[iv.path];
 }else if(t===7&&iv.key==='rest'){
  next=['今度は|面接官が試される|番','応募者は夢の中では|部長|','寝かしつけてほしいのは|面接官|'][iv.path];
 }
 if(next){
  if(!partnerTurns.has(state))partnerTurns.set(state,[]);
  partnerTurns.get(state)[t]=next;
 }
}
function currentSituation(state,topic){
 // A rescue only lasts for the detour. The next regular question restores the main premise.
 const turn=state.thread;
 if(turn&&turn.data?.fact&&state.history[turn.turn-1]?.fact===turn.data.fact&&
    (state.turn===turn.turn||state.turn===turn.turn-1&&state.phase==='reaction')){
  const fact=turn.data.fact;
  return fact.length<=11?'相方が|'+fact+'|に乗ってきた':'|話を拾う相方|と脱線中';
 }
 const turns=partnerTurns.get(state);
 let text=stagePremises[topic];
 // Rebuild from the few public exchanges. Never consult the hand or future beats.
 for(let i=0;i<=state.history.length;i++){
  if(turns?.[i])text=turns[i];
  const h=state.history[i];
  if(!h||h.fit<.65||h.fact&&state.retracted.has(h.fact))continue;
  const cue=typeof h.cue==='string'?storyCues[h.cue]:null;
  let next=cue||situationFacts.get(h.fact);
  if(h.fact==='弟を募集'&&!h.line.includes('採用されたら'))next='社員よりも|弟が欲しい|面接官';
  if(h.fact==='給料を預けた母')next='給料の管理まで|お母さん|任せ';
  if(h.fact==='兄弟の貯金箱')next='給料の話が|昔の貯金箱|の話に';
  if(h.fact==='母が面接官')next='研修より先に|実家で晩ごはん|';
  if(h.fact==='心配で寝不足')next='応募者が心配で|眠れない面接官|';
  if(h.fact==='夢が一次面接'||h.fact==='枕の下に交通費')next='応募者はすでに|夢で面接済み|';
  if(h.fact==='兄の方が有名'||h.fact==='あだ名は御社')next='ふたりの昔話が|記憶力テスト|に';
  if(h.fact==='息継ぎも減給'||h.fact==='無音で絶叫')next='今度は|面接官が試される|番';
  if(!next&&h.fact){
   const line=h.line;
   if(topic===0&&/下の人から今|真下の方には/.test(line))next='|壁の向こう|も会話に参加する家';
   if(topic===3&&/背中洗えたら|赤ペン|丸つけ/.test(line))next='ひとり旅を|採点|される客';
   if(topic===6&&/せーの|一拍遅い|右足が出たら/.test(line))next='|息を合わせたい|のにズレるふたり';
   if(topic===7&&/半額シール/.test(line))next='|半額シール|をめぐる駆け引き';
   if(topic===8&&/靴を直|そっと直した/.test(line))next='運動神経より|行儀|を競うふたり';
   if(topic===9&&/弁当食|好き」だけ/.test(line))next='別れ話が|思い出話|に変わっていく';
  }
  if(next)text=next;
 }
 return text;
}

let shownOn=null,shownText='';
function renderSituation(){
 const label=$('scene'),live=$('liveSituation');
 if(!live||!s.pack)return;
 const topic=packIdx(),plan=run.rehearsal;
 const direction=plan?.stage===run.stage&&plan.topic===topic?
  rehearsalBook[topic][plan.choice]?.title||(ivFreeTopics[packIdx()]?'最初のボケで決める':'成り行きでいく'):'';
 const header=label.parentElement;
 header.classList.add('with-story');
 const title=direction||(s.opening?'導入':s.closing||s.ended?'終演':s.beat?.name||'');
 if(label.textContent!==title)label.textContent=title;
 header.classList.toggle('long-topic',s.pack.title.length>=10);
 header.classList.toggle('long-pair',s.pack.title.length+title.length>=17);
 const text=currentSituation(s,topic);
 if(shownOn===s&&text===shownText)return;
 const [prefix,keyword,suffix]=text.split('|');
 const highlight=document.createElement('strong');
 highlight.textContent=keyword;
 live.replaceChildren(prefix,highlight,suffix);
 live.classList.toggle('lengthy',text.length-2>16);
 if(shownOn===s&&shownText&&text!==stagePremises[topic]&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  live.getAnimations().forEach(a=>a.cancel());
  live.animate([{opacity:.45,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:230,easing:'ease-out'});
  highlight.animate([{color:'#fff8ce',textShadow:'0 0 1px #ffc03b'},{color:'#fff',textShadow:'0 0 10px #ffbf2a',offset:.32},{color:'#ffda70',textShadow:'none'}],{duration:690,easing:'ease-out'});
 }
 shownOn=s;shownText=text;
}
