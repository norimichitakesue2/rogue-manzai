'use strict';
// An offer belongs to the stage only after its line was actually spoken.
// Early beats: prompt, straight pair, then three possible motifs.
// Each motif stores a public memory, exchange and the partner's next lead-in.
const ivOpening={
 family:[
 'アットホームな会社って、どんな感じですか？|新人も家族のように迎えます。|それなら安心や。|弟を募集|採用されたら、僕の弟です。|求人に「弟、若干名」って書いとけ！/お兄ちゃん！ ……初対面やぞ！/今日、面接で兄貴増えるんや。|弟にも給料出るんですよね？|社員は全員きょうだい|うち、社員四百人。全員きょうだいです。|お母さんの紹介から頼むわ！|四百人も！ |幼い頃の記憶|大きなったなあ。最後に会った時、こんなんやったのに。|その手の幅やと、俺まだエコー写真やぞ！|今日初めて会ったけど、',
 'お給料の話、聞いてもいいですか？|月末に振り込みます。|月末ですね。|残業は兄の頼み|残業代？ お兄ちゃん困ってるのに、お金取る？|家族、急に悪い方に出たな！|ほな兄貴、|給料はお年玉|一年分まとめて元旦に。親戚の前で開けないでね。|年俸制の袋ちっちゃ！|元旦まで無収入か。|給料を預けた母|お母さんに預けといたよ。あんた、すぐ使うから。|あの時の貯金、まだ返ってきてへんぞ！|貯金の話は後でするわ。',
 '休みたい日って、誰に言えばいいんですか？|前の日に僕に言うてくれたら。|話が早いですね。|母が人事|お母さんに聞いて。僕からも言うてみるけど。|お前も通らん可能性あるんか！|お母さん、強いなあ。|休暇届は冷蔵庫|有休の紙は冷蔵庫に。磁石が足りん月は出勤です。|休みの数、ピザ屋の広告次第か！|冷蔵庫、覚えときます。|仮病の癖|お前、休む日の朝だけ、体温計こする音すごかったよな。|なんでそこだけ当たってんねん！|隣まで聞こえたか。',
 '新人研修、最初に何やるんですか？|一緒に職場を回ります。|お願いします。|兄の洗濯物|僕のワイシャツ、白いのと色物に分けて。|兄貴の一人暮らしを助けに来たんちゃうぞ！|洗濯は自分でやりや。',
 '研修が終わったら、一人前ですか？|先輩がしばらくつきます。|それは助かります。|母のスマホ係|母のスマホの「なんもしてない」を直せたらね。|原因が一番わからんやつや！|機械は苦手やねん。',
 'で、僕に一番期待してることって？|長く一緒に働けたらなと。|僕もです。|兄の保証人|身内にしか頼めないんだけど……兄ちゃんの保証人として、ここに実印を。|今日いちばん他人に戻りたい！|その紙、しまって。',
 ],
 rest:[
 'お休みが多い会社だと伺いましたけど。|しっかり休んで、しっかり働きます。|理想的ですね。|定時に寝る|九時になったら、いったん全員で寝ます。|出社の疲れを取るんやな！/わかる、電車混むもんな。何しに来たん？/一番元気な時間、捨てるんや。|九時に寝るとして、|睡眠が業務|眠ってる間だけお給料が出ます。|目ぇ覚めた瞬間サービス残業やん！|寝て稼げるんや。|寝顔を見守る|僕が隣にいるから。今日はもう、何も考えずに。|面接官から寝かしつけられてる！|今ここで寝ませんよ。',
 '一日の仕事の流れ、教えてもらえます？|朝礼のあと、担当の仕事に入ります。|はい。|朝礼は寝息|朝礼は点呼します。返事した人だけ居残りです。|起きてる方が怒られるんや！|点呼で黙っとこ。|夢の会議室|九時から夢で会議です。同じ夢に入れるまで各自二度寝。|接続の悪いリモートやな！|寝つき悪いねん。|添い寝研修|まず僕が背中をトントン。速かったら言ってください。|注文できるタイプの添い寝や！|もうちょっとゆっくりで。',
 '新人が失敗したら、どうなります？|僕がフォローします。|よかった。|起こしたら始末書|キーボードの音で先輩起こしたら、手書きで始末書です。|反省文は静かに書くんや！|ペン持ってきます。|悪夢は経費|夢で損した分は経費です。領収書だけ持ち帰って。|一番難しいとこ軽く言うな！|手ぶらで目ぇ覚めたら終わりや。',
 '仕事道具は会社で用意してくれます？|一式お貸しします。|助かります。|静かな目覚まし|音の出ない目覚ましです。|いつ気づくねん！|それは自分で買います。',
 '昇進する人って、どんな人ですか？|まわりをよく見てる人ですね。|なるほど。|忍び足で出世|誰も起こさずに部屋を出られる人。部長、今出たよ。|いつからおったん！？|部長に挨拶しそびれたわ。',
 '最終的に僕に何を任せたいですか？|ゆくゆくは新人教育です。|頑張ります。|電話の前に出る|電話が鳴る前に出てほしい。|予知能力まで要る静けさ！|それはちょっと難しいな。',
 ]
};
function ivExtend(group,t,tail){ivOpening[group][t]+=tail}
ivExtend('family',3,'|研修は法事|まず法事。親戚全員の顔と名前、一回で覚えて。|一番難しいやつ、全員同じ服の時に！|せめて名札つけて。|昔の自転車|補助輪、今度こそ外そか。後ろ持っとくから。|あの「持っとく」は信用できへん！|途中で手ぇ離すやろ。');
ivExtend('family',4,'|昇進は長男|次は長男試験。試験官は今の長男です。|あいつ絶対落とすやん！|試験、気になるな。|運動会の記憶|一人で走れる？ 運動会の時も僕を待ってたやん。|二人三脚やからや！|あの時は足くくってたから。');
ivExtend('family',5,'|賞与はお年玉|ボーナスの日に親戚をできるだけ集めてほしい。|俺の人脈で給料変わるんか！|親戚、少ないで。|兄弟の背比べ|実家の柱に、もう一本だけ背の線を引いてほしい。|成長止まってんねん、二十年前に！|まだあの線あるんや。');
ivExtend('rest',2,'|子守歌で再挑戦|泣きやむまで歌います。僕、二番も知ってます。|泣くところから決めつけんな！|歌は一番で大丈夫です。');
ivExtend('rest',3,'|名刺は夢の中|名刺は寝る前に枕の下へ。夢で配ってください。|朝起きたら在庫戻るやん！|印刷代は浮きますね。|手作りの枕|君の肩幅で枕を縫ってます。今、返し縫いのとこ。|面接中ずっと手元で何してんのかと思った！|採寸いつしたんやろ。');
ivExtend('rest',4,'|夢で出世|夢で社長になった人です。今、社長が八人寝てます。|全員起こせ、話つけるぞ！|八人も社長おるんか。|寝相を記録|君の寝返りに気づける人。僕はもう、気配で。|僕まだ一睡もしてへんぞ！|ちょっと距離とろか。');
ivExtend('rest',5,'|夢で納品|夢の中で作ったものを、起きる寸前にこっちへ投げて。|寝ぼけて壁殴るやつや！|受け取る人おる？|面接官を寝かす|今日だけ、僕の背中トントンしてくれへんかな。|ずっと眠かったん、あんたか！|そんな顔されたら弱いわ。');

// Each branch starts with a proposition from the applicant. The second ending
// is reserved for an onstage change of roles, never just selecting the topic.
const ivFinish={
 family:[
 [
 'ほな、お兄ちゃん。給料、前借りしてええ？|額によるな。|急に身近な相談になった。|そこは社会人としてですね。|そっちが困ると会社に戻るな！|（名札を裏返す）経理の者です。|兄貴、逃げ足速いな！',
 '兄貴やったら、弟のために何ができる？|悩みぐらいは聞くで。|ほな聞いて。|お金のかからんことなら何でも。|真っ先にそこ閉めた！|僕の給料、全部やる。お前が僕を養って。|実家を一周さすな！',
 'じゃあこの履歴書、家族の欄にお兄ちゃんって書くで？|うん、僕の名前で。|書いたからな。|鉛筆でね。薄めに。|消える気満々やないか！|世帯主も君にしといたよ。|扶養に入る気や！',
 '僕を採用したら、兄として最初に何してくれる？|家に連れて帰るよ。|ほな、ただいま。|交通費、僕の財布から出しとくね。|会社から出せ、一番最初に！|（小声で）内緒で一社、ええ会社紹介するわ。|兄としては正しい！',
 'ほな僕が養うわ。明日からあんた、何するん？|君の弟から始めます。|順番めちゃくちゃや！|まずお小遣い、前借りしてええ？|養う前から金かかるな！|（履歴書を差し出す）御家族を志望した動機ですが……。|面接する方、逆になってる！'
 ],
 [
 '僕、長男になりたいんですけど、中途でもなれます？|今の長男に相談します。|空き待ちか。|去年から一人、キャンセル待ちです。|長男がキャンセルする事情って何？|来月、三つ子の枠が空きます。|同期と誕生日合わせるんか！',
 '会社の一番上の人、社長じゃなくて誰なん？|うちの母です。|一度お会いしたいです。|お母さんです。父は一回、追い出されてます。|家の揉め事を沿革に載せるな！|おばあちゃんです。君、ちょっと僕の昇進、頼んでくれん？|俺もう上司の側なん？',
 'もし僕が人事を任されたら、面接の合否どう伝えたらええ？|家族に電話を。|緊張しますね。|食卓に茶碗を一つ増やして。|内定の出し方あったかいな。|不採用の人には、よその子ですって。|落とすだけでええねん！',
 'で、僕は明日から何て呼ばれるんですか？|うちの子です。|……ちょっとうれしい。|今、玄関に君の靴べら置いたとこ。|靴より先にそっち？|（電話で）お母さん、受かったよ！ 僕、兄になれた！|そっちの合格発表かい！',
 'ほな、僕が採用担当やります。あなたの続柄は？|兄でお願いします。|検討します。|兄、試用期間三か月です。|今んとこ他人やん！|（深々と）御社の長男を、第一志望にしております。|よその家も受けてるやろ！'
 ],
 [
 'そんなに僕の昔知ってるんやったら、小学校のあだ名は？|覚えてるよ。|言うてみ。|「御社」。昔から第一志望やったから。|就活早すぎるやろ！|「お兄ちゃんの弟」。六年間、僕の方が有名でした。|あんたの思い出話やん！',
 'ほな、僕が子供の頃、将来なりたかったもんは？|面接官やね。|今と逆やな。|お兄ちゃん、って書いてた。あれは困ったなあ。|一個だけどうしてもなれん！|僕を置いて先に大人になる、って。ほんまに置いてくとは。|ほな、今度は俺が兄ちゃんや！',
 'この履歴書の写真見て。何か思い出す？|うん、ええ顔になったね。|なんか照れるな。|入学式の時もこのネクタイ、僕が結んだんよ。|……なんで結び目、左に寄るの知ってんの？|隣で僕が笑ってるとこ、切ったんやね。|証明写真、二人で撮ったん？',
 'ちょっと待って。ほんまに僕のお兄ちゃんなん？|そうやったら、ええなあ。|なんか帰りづらいなあ。|違います。弟が欲しくて、面接官になりました。|志望動機が怖い！|（写真を出す）僕の履歴書、同じ写真の左半分やで。|何でつながんねん！',
 '（ネクタイを直す）兄ちゃん、また曲がってるで。|……ありがとう。|僕が世話する方やん。|昔からそれ直してくれたな。|あかん、俺にも記憶出てきた！|今日の面接、どうやった？ 兄ちゃん、うまく他人のふりできてた？|身内採用バレバレや！'
 ]],
 rest:[
 [
 '僕、静かに仕事できますよ。今から試します？|お願いします。|見ててください。|あ、やる気の音がちょっと。|何が漏れてんねん！|（耳を澄ます）今、心の中で「よし」って言いましたね。|そこから消すんか！',
 'ほな僕が寝とくから、あんた静かにしてみて。|（そっと座る）|その調子。|（息を止める）……お給料、息継ぎの分だけ引いといて。|体張りすぎや！|（口パクで絶叫）|音せえへんのにめっちゃうるさい！',
 '静かな職場で合否はどうやって伝えるんですか？|メールでお送りします。|それなら静かですね。|（小声で）耳元で一回だけ言います。|不採用の人にも近いな！|口の形で。「さいよう」と「ざんねん」は見分けてね。|面接より難しい！',
 '結局、僕は採用ですか？|（うなずく）|やった。|（小声で）返事は胸の中で。喜びが漏れたら不採用です。|合格発表が最終試験やん！|（そっと拍手）今日から君が社長。前の社長、くしゃみして。|一音でクビかい！',
 '（小声で）僕が面接官やったら、あんた落とすよ。|……理由を聞いても？|それや、声でかい。|（紙で）どのへんが？|紙の音！|（無言でマイクを片づける）|ここ、いちばん向いてへん職場やった！'
 ],
 [
 '昨日、夢でここの面接受けたんですけど。|結果はどうでした？|それ聞きに来たんです。|昨日の交通費、枕の下見ました？|歯抜けた子みたいに！|あっ、昨日の方！ 今日が二次面接です。|夢も選考に入った！',
 '夢の中やったら、僕もう部長でしたよ。|じゃあ部長、お願いします。|話早いな。|すいません、真横で寝てたのに気づかず。|顔見て寝ろとは言わんけど！|（直立）部長、夢の中で出した辞表、取り消せます？|もう何かやらかしてる！',
 '僕が夢でハンコ押したら、現実にも効くの？|朝まで有効です。|短いな。|二度寝したら自動更新です。|夢にサブスクあるんか！|現実の方が控えです。大事なのは夢の原本です。|どっちが寝ぼけてんの？',
 '僕の採用通知、いつ届きます？|今夜、夢の中で。|起きたら忘れそうやな。|枕元で待ってます。出てきてください。|宅配みたいに夢来んな！|今、内定出しました。目覚めたら全部なかったことに。|これが夢なんかい！',
 '夢の部長から命令です。明日は起きて来なさい。|はい、部長。|返事はええな。|じゃあ部長とは、今日でお別れですね。|俺、夢の中しかおらんのか！|（寝言で）ああ、嫌な夢見た。働かされる夢や。|うちの会社、終わってるわ！'
 ],
 [
 'さっきからあんたの方が眠そうやけど、大丈夫？|ちょっと休んでもいいですか。|面接中やぞ。|昨日、君がちゃんと眠れるか考えて一睡も。|一番あかん人事やん！|（膝を指す）ここ、空いてますか？|僕の膝に空席確認すな！',
 '（背中をたたく）このぐらいの速さでええか？|……ちょうどいいです。|慣れてきたわ。|はい。そこ、もうちょっと右です。|肩こりやないか！|（うとうと）お母さん、今日の面接、いい人来たよ。|寝言で一次通過した！',
 '僕がおらんかったら、今夜どうやって寝るん？|ひとりで寝られます。|ほんまか？|さっきのトントン、録音してあります。|イヤホンで聴くもんちゃう！|次の方に、最初から同じ質問をします。|俺の代わり、何人待ってんの？',
 'もう帰ってええですか？|今日はありがとうございました。|おやすみなさい。|（袖をつかむ）……寝るまで。|採用より断りづらい！|（寝言で）こちらから、合否を……朝七時に起こしてください。|連絡するの俺やん！',
 'ほな明日も寝かしつけに来たるわ。何時に出社したらええ？|夜九時にお願いします。|もう寝る時間やん。|絵本の続きからお願いします。|引き継ぎ、しおり一枚！|（寝言で）……パパ、明日はお仕事、お休み？|家族に採用された！'
 ]]
};

// A riff is offered for a single turn. The stored memory, not its slot, unlocks it.
const ivExtras={
family:[
 ['兄貴風を吹かす|兄が給料を管理|兄ちゃんが持っといたる。なくしたら困るやろ。|給料日に一番会いたくない家族！','仕送りにする|給料は仕送り|お給料は、米と一緒に段ボールの底に入れてます。|野菜どけな手取りわからへん！','貯金箱を振る|兄弟の貯金箱|（缶を振る）ほら。お前のお金、あの頃から一円も減ってない。|増やせや、今日給料の話やぞ！'],
 ['母を呼ぶ|母が面接官|お母さーん！ この子、今日ごはん食べてくって！|研修の前に晩ごはん決まった！','家系図を配る|家系図が組織図|（紙を広げる）赤の線が血縁、点線が出向です。|おじさん、よその家に出向してる！','思い出話|兄弟の入学式|入社式、また僕が手ぇ引いて行こか。あの入学式みたいに。|何でちょっと景色浮かんだんやろ。'],
 ['実印を渡す|兄の借金|（封筒を出す）兄ちゃんの連帯保証人、君にしか頼めん。|俺の方が書類選考する番や！','母に転送|母が社長|もしもし、お母さん？ ……あ、ごめん。勤務中や。社長？|急に敬語になる距離やめて！','アルバムを開く|兄弟の遠足|この遠足の写真、次からは社員旅行で撮ろうな。|俺の卒アル、なんで会社にあるん？'],
 ['弟に転職|兄が弟を志願|（声を変えて）僕も弟を希望します。何してくれます？|弟の方が得やと気づいたな！','母に電話|応募者が社長|（電話で）お母さん、社長代わって。この子がやるって。|俺、長男飛ばして社長！？','記憶を譲る|兄の夢を譲る|兄ちゃんになる夢、今日だけ貸したるわ。|ほな弟、面接の練習つきあったる！']
],
rest:[
 ['二度寝を命令|二度寝が社則|起きた人からもう一度寝てください。勝手な早出は困ります。|目ぇ覚ますのに許可いるんか！','夢に招待|会議は夢の中|（枕を渡す）会議の招待です。裏返すと別の会議です。|枕の冷たい方、争奪戦やな！','添い寝する|腕まくらの研修|（腕を差し出す）これが研修用の枕です。しびれたら交代。|もう二人一組の仕事や！'],
 ['音を消す|無音の道具|音が鳴らんように、キーボードのキー、全部抜きました。|トレーやん！','夢で渡す|夢の備品|備品は夢で渡します。枕元に届いたら不良品です。|現物がハズレなん！？','枕を合わせる|枕を採寸|（肩に触れる）君に合う枕の高さ……ちょうど僕の肩です。|自分を売り込むな！'],
 ['静かに叱る|無音の指導|（口パク）こらーっ！ ……これで新人を叱る係です。|顔だけでパワハラできそうやな！','出張させる|夢の出張|今夜、僕の夢に出張してほしいんです。帰りは自分で起きて。|片道だけ会社持ちか！','寝かせてもらう|面接官の昼寝|一度でいいから、僕にも「もう寝てええよ」って……。|この人、ずっと言う側やったんや。'],
 ['面接を交代|応募者が上司|（小声で）では僕が寝ます。君、採点して。|これ、静かに下克上起きてる！','辞表を出す|夢で退職|部長、僕、現実の方に転職します。|そんな競合おったんや！','寝言で採用|寝言が内定|（寝言で）……この人、毎晩来てもらって。|俺、寝かしつけで内定出た？']
]};
for(const [key,rows] of Object.entries(ivExtras))rows.forEach((options,k)=>options.forEach((raw,i)=>{
 const [title,fact,line,reply]=raw.split('|'),id='riffJob'+key+k+i;
 def(id,title,'★','展開','build',10,line,reply);
 specials.add(id);cardNotesById[id]='このターン限定。今の話から「'+title+'」で広げる。';
 options[i]={id,title,fact,line,reply};
}));
const ivThemes={family:['兄の都合','家の決まり','昔の記憶'],rest:['静かな職場','夢の仕事','寝かしつけ']};
// Topics whose two planned approaches run on this interview engine: [choice 0, choice 1].
const ivGroupsByTopic={0:['near','landlord'],2:['rest','family']};
// Wording that differs per approach. Other topics add their own rows.
const ivGroupText={
 family:{names:['社風','お給料','有給休暇','新人研修','独り立ち','兄の頼み'],bridge:'うち、兄弟みたいな会社ですよね？ ',needs:/兄|弟/,
  shorts:['兄の本音','家の制度','昔の仲'],anger:'家族にその聞き方ある！？ ',echo:['そこも兄ちゃんに任せて。','うちの決まり、もう一個。','昔の君、覚えてる？'],
  titles:['兄と弟の採用面接','家族経営の採用試験','初対面なのに兄弟'],question:['弟の前借り、どう返す？','長男の座、どうする？','昔の記憶、どう答える？']},
 rest:{names:['休み方','一日の仕事','失敗したら','仕事道具','昇進','任せたいこと'],bridge:'ところで、昼寝が売りの会社って聞いたんですけど。',
  shorts:['静かに','夢の中','世話焼き'],anger:'しっ、みんな寝てるやろ！ ',echo:['しっ、静かに。','夢の話に戻るけど、','もっと楽にして。'],
  titles:['お静かに、勤務中です','夢の中の正社員','おやすみ面接'],question:['静けさ、どう試す？','夢の面接、どう扱う？','自分の眠気、どうする？']}
};
// Other topics may let the first joke pick the approach. See naiken2.js.
const ivFreeTopics={};
function ivGroupFor(plan){return (ivGroupsByTopic[packIdx()]||ivGroupsByTopic[2])[plan]}
const ivFree='どんな人に入ってほしいですか？|人柄を一番に見ます。|それなら、話を聞いてください。|弟を募集|弟が欲しいんです。求人を出す以外、年齢を指定できなくて。|家族を条件検索すな！|ほな兄貴、|睡眠が業務|面接中も寝られる人。寝てる時間だけ給料が出ます。|起きて聞いてる俺、もう損してる？|睡眠で稼げるんや。|幼い頃の記憶|君やったらええよ。赤ちゃんの頃からうちの母さんに似てるし。|俺ら今日初めて会うたやん！|顔採用かい。';
const ivCold=[
 '今日、どうして僕を面接に？|直接お会いしたくて。|ありがとうございます。|弟を募集|弟が一人、足りなくて。|元々何人で回してたん？||睡眠が業務|履歴書の写真で寝てるの、君だけだったから。寝るのが仕事です。|撮り直さなくてよかった！||幼い頃の記憶|君が生まれた時から予約してたんです。|待合室に母子手帳あったん、それか！|',
 'この職場の売り、ひとつだけ教えてください。|人の良さです。|そうありたいですね。|弟を募集|社員全員、僕の弟です。|部下って言いなさいよ！||睡眠が業務|寝るほど稼げます。|布団が職場なん？||幼い頃の記憶|昔の君を知る僕がいることです。|それが一番怖いわ！|'
];
// The eighth question first answers how the seventh exchange actually ended.
const ivSevenLeads={'前借りを拒否':'会社に戻るのは早いで。'};
const ivPassLeads={'額によるな。':'ほな三千円。……あかん顔やな。'};
function ivSpoken(){
 return s.history.filter(x=>x.cue?.iv&&x.fact&&sharedHas(x.fact));
}
function ivDominant(rows){
 const weight=[0,0,0];
 for(const [i,x] of rows.entries())weight[x.cue.path]+=(x.cue.special?1.6:1)+i*.1;
 return weight.indexOf(Math.max(...weight));
}
function ivMake(plan,t,base){
 if(base.pickup)return base;
 const rows=ivSpoken(),seeds=rows.filter(x=>x.cue.t<6),last=rows.at(-1);
 const freeSet=ivFreeTopics[packIdx()];
 const group=plan===2?last?.cue.group||(t>2?freeSet?.fallback||'family':undefined):ivGroupFor(plan);
 const free=!group;
 if(free&&t>2)return base;
 const key=group||freeSet?.fallback||'family',path=ivDominant(seeds);
 const arc=seeds.filter(x=>x.cue.path===path),early=t<6;
 const pivot=rows.findLast(x=>x.cue.flip&&x.cue.t>=6);
 const past=early?last:(rows.findLast(x=>x.cue.t>=6)||arc.at(-1));
 const raw=free?(freeSet?freeSet.rows[t]:t?ivCold[t-1]:ivFree):early?ivOpening[key][t]:ivFinish[key][path][t===9&&pivot?4:t-6];
 const a=raw.split('|');
 let prompt=a[0];
 const prev=previous();
 if(t===7&&prev?.cue?.iv&&prev.cue.t===6&&prev.cue.lead&&prev===last)prompt=prev.cue.lead+prompt;
 else if(t===7&&prev?.cue?.iv&&prev.cue.t===6&&prev===last&&ivSevenLeads[prev.fact])prompt=ivSevenLeads[prev.fact]+prompt;
 else if(t===7&&prev?.id==='basicPass'&&ivPassLeads[prev.line])prompt=ivPassLeads[prev.line]+prompt;
 if(early&&prev?.cue?.iv&&prev.cue.lead&&prev===last){
  const lead=prev.cue.lead;
  prompt=prev.fact==='弟を募集'&&t===1&&key==='family'&&lead.includes('給料')?lead:lead+prompt;
 }
 const info=ivGroupText[key],sibling=!info.needs||s.history.some(x=>info.needs.test((x.line||'')+(x.reply||'')));
 if(!early&&t===6&&(!seeds.length||!sibling))prompt=info.bridge+prompt;
 // A seventh question may lean on one word. If nobody has said it, introduce it first.
 const lean=!early&&t===6&&seeds.length&&info.lean?.[path];
 if(lean&&!s.history.some(x=>lean[0].test((x.line||'')+(x.reply||'')+(x.asked||''))))prompt=lean[1]+prompt;
 const requires=past?[past.fact]:[];
 const q={...base,iv:{turn:t,key,path,free,early,past,seeds,arc,pivot},scripted:true,active:false,questionKey:'interview-'+key+'-'+path+'-'+t,
  normal:a[1],reply:a[2],normalCue:null,ordinary:null,fact:null,prompt,requires,recalled:past?.fact||null,
  name:free?'顔合わせ':early?info.names[t]:t===9?'オチ':ivThemes[key][path],
  planStart:!free&&t===0,livePlan:null};
 if(early){
  q.iv.modes=[0,1,2].map(i=>({fact:a[3+4*i],line:a[4+4*i],reply:partnerLine(a[5+4*i]),lead:a[6+4*i],path:i,group:free?(freeSet?freeSet.groups[i]:i===1?'rest':'family'):key}));
 }else{
  q.iv.modes=[0,1].map(i=>({line:a[3+2*i],reply:a[4+2*i],fact:t===9?null:ivLateFacts[key][path][(t-6)*2+i],path,group:key}));
 }
 if(t===9){
  const ending=ivEnding(q.iv);
  if(ending){
   const {seed,row}=ending;q.iv.seed=seed;q.prompt=row[0];q.normal=row[1];q.reply=row[2];
   q.recalled=seed.fact;q.requires=[seed.fact];
   for(const [i,m] of q.iv.modes.entries()){m.line=row[3+i*2];m.reply=row[4+i*2]}
  }
 }
 [q.micro,q.large]=q.iv.modes;
 if(past&&[1,3,5,7].includes(t)){
  const candidate=ivExtras[key][(t-1)/2][early?past.cue.path:path];
  q.livePlan=candidate;
 }
 cueBridge(q,prev);
 carryInterview(q,rows);
 return q;
}
const ivLateFacts={
 family:[
 ['前借りを拒否','経理の兄','金は出さない','弟が兄を養う','鉛筆で兄','弟が世帯主'],
 ['長男は順番待ち','三つ子に空き','母が一番上','応募者が推薦人','茶碗で内定','よその子通知'],
 ['あだ名は御社','兄の方が有名','兄になりたい','先に大人に','入学式のネクタイ','二人の証明写真']
 ],
 rest:[
 ['やる気の音','心の声が聞こえる','息継ぎも減給','無音で絶叫','耳元で通知','口の形で合否'],
 ['枕の下に交通費','夢が一次面接','部長と添い寝','夢の辞表','二度寝で更新','夢が原本'],
 ['心配で寝不足','膝の空席待ち','背中を注文','寝言で一次通過','トントンを録音','次の人も添い寝']
 ]};

// These callbacks require their exact setup. If it was never spoken, the
// broader ending for the established relationship is used instead.
const ivReturns={
 '兄が給料を管理':['預けた僕の給料、ちゃんとありますよね？|一円も使ってません。|ほっとしたわ。|この通帳、暗証番号はお兄ちゃんの誕生日。|今日会ったばっかりや！|兄ちゃんがなくさんように、お母さんに預けたよ。|一番返ってこんとこ行った！','ほな今度は、僕がお兄ちゃんのお給料預かるわ。|しっかり頼むで。|立場変わったな。|……お母さんには内緒やで。|兄弟で何隠してんねん！|助かるわ。じゃあこの通帳、マイナスからよろしく。|弟じゃなくて保証人探してたやろ！'],
 '休暇届は冷蔵庫':['そろそろ合否、教えてください。|冷蔵庫見てみ。|紙、いっぱいあるで。|君の名前やで。ピザ屋の磁石の下。|採用もそこなんかい！|この合格通知で、誰かの有休が一枚落ちます。|俺のために誰が出勤すんねん！','ほな僕が人事や。お兄ちゃん、明日休みたい？|できれば。|聞いてみるわ。|（磁石を渡す）これ、つまらんもんですが。|わいろがピザ屋の磁石！|（冷蔵庫を運ぶ）僕専用の、買うてきました。|休むために働いてるやん！'],
 '昔の自転車':['初出勤の日、僕一人で行けますかね。|もう大丈夫やろ。|そうかなあ。|後ろ持っとくから。|また途中で放す気やろ！|（手を離す）ほら、もう一人で面接受けてる。|……今日ずっと持ってたん？','兄ちゃん、今度は僕が後ろ持っとくから。|うん。|怖くないやろ。|……もう放してるやろ？|なんでわかんねん！|（振り返る）俺の方が、補助輪ついてる。|あの自転車、二人乗りやったんか！'],
 '静かな目覚まし':['あの音の出えへん目覚まし、いつ鳴るんですか？|実は、もう。|え？|今、三回目のスヌーズです。|起こす気ないやん！|（小声で）後ろから僕が「鳴ってるよ」って。|お前が目覚ましや！','あんたが寝たら、僕があの目覚ましかけとくで。|ありがとう。|おやすみ。|（目を閉じて）……鳴ったら教えて。|結局俺が起こすんかい！|（耳を塞ぐ）あの無音、意外とうるさくて。|もう何が聞こえてんねん！'],
 '夢の会議室':['採用されたら、最初の会議はいつですか？|今夜の予定です。|枕持ってきます。|君、昨日の夢の会議、欠席やったね。|入社前に遅刻つくんかい！|今がその会議です。隣の人、起こしてみて。|（客席を見て）全員同じ夢見てんの！？','部長として言うけど、今日の夢の会議、中止や。|助かります。|ゆっくり休んで。|ほな、起きてもええですか？|休み方が逆！|じゃあ、隣の枕に会議室のキャンセル料を。|夢の中で現金取るな！'],
 '枕を採寸':['僕にぴったりの枕、持って帰ってもええですか？|大事にしてね。|もちろん。|（肩を指す）終電、何時ですか？|あんたごと持ち帰るんか！|（腕を組む）先に、ご両親に挨拶を。|枕と結婚するんかい！','今夜は僕の肩、貸したろか？|……ありがとう。|重たっ。|（寝言で）もう一センチだけ、背ぇ伸ばして。|枕の調整そこから！？|（寝言で）左右、二人とも採用で。|両肩、別々に内定出た！'],

 '残業は兄の頼み':['ほな残業代、払ってくれへんのやな？|……払うよ。|お兄ちゃん、ありがとう。|家族割で半分だけ。|割り引かれるの俺かい！|僕も一緒に残るよ。タダで。|それが一番困る上司や！','お兄ちゃん、今月厳しいねん。ちょっと貸して。|……いくら？|やさしいな。|利息は取るで。|弟が困ってるのに、お金取る？|（封筒を渡す）はい、お前の残業代。|俺の金で兄貴ヅラすな！'],
 '給料はお年玉':['元旦のお給料、いつまで待つんですか？|あと一晩です。|今日、大みそかなん？|まず親戚の前で一曲。|余興せな給料もらえんの！？|みんなの前で言うて。明けまして、入社しますって。|今年はもう辞めまして！','来年から僕が、お年玉を渡す側ですか？|立派になったな。|早すぎるやろ。|お兄ちゃんにも、ちょうだい。|そこだけ年下になるな！|ほな、来年の分。今、僕の前で袋に入れて。|俺の給料、俺が用意すんのかい！'],
 '弟を募集':['じゃあ最後に、僕の合否をお願いします。|採用です。明日から弟や。|よろしく、お兄ちゃん。|面接は落ちたけど、お正月は来て。|いちばん断りにくい落ち方！|お母さんがもう、茶碗買い足してん。|内定の伝え方あったかいな！','僕が兄貴で、あんたが弟でもええんやな？|はい、兄ちゃん。|返事早っ！|ほな兄ちゃん、お小遣い。|このために弟募集してたんか！|（履歴書を渡す）弟を志望した動機なんですが……。|お前が受けに来てたんかい！'],
 '幼い頃の記憶':['ほんまに僕のこと、小さい頃から知ってるんですか？|……ずっと会いたかったよ。|ちょっと泣きそうや。|（手を広げる）最初に会った時、履歴書このくらい薄かったのに。|成長したの経歴の方かい！|母さん、待合室におるから。ほら、二人分のお弁当持って。|僕、何の面接受けに来たん？','兄ちゃん、昔から嘘つく時、右の眉上がるよな。|……よく覚えてるね。|俺まで覚え始めた。|君は不採用です。（右眉が上がる）|……明日、何時に来たらええ？|（両眉を上げる）本日、初めてお会いしました。|俺ら今まで何を隠してたんや！'],
 '定時に寝る':['明日、九時に来たら、まず寝るんですよね？|はい、おやすみなさい。|まだ今日です。|五分前には寝といてね。|寝る前にも朝礼あるんか！|（時計を見て）もう九時や！ みんな、遅寝やぞ！|初めて聞いたわ、遅寝で怒る会社！','明日の九時、僕が寝かせる側でいいですか？|お願いします。|ほな、おやすみ。|もうちょっとだけ起きてていい？|急に子供になるな！|（小声で）お母さん、今日だけ学校休んでいい？|会社ごと休む気か！'],
 '睡眠が業務':['寝てる間だけ給料出るんやったら、今日の面接は？|今日は無給です。|寝とけばよかった。|途中一瞬、八円だけ出てます。|バレてたんかい！|君のまばたき、全部足しても最低勤務時間に足りません。|話を真面目に聞いて損したわ！','部長として聞くけど、あんた今日どんだけ寝たん？|まだ一睡も。|ほな早く寝なさい。|今月は寝ずに働いてます。|それ、うちでは欠勤や！|（寝言で）この面接、もう三時間前から僕の夢ですよ。|給料出てんの、そっちだけ！？'],
 '添い寝研修':['で、研修のトントン、もうええですか？|よくできました。|ほな帰ろ。|次は僕が君に。|引き継ぎ一生終わらんぞ！|（寝言で）……もう一回、最初の面接から読んで。|寝る前の絵本ちゃうねん！','背中トントンした分、僕にもお給料出ます？|もちろんです。|よかった。|出るよ。お父さんって呼んでいい？|時給で父親雇うな！|（寝言で）……おこづかい、枕の下に。|採用先、あんたの実家！？']
};
function ivEnding(iv){
 const focus=ivSpoken().find(x=>x.cue.t===6&&jobFinals[x.fact]);
 if(focus)return {seed:focus,row:jobFinals[focus.fact].split('|')};
 const seed=iv.arc.find(x=>x.fact==='残業は兄の頼み')||iv.arc.findLast(x=>ivReturns[x.fact]);
 if(!seed)return;
 return {seed,row:ivReturns[seed.fact][iv.pivot?1:0].split('|')};
}
function ivRoute(c,b){
 const id=c.id,iv=b.iv;
 if(iv.follow?.moves[id])return {lane:id==='big'||id==='reverse'?1:0};
 if(id===b.livePlan?.id)return {lane:iv.early?iv.past.cue.path:iv.path,short:'話を広げる',special:true};
 if(['basicBoke','small'].includes(id))return {lane:0,short:iv.early?(iv.free?'家族扱い':ivGroupText[iv.key].shorts[0]):'ひとひねり'};
 if(['big','exaggerate','rush'].includes(id))return {lane:1,short:iv.early?(iv.free?'寝て稼ぐ':ivGroupText[iv.key].shorts[1]):'振り切る'};
 if(['tease','imitate','praise','anger','rageFlip'].includes(id))return {lane:iv.early?2:1,short:iv.early?(iv.free?'昔の仲':ivGroupText[iv.key].shorts[2]):'立場逆転'};
 if(['poker','ride','bossy','lecture'].includes(id)){
  const lane=iv.early?(iv.past?.cue.path??(id==='poker'?0:1)):0;
  return {lane,short:iv.early?(iv.free?'初対面':ivThemes[iv.key][lane]):'乗り切る'};
 }
 if(['reverse','persona','confess'].includes(id))return {lane:iv.early?2:1,short:'役を変える'};
 if(['repeat','rewind','encore'].includes(id)&&iv.past)return {lane:iv.early?iv.past.cue.path:(id==='repeat'?0:1),short:'前の話'};
 if(liveSpecials[id])return {lane:1,short:'特別な札'};
 if(id==='zureCash'&&s.tension>=23)return {lane:1,short:'一気に'};
 if(['serious','basicPass'].includes(id))return {straight:true,short:b.final?'締める':'話を進める'};
 return null;
}
// 今だけの札と回収の札は、相方の質問に短く答えてから出す。下の一覧は、台詞そのものが答えになっているもの。
const ivDirect=new Set(['ピンセットで運ぶ米','皿の上の握手','洗って返すふた','洗い場の最後の一枚','内緒の飴','あんことバターの結婚','エビフライのしっぽ','料理の家族写真','料理を送る歌','コーンの上座']);
const ivAside=new Set(['母が面接官','母が社長']);
function answerFirst(normal,line){return normal+(/^[（♪]|^……|^あ、/.test(line)?'':'……')+line}
function ivNeedsAnswer(b,j,group){
 if(b.final)return true;
 if(b.iv.follow)return false;
 return ivBookGroups.has(group)?!ivDirect.has(j.fact):ivAside.has(j.fact);
}
// 繰り返す：直前のボケのひと言を、新しい質問の答えにもくっつける（天丼）。
// 蒸し返す：もっと前に出した話を、名前で呼び戻す。
const ivRoles={};
function ivRole(group){return ivRoles[group]||(['family','rest'].includes(group)?['面接官','君が面接官',true]:['near','landlord'].includes(group)?['不動産屋','お客さんが不動産屋',false]:['店員','お客さんが店員',false])}
function ivMimic(b){
 const q=b.prompt.replace(/（[^）]*）/g,'').split(/(?<=[。？！])/).map(x=>x.trim()).filter(Boolean).at(-1)||'';
 return q.length<=18&&!/[「」]/.test(q)?'（声をまねて）「'+q+'」……':'（身ぶりをつけて）';
}
const echoKinds={repeat:'again',encore:'again',rewind:'back'};
const echoText={
 again:{instant:['気に入ってるやん、それ！','それ、全部に付くんか！','さっきも聞いた！'],
  pickup:['なるほど、それも……って、なるか！','そうそう、毎回それがな……毎回いらんねん！','もう一緒に言えるわ、せーの……言わすな！'],
  wait:['……全部に付くんや、それ。','……次も言う顔してるで。','……もう一回、来るな。'],
  lead:['それはもうええとして、','一回聞いたらわかるから、','もう付けんでええからな。']},
 back:{rows:[['さっきの「{Q}」の件、まだ終わってませんからね。','もう終わった話や！','ああ、あれな……済んだやろ！','……俺の中では、解決してたんやけど。'],
   ['それより「{Q}」の話、もう一回いいですか。','今それちゃうねん！','あれ好きやったわ……戻らんでええ！','……よっぽど気に入ってるんやな。'],
   ['念のため言いますけど、「{Q}」の話、本当ですからね。','疑ってへんわ！','信じてる、信じてる……今その話ちゃう！','……念を押されると、怪しなってきた。']],
  lead:['その話はあとにして、','昔の話はええから、','もう蒸し返さんといてや。']}
};
function echoPunch(x){
 // くり返すのは、それだけで意味が通るひと言。切れ端になる時は、話の名前で言う
 const named='さっきの「'+innerQuote(x.fact)+'」も、お忘れなく。';
 if(x.punch)return x.punch;
 let text=x.line.replace(/（[^）]*）/g,'').replace(/(?:……)+/g,'……').replace(/^……/,'');
 if(x.normal&&text.startsWith(x.normal))text=text.slice(x.normal.length).replace(/^……/,'');
 const parts=text.split(/(?<=[。！？])(?![」』])/).map(v=>v.trim()).filter(Boolean),trim=v=>v.replace(/^(?:(?:お客さん、|ちなみに|だから|今、|でも、?|では、|はい、|えー、|えーっと、|まず、|じゃあ|……))+/,'');
 let p=trim(parts.at(-1)||'');
 if([...p].length<9&&parts.length>1&&!/[？！]$/.test(parts.at(-2)))p=trim(text.slice(text.lastIndexOf(parts.at(-2))));
 if([...p].length>30){const tail=p.split('……').at(-1);p=[...tail].length>=9?tail:''}
 const n=[...p].length,balanced=(p.match(/「/g)||[]).length===(p.match(/」/g)||[]).length;
 // 「〜ので。」や相手への呼びかけは、別の答えの後ろに付けると意味が切れる
 const cut=/(?:ので|んで|から|けど|けども|って|て|で|が|の|は|も|と|に|を|よね|でしょ|ますか|ですか|とか)。$|？$/;
 return n>=8&&n<=30&&!/^以上です|^、|。。|^わかりました|^ありがとう|^続けて/.test(p)&&balanced&&!cut.test(p)?p:named;
}
function ivEchoSource(id,b){
 const kind=echoKinds[id];
 if(!kind||!b.iv||b.iv.free)return null;
 const rows=s.history.map((x,turn)=>({x,turn})).filter(v=>v.x.fact&&v.x.cue?.iv&&v.x.fit>=.65&&v.x.gain>0);
 if(kind==='again')return rows.at(-1)||null;
 // The best-received setup, leaving out the one just spoken when there is another.
 const old=rows.filter(v=>v.turn<s.turn-1&&v.x.fact!==rows.at(-1)?.x.fact);
 return (old.length?old:rows).reduce((a,v)=>!a||v.x.gain>a.x.gain?v:a,null);
}
function ivEcho(c,b){
 const src=ivEchoSource(c.id,b);
 if(!src)return null;
 const iv=b.iv,t=s.turn,kind=echoKinds[c.id],set=echoText[kind],who=run.duo.partner,k=showVary()+count(c.id)+t;
 const path=iv.early?src.x.cue.path:iv.path,cue={iv:true,t,group:src.x.cue.group||iv.key,path,lead:set.lead[k%3],special:false,flip:false,origin:iv.origin,echo:src.turn,intent:ivHint(c,b),source:b.final?src.turn:null};
 let line,reply,punch=null;
 if(kind==='again'){
  punch=echoPunch(src.x);
  line=b.normal+(/か。$/.test(b.normal)?'……':/[！？]$/.test(b.normal)?' ':'')+(/か。$/.test(b.normal)?'':/^[（♪]/.test(b.normal)?'':/お忘れなく。$/.test(punch)?'……あと、':ivRole(iv.key)[2]?'さっきも言うたけど、':'さっきも言いましたけど、')+punch;
  reply=(set[who]||set.instant)[k%3];
 }else{
  const row=set.rows[k%3];
  line=b.normal+'……'+row[0].replace('{Q}',innerQuote(src.x.fact));
  reply=row[{instant:1,pickup:2,wait:3}[who]||1];
 }
 const out=certify({line,reply,pose:'',fact:src.x.fact,kind:b.final?'link':'build',cue,next:s.scene},b,{deviation:'link',commit:null,recalled:src.x.fact,requires:[src.x.fact]});
 out.echoed=true;if(punch)out.punch=punch;
 return out;
}
function ivAnswer(c,b){
 const echoed=ivEcho(c,b);if(echoed)return echoed;
 // Nothing worth repeating yet: never dress the next answer up as a callback.
 if(echoKinds[c.id]&&!b.iv.free)return null;
 const iv=b.iv,id=c.id,r=ivRoute(c,b),t=s.turn;
 if(!r)return ivOffbeat(c,b);
 if(r.straight)return certify({line:b.normal,reply:b.reply,kind:'setup',next:s.scene,pose:''},b,{deviation:'straight',recalled:null});
 const custom=jobMove(c,b),j=custom||(r.special?b.livePlan:iv.modes[r.lane]);
 const path=iv.early?(custom?.lane??r.lane):iv.path,group=j.group||iv.key;
 const changed=!!iv.past&&iv.past.cue.path!==path;
 // Topic books name their own reversals. The interview keeps its fixed ones.
 const turnBack=custom?custom.flip:ivBookGroups.has(group)?ivFlipFacts.has(j.fact):(t===7&&(r.lane===1||r.special))||
  (t===8&&j.fact==='弟が世帯主')||(t===6&&j.fact==='膝の空席待ち');
 const cue={iv:true,t,group,path,lead:j.lead,special:r.special,flip:turnBack,origin:iv.origin,next:j.next,intent:ivHint(c,b),source:b.final&&r.special&&b.livePlan?.recall?b.livePlan.seedTurn:b.final&&iv.seed?iv.seed.cue.t:null};
 let line=r.special&&ivNeedsAnswer(b,j,group)?answerFirst(b.normal,j.line):j.line,reply=partnerVoice(j.reply,t);
 // A card with its own scripted line keeps it as written.
 const own=!!custom&&(custom.fill||!['poker','ride','tease','big','small'].includes(id));
 const echo=!own&&['repeat','rewind','encore'].includes(id);
 if(!own){
  const acted=line.startsWith('（');
  if(id==='poker'&&!acted)line='（真顔で）'+line;
  // The gesture must be true of the line it opens: no swap that never happens, no unseen topic.
  if(['anger','rageFlip'].includes(id))line=(acted?'':'（声を荒げて）')+line;
  if(id==='imitate'&&!acted)line=ivMimic(b)+line;
  if(id==='reverse')line=ivRole(group)[1]+'やったら、どう答える'+(ivRole(group)[2]?'？ 僕やったら、':'んですか？ 僕やったら、')+line;
  if(id==='persona'&&!acted)line='（別人の声で）'+line;
  if(id==='confess')line='ここだけの話、'+line;
  if(id==='bossy'&&!acted)line='（偉そうに）'+line;
  if(id==='lecture'&&!acted)line='（指を一本立てて）'+line;
  if(id==='praise')line=(/？$/.test(b.prompt)?ivRole(group)[2]?'ええ質問やね。':'いい質問ですね。':ivRole(group)[2]?'その言い方、好きやわ。':'その言い方、好きです。')+line;
  if(id==='whisper'&&!acted)line='（小声で）'+line;
 }
 let repeated=false;
 if(echo&&iv.past&&!b.final&&!iv.follow){
  const quote=iv.past.line.replace(/（[^）]*）/g,'').split(/[！。？、]/)[0].trim();
  if(['family','rest'].includes(group)&&quote.length>=3&&quote.length<=11&&!iv.past.line.includes('「')&&line.length<=25){
   line='「'+quote+'」やろ？ '+line;
   repeated=true;
  }else{
  const echoLead=ivGroupText[group].echo;
  line=echoLead[path]+line;
  }
 }
 const same=iv.past&&!changed;
 const recalled=(b.final&&r.special&&b.livePlan?.recall)||iv.seed?.fact||((same||r.special||echo||!iv.early)?iv.past?.fact:null);
 const connected=!!recalled;
 const payoff=connected&&b.final&&(!!iv.seed||!!(r.special&&b.livePlan?.recall));
 const kind=payoff?'link':r.special||id==='ride'||id==='poker'?'build':'hit';
 const deviation=boldMove(id)?'large':['basicBoke','small'].includes(id)?'small':r.special||echo?'link':'act';
 const out=certify({line,reply,pose:D(id).pose||'',fact:j.fact||null,kind,cue,next:s.scene},b,
  {deviation,commit:j.fact||null,recalled:recalled||null,requires:connected?[recalled]:[]});
 if(!connected||out.fit<.65)return out;
 // Only the performed exchange can earn a contextual bonus.
 const step=payoff?['前の一言がオチに',5]:turnBack&&!iv.pivot?['立場逆転！',5]:
  t===6&&iv.arc.length>=2?['相方まで乗ってきた！',4]:
  r.special?['その設定、育ってきた！',3]:
  repeated&&same?['天丼にひとひねり！',3]:null;
 if(step)out.ivStep=step;
 return out;
}
function ivOffbeat(c,b){
 const id=c.id,iv=b.iv,f=iv.key==='family',mode=D(id).mode;
 let pair=naikenActs[iv.key]?.[id];
 if(!pair&&!iv.free&&['family','rest'].includes(iv.key)){
  if(['sleep','sleepAgain','pillow'].includes(id)&&!f)pair=['（すやすや）……これが、うちの勤務態度です。','働きっぷり、見事やけど起きて！'];
  if(id==='cry'&&f)pair=['（涙ぐむ）一人で面接に来られるようになって……。','付き添いの親が言うやつや！'];
  if(id==='song'&&(!f||iv.path===2))pair=f?['♪兄ちゃんの背、昨日ちょっと削りました。','思い出ねつ造すな！']:['♪ねんねん、ねんきゅう、有給休暇〜。','福利厚生で寝かすな！'];
  if(id==='whisper')pair=f?['（小声で）お母さんには、僕が面接してるの内緒ね。','家庭内で何を隠してんねん。']:['（小声で）隣の部署、今やっと寝たから。','フロアが寝室やん！'];
  if(id==='count')pair=f?['一人、二人……あれ、うちの家族、一人多い。','まだ俺入れるなよ！']:['羊が一匹、羊が二匹……。','話聞いてる僕の方が落ちるわ！'];
  if(id==='ask')pair=f?['弟やったら、兄ちゃんにどう聞く？','急に面接の難易度上げるな！']:['寝言でもう一回お願いできます？','そっちが起きて聞け！'];
  if(id==='retract'&&iv.past)pair=f?['今の話、家族会議にかけ直します。','まだ入社もしてへんのに議題にするな！']:['訂正します。さっきのは寝言です。','便利な議事録やな！'];
 }
 if(!pair&&id==='retract')pair=!s.turn?['これから言うこと、先に取り消しておきます。','せめて言うてからにして！']:[['今までの説明、いったん、なしで。','全部聞いたあとに言うな！'],['今のところ、切っといてください。……あ、生でした。','編集できるかい！']][s.turn%2];
 pair??=sideActs[packIdx()]?.[id];
 if(!pair)return null;
 return certify({line:pair[0],reply:pair[1],kind:mode==='setup'?'setup':'hit',pose:D(id).pose||'',next:s.scene},b,{deviation:'act',requires:[],recalled:null});
}
