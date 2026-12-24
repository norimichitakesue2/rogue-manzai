'use strict';
// Two playable approaches per topic. The last choice keeps the original improvisation.
// Each row: intention, partner's pitch, shared premise, two first answers,
// follow-up (straight / light / big), one live card, closing beat.
const rehearsalBook=[
[
`駅が近すぎる家|ほな駅からの距離、どこまで縮められるか聞くわ。|一歩を節約|駅から一歩です。ちょっと大股で。|ちょっとの幅、見せてもらえる？|改札の内側に建てました。|家帰るたびに入場券いるやん！|そんな近かったら、朝は何時に家出たらええの？|発車の五分前で十分です。|余裕あるな。|発車のベルを目覚ましに。|起きてからが忙しいわ！|靴履く間に目的地です。|家ごと走ってない？|一歩で乗る|（足を開く）右足はリビング、左足は急行です。|出発したら股裂けるぞ！|あの急行に置いた左足、どうなった？|ちゃんと戻しました。|ほな両足で帰ろか。|足だけ先に出社しました。|上半身は遅刻や！|ただいま、右足に合わせて全線見合わせです。|お前の股下で運行すな！`,
`大家が近すぎる家|大家さんの距離感、ちょっとずつ探ってくで。|大家のお迎え|駅には大家さんが迎えに来ます。毎晩。|頼む前から来るんや。|駅の改札で大家さんが両手広げて待ってます。|実家でもそこまでせんぞ！|毎朝、駅まで送ってもくれるん？|ええ、玄関で待ってます。|親切やな。|大家さんが寂しがるんで、振り返ってあげてください。|初登校か！|手ぇつないで会社の席まで。|上司に何て説明すんねん！|見送らせる|（手を振る）大家さん、もうええから！ 乗らんでええから！|同じ電車乗ってきた！|結局、あの大家さんはどこまでついて来るん？|駅まででええと伝えます。|それがええわ。|今、そこの袖で待ってます。|楽屋まで来てるんかい！|（客席に）大家さん、帰りは二人分お願いします！|俺まで送ってもらうんかい！`],
[
`原価を気にする|安いもん頼んだら、店がどこまでケチるか見たるわ。|一粒のごはん|お試しサイズのごはんです。一粒から。|試すにしても少ないわ！|米一粒の食べ放題です。おかわりも一粒ずつ。|腹減る方が早いわ！|その一粒、注文して何分で出てくる？|すぐお持ちします。|それは早いな。|もうお皿に。白いんで見えにくいですけど。|黒い皿で出せや！|田植えからですので、秋には。|一粒のために春から待つんか！|米を運ぶ|（ピンセットで）息、止めてくださいね。……あっ。|飛んだ！ 俺の昼飯！|さっき飛んだ俺のごはん、見つかった？|新しいの、お持ちしました。|今度は丼で頼むわ。|お客様のほっぺに。|もう食べたみたいになってる！|床に落ちた分は、お子様ランチに育てます。|店ん中で稲作すな！`,
`料理に感情移入|じゃあ俺、料理の気持ちも聞いて注文するわ。|人見知りのバーグ|人見知りのハンバーグです。目玉焼きの下にいます。|隠れてんのか、あれ！|ハンバーグが恥ずかしがって、厨房から出てきません。|おすすめして大丈夫か？|そのハンバーグ、何分くらいで出てこられそう？|少しだけお待ちください。|ゆっくりでええよ。|今、ドアの隙間からこっち見てます。|目玉焼き越しに？|うちに慣れるまで三か月は。|保護猫やんけ！|説得する|（小声で）大丈夫、怖い人ちゃうよ。ナイフ置いてくれたし。|食う気はあるぞ！|あのハンバーグ、俺に慣れてくれた？|やっと出てきました。|いただきます。|はい。膝の上で寝てます。|もう食われへんやん！|帰りたくないって、お客様のお弁当箱に。|自分からテイクアウトされた！`],
[
`休むことに全力|働く気満々で行くから、そっちは休みを勧めてや。|昼寝が仕事|昼寝の時間だけは残業できます。|何時に起きたらええねん！|寝てる間だけ給料が出ます。|夢のような会社やな！|新人研修も寝てたらええんですか？|まずは休み方から教えます。|大事ですもんね。|初日は枕に名前を書きます。|お昼寝の時間や！|一度寝たら起きるまで試用期間です。|起きた瞬間クビとかないよな？|寝言で指示|（寝言で）その件……一晩、寝かせて……。|起きて決裁せえ！|寝言で指示出すあんた、俺の採用は？|明日、ご連絡します。|お待ちしてます。|（寝言で）来週から……おやすみなさい。|出社してええんか？|（飛び起きる）えっ、面接？ 夢やなかったん？|俺の人生かかってんねん！`,
`やたら家族扱い|家族みたいな会社か。ちょっと内情聞かせてや。|家族の会社|社員は全員、下の名前に「ちゃん」付けです。|社長もちゃん付け？|採用されたら僕の弟です。|雇用契約で兄貴できるんか！|その家族みたいな会社、新人研修は？|先輩について仕事を覚えます。|そこは普通やね。|まず親戚の顔と名前から。|正月に試験あるやつや！|お母さんのスマホを直せたら独り立ちです。|家の用事やん！|母を呼ぶ|お母さーん！ この子、今日ごはん食べてくって！|まだ一次面接やで！|で、さっきのお母さん、採用について何て？|もう一度会いたいそうです。|二次面接ですね。|茶碗買い足したそうです。|採用の伝え方あったかいな！|うちはダメやけど、お隣さんが欲しいって。|町内で人事異動すな！`],
[
`ひとりにさせない|俺は静かに休みたい客や。どこまで世話焼いてくるん？|仲居も一緒|一人部屋です。僕も時々のぞきます。|そっとしといてや。|相部屋です。僕と。|一人で予約した言うてるやん！|荷物だけ運んで、帰ってくれます？|はい、お部屋までお運びします。|助かります。|じゃあ僕の荷物はいったん廊下に。|持ってきてたんかい！|わかりました。僕も荷物として運ばれます。|そういう意味ちゃう！|荷物になる|（正座して）取っ手はこの辺です。|俺が仲居さん運ぶんかい！|荷物になった仲居さん、帰りはどうする？|玄関でお見送りします。|そこでお別れな。|駅のロッカーまでで大丈夫です。|まだ荷物やってんの？|（伝票を貼る）明日の午前中、ご自宅に伺います。|着払いだけはやめて！`,
`全部が温泉|部屋まで温泉づくしか。普通の設備から聞いてくで。|湯の出る部屋|空いてます。部屋の蛇口、両方とも温泉です。|水の方も？|はい。お部屋にも肩までお湯張ってます。|どこで寝んねん！|その部屋、荷物は濡れへんように運べます？|防水の袋をご用意します。|そこは安心や。|はい。ちょっと湯気のにおいはつきます。|もう蒸されてるやん！|いったん脱水にかけてからお返しします。|先に濡らすな！|桶で流す|（桶を押す）お荷物、先にお部屋へ流しときますね。|流れるプールやん！|桶で流した俺の荷物、どこ行った？|脱衣所でお預かりしてます。|よかったわ。|今ちょうど二周目です。|一周目で取って！|先にチェックアウトして、もう川下の駅です。|俺より旅慣れてるやん！`],
[
`帰る気満々|せっかくの無人島やで。どれぐらい滞在する気なん？|帰りの切符|帰りの切符。なるべく早い便の。|行く気ある？|帰りの切符。着いた船にそのまま乗ります。|折り返し乗車やん！|帰りの船までに腹減ったらどうすんの？|魚を釣ります。|ようやく島らしいな。|帰りの船の食堂、何時からですか？|旅行会社ちゃうねん！|行きの船で帰りの弁当も食べます。|一番腹減るやつや！|切符を切る|（切符を切る）こちらの切符、船内のカレー付きです。|お前が船員かい！|帰りの切符まで自分で切って、島はどうやった？|今度はゆっくり行きたいです。|次は降りてや。|海から見たらきれいでした。|上陸せえよ！|（敬礼）本日も島には寄らずに運航します。|ただの遊覧船やん！`,
`島を開店する|島で商売？ ほな、俺が最初のお客さんになったる。|営業中の札|「営業中」の札。誰か来るかも。|来たらもう無人島ちゃうぞ。|「営業中」の札。島ごと店にします。|商品より先に客探せ！|「営業中」言うても、食べもん売ってる？|獲れた魚ならあります。|新鮮やな。|日替わりで、潮の満ち引き次第です。|営業時間まで海任せか！|食べ放題です。獲れるもんなら。|それサバイバルや！|客を呼ぶ|（沖へ）仕込みの魚が来たら出しまーす！ 一名様ですかー？|魚より先に客呼ぶな！|沖で待たせてたお客さん、来たん？|ちゃんとお迎えしました。|やっと一人目や。|今、星一つつけて帰りました。|接客が引き潮や！|（札を返す）満員御礼。島、沈みます。|定員一名未満かい！`],
[
`相方を独り占め|俺の結婚式やのに、どっちが主役かわからんようにしよか。|新郎の隣|いつも通り、あなたの左です。|そっちは新婦や。|新郎と新婦の間です。|一番あかん席！|招待状にお前の肩書き、何て書いたらええ？|新郎の相方で。|そうやな。|先に組んだ方。|張り合うな！|初代パートナー。|別れたことになってる！|誓いを立てる|「健やかなるときも、スベりたるときも、隣の者」で。|それ俺らの誓いや！|スベりたるときも、って誓ってくれたよな？|もちろん、相方ですから。|頼むで。|はい。今、ちょっと揺らいでます。|今スベってんの？|（新婦に）こいつ、面白い時だけ返してください。|一番ええとこ持ってくな！`,
`ご祝儀を取り返す|ご祝儀の元、取れるか計算しながら聞いてや。|料理の特等席|料理の出入口に一番近い席で。|食う気やな。|厨房の中。ご祝儀の三万、そこで取り返す。|料理長やらせる気か！|席次表の肩書き、料理目当てって書くで？|新郎友人でお願いします。|友人でええよな。|「新郎友人・大盛り」で。|食券ちゃうぞ！|「三万円分、未提供」です。|借金みたいに言うな！|元を取る|（袋を広げる）「料理とテーブル目当て」でお願いします。|テーブルは式場のや！|あのテーブル持って帰って、元取れた？|ちゃんと返しました。|当たり前や。|送料が三万でした。|もう一回祝えたな！|今そのテーブルで、二次会の会費集めてます。|商売始めたんかい！`],
[
`挨拶にこだわる|最初の「どうも〜」やな。二人でタイミング合わせよか。|どうもの一音|「どうも」の「ど」だけ、もう一回。|細かいな！|「ど」と「う」の間に戻ります。|そこにお前入れる？|（巻き戻す）出番前の自分に、何て言う？|僕の方から合わせるよ、って。|頼むわ。|「ど」は僕が言うから。|一文字ずつ分担すんの？|今日は「う」からで。昨日「ど」言うたし。|日をまたぐ挨拶！|ハモってみる|（一人二役で）どぉ〜♪ みぃ〜♪|「どうも」が和音になった！|最初の挨拶ハモったんやから、最後もそろえよか。|せーの、ありがとうございました！|やればできるやん！|（小声で）キー、いくつですか？|まだ歌うんかい！|（指揮する）ありがとうございました、の「た」から戻ります。|一生終わらへん！`,
`未来の自分を頼る|未来のお前に助けてもらうんやな。いつ来るやろな。|未来の自分|出番の前に戻って、未来の僕を呼びます。|もうお前がおるやん。|十秒前です。未来の僕に代わりに出てもらいます。|今ここにおるのは誰？|（巻き戻す）出番前の自分に、何て頼む？|一緒に練習しようって。|素直でええな。|あと十秒だけ頑張って。|そしたらまたお前来るぞ！|僕の代わりに未来まで行ってきて。|お前が行け！|代役を呼ぶ|（袖へ）未来の僕ー！ ……今日、休みですって。|自分で断ったんか！|休んでた未来のお前、最後くらい出えへんの？|自分で締めます。|それでええねん。|今、客席で笑ってます。|暇やないか！|（袖から）どうも〜！ 十秒前から来ました！|呼ぶ方の時代間違えた！`],
[
`何でも事件にする|昨日の買い物やろ？ 俺が事情聴取したるわ。|スーパーの事件|スーパーです。現場と呼んでます。|まだ何も起きてへんぞ。|スーパーで張り込みです。半額シールの犯人を。|店員さんや！|現場で何を買うつもりやったん？|晩ごはんのお弁当です。|普通やな。|被害に遭ったカツ丼を。半額の。|お前には得やん！|証拠品の弁当、棚ごとです。|買い占めるな！|証拠を隠す|証拠は全部、胃の中です。|お前が犯人やろ！|胃袋に隠した証拠、ほかに誰か知ってる？|レジの人が見てました。|そらそうや。|口の周りに米粒が一個。|自白より早いわ！|（腹を押さえて）今、中からカツ丼が出頭しそうです。|そのまま黙秘させとけ！`,
`恋愛っぽく語る|スーパーで出会ったんやな。で、相手は誰なん？|弁当に一目惚れ|スーパーで、ある弁当と目が合って。|どこが目や？|スーパーで弁当に一目惚れして、親に電話しました。|早い、決断が！|惚れた相手、どんな弁当やったん？|のり弁です。|ええやん。|白身魚をそっと支える、ちくわの優しさ。|惚れたんそっち？|僕の好みが全部詰まった、母の手作り弁当です。|なんで売り場にあるねん！|告白する|（弁当を抱えて）この子です。……僕と一緒に、温かい家庭を。|まずレンジで温めたれ！|告白したあの弁当、返事は？|家に連れて帰りました。|よかったな。|「お早めに」って。|結婚せかされてる！|（レジの声で）ご一緒の袋でよろしいですか？|そこが結婚式かい！`],
[
`極力動かない|運動嫌いやから助かるわ。俺でも勝てそうか試そ。|座って勝負|まず座ります。できるだけ深く。|始まる前から休憩やん。|全員座ります。立ったら即引退です。|選手生命短いな！|座ったままでええなら、コートの広さは？|畳一枚で足ります。|家でできるな。|座布団一枚です。|大喜利かな？|地球全部。どうせ動かへんので。|無駄に広い！|席を譲る|ひと席ぶんです。（すっと立つ）あっ、お年寄りだ。どうぞ。|人として勝ったのに！|席を譲ったあの選手、結果は？|特別賞です。|ええ大会や。|代わりに座ったおばあちゃんが優勝です。|飛び入り強い！|立って拍手した観客も全員失格です。|感動したら負けなんかい！`,
`審判が主役|選手の俺が、審判のご機嫌うかがったらええんやな？|審判を褒める|まず審判の笛を褒めます。|そこから採点されるん？|選手全員で審判を胴上げします。|もう終わったみたいや！|審判が主役の競技、コートの広さは？|体育館くらいです。|意外と普通やね。|審判の声が届く範囲です。|体調で変わるやん！|審判の機嫌が悪い日は廊下でやります。|怒られてるやん！|笛を褒める|笛が聞こえるとこまで全部です。（拍手）今のピー、実家を思い出しました！|どんな実家やねん！|実家を思い出す笛、もう一回聞きたいわ。|次の試合でぜひ。|楽しみや。|（小声で）ピー。おかえり。|ただいま言いそうやわ！|（やかんを下ろす）お茶、入りましたよ。|実家の音、そっちか！`],
[
`解散まで段取り|解散の相談まで、きっちり進行する気やな。|解散の進行表|はい。進行表だと今が解散の相談です。|予定通りなん？|はい。解散のリハーサル、三回やりました。|誰とやねん！|ほな、その段取りやと次は何を話すん？|お互いの気持ちです。|ちゃんと話そか。|ここで僕、ちょっと泣きます。|予告すな！|解散した感想を二人で漫才にします。|解散できてへん！|カンペを出す|（紙を掲げる）ここで相方、引き止める。|俺から言い出したんやぞ！|最後のカンペ、何て書いてあるん？|「二人で一礼」です。|そこは一緒やな。|「もう一回、頭から」。|また解散すんの？|「以上、新ネタの打ち合わせでした」。|ほな本番も二人で出るやないか！`,
`未練を隠しきれない|ほな強がってみてや。俺がどこまで平気か聞くから。|平気なふり|ええよ。ちょっとだけ手つないで。|もう寂しいやん！|大丈夫。泣く用のタオル、二人分あるから。|俺の分まで！|ほんまに解散して平気なんか？|まずは理由を聞かせて。|せやな。|平気やで。明日から毎日電話するし。|今より多い！|平気やで。次の相方、もう君に決めてるし。|同じコンビや！|袖をつかむ|（袖をつかんで）ほな、元気で。|手ぇ離してから言え！|なあ、さっきからずっと俺の袖つかんでるで。|うん。もう一回、二人でやろか。|……ええよ。|この袖だけ、もらってええ？|服の方に未練あるん？|（袖を引く）ほら、出番やで。どうも〜！|解散する間もないやん！`]
].map((rows,topic)=>rows.map((row,index)=>{
 const a=row.split('|');
 if(a.length!==24)throw Error('楽屋の台本 '+topic+' / '+index+' '+a.length);
 const [title,pitch,fact]=a,id='riff'+topic+'_'+index;
 def(id,a[14],'★','展開','build',10,a[15],a[16]);
 specials.add(id);
 cardNotesById[id]='今のターン限定。「'+fact+'」を広げて、最後のフリにつなげる。';
 return {title,pitch,fact,id,a};
}));

const rehearsalPrompts=[
 ['朝ギリギリまで寝たいんです。駅から近いですか？','駅から近いですか？ 夜道、一人やと心細くて。'],
 ['給料日前なんです。安くておすすめの料理は？','今日のおすすめ、どんな料理なんですか？'],
 ['休みはしっかり取れます？ どんな会社ですか？','アットホームな職場って聞いたんですけど、どんな会社ですか？'],
 ['誰にも邪魔されんと休みたいんです。一人部屋、空いてます？','温泉が自慢の宿ですよね。今夜、一部屋空いてます？'],
 ['島で過ごすために、一つだけ持っていくなら何？','無人島で何か始めるなら、何を一つ持ってく？'],
 ['披露宴の席、決めとこか。お前どこに座りたい？','料理が自慢の式場やねん。どの席がええ？'],
 ['さっきの挨拶、やり直すならどこから？','タイムマシンで助っ人呼んでもええで。いつに戻る？'],
 ['昨日のこと、順番に聞かせて。どこで何してた？','昨日なんかええことあったん？ どこで何してた？'],
 ['体力なくても勝てるんやろ？ 最初に何やるの？','審判も見てるで。選手は最初に何すんの？'],
 ['解散の話、今ここでしてもええか？','解散の話やけど……お前、大丈夫か？']
];
function currentApproach(i){
 const plan=run?.rehearsal;
 return plan?.stage===run.stage&&plan.topic===i?rehearsalBook[i]?.[plan.choice]:null;
}
// One quick glimpse of the contrast, then the proposal spoken in the green room.
// Only read the script here. No deck draw, turn, recorded memory or random roll.
const rhIdeas=[
 [['駅まで一歩。歩かない客に勧める','歩かんでええ家、紹介したるわ。'],['迎えから晩ごはんまで世話される','めちゃくちゃ世話焼く大家、出すわ。']],
 [['安くするほど料理が小さくなる','一円でも浮かせたい店でいくわ。'],['食べる前に料理の機嫌をとる','料理にも気持ちがあることにしよ。']],
 [['やる気満々の新人に昼寝を勧める','働く気より寝る気を買う会社や。'],['給料の話もきょうだいのノリで','採用したら、もう身内や。']],
 [['ひとり旅の客に付きっきり','寂しくないように、僕がずっとおるわ。'],['部屋の中までお湯だらけ','風呂の外でも温泉を楽しんでもらお。']],
 [['着く前から帰りの心配ばかり','無人島、日帰りでも長いわ。'],['誰もいない島で客を待つ','僕、島でひと商売してみたいねん。']],
 [['新婦と相方の隣を取り合う','結婚しても僕の立ち位置は譲らんで。'],['披露宴の料理で元を取ろうとする','ご祝儀の分、食べて帰るで。']],
 [['何度戻っても「どうも〜」が気になる','さっきの挨拶、やり直したいねん。'],['未来の自分に出番を押しつける','未来の僕のほうが場慣れしてるやろ。']],
 [['いつもの買い物が捜査に変わる','昨日のスーパー、事件やったんよ。'],['お弁当との出会いが恋の始まり','昨日の買い物、運命感じてん。']],
 [['座ったままで勝てる競技を考える','運動せんでええスポーツにしよ。'],['勝負のカギは審判のご機嫌','選手より審判を目立たせたいねん。']],
 [['別れ話も進行表どおりに進める','解散の段取り、僕に任せて。'],['強がるほど寂しさがバレる','平気な顔で別れる練習しとこか。']]
];
const rhRoles=['どんな不動産屋でいく？','どんな店員でいく？','どんな面接官でいく？','どんな宿にする？','島でどう過ごす？','結婚式、どう振る舞う？','過去に戻って何する？','昨日の話、どう聞かせる？','どんな競技にする？','どうやって別れる？'];
function rhFirstCue(topic,choice){
 if(topic===2)return (choice===2?ivFree:ivOpening[choice===0?'rest':'family'][0]).split('|')[0];
 if(ivFreeTopics[topic]&&choice===2)return ivFreeTopics[topic].rows[0].split('|')[0];
 if(ivGroupsByTopic[topic]&&choice<2)return ivOpening[ivGroupsByTopic[topic][choice]][0].split('|')[0];
 if(choice!==2)return rehearsalPrompts[topic][choice];
 return topic<4?routines[topic][0].beats[0].prompt:repertoire[topic].beats[0].split('|')[0];
}
function rhOffer(duo){
 return {instant:'どうボケたい？ それに合わせて、俺が最初のフリを変えるわ！',
 pickup:'ボケに合わせて俺が話振るで。あとは舞台で何でも拾うわ！',
 wait:'ボケに合わせて俺が話振るわ。すぐにはツッコまんで。'}[duo.partner];
}
function showRehearsal(){
 const duo=run.duo;
 modal(`<header class="rh-head"><button id="rhBack" type="button" aria-label="コンビ画面に戻る">‹ 戻る</button><h2>ネタ合わせ</h2><span>${venues[run.stage].name}前</span></header>
 <div class="rh-topic"><span>お題</span><strong id="playTitle">${esc(run.order[run.stage].title)}</strong></div>
 <div class="rh-room">
 <div class="rh-wall"></div>
 <div class="iv-proposal" hidden><b>自分</b><span></span></div>
 <div class="rh-chat" role="status" aria-live="polite"><b>${esc(duo.partnerName)}</b><em id="rhCueLabel" hidden>最初のフリ</em><span id="rhLine"></span></div>
 <div class="rh-pair"><img alt="${esc(duo.bokeName)}" src="${sprite(duo.boke)}"><img id="rhActor" alt="" src="${sprite(duo.partner)}"></div>
 </div>
 <div class="rh-row"><h3 class="rh-question"></h3><span>タップでフリを確認</span></div>
 <div id="rhOptions" role="group" aria-label="ボケの方向性"></div>
 <button class="primary" id="rhGo" disabled>開演へ進む</button>`,'rehearsal');
 drawGreenRoom();
 const index=()=>packs.indexOf(run.order[run.stage]);
 const list=$('rhOptions'),go=$('rhGo');
 function talk(line,lead=''){
  const mine=document.querySelector('.iv-proposal');
  mine.hidden=!lead;mine.querySelector('span').textContent=lead;
  mine.parentNode.classList.toggle('iv-paired',!!lead);
  $('rhCueLabel').hidden=!lead;
  const bubble=$('rhLine');
  bubble.textContent=line;
  // Keep the question together after a natural pause, without inserting a break in the transcript.
  if(lead&&/^[^、？]{6,15}、[^、]{5,13}$/.test(line)){
   const pivot=line.indexOf('、')+1;
   const phrases=[line.slice(0,pivot),line.slice(pivot)].map(part=>{
    const item=document.createElement('span');
    item.className='phrase';item.textContent=part;
    return item;
   });
   bubble.replaceChildren(...phrases);
  }
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   $('rhActor').animate([{translate:'0 0'},{translate:'0 -7px'},{translate:'0 0'}],{duration:280,easing:'steps(3)'});
   $('rhLine').animate([{opacity:.3},{opacity:1}],{duration:170});
  }
 }
 function pickPlan(choice,quiet=false){
  const topic=index();
  run.rehearsal={stage:run.stage,topic,choice};
  for(const [i,b] of Array.from(list.children).entries())b.setAttribute('aria-pressed',String(i===choice));
  const lead=choice===2?'まず普通に振って。あとは任せて。':rhIdeas[topic][choice][1];
  talk(rhFirstCue(topic,choice),lead);
  go.textContent='このフリで開演';
  go.disabled=false;
  if(!quiet)chime('card');
 }
 function paint(){
  const topic=index(),options=rehearsalBook[topic];
  document.querySelector('.rh-question').textContent=rhRoles[topic];
  list.innerHTML=[...options.map(x=>x.title),ivFreeTopics[topic]?'最初のボケで決める':'成り行きでいく'].map((label,i)=>{
   const hint=i===2?(ivFreeTopics[topic]?ivFreeTopics[topic].note||'第一声で、駅か大家かが決まる':topic===2?'普通に始めて、舞台で方向を決める':'相方の話を聞いてその場で決める'):rhIdeas[topic][i][0];
   return `<button type="button" aria-pressed="false" aria-controls="rhLine">${glyph(['basicBoke','big','dice'][i])}<span class="rh-idea">${esc(label)}<small>${esc(hint)}</small></span><i aria-hidden="true"></i></button>`;
  }).join('');
  Array.from(list.children).forEach((button,i)=>button.onclick=()=>pickPlan(i));
  const last=run.rehearsal;
  if(last?.stage===run.stage&&last.topic===topic)pickPlan(last.choice,true);
  else{
   go.disabled=true;
   go.textContent='方向を選んでみよう';
   talk(rhOffer(duo));
  }
 }
 $('rhBack').onclick=()=>{chime('tap');showLobby()};
 go.onclick=()=>{
  if(go.disabled||modalMode!=='rehearsal')return;
  go.disabled=true;chime('buy');modalMode='duo';startStage();
 };
 paint();
}

// The first actual joke establishes the premise. A preview must never unlock a line.
function rehearseBeat(b,i,t){
 const own=run.rehearsal?.stage===run.stage&&run.rehearsal.topic===i;
 if(own&&(i===2||ivGroupsByTopic[i]&&(run.rehearsal.choice<2||ivFreeTopics[i])))return ivMake(run.rehearsal.choice,t,b);
 const plan=currentApproach(i);
 if(!plan||b.pickup||![0,1,9].includes(t))return b;
 const {a,fact,id}=plan;
 const pair=(at,label=null)=>({line:a[at],reply:a[at+1],fact:label});
 if(!t)return {...b,scripted:true,planStart:true,prompt:rehearsalPrompts[i][run.rehearsal.choice],fact,micro:pair(3,fact),large:pair(5,fact)};
 if(!sharedHas(fact)||s.history[0]?.fact!==fact)return b;
 if(t===9&&(s.history[1]?.id!==id||!sharedHas(a[14])))return b;
 const end=t===9,k=end?17:7,anchor=end?a[14]:fact;
 return {...b,scripted:true,questionKey:id+'-'+t,prompt:a[k],normal:a[k+1],reply:a[k+2],
  normalCue:null,ordinary:null,micro:pair(k+3),large:pair(k+5),fact:null,
  recalled:anchor,requires:[anchor],active:false,livePlan:end?null:plan};
}
// One slot temporarily offers the follow-up. Never discard or duplicate the displaced card.
function openRiff(){
 const p=s.beat.livePlan||jobGuest();
 if(!p||s.riffSlot)return;
 let index=s.hand.findLastIndex(c=>c&&(!p.guest||!jobMove(c,s.beat))&&!D(c.id).bit&&!specials.has(c.id)&&!boldMove(c.id)&&c.id!==run.pinned);
 if(index<0)index=s.hand.findLastIndex(c=>c&&(!p.guest||!jobMove(c,s.beat))&&!D(c.id).bit&&c.id!==run.pinned&&c.id!=="big");
 if(index<0)return;
 const one=card(p.id);
 s.riffSlot={index,old:s.hand[index],one};
 s.hand[index]=one;
 s.cardNotice='今だけ「'+name(one)+'」が使える！';
}
function restoreRiff(){
 const slot=s.riffSlot;
 if(!slot)return;
 if(!s.hand[slot.index]||s.hand[slot.index]===slot.one)s.hand[slot.index]=slot.old;
 else s.deck.unshift(slot.old);
 s.riffSlot=null;
}
function playRiff(plan){
 const a=plan.a;
 return certify({line:a[15],reply:a[16],kind:'build',fact:a[14],pose:'',next:s.scene},s.beat,{deviation:'link',commit:a[14]});
}

// Original low-resolution dressing room. Draw once per visit, then animate just the cast.
function drawGreenRoom(){
 const canvas=document.createElement('canvas');
 canvas.width=192;canvas.height=110;
 document.querySelector('.rh-wall').replaceChildren(canvas);
 const g=canvas.getContext('2d'),r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 r(0,0,192,110,'#532c43');
 for(let x=0;x<192;x+=12){r(x,0,10,92,'#814150');r(x,0,1,92,'#a95a55')}
 for(let y=88;y<110;y+=6){r(0,y,192,5,'#9c564a');r(0,y,192,1,'#cb7952');for(let x=y%4*10;x<192;x+=42)r(x,y,1,5,'#623044')}
 for(let x of [5,70,135]){
  r(x-2,8,56,64,'#2d1733');r(x,10,52,58,'#c5794d');r(x+2,12,48,56,'#8c423e');
  r(x+6,15,40,52,'#331c38');r(x+7,16,38,49,'#5c5878');r(x+7,27,38,34,'#9c8090');
  for(let i=0;i<36;i++){r(x+7+i,56-i,1,5,'#ceac9e');r(x+7+i,53-i,1,1,'#f4c59f')}
  for(let y=19;y<67;y+=10)for(let k of [x+3,x+49]){
   r(k-3,y-2,6,5,'#ec9346');r(k-2,y-3,4,6,'#ffcf67');r(k-2,y-1,4,3,'#fff9c4');r(k-1,y-2,2,5,'#fffada');
  }
 }
 r(0,69,192,20,'#331935');r(0,67,192,3,'#f3b568');r(0,70,192,2,'#ac5646');
 for(let x=1;x<192;x+=24){r(x,73,22,12,'#70324a');r(x,73,22,1,'#a64a50');r(x+9,76,4,2,'#eaa156')}
 for(let x of [12,163]){r(x,58,4,9,'#c1e7c9');r(x+1,56,2,2,'#508fac');r(x,61,4,4,'#3c8d82');r(x+1,62,2,1,'#fff2cb')}
 for(let x of [18,149]){r(x,63,10,4,'#f3bf80');r(x+3,61,4,2,'#ffeecf');r(x+2,64,6,1,'#9a4d53')}
 for(let x of [6,164]){r(x+2,84,2,15,'#34192f');r(x+18,84,2,15,'#34192f');r(x,83,22,6,'#391837');r(x+1,82,20,5,'#a43449');r(x+2,82,18,1,'#ff7961')}
}
