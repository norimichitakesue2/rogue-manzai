'use strict';
// The short label, actual lines and public fact are one record. Do not sample
// dialogue or advance the random generator when painting the hand.
const jobMoves=new Map();
function jobSet(branch,t,entries){
 for(const [id,raw] of Object.entries(entries)){
  const [hint,fact,line,reply,before,key,after,lead='',lane='0',flip]=raw.split('|');
  jobMoves.set(branch+':'+t+':'+id,{hint,fact,line,reply,lead,lane:Number(lane),flip:flip==='1'});
  sceneWords([before,key,after].join('|'),fact);
 }
}
jobSet('family',0,{
 ride:'家に招く|実家に出勤|明日から玄関の鍵、開けとくし。|出社の第一声、ただいまやん！|出勤先が|面接官の実家|に|靴脱いで上がるとして、|1',
 poker:'戸籍を確認|戸籍で選考|履歴書、結構です。戸籍の空いてるとこ見せて。|そっちが書き込む気か！|履歴書よりも|戸籍が大事|な会社||1',
 small:'兄を名乗る|兄の名刺|（名刺を渡す）兄です。|部署ぐらい書いとけ！|名刺の肩書きが|お兄ちゃん||ほな、お兄ちゃん、'
});
jobSet('family',1,{
 ride:'小遣いにする|給料は小遣い|今月ちょっと多いで。お風呂も洗ってくれたし。|まだ働いてないのに家事はしてる！|お風呂を洗うと|給料が増える|||1',
 poker:'兄代を引く|兄の手当|明細のこの欄が兄手当。僕がもらう分ね。|俺の明細から消せ！|弟の給料から|兄手当を天引き|',
 small:'現金を隠す|給料は靴の中|帰りに靴の中、見てみ。|なんで渡すの照れてんねん！|こっそり|靴に給料|を入れる兄'
});
jobSet('family',2,{
 ride:'母と交渉|母の機嫌|兄ちゃんが皿洗ってる間に、お母さんに言い。機嫌ええから。|兄弟で作戦立てるやつや！|休むために|母のご機嫌|を取る兄弟',
 poker:'門限を決める|有休の門限|有休の日は暗くなるまでに帰ってください。|出社するより早ない？|休日にまで|門限|がある会社||1',
 small:'弟を増やす|弟が代勤|休みたい日はね、下の弟を一人、面接に。|俺が休むたび家族増えるんか！|休むたびに|弟を追加募集|'
});
jobSet('family',3,{
 ride:'実家を案内|研修は里帰り|まず実家に寄ります。途中で手土産、一緒に選ぼ。|そっちの実家でもあるやろ！|新人研修で|実家に帰る|兄弟||1',
 poker:'家事を採点|洗濯の試験|畳んだタオル、輪っかが手前なら合格です。|実家のルールを試験にすな！|研修の基準が|実家の家事|に||1',
 small:'背を測る|成長の記録|研修前に、そこの柱に背ぇつけて。|先に伸びしろ測るんか！|新人の成長は|柱に刻む|||2'
});
jobSet('family',4,{
 ride:'鍵を渡す|一人前の合鍵|合鍵を渡します。これで僕の帰り、待たんでええよ。|今まで外で待たせる気やったん？|一人前の証しは|実家の合鍵|||1',
 poker:'親離れを審査|母の判定|一人前かどうか、お母さんに電話して聞いてみよか。|まずあんたが親離れせえ！|独り立ちも|母の判断|待ち',
 small:'昔を褒める|一人で面接|今日は一人で来られたやん。|面接って普通そうやねん！|初めての|おつかい扱い|される応募者||2'
});
jobSet('family',5,{
 ride:'兄の味方に|家族会議の票|家族会議で、僕が手ぇ挙げたら君も挙げて。|一票ほしさに弟雇うな！|家族会議の|票を集める兄|',
 poker:'家賃を折半|家賃の半分|来月から家賃の半分を。今月は日割りです。|同居決まってんの！？|家賃を|弟に払わせたい|兄',
 small:'留守番を頼む|兄の荷物|兄ちゃん宛ての荷物、午前中に届くから。|それ今日の話やろ！|弟に|荷物を受け取らせたい|兄'
});
jobSet('rest',0,{
 ride:'寝床を選ぶ|席は布団|窓際と壁際、どっちの布団がいい？|配属先、日当たりで決めるん？|デスクの代わりに|布団が並ぶ|会社',
 poker:'睡眠を計る|昼寝の打刻|まぶた閉じたら、ここのタイムカード押されます。|俺が目ぇ開けるまで確認できんやん！|目を閉じたら|勤務開始|||1',
 small:'昼寝を勧める|面接の仮眠|ここまでで一回、仮眠挟む？|まだ一問目や！|面接の途中で|仮眠を勧める|||2'
});
jobSet('rest',1,{
 ride:'夢に出社|夢の通勤|寝たらまず駅まで。夢やから飛んでもいいよ。|夢の中でも駅は経由すんの！？|夢の中まで|電車通勤|||1',
 poker:'寝息で出欠|寝息の出席簿|九時に寝息を確認して、五時にもう一度。|途中どこ行ってもバレへんやん！|出勤の確認は|寝息だけ|',
 small:'休憩を挟む|昼休みに起床|お昼の一時間だけは起きていいよ。|起きる方が休憩なん！？|昼休みだけ|起きていい|会社'
});
jobSet('rest',2,{
 ride:'夢でやり直す|夢の再提出|枕ひっくり返して、裏面からやり直せます。|夢に裏紙あるんか！|失敗しても|枕の裏で再挑戦|||1',
 poker:'寝言を記録|寝言が議事録|謝罪は寝言で。録音はこちらでやります。|一番本音出るやつや！|謝罪の|寝言を録音|する会社||1',
 small:'布団をかける|叱る代わりに毛布|反省して丸くなったところに、これを一枚。|叱るタイミングで毛布！|失敗したら|毛布で包む|面接官||2'
});
jobSet('rest',3,{
 ride:'枕を支給|枕に社章|枕の角にちっちゃく社章、刺繍してます。|朝ほっぺに会社名つくやん！|会社支給の|社章入り枕|||2',
 poker:'耳栓を配る|無音の電話|電話と耳栓です。順番に慣れてください。|どっちかしか使えんやろ！|電話と一緒に|耳栓も支給|',
 small:'夢で発注|備品は寝言|欲しいもんは寝言で言うといて。|発注ミスしかせえへんぞ！|備品の注文は|寝言で|||1'
});
jobSet('rest',4,{
 ride:'夢で抜擢|夢の役員|富士山、鷹、なすび。この順で役員になります。|初夢だけで人事決めるな！|昇進を決めるのは|初夢|||1',
 poker:'寝返りで査定|寝返りの審査|寝返り打っても、隣の人が起きない人です。|評価されるまで何人と寝るん？|静かな|寝返りが昇進条件|',
 small:'子守を評価|部長の子守|部長を一番早く寝かせた人。部長、今ぐずってて。|偉い赤ちゃんやな！|昇進試験は|部長の寝かしつけ|||2'
});
jobSet('rest',5,{
 ride:'夢に勧誘|夢の採用活動|君の夢に出てくる人、何人か紹介して。|会いに行けるの俺だけやぞ！|次の社員は|夢の中でスカウト|||1',
 poker:'音を監視|静寂の警備|うるさい人を見つけたら、この笛で。|お前が一番うるさい！|静けさを守るために|笛を吹く|会社',
 small:'絵本を頼む|面接官の絵本|この絵本、続きから読んでくれる？|しおり挟んで待ってたんか！|絵本の続きを|待つ面接官|||2'
});
// The seventh exchange can change the following question and the eventual punchline.
jobSet('family0',6,{
 poker:'経理に戻る|経理の兄|（名札を裏返す）経理の者です。兄は本日、休みです。|さっきまで出勤しとったやろ！|お金の話で|経理に逃げる兄||経理さん、兄貴に代わって。|0',
 ride:'弟を甘やかす|兄のへそくり|（財布を開く）足りる？ 帰りにうまいもん食べて帰り。|前借りのつもりが小遣いもろた！|弟のために|自腹を切る兄||このお金は大事にするわ。|0',
 tease:'浪費を責める|弟の無駄遣い|また駅前のガチャガチャか。先週も同じカニ出たやろ。|俺のダブりまで把握してる！|弟の|無駄遣いに詳しい兄||カニはもうええわ。|0',
 big:'弟になる|弟の座を奪う|（椅子を移す）お兄ちゃん、僕の分も前借りしてええ？|得やとわかった瞬間に弟になるな！|前借り目当てで|兄弟が逆転||いったん兄貴に戻って。|0|1',
 praise:'褒めて逃げる|経理の兄|しっかりした弟や。お金の話は、ちゃんと経理を通すんやな。（名札を裏返す）はい、経理です。|褒めながら部署変わった！|お金の話で|経理に逃げる兄||経理さん、兄貴に代わって。|0',
 imitate:'一人二役|経理の兄|（声をまねて）「兄ちゃん、前借りしてええ？」……（名札を裏返す）はい、経理です。|一人で申請して一人で受けた！|お金の話で|経理に逃げる兄||経理さん、兄貴に代わって。|0',
 anger:'キレて逃げる|経理の兄|家族やったら給料の話すな！ （名札を裏返す）……経理です。ご用件は？|キレた勢いで部署変わった！|お金の話で|経理に逃げる兄||経理さん、兄貴に代わって。|0',
 exaggerate:'兄を転勤|経理の兄|（名札を裏返す）経理の者です。兄は今朝、南極に転勤しました。|朝礼から何があったんや！|お金の話で|経理に逃げる兄||経理さん、兄貴に代わって。|0',
 rewind:'昔の貸し|経理の兄|前借り言うたら、小三の時の五百円もまだやで。（名札を裏返す）経理として請求します。|取り立てに来た！|お金の話で|経理に逃げる兄||経理さん、兄貴に代わって。|0',
 repeat:'言葉を転がす|前借りを拒否|前借り、前借り、前借り……。三回言うたら、なんか悪いことに聞こえてきたな。|言い方で断るな！|お金の話になると|他人に戻る兄||ほな一回だけ聞くわ。|0',
 confess:'兼業を明かす|経理の兄|実はな、兄ちゃん、経理と兼業やねん。（名札を裏返す）はい、経理です。|副業の届け出してへんやろ！|お金の話で|経理に逃げる兄||経理さん、兄貴に代わって。|0',
 encore:'いつもの逃げ|経理の兄|何回も言うけど、お金の話は経理に。（名札を裏返す）はい、経理です。|一回目から逃げとるやろ！|お金の話で|経理に逃げる兄||経理さん、兄貴に代わって。|0',
 rageFlip:'キレて逃げる|経理の兄|弟に金の話させる会社があるか！ （机をたたく）……あ、うちか。（名札を裏返す）経理です。|自分でキレて自分で受付すな！|お金の話で|経理に逃げる兄||経理さん、兄貴に代わって。|0',
 persona:'別人を名乗る|経理の兄|（名札を裏返す）経理の者です。兄とは顔がよう似てるだけです。|名札一枚で他人になるな！|お金の話で|経理に逃げる兄||経理さん、兄貴に代わって。|0',
 rush:'浪費を畳みかける|弟の無駄遣い|また駅前のガチャか。先週もカニ、その前もカニ、その前の前もカニ！|俺のガチャ履歴、全部覚えてる！|弟の|無駄遣いに詳しい兄||カニはもうええわ。|0',
 reverse:'弟の席に座る|弟の座を奪う|（椅子を移る）ほな僕が弟やるわ。お兄ちゃん、前借りってどうやるん？|弟の席に先に座るな！|前借り目当てで|兄弟が逆転||いったん兄貴に戻って。|0|1',
 bossy:'兄として却下|前借りを拒否|前借り？ うちは兄の決裁が要る。兄は僕や。却下。|一人で決裁まで済ますな！|お金の話になると|他人に戻る兄||却下早いなあ。|0',
 lecture:'お金を説く|前借りを拒否|ええか。前借りいうのは、来月の自分から借金することや。来月の君、泣いてるで。|来月の俺に会うてきたんか！|お金の話になると|他人に戻る兄||来月の僕には謝っとくわ。|0',
 small:'金額を刻む|一分の前借り|はい、一分ぶん。今のやりとりでもう一分たったから、返して。|一回財布から出した意味！|一分ずつしか|貸してくれない兄||せわしないなあ。|0'
});
jobSet('family1',6,{
 poker:'年齢を審査|長男の年齢制限|今の長男より一秒でも早く生まれてたら書類は通ります。|締め切り、何十年前や！|長男の採用は|生まれた順||年齢で決まるんか。|1',
 ride:'兄を降格|兄が次男に|ええよ。僕、今日から次男で。荷物どけます。|長男専用の机あったん！？|弟に|長男の席を譲る兄||ほな僕、長男やね。|1|1',
 tease:'甘えを指摘|末っ子の癖|ほら、もう僕の唐揚げ見てる。そういうとこ末っ子やねん。|面接に弁当持ってくる兄もどうや！|唐揚げで|末っ子だと見抜く兄|||1'
});
jobSet('family2',6,{
 poker:'本名で呼ぶ|昔から様付け|採用ご担当者様。年賀状もそれで届いた。|小学生の俺に何送ってんの！？|小学生の頃から|採用担当扱い|||2',
 ride:'昔に戻る|二人のあだ名|君が右、僕が左。二人並んだ時だけ名前呼ばれててん。|二人で一人扱いやったんか！|あだ名まで|二人で一組||ほな左、次な。|2',
 tease:'癖を暴く|給食の二周目|「おかわり」。まだいただきますの前やのに。|先に並んどきたかったんや！|食い意地まで|覚えている兄|||2'
});
jobSet('rest0',6,{
 poker:'無音を審査|無言の減点|……今、一点引きました。理由は音が出るんで言えません。|減点に納得できへん音、出るぞ！|減点理由も|無音の面接||もう採点終わり。|0',
 ride:'気配を消す|姿まで消す|（机の下へ）僕も一緒に消えますね。|音だけでええって！|静かにしすぎて|姿まで消す||出てきて。|0',
 tease:'眉毛を叱る|眉毛の騒音|その眉毛、もうちょっと静かに上げて。|そんな剛毛ちゃうわ！|眉毛にまで|静けさを求める|||0'
});
jobSet('rest1',6,{
 poker:'夢を照合|夢の受付番号|夢の受付番号、覚えてます？ 数字のあとに色と匂い。|夢のくせに認証厳しいな！|夢にも|受付番号|がある||1',
 ride:'夢で再会|夢の続き|あの時の！ さっきまで一緒に空飛んでたやん。|着地したとこが面接会場かい！|夢で|一緒に空を飛んだ二人|||1',
 tease:'寝坊を叱る|夢に遅刻|一時間遅刻です。こっち九時から寝てたんやで。|寝つきの差は大目に見て！|夢にまで|遅刻する応募者|||1'
});
jobSet('rest2',6,{
 poker:'休憩を申請|面接官の休暇届|（紙を渡す）仮眠の申請です。そこにハンコを。|承認する側になってる！|応募者に|仮眠を申請する面接官||しょうがないなあ。|2|1',
 ride:'子守を頼む|応募者の子守歌|じゃあ一曲だけ、子守歌お願いしてもいい？|背中トントンで勘弁してくれ。|応募者に|子守を頼む面接官|||2|1',
 tease:'声のせいに|眠くなる声|君、志望動機の時だけ、ええ低音出すよね。|寝かすために練習してへん！|応募者の|声で眠くなる面接官|||2'
});
const jobFinals={
 '経理の兄':'経理さん。僕、弟に受かりました？|兄から預かっています。|伝言かい。|兄のハンコと経理のハンコ、両方要るねん。|右手から左手に渡せ！|（名札を裏返す）兄です。経理の者が前借りしたまま帰りません。|お前が持ち逃げしたんかい！',
 '兄のへそくり':'兄ちゃん、さっきのお小遣いで買い物してきたで。|何買ったん？|兄ちゃんの分もあるよ。|（袋をのぞく）あ、僕が好きなプリン、二つ。|兄弟で一個ずつや！|（袋をのぞく）新しい財布や！ ……中身、入ってへんで。|あんたが全部くれたからや！',
 '弟の無駄遣い':'（手を出す）兄ちゃん、ダブったカニ、一個あげるわ。|あ、ありがとう。|大事にしてな。|（机の引き出しを開ける）……三匹目や。|兄弟で同じとこ回してる！|（名札をカニにつける）採用です。|俺より先にカニが就職した！',
 '弟の座を奪う':'弟に戻りたいんやったら、僕が面接するで。志望動機は？|兄に甘えたいです。|正直やね。|履歴書のここ、希望する兄の年収、書いときました。|こっちまで審査すな！|（手を出す）では面接の交通費、来年の帰省の分まで。|まだ前借り狙ってるやん！'
};
const jobLabels={
 family:[['弟を募る','全員兄弟に','昔を語る'],['残業代を渋る','年俸を包む','母に預ける'],['母に任せる','冷蔵庫で管理','仮病を暴く'],['洗濯を頼む','法事に呼ぶ','補助輪を取る'],['母を助ける','長男を試す','運動会の話'],['保証人を頼む','親戚を集める','背比べをする']],
 rest:[['定時に寝る','寝て稼ぐ','見守る'],['寝息で点呼','夢で会議','添い寝する'],['物音を叱る','夢を経費に','歌であやす'],['音を消す','夢で名刺交換','枕を縫う'],['忍び足で昇進','夢で社長に','寝相を見張る'],['着信を予知','夢で納品','子守を頼む']],
 family0:['前借りを断る','経理に逃げる','出費を避ける','弟に頼る','兄を仮登録','世帯主を譲る'],
 family1:['空きを待たす','三つ子を募る','母を立てる','推薦を頼む','茶碗を増やす','他人扱い'],
 family2:['就活に戻す','兄を自慢','兄を夢見る','弟に抜かれる','結び目を直す','写真を分ける'],
 rest0:['やる気を注意','心の声を聞く','息を止める','無音で叫ぶ','耳打ちする','口で伝える'],
 rest1:['交通費を出す','夢で一次通過','隣で寝る','辞表を撤回','二度寝で更新','夢を本物に'],
 rest2:['心配しすぎる','膝を借りる','背中を頼む','寝言で褒める','音を録る','次の人を呼ぶ']
};
function jobMove(c,b){
 const own=ownMove(c,b);
 if(own)return own;
 // No line written for this question: the card still speaks for itself, never for another card.
 const iv=b.iv,r=ivRoute(c,b);
 if(!r||r.straight||r.special||echoKinds[c.id])return;
 if(['basicBoke','big'].includes(c.id)||(c.id==='tease'&&iv.early))return;
 return voiceMove(c,b,r.lane);
}
function ownMove(c,b){
 const iv=b.iv;
 if(liveSpecials[c.id])return specialMove(c,b);
 if(iv.follow)return iv.follow.moves[c.id]&&!['basicBoke','big'].includes(c.id)?iv.follow.moves[c.id]:c.id==='zureCash'||voiceIdSet.has(c.id)?undefined:followChoice(c,b);
 if(iv.free){
  const f=ivFreeTopics[packIdx()],r=ivRoute(c,b),group=r&&freeGroup(r.lane);
  if(f?.moves[c.id])return f.moves[c.id];
  // 面接の「最初のボケで決める」は質問が違うので、面接用の台詞は借りない
  const x=f&&group&&jobMoves.get(group+':0:'+c.id);
  return x&&{...x,group,lane:r.lane};
 }
 if(b.final&&iv.pivot)return swapMoves.get(iv.key+iv.path+':'+c.id);
 // The last question has its own card lines, unless a dedicated ending replaced it.
 if(b.final&&!b.prompt.endsWith(ivFinish[iv.key][iv.path][3].split('|')[0]))return;
 return jobMoves.get((iv.early?iv.key:iv.key+iv.path)+':'+iv.turn+':'+c.id);
}
const voiceIdSet=new Set(['small','imitate','persona','confess','bossy','lecture','rageFlip','praise','anger','exaggerate','rush','reverse','ride','poker','tease']);
function ivHint(c,b=s?.beat){
 if(!c)return '';
 if(c.id==='zureCash'&&s.tension<23)return 'ズレ待ち';
 if(c.id==='reopen')return s.history.at(-1)&&s.history.at(-1).fit<.6?'今が使い時':'スベった後';
 if(!b?.iv)return liveSpecials[c.id]?.[0]||looseHints[c.id]||voiceHints[c.id]||sideHints[c.id]||'';
 if(echoKinds[c.id]&&b.iv.free)return s.history.some(x=>x.fact)?looseHints[c.id]:'まだ話がない';
 if(echoKinds[c.id]&&!b.iv.free){
  const src=ivEchoSource(c.id,b);
  if(!src)return 'まだ話がない';
  if(echoKinds[c.id]==='back')return [...src.x.fact].length<=9?src.x.fact:'前半の話を戻す';
  const punch=echoPunch(src.x);
  if(/お忘れなく。$/.test(punch))return [...src.x.fact].length<=9?src.x.fact:'さっきの話を重ねる';
  const cut=[...punch.replace(/[。！？「」]/g,'')];
  return '「'+(cut.length>8?'…'+cut.slice(-7).join('').replace(/^[…、。]+/,''):cut.join(''))+'」';
 }
 const r=ivRoute(c,b),iv=b.iv,t=iv.turn;
 if(!r)return ({song:'突然歌う',dance:'踊り出す',cry:'泣き出す',whisper:'声を潜める',count:'数え出す',ask:'聞き返す',sleep:'寝てしまう',retract:'取り消す'})[c.id]||sideHints[c.id]||'';
 if(r.special)return '今だけ';
 if(r.straight)return b.final?'話を締める':'素直に答える';
 const move=jobMove(c,b);
 if(move)return move.hint;
 if(b.final)return iv.modes[r.lane].hint||jobFinishHint(iv,r.lane);
 if(iv.free)return (ivFreeTopics[packIdx()]?.hints||['弟を募る','寝て稼ぐ','昔を語る'])[r.lane];
 if(iv.early)return jobLabels[iv.key][t][r.lane];
 return jobLabels[iv.key+iv.path][(t-6)*2+r.lane];
}
const jobBook={
 '経理の兄':['お兄ちゃんは本日お休み','弟が前借りを頼んだ途端、兄は経理の人になった。','名札を裏返すだけで、家族と会社を使い分ける兄のずるさが見えました。'],
 '兄のへそくり':['給料より先にお小遣い','面接のはずが、兄が自分の財布を開くことに。','「足りる？」の一言で、本気で弟を心配する兄に見えてくるのがいいですね。'],
 '弟の無駄遣い':['面接と、ダブったカニ','弟の前借りから、兄弟のガチャ事情が発覚。','初対面でカニのダブりまで知ってる。急に二人の生活が見えました。'],
 '弟の座を奪う':['弟の席、空いてますか','前借りできるのがうらやましくて、兄まで弟を志願。','椅子を移るだけで、兄が弟になりたがる理由まで伝わります。']
};
function jobReview(){
 const h=s.history, parts=h.filter(x=>x.cue?.iv&&x.fit>=.65);
 const beats=parts.filter(x=>x.fact&&x.cue.t<9),first=beats[0],last=parts.find(x=>x.cue.t===9);
 const source=last?.cue.source!=null?beats.find(x=>x.cue.t===last.cue.source):null;
 const middle=beats.filter(x=>x.cue.t>=6),flip=middle.find(x=>x.cue.flip);
 const focus=middle.find(x=>jobBook[x.fact]);
 const group=(middle[0]||first)?.cue.group;
 const motif=beats.filter(x=>x.cue.t<6),path=middle[0]?.cue.path??ivDominant(motif);
 const title=(ivGroupText[group]||ivGroupText.family).titles[path];
 const summary=x=>{
  const text=({'弟の無駄遣い':'弟が集めているカニの話に','経理の兄':'名札を返して経理に逃げる兄','兄のへそくり':'前借りのはずが兄の小遣いに','弟の座を奪う':'得だと気づいた兄も弟を志願','弟を募集':x.line.includes('採用されたら')?'初対面で兄貴ヅラする面接官':'社員よりも弟が欲しい面接官'})[x.fact];
  return text||(situationFacts.get(x.fact)||x.fact||x.cue.intent).replaceAll('|','');
 };
 const steps=new Map();
 const quotes=x=>x.line.replace(/（[^）]*）/g,'').trim()||x.line;
 function add(x,label){
  if(x&&x!==last&&x!==flip&&x.fact)x=h.find(y=>y.cue?.iv&&y.fact===x.fact&&y.fit>=.65)||x;
  if(!x||steps.has(x.cue.t))return;
  const text=x===last?'「'+quotes(x)+'」':summary(x);
  // Two scenes with the same description read as one in the recap.
  if([...steps.values()].some(v=>v.text===text))return;
  steps.set(x.cue.t,{turn:x.cue.t,label,text,gain:x.gain,back:x===last&&source?summary(source):''});
 }
 add(first,'設定');
 if(source!==first&&source?.cue.t<6)add(source,'仕込み');
 add(focus||flip,'転換');
 if(middle[0]&&middle[0]!==flip)add(middle[0],middle[0]===first?'設定':'展開');
 if(flip&&flip!==first)steps.set(flip.cue.t,{turn:flip.cue.t,label:'逆転',text:summary(flip),gain:flip.gain});
 add(last,source?'回収':'オチ');
 if(focus){
  for(const x of middle)if(steps.size<5)add(x,x.cue.t===8?'発展':'展開');
 }
 if(steps.size<5){
  const extra=motif.filter(x=>!steps.has(x.cue.t)).sort((a,b)=>b.gain-a.gain)[0];
  add(extra,extra?.cue.path===first?.cue.path?'深掘り':'広がり');
 }
 if(steps.size<5)add(middle.find(x=>!steps.has(x.cue.t)),'展開');
 // What the player built in turns 2-6 stays in the recap: a run of three or
 // more connected exchanges, or a performance the partner picked up.
 const run=ivBuiltRun(motif);
 const pickAt=h.findIndex((x,i)=>i<6&&!x.cue?.iv&&x.fact&&x.fit>=.65&&D(x.id).cat==='奇行');
 const shown=new Set([...steps.values()].map(v=>v.text));
 const runEnd=run&&[...run].reverse().find(x=>!shown.has(summary(x)));
 const built=run?{turn:run.at(-1).cue.t,label:'積み重ね',text:runEnd?run.length+'回つないで、'+summary(runEnd):'同じ設定を'+run.length+'回重ねた'}:
  pickAt>=0?{turn:pickAt,label:'拾い',text:'相方が拾った「'+(situationFacts.get(h[pickAt].fact)||h[pickAt].fact).replaceAll('|','')+'」'}:null;
 if(built&&!steps.has(built.turn)){
  if(steps.size>=5){
   // Earlier asides give way first; the turn and the late build stay.
   const order=['深掘り','広がり','発展','展開'];
   const spare=[...steps.values()].filter(v=>order.includes(v.label)).sort((a,b)=>order.indexOf(a.label)-order.indexOf(b.label)||b.turn-a.turn)[0];
   if(spare)steps.delete(spare.turn);
  }
  if(steps.size<5)steps.set(built.turn,{...built,gain:0});
 }
 const items=[...steps.values()].sort((a,b)=>a.turn-b.turn);
 if(!first){
  const best=h.map((x,i)=>({x,i})).sort((a,b)=>b.x.gain-a.x.gain)[0];
  const plain=h.every(x=>x.id==='basicPass'||x.id==='serious');
  return {title:plain?(packIdx()===2?'まじめな採用面接':'まじめなやりとり'):(packIdx()===2?'寄り道だらけの面接':'寄り道だらけの漫才'),line:plain?'相手の質問に、最後までまっすぐ答えた二人。':'今回は、一つの設定を重ねる前に話が移っていきました。',items:best&&!plain&&best.x.gain>0?[{turn:best.i,label:'見せ場',text:best.x.line,gain:best.x.gain}]:[],note:'次は最初の質問で「軽くボケる」を試してみて。相方がその設定をどう拾うか、聞いてみましょう。'};
 }
 const book=focus&&jobBook[focus.fact];
 const linked=source&&source===focus;
 const lastText=beats.at(-1);
 // The player's own first half opens the story line when a dedicated turn follows.
 const opener=book&&first&&first.cue.t<6?summary(first)+'。やがて、':'';
 const line=opener+(book?.[1]||'')||(beats.length>1&&summary(first)!==summary(lastText)?summary(first)+'。やがて、'+summary(lastText)+'。':summary(first)+'。');
 const note=book?.[2]||(source?'「'+innerQuote(source.fact)+'」が最後のひと言につながりました。':flip?'「'+innerQuote(flip.fact)+'」で、二人の立場が入れ替わったのが見どころです。':'「'+innerQuote(first.fact)+'」を最後にもう一度拾うと、最初と最後がつながります。');
 const ending=last&&source&&linked?({
  '弟の無駄遣い':'ガチャの話が最後のひと言にもつながっています。',
  '経理の兄':'名札一枚で最後まで話がつながりました。',
  '兄のへそくり':'最初に渡したお小遣いが最後まで効いています。',
  '弟の座を奪う':'最後の面接まで、兄と弟の逆転が効いています。'
 })[focus.fact]||jobBook[focus.fact]?.[3]||'':'';
 const buildNote=built&&items.some(x=>x.label===built.label)?(built.label==='積み重ね'?'前半の積み重ねも、二人の関係を固めていました。':'相方が拾った寄り道も、ちゃんと笑いになっています。'):'';
 // A last line that returns a first-half setup is named in the subtitle.
 const early=source&&source.cue.t<6&&last?.cue.special;
 const callNote=early&&book?'前半の「'+summary(source)+'」が、最後のひと言で返ってきました。':'';
 const sub=early?'前半の「'+summary(source)+'」をオチで回収':run?'前半'+run.length+'回の積み重ねから':pickAt>=0?'相方が拾った寄り道から':'';
 return {title:book?.[0]||(beats.length>1&&motif.some(x=>x.cue.path===path)?title:first.fact),sub,line,items,note:note+(callNote||ending||(book?'':buildNote))};
}
function ivBuiltRun(motif){
 let best=null,cur=[];
 for(const x of [...motif].sort((a,b)=>a.cue.t-b.cue.t)){
  const prev=cur.at(-1);
  cur=prev&&x.cue.t===prev.cue.t+1&&x.cue.path===prev.cue.path?[...cur,x]:[x];
  if(cur.length>=3&&(!best||cur.length>best.length))best=cur;
 }
 return best;
}
// Topics without the interview engine: read the structure from the facts that
// were actually spoken and from what each answer called back.
function topicReview(){
 const h=s.history,topic=packs[packIdx()]?.title||'';
 const clean=t=>(t||'').replaceAll('|','');
 // Facts about the performers themselves (a habit, who gets teased) are not the act's story.
 const said=h.map((x,turn)=>({...x,turn})).filter(x=>x.fact&&x.fit>=.65&&!/…$/.test(x.fact)&&!/レン|ユウ|相方の癖/.test(x.fact));
 if(!said.length)return null;
 const text=x=>clean(situationFacts.get(x.fact))||x.fact;
 const last={...h.at(-1),turn:h.length-1};
 const back=[...said,last].reverse().find(x=>x.recalled&&said.some(y=>y.fact===x.recalled&&y.turn<x.turn-1));
 const source=back&&said.find(y=>y.fact===back.recalled);
 const best=[...said].sort((a,b)=>b.gain-a.gain)[0],first=said[0];
 const steps=new Map(),add=(x,label,t,back='')=>{if(!x)return;t=t||text(x);if(!steps.has(x.turn)&&![...steps.values()].some(v=>v.text===t))steps.set(x.turn,{turn:x.turn,label,text:t,gain:x.gain,back})};
 add(first,'設定');
 if(source&&source!==first)add(source,'仕込み');
 for(const [label,lo,hi] of [['展開',3,5],['転換',6,8]]){
  const pick=said.filter(x=>x.turn>=lo&&x.turn<=hi).sort((a,b)=>b.gain-a.gain)[0];
  add(pick,label);
 }
 if(back)add(back,'回収','「'+castText(back.line)+'」',text(source));
 else if(last.fit>=.65)add(last,'オチ','「'+castText(last.line)+'」');
 const items=[...steps.values()].sort((a,b)=>a.turn-b.turn).slice(0,5);
 const title=best.fact.length<=14?best.fact:first.fact;
 const sub=source?(source.turn<6?'前半の':'')+'「'+text(source)+'」をオチで回収':'';
 const line=first!==best?text(first)+'。やがて、'+text(best)+'。':text(first)+'。';
 const note=source?'「'+text(source)+'」が最後に戻ってきて、一本のネタにまとまりました。':
  '「'+text(first)+'」を最後にもう一度拾うと、最初と最後がつながります。';
 return {title,sub,line,items,note,topic};
}
function stageReview(){return s.history.some(x=>x.cue?.iv)?jobReview():topicReview()}
// How far the opening went: later scenes on the list that answered an earlier
// setup. This counts links that were played, not how funny or distant they are.
function growthSteps(items){
 return items.filter(x=>x.turn>=3&&['展開','発展','転換','逆転','回収'].includes(x.label)&&s.history[x.turn]?.recalled).length;
}
// The biggest laugh, set against the plain answer the same question had.
function laughGap(turn){
 const x=s.history[turn],bare=t=>castText(t||'').replace(/（[^）]*）/g,'').trim();
 if(!x||x.gain<=0)return '';
 const line=bare(x.line)||castText(x.line),plain=bare(x.normal);
 const row=(k,name,t)=>t?`<span class="gap-${k}"><small>${name}</small>${esc(t)}</span>`:'';
 return '<div class="job-gap">'+row('ask','フリ',castText(x.asked||''))+(plain&&!line.includes(plain.replace(/。$/,''))?row('plain','普通なら',plain):'')+row('boke','ボケ',line)+row('reply','ツッコミ',castText(x.reply))+'</div>';
}
// One thin bar per turn. Gold is the biggest laugh, mint is a turn on the list.
function laughWave(items,peak){
 const gains=s.history.map(x=>Math.max(0,x.gain)),max=Math.max(...gains);
 if(max<=0)return '';
 const on=new Set(items.map(x=>x.turn));
 return `<div class="job-head"><b>ウケの波</b></div><div class="job-wave">${gains.map((n,i)=>`<button type="button" data-turn="${i}" class="${i===peak?'peak':on.has(i)?'on':''}" aria-label="${i+1}ターン目 ${n}点を再生"><i style="height:${Math.max(3,Math.round(n/max*44))}px"></i><small>${i+1}</small></button>`).join('')}</div>`;
}
function jobRecap(v){
 if(!s.history.length)return '';
 const r=stageReview();
 if(!r)return '';
 const peak=v?.best?v.best.turn:s.history.reduce((a,x,i)=>x.gain>s.history[a].gain?i:a,0),gap=laughGap(peak);
 const items=[...r.items];
 if(gap&&!items.some(x=>x.turn===peak))items.push({turn:peak,label:'見せ場',text:'ここが一番ウケた'});
 items.sort((a,b)=>a.turn-b.turn);
 const grown=growthSteps(r.items);
 const rows=items.map(x=>{
  const top=gap&&x.turn===peak;
  // The open row already quotes the line, so its heading says what came back.
  const text=top&&/^「/.test(x.text)?(x.back?'「'+innerQuote(x.back)+'」に戻ってきた':'最後のひと言'):x.text;
  return `<div class="job-step${top?' top':''}"><button type="button" data-turn="${x.turn}" aria-label="${x.turn+1}ターン目の${x.label}を再生"><b>${x.label}</b><span>${esc(text)}<small>${x.turn+1}ターン目${top&&x.label!=='見せ場'?'・一番ウケた':''}</small></span><i aria-hidden="true">▶</i></button>${top?gap:''}</div>`;
 }).join('');
 return `<section id="jobRecap"><header><b>今回の笑いの構造</b>${items.length?'<small>タップでその場面を再生</small>':''}</header>
 <h3>『${esc(r.title)}』</h3>${v?.style?`<div class="job-style"><small>ふたりの芸風</small><b>${styleType(v.style)[0]}</b><p>${styleType(v.style)[1]}<span>今回は${esc(v.style.detail)}</span></p><em>人呼んで「${esc(v.style.title)}」</em></div>`:''}
 ${gap?laughWave(items,peak):''}
 ${items.length?`<div class="job-head"><b>ネタの構成</b>${grown>1?`<span>設定から${grown}段ふくらんだ</span>`:''}</div><div class="job-chapters">${rows}</div>`:`<p>${esc(r.line)}</p>`}
 <p class="job-note"><b>ネタ講評</b>　${esc(r.note)}</p></section>`;
}
// Offering one of the existing actions only if the hand lacks a second,
// clearly different reply. The original card returns after this exchange.
function jobGuest(){
 const iv=s.beat.iv;
 if(!iv||iv.turn!==6||!iv.past)return null;
 const present=new Set(s.hand.filter(Boolean).map(c=>c.id));
 const choices=['ride','tease','poker'];
 if(choices.filter(id=>present.has(id)).length>=2)return null;
 const id=choices.find(id=>!present.has(id));
 return {id,guest:true};
}
const finishAngles={
 '経理の兄':'ハンコを求む|兄を呼び戻す',
 '兄のへそくり':'中身をのぞく|財布を調べる',
 '弟の無駄遣い':'収集癖を暴く|カニを面接',
 '弟の座を奪う':'年収を聞く|交通費をねだる',
 '兄が給料を管理':'暗証番号の話|母に預ける|母に隠す|借金を託す',
 '休暇届は冷蔵庫':'磁石を探す|休みを奪う|磁石で買収|冷蔵庫を買う',
 '昔の自転車':'後ろを持つ|手を放す|弟を疑う|補助輪に頼る',
 '静かな目覚まし':'時刻を告げる|自分で起こす|起床を頼む|耳を塞ぐ',
 '夢の会議室':'欠席を責める|客席を巻き込む|起床を願う|料金を請求',
 '枕を採寸':'終電を聞く|親に挨拶|高さをねだる|左右で選ぶ',
 '残業は兄の頼み':'家族割にする|一緒に残る|利息を取る|封筒を渡す',
 '給料はお年玉':'余興を頼む|挨拶をさせる|兄もねだる|自分で包む',
 '弟を募集':'正月に誘う|母を巻き込む|小遣いをねだる|面接を受ける',
 '幼い頃の記憶':'成長を喜ぶ|母を呼ぶ|嘘をつく|他人に戻る',
 '定時に寝る':'早寝を求める|遅刻を叱る|夜更かしする|学校を休む',
 '睡眠が業務':'給料を数える|瞬きを査定|寝不足を告白|夢だと明かす',
 '添い寝研修':'交代する|絵本を頼む|父を求める|小遣いを渡す',
 family0:'自腹を切る|転職を勧める|前借りを頼む|面接を交代',
 family1:'家に迎える|母に報告|仮採用にする|長男を志願',
 family2:'動機を告白|写真を合わせる|昔を思い出す|他人のふり',
 rest0:'喜びを抑える|社長を交代|紙で抗議|マイクを撤去',
 rest1:'夢に届ける|内定を消す|別れを告げる|寝言で愚痴る',
 rest2:'引き止める|起床を頼む|続きをせがむ|父と呼ぶ'
};
function jobFinishHint(iv,lane){
 const key=iv.seed?.fact||iv.key+iv.path;
 const words=finishAngles[key]?.split('|');
 return words?.[lane+(iv.pivot&&words.length===4?2:0)]||'話を締める';
}
function jobQuestion(iv){
 return ivGroupText[iv.key].question[iv.path];
}
jobSet('family0',7,{
 ride:'肩代わり|兄の肩代わり|怒られる時は僕が代わりに行くよ。で、誰に何したん？|俺、もう何かやった前提やん！|弟の代わりに|謝りに行く兄|',
 poker:'経費で落とす|経費の兄心|何でもするよ。領収書の宛名、会社で頼むね。|自腹切る気ないやん！|兄の優しさは|会社の経費|',
 tease:'自立を促す|弟の自立|まずは自分で靴ひも結ぼか。ずっと足出して待ってるけど。|そこまで弟やってへんわ！|弟を|子供扱いする兄|',
 small:'傘を貸す|半分の傘|雨降ったら、そっち側だけ傘入れたる。|相合い傘くらい普通にせえ！|傘を|半分だけ貸す兄|'
});
jobSet('family0',8,{
 ride:'続柄を足す|兄と上司|斜線引いて上司も足しといて。家で怒る時はこっちやから。|家こそ兄でおれ！|家に帰ると|上司になる兄|',
 poker:'証明を求める|兄弟の証明|続柄を証明できる写真、一枚ある？ 今撮ろか。|今から家族写真作るな！|履歴書用に|家族写真を撮る兄|',
 tease:'字を直す|弟の誤字|お前それ「兄」やない、「只」や。|タダで働かす気やから手が勝手に！|兄のつもりが|タダ働き|',
 small:'仮の兄にする|仮の兄|かっこ仮、って付けといて。|兄にも試用期間あるんか！|履歴書には|仮のお兄ちゃん|'
});
