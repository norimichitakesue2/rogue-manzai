
if(!Array.prototype.findLast)Object.defineProperty(Array.prototype,'findLast',{value:function(fn,ctx){for(let i=this.length-1;i>=0;i--)if(fn.call(ctx,this[i],i,this))return this[i];},configurable:true,writable:true});
if(!Array.prototype.at)Object.defineProperty(Array.prototype,'at',{value:function(i){i=Math.trunc(i)||0;return this[i<0?this.length+i:i];},configurable:true,writable:true});

const C=(line,reply,next,kind,fact)=>({line,reply,next,kind,fact});
const N=(title,prompt,wait,options)=>({title,prompt,wait,options});
const packs=[
{title:'物件の内見',intro:['今日は物件をご紹介します。','いいですね、普通の家をお願いします。'],end:['ご契約、ありがとうございました。','まだ住むとは言うてへんわ！'],start:'start',nodes:{
start:N('駅からの距離','この物件、駅から近いんですか？','駅近って書いてありますけど、どういうこと？',[
C('徒歩5分です。駅の方が歩いてきます。','駅が来るんかい！','station','seed','駅が歩く'),C('徒歩5分です。ただし大家さんが駅員なので。','距離と大家の職業関係ないやろ！','owner','seed','大家は駅員'),C('駅のアナウンスが部屋で聞こえるくらいです。','近いのか壁が薄いのかどっちや！','walls','seed','壁が薄すぎる'),C('徒歩5分です。駅が今こっちに向かってます。','駅の現在地を調べなあかんの？','station','seed','駅が歩く'),C('大家さんが改札から部屋まで案内してくれます。','駅員みたいな大家やな。','owner','seed','大家は駅員'),C('駅まで行かなくても隣の部屋から電車の音が聞こえます。','防音、完全に諦めてるやん。','walls','seed','壁が薄すぎる')]),
station:N('歩いてくる駅','駅が歩くなら、普段の通勤はどうなるん？','駅に遅れたら困るんですけど、何か対策は？',[
C('朝は駅が寝坊するので、徒歩10分です。','通勤ラッシュに遅刻する駅！','station2','build','駅が寝坊する'),C('大家さんが駅員なので、駅に出勤を命じます。','駅そのものの上司なんか！','owner','widen','大家は駅員'),C('駅の足音が聞こえるように壁を薄くしてあります。','防音より駅の足音を優先すな！','walls','widen','壁が薄すぎる'),C('終電を逃したら駅に電話して迎えに来てもらいます。','タクシーみたいに使うな！','station2','build','駅が迎えに来る'),C('駅にもタイムカードを押させています。','交通インフラを勤怠管理すな。','station2','build','駅の勤怠'),C('駅の方が遅刻したら遅延証明書を持ってきます。','駅そのものの遅延証明！','station2','build','駅の遅延証明')]),
station2:N('駅との暮らし','そこまでして駅が来る家、住むメリットは何？','もし駅が休みの日だったらどうするん？',[
C('駅の休日にはコンビニが代わりに歩いてきます。','街全体がシフト制やん！','station','widen','街が歩く'),C('実は僕が一歩も動きたくないだけなんです。','お前の都合で街を動かすな！','owner','flip','不動産屋は動きたくない'),C('大家さんが駅を自宅まで迎えに行きます。','大家の仕事に駅の送迎を足すな！','owner','widen','大家は駅員'),C('駅が玄関まで来るので、靴を履く前に乗れます。','ホームと玄関を一緒にすな！','station','build','駅が玄関まで来る'),C('休みの日だけ、住人が駅を背負って歩きます。','駅近のために筋トレ必要なん？','station','flip','住人が駅を運ぶ'),C('駅に来てもらう代わりに家賃を払ってもらいます。','お前、駅に部屋貸してるやろ！','owner','flip','駅が入居者')]),
owner:N('駅員の大家','じゃあ、その大家さんに家賃はどう払うん？','契約の手続きも駅員さんがやるんですか？',[
C('毎月、改札にタッチして払います。','家賃の自動改札！','owner2','build','家賃は改札払い'),C('定期券を買うと半年分の家賃がお得です。','住居を通勤区間にすな！','owner2','build','家賃の定期券'),C('駅が集金に歩いてきます。','大家の代わりに駅が来るんか！','station','widen','駅が歩く'),C('隣の部屋にも支払音が聞こえるので滞納できません。','壁薄いのを取り立てに利用すな！','walls','widen','壁が薄すぎる'),C('支払いが遅れると発車ベルが鳴ります。','家賃の締切を駅で知らせるな。','owner2','build','家賃の発車ベル'),C('敷金は払い戻し窓口で精算です。','退去が切符の払い戻し！','owner2','build','敷金は払い戻し')]),
owner2:N('大家との契約','契約した後は、大家さんどんなサービスしてくれるん？','もし退去したくなったらどうなるん？',[
C('白線の内側までお下がりください、と見送ってくれます。','退去なのにホームから見送るな！','owner','build','退去は白線'),C('大家さんが転勤すると駅も一緒に引っ越します。','駅近の保証、人事次第やん！','station','widen','駅が歩く'),C('苦情は隣の壁越しに直接届きます。','防音を管理システムにすな！','walls','widen','壁が薄すぎる'),C('鍵は切符なので、一度出たら穴が開きます。','帰宅するたびに買い直すん？','owner','build','鍵は切符'),C('大家は実は駅の方なんです。人間の方は駅員です。','立場逆やったんか！','station','flip','駅が大家'),C('契約書に発車時刻が書いてあります。','家に着く前に出発すな！','owner','build','契約書は時刻表')]),
walls:N('薄すぎる壁','そんなに壁が薄いと、家で何が聞こえるん？','隣の音、どのくらい筒抜けなんですか？',[
C('お隣の独り言に返事できます。','独り言を会話にするな！','walls2','build','隣の独り言'),C('隣の夢に僕のアラームが出ました。','夢まで漏れるんか！','walls2','build','夢まで聞こえる'),C('駅の足音が近づくのがわかります。','駅が歩く世界になってるやん！','station','widen','駅が歩く'),C('大家さんの発車ベルが全戸に響きます。','大家が駅員で壁も薄いんか！','owner','widen','大家は駅員'),C('隣がテレビを消すと、こっちのテレビも静かになります。','一台で共同視聴すな！','walls2','build','テレビを共有'),C('壁の方が聞き耳を立てるんです。','壁にプライバシー守らせろ！','walls2','build','壁に人格')]),
walls2:N('筒抜けの生活','そんな生活、どうやって快適にするんですか？','騒音対策くらいはあるんでしょうね？',[
C('お隣と同じ時間に寝れば防音は完璧です。','建材じゃなく生活で防音すな！','walls','flip','隣と同時に寝る'),C('音を立てた人の部屋に駅が迎えに行きます。','騒音対策で駅を出動させるな！','station','widen','駅が歩く'),C('大家さんが車内放送で全住人に注意します。','マンションを電車扱いすな！','owner','widen','大家は駅員'),C('隣の人が面白いと家賃が割引になります。','住む場所でお笑いの審査するな。','walls','build','隣人の笑い割引'),C('防音工事で壁を全部取り払います。','もう壁がないやん！','walls','flip','壁がなくなる'),C('全員が隣の独り言を聞いて議事録を作ります。','住人全員が会議参加してる！','walls','build','隣人の議事録')])}},
{title:'ファミレス',intro:['いらっしゃいませ。','一人です。お腹空いてます。'],end:['またのご来店をお待ちしております。','次は普通に飯食わせてくれ！'],start:'start',nodes:{
start:N('注文する','まず何を頼めばいいですか？','おすすめ、何かありますか？',[
C('ドリンクバーは面接に通った方だけです。','飲み物に採用されるん？','drink','seed','ドリンクバーは面接制'),C('日替わり定食は30秒ごとに替わります。','もう日替わりちゃう！','menu','seed','定食は30秒で替わる'),C('配膳ロボが食べたい料理を選んでくれます。','お前の飯じゃないねん！','robot','seed','ロボに好き嫌い'),C('まずコップを持って面接室へどうぞ。','レストランに面接室あるんか！','drink','seed','ドリンクバーは面接制'),C('今日のおすすめは今ハンバーグ、あ、煮魚です。','変わるの早すぎ！','menu','seed','定食は30秒で替わる'),C('ロボに気に入られた料理が人気です。','誰向けの人気ランキングや！','robot','seed','ロボに好き嫌い')]),
drink:N('ドリンク面接','飲み物の面接、何を聞かれるん？','合格するには何をアピールしたらいいんですか？',[
C('志望動機は「喉が渇いた」以外でお願いします。','それ以外何を言うねん！','drink2','build','喉が渇いたは禁止'),C('面接中に定食が8回替わるくらいの熱意が必要です。','飯も飲み物も遠いな！','menu','widen','定食は30秒で替わる'),C('面接官は配膳ロボです。野菜好きをアピールしてください。','飲み物の面接で野菜！？','robot','widen','ロボに好き嫌い'),C('オレンジジュースは圧迫面接です。','搾られる側が圧迫すな！','drink2','build','オレンジは圧迫面接'),C('自己PRをコップに書いてください。','コップが履歴書なんか！','drink2','build','コップは履歴書'),C('過去の飲水実績を提出してください。','水飲んだ回数なんか覚えてへん！','drink2','build','飲水実績')]),
drink2:N('面接の結果','それで合格したら、どうなるんですか？','飲み物に受かった後の待遇は？',[
C('炭酸水から内定が出ます。','どこに就職すんねん！','drink','build','炭酸水の内定'),C('内定を承諾する頃には定食が明日のメニューです。','昼休み終わるわ！','menu','widen','定食は30秒で替わる'),C('配膳ロボと一緒に働けます。','客から店員に転職すな！','robot','widen','ロボに好き嫌い'),C('合格者は他のお客様の面接を担当します。','飲む暇ないやん！','drink','flip','客が面接官'),C('コップの底にお祈りメールが書いてあります。','落ちてるやないか！','drink','flip','コップに不採用通知'),C('アイスコーヒーが最終面接で熱意を見ます。','冷たいくせに熱意を求めるな！','drink','build','コーヒーの最終面接')]),
menu:N('超高速の日替わり','それ、どうやって注文すればいいん？','メニューが変わる前に注文できるんですか？',[
C('指差したときはハンバーグ、指を離すと煮魚です。','反射神経のゲームやん！','menu2','build','指を離すと煮魚'),C('ドリンクの面接に通ればメニューを一秒止められます。','定食に資格が要るんか！','drink','widen','ドリンクバーは面接制'),C('ロボが嫌いなメニューになると勝手に次へ飛びます。','ロボの好みで時を進めるな！','robot','widen','ロボに好き嫌い'),C('料理長が秒針を見ながら調理します。','料理の腕より時間管理やん！','menu2','build','料理長は秒針を見る'),C('未来のメニューを予約できます。','今の昼飯を食わせろ！','menu2','build','未来の定食予約'),C('メニューを写真に撮って注文してください。','証拠写真がいる定食！','menu2','build','注文には証拠写真')]),
menu2:N('定食の到着','じゃあ、実際に出てくる料理は何なん？','食べ終わる頃には何が起きてるん？',[
C('注文したのは昨日の定食なので、歴史資料になります。','昼飯を文化財にすな！','menu','build','定食は歴史資料'),C('ロボが好きなサラダだけ昨日から変わってません。','時間よりロボの意志が強い！','robot','widen','ロボに好き嫌い'),C('ドリンクバーの面接待ちのお客様が全部食べました。','待合室で食うな！','drink','widen','ドリンクバーは面接制'),C('実は日替わりなのは料理の名前だけです。','毎回同じ飯やん！','menu','flip','名前だけ日替わり'),C('食べ終わると明日の日替わりが出ます。','定食で時空を越えるな！','menu','build','明日の定食'),C('お冷も日替わりで、今はぬるいです。','水まで企画に乗せるな！','menu','build','お冷も日替わり')]),
robot:N('好き嫌いのあるロボ','ロボに料理を運んでもらうにはどうするん？','ロボの機嫌を取る必要あるんですか？',[
C('サラダを頼むと満面の笑みで持ってきます。','思想強いな！','robot2','build','ロボはサラダ好き'),C('ロボに飲み物の採用面接を受けてもらいます。','客よりロボを採用すな！','drink','widen','ドリンクバーは面接制'),C('ロボの嫌いな料理は日替わりの30秒間で消えます。','定食を好き嫌いで運営すな！','menu','widen','定食は30秒で替わる'),C('ポテトを頼むと首を横に振ります。','食事指導までやるんか！','robot2','build','ロボはポテト嫌い'),C('ロボに口コミで星5をつけてから注文してください。','先払いの評価かい！','robot2','build','ロボは星5要求'),C('ロボの自宅の食卓に招待されます。','配膳じゃなく招待やん！','robot2','build','ロボの自宅')]),
robot2:N('ロボと客の関係','もうロボが店を経営してるんちゃうん？','この店、結局誰が主役なんですか？',[
C('ロボが自費で今日のおすすめを注文しました。','食欲まで搭載すな！','robot','build','ロボが自費注文'),C('ロボは面接を通った客しか認識しません。','客にも採用基準があるんか！','drink','widen','ドリンクバーは面接制'),C('ロボの気分が30秒で変わるので定食も替えます。','ロボの情緒で経営すな！','menu','widen','定食は30秒で替わる'),C('僕は実は配膳ロボの充電係です。','お前が脇役やったんか！','robot','flip','店員は充電係'),C('ロボの口コミ、僕より星が多いです。','店員が機械に負けてる！','robot','build','ロボの高評価'),C('ロボの誕生日だけ全品サラダです。','店全体で祝うな！','robot','build','ロボの誕生日')])}},
{title:'会社の面接',intro:['それでは採用面接を始めます。','よろしくお願いします。'],end:['では、採用の方向で。','こんな会社、こっちから考えさせてくれ！'],start:'start',nodes:{
start:N('採用面接','まず、どんな会社なんですか？','普通の会社ですよね？',[
C('今日の面接官は、その椅子です。','今、座ってますけど！？','chair','seed','椅子が面接官'),C('うちの社長、今日入社した新卒です。','いきなりトップ！？','boss','seed','社長は新入社員'),C('履歴書には来年やる失敗も書いてください。','未来の反省文！？','resume','seed','未来の履歴書'),C('弊社の面接官は腰を支える仕事もしています。','椅子やないか！','chair','seed','椅子が面接官'),C('社長の新人研修がまだ終わってません。','どういう順番で社長になったん！','boss','seed','社長は新入社員'),C('十年後の顔写真を持ってきましたか？','撮れるわけないやろ！','resume','seed','未来の履歴書')]),
chair:N('椅子の面接官','その椅子、何を基準に合否を決めるん？','椅子に評価されるって、どういうことですか？',[
C('姿勢が悪いと椅子が少し沈みます。','圧迫面接を物理でやるな！','chair2','build','姿勢で椅子が沈む'),C('社長も新人なので同じ椅子で研修を受けています。','社長が家具に教わるんか！','boss','widen','社長は新入社員'),C('来年あなたが座る椅子を履歴書に書いてください。','未来の配属を家具で聞くな！','resume','widen','未来の履歴書'),C('肘掛けが二つある椅子ほど役職が高いです。','役職を家具で表すな！','chair2','build','肘掛けが役職'),C('面接官の椅子が腰痛なら延期です。','腰を支える側が腰痛！？','chair2','build','椅子の腰痛'),C('背もたれに頼りすぎると自主性がないと判断します。','椅子に座り方で人格見られるんか！','chair2','build','背もたれは自主性')]),
chair2:N('家具による採用','そんな面接、合格するとどうなるん？','採用されたら何をするんですか？',[
C('最後に椅子が立ち上がったら合格です。','椅子の方が立つんかい！','chair','build','立ち上がる椅子'),C('社長より偉い椅子に配属されます。','社内の序列が意味不明や！','boss','widen','社長は新入社員'),C('未来の履歴書によると来年あなたが面接官の椅子になります。','昇進で人間をやめるんか！','resume','widen','未来の履歴書'),C('実はあなたの方が椅子を採用する面接です。','座り心地で選ぶやつやん！','chair','flip','応募者が椅子を採用'),C('まず会議室で全員に座られます。','人間の仕事じゃない！','chair','build','椅子として入社'),C('合格祝いにキャスターを一つもらえます。','家具のパーツいらんわ！','chair','build','祝いはキャスター')]),
boss:N('新卒の社長','その新人社長、どんな仕事から始めるん？','社長も研修を受けるんですか？',[
C('まず自分で自分の歓迎会を承認します。','全部自分で通せるやん！','boss2','build','社長が歓迎会承認'),C('椅子が先輩なので椅子からマナーを習います。','家具にも年功序列で負けるんか！','chair','widen','椅子が面接官'),C('来年の退職理由を先に履歴書に書きます。','就任した日に退職準備すな！','resume','widen','未来の履歴書'),C('部長から社長業を教わります。','どっちが上司やねん！','boss2','build','部長が社長の指導役'),C('会長と名刺交換の練習をします。','一番偉い新人、気まずいわ！','boss2','build','会長と名刺練習'),C('社長が有休を申請して社長が却下します。','自分に厳しすぎる！','boss2','build','社長が自分の有休却下')]),
boss2:N('逆転した出世','その社長、研修が終わったらどうなるん？','昇進の仕組みはどうなってるんですか？',[
C('正式に社長から平社員になります。','出世の階段、降りるシステムやん！','boss','build','社長から平社員へ'),C('次は役員クラスの椅子を目指します。','人間の役職に戻ってこい！','chair','widen','椅子が面接官'),C('未来の履歴書では来年新入社員です。','時間も役職も逆走してる！','resume','widen','未来の履歴書'),C('実は社長というあだ名の新人です。','会社の説明全部やり直せ！','boss','flip','社長はあだ名'),C('部下が増えるほど役職が下がります。','会社を大きくしたら降格かい！','boss','build','部下が増えると降格'),C('退職の日に会長の入社式をします。','会社の時間逆に流れてる！','boss','build','退職日に入社式')]),
resume:N('未来の履歴書','まだ起きてないこと、どうやって書くん？','未来の実績なんか証明できるんですか？',[
C('再来年の退職理由は必須項目です。','採用前に辞める理由聞くな！','resume2','build','未来の退職理由'),C('来年の面接官は椅子になると書いてください。','未来の家具採用やん！','chair','widen','椅子が面接官'),C('弊社は新卒が社長になるので来年の役職は平社員です。','出世が逆や！','boss','widen','社長は新入社員'),C('十年後の写真は老けている方が評価されます。','加工技術の面接やないか！','resume2','build','未来の写真'),C('来月の不合格通知を添付してください。','今やってる面接何なん！','resume2','build','未来の不合格通知'),C('来年の自分に推薦状を書いてもらいます。','時間を越えてコネ作るな！','resume2','build','未来の推薦状')]),
resume2:N('未来の採用結果','それで、採用されるかもう決まってるん？','未来がわかるなら今日の面接の意味は？',[
C('実は来年の退職理由の面接をしています。','入社を飛ばして退職すな！','resume','build','今日は退職面接'),C('未来の面接官は今座っている椅子です。','時間を越えて家具と面接！？','chair','widen','椅子が面接官'),C('未来のあなたは社長です。来年新卒で入社します。','偉い順に入社すな！','boss','widen','社長は新入社員'),C('昨日の実績を書くと時制違反になります。','履歴書は本来そういうもんや！','resume','flip','過去の実績は禁止'),C('空白期間は全部未来なので満点です。','誰でも満点取れるやん！','resume','build','未来は全部空白'),C('未来の自分が今日の自分を不採用にしました。','自分で自分の就活邪魔すな！','resume','build','未来の自分が不採用')])}}];
const $=id=>document.getElementById(id), clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}, esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const venues=[{name:'予選',target:110,style:'まずは客席を温めよう'},{name:'準決勝',target:160,style:'新しい展開を期待する客席'},{name:'決勝',target:null,style:'積み重ねた設定が響く客席'}];
// Action cards: short input, contextual performance output. Values are design hypotheses.
const defs={};function def(id,n,i,cat,mode,base,line,reply,pose=''){defs[id]={id,n,i,cat,mode,base,line,reply,pose}}
def('small','小ボケ','🙂','基本','hit',18,'','');def('big','大ボケ','⚡','基本','burst',24,'','');def('ride','乗っかる','🔗','展開','build',13,'','');def('serious','真面目に返す','📋','仕込み','setup',3,'','');def('tease','相方をいじる','👉','感情','hit',18,'さっきからお客さん、顔が審査員なんですよ。','普通に聞いてるだけや！');def('pass','流す','⏭','基本','rest',1,'そうですね。次、お願いします。','お前が進める側やろ！');def('rewind','蒸し返す','↶','展開','recall',16,'','');def('repeat','繰り返す','🔁','展開','recall',13,'','');def('change','話を変える','🔀','展開','setup',4,'ところで、全然違う話していいですか。','まだこの話終わってへん！');def('exaggerate','話を盛る','📈','展開','build',14,'','');def('reverse','立場を逆転','🔄','展開','burst',19,'じゃあ僕がお客さんで、あなたが説明してください。','急に役を渡すな！');def('retract','前言撤回','↩','展開','burst',15,'今までの説明、いったん全部なしで。','時間返せ！');def('anger','逆ギレ','💢','感情','chaos',12,'なんでそんなこと聞くんですか！','聞くために来てんねん！','angry');def('praise','急に褒める','👏','感情','hit',13,'でもその質問ができるって、天才ですね。','褒め方が雑やねん！');def('cry','泣き出す','😢','奇行','chaos',10,'（突然、泣き出す）','質問ひとつでそんなに追い込まれる！？','cry');def('bossy','偉そうにする','👑','感情','build',12,'そこに気づいたのは評価してあげます。','なんで上からやねん！');def('lecture','熱弁する','📣','感情','build',12,'この話には私の人生が懸かってるんですよ！','話の規模が急にでかい！','angry');def('fear','怖がる','😨','感情','chaos',9,'（一歩後ずさり）その質問だけは……。','何の秘密があるんや！');def('song','歌い出す','♪','奇行','chaos',12,'','質問にメロディーつけんでええ！','sing');def('dance','踊り出す','💃','奇行','chaos',13,'（突然、軽快なステップを踏む）','説明をステップで済ますな！','dance');def('sleep','寝る','💤','奇行','chaos',10,'（その場で寝転がる）','まだ話の途中や！','sleep');def('leave','帰ろうとする','🚪','奇行','chaos',13,'じゃ、お疲れさまでした。','おい、まだ始まったばっかりや！','leave');def('mic','マイクに謝る','🎙','奇行','chaos',11,'マイクさん、こんな話を聞かせてすみません。','先に俺に謝れ！','bow');def('stare','客席を凝視','👁','奇行','chaos',9,'（無言で客席をじっと見る）','お客さんに答え求めるな！');def('persona','別人になる','🎭','奇行','build',14,'あら、こんにちは。先ほどの者は私の弟です。','二人分の設定いらんねん！');def('exist','存在を疑う','❔','奇行','chaos',9,'そもそも僕たち、本当にここにいます？','漫才始めてから哲学すな！');def('clap','急に拍手','👏','奇行','hit',13,'（相方の質問に大きな拍手）','質問だけで表彰すな！','dance');def('silence','黙る','…','仕込み','rest',1,'…………','間が独特やな。');def('ask','聞き返す','👂','仕込み','setup',4,'もう一回、ゆっくりお願いします。','面接みたいに聞き直すな！');def('whisper','小声になる','🤫','仕込み','setup',5,'（耳打ちするように）実はですね……。','客席にも聞かせろや！');def('explain','ネタを解説','📖','奇行','burst',10,'今の発言はですね、意外性を狙ったんです。','ネタの答え合わせすな！');def('restart','やり直す','⏮','展開','setup',4,'どうもー！ よろしくお願いします！','途中から出囃子を始めるな！');def('selflaugh','自分で笑う','🤣','感情','hit',12,'フフッ……いや、すみません。','お前が一番楽しんでるやん！');def('bow','土下座する','🙇','奇行','chaos',13,'（深々と土下座する）','何をそんなに謝ることがあんねん！','bow');def('audience','客席に聞く','🙋','仕込み','setup',6,'皆さんならどうします？','急に観客参加型にすな！');def('ignore','相方を無視','🙈','奇行','chaos',10,'（相方を見ずに、客席だけに話し始める）','隣におる意味ないやん！');def('count','数え始める','🔢','奇行','setup',4,'いち、に、さん……。','何のカウント始まったん！');def('imitate','相方の真似','🪞','感情','hit',15,'','俺をコピーするな！');def('apologize','謝り倒す','🙏','感情','hit',11,'すみません、すみません、本当にすみません。','まだ何も起きてへん！','bow');def('confess','秘密を告白','✉','展開','burst',16,'実は今日、この仕事を始めたんです。','初日でこんな舞台立つな！');
const baseIds=Object.keys(defs).filter(id=>id!=='pass');
def('sleepAgain','また寝る','💤','奇行','recall',21,'（前と同じ姿勢で寝転がる）','またそのパターンかい！','sleep');def('rageWake','起きて逆ギレ','💢','奇行','burst',30,'（飛び起きて）起こすな！ まだ寝てる途中や！','お前が勝手に寝たんやろ！','angry');def('rageSong','怒りの熱唱','🎤','奇行','burst',30,'♪なんで〜そんなに〜聞いてくる〜！','怒りを歌に乗せるな！','sing');def('pillow','相方を枕に','🛏','奇行','burst',28,'（レンの肩にもたれて寝る）','俺を寝具にするな！','sleep');def('rush','畳みかける','⚡','展開','burst',28,'','');def('musical','ミュージカル化','🎼','奇行','build',23,'♪お話の続きを〜歌でお届け〜！','もう漫才の形式変わってる！','sing');def('rageFlip','突然ブチギレ','💥','感情','burst',29,'（静かにうなずいてから）そんなわけあるかー！','さっきまで丁寧やったのに！','angry');def('danceBow','踊って謝る','🕺','奇行','burst',26,'（踊りながら何度も頭を下げる）','謝るか踊るか決めろ！','dance');def('micSolo','マイクと漫才','🎙','奇行','burst',27,'マイクさん、今の質問どう思います？ ……ですよね。','相方を機材に替えるな！');def('encore','まさかの再演','🔁','展開','recall',24,'','');def('freeze','完全にフリーズ','🧊','奇行','chaos',5,'（固まったまま動かない）','故障した！？');def('neverStop','歌が止まらない','🎵','奇行','chaos',15,'♪まだまだ〜歌い続けます〜！','もう質問聞こえてへん！','sing');
const specials=new Set(Object.keys(defs).filter(x=>!baseIds.includes(x)&&x!=='pass'));
def('basicBoke','軽くボケる','🙂','基本','hit',7,'','');def('basicPass','受けて続ける','↪','基本','rest',1,'そうですよね。','');
let replay=null;let run=null,s=null,paused=true,voice=false,uid=0,lastTime=performance.now(),modalMode='',rewardOptions=[];
const D=id=>defs[id],card=(id,level=0)=>({id,level,uid:++uid}),name=c=>D(c.id).n+(c.level?'＋'+c.level:''),pick=a=>a[Math.floor(Math.random()*a.length)],node=()=>s.pack.nodes[s.scene],packIdx=()=>packs.indexOf(s.pack),cap=x=>clamp(x,0,100),fmt=t=>`${Math.floor(Math.ceil(t)/60)}:${String(Math.ceil(t)%60).padStart(2,'0')}`;
const TOTAL_TURNS=10;const stageTargets=venues.map(v=>v.target);const basic=['small','big','ride','serious','tease','repeat','rewind','exaggerate'];
function say(text,partner,rate=1){if(!sound||!voice||!('speechSynthesis'in window))return;speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';u.volume=mix;u.rate=.96*rate*(modalMode==='review'?1:pace);u.pitch=partner?1.02:1.14;let vs=speechSynthesis.getVoices().filter(v=>v.lang.startsWith('ja'));if(vs.length)u.voice=vs[partner&&vs.length>1?1:0];speechSynthesis.speak(u)}
function stopVoice(){stageAudio.silence();if('speechSynthesis'in window)speechSynthesis.cancel()}
function duration(t){return clamp([...t].length*.083+.72,1.45,3.5)}
const bokeTypes={
 orthodox:{name:'正統派',icon:'🙂',strength:'自然な小ボケと受け答え',weak:'大ボケの爆発力が控えめ',desc:'文脈を積み上げて確実に笑いを取る。',deck:['small','small','big','ride','serious','tease','repeat','whisper','ask','apologize','imitate','count','praise','dance','song'],starter:['small','tease']},
 absurd:{name:'不条理型',icon:'🌀',strength:'フリに合う奇行や大ボケ',weak:'脈絡のない奇行はスベる',desc:'型破りな発想で新しい設定を作る。相方の対応が鍵。',deck:['big','big','dance','sleep','song','bow','cry','mic','ignore','anger','exaggerate','ride','small','repeat','serious'],starter:['small','big']},
 schemer:{name:'策略型',icon:'🧩',strength:'仕込みと伏線回収',weak:'単発の笑いが控えめ',desc:'設定を覚えさせて、後から大きな笑いにする。',deck:['serious','serious','repeat','repeat','rewind','ride','ride','small','big','ask','whisper','silence','retract','tease','dance'],starter:['serious','repeat']}
};
const partnerTypes={
 instant:{name:'正統派',icon:'⚡',strength:'自然なズレをすぐ解放',weak:'唐突な奇行を拾うのは苦手',desc:'文脈上のズレをその場で的確に指摘する。'},
 pickup:{name:'拾い上手型',icon:'🤝',strength:'奇行を新しい文脈に転換',weak:'奇行の連発は拾いきれない',desc:'意味不明な行動に解釈を与える。自然な会話で回復。'},
 wait:{name:'泳がせ型',icon:'⏳',strength:'フリを貯めて回収で爆発',weak:'その場の笑いが減り、回収しないと失う',desc:'ツッコまずにボケを受け止め、次の展開を待つ。'}
};
const rankInfo={
 C:{label:'新人',chance:50,bokeBonus:0,instant:1,pickMax:1,pickRecharge:3,pickCap:8,holdTurns:1,release:4},
 B:{label:'中堅',chance:35,bokeBonus:2,instant:2,pickMax:2,pickRecharge:2,pickCap:10,holdTurns:2,release:7},
 A:{label:'実力派',chance:15,bokeBonus:4,instant:4,pickMax:3,pickRecharge:2,pickCap:12,holdTurns:3,release:10}
};
const performers={
 boke:[
 {name:'ハル',type:'orthodox',rank:'C'},{name:'ミナト',type:'orthodox',rank:'B'},{name:'タクミ',type:'orthodox',rank:'A'},
 {name:'ポン太',type:'absurd',rank:'C'},{name:'ノゾム',type:'absurd',rank:'B'},{name:'カナメ',type:'absurd',rank:'A'},
 {name:'ケイ',type:'schemer',rank:'C'},{name:'ソウ',type:'schemer',rank:'B'},{name:'シキ',type:'schemer',rank:'A'}],
 partner:[
 {name:'リク',type:'instant',rank:'C'},{name:'アキラ',type:'instant',rank:'B'},{name:'マサト',type:'instant',rank:'A'},
 {name:'ナオ',type:'pickup',rank:'C'},{name:'トモ',type:'pickup',rank:'B'},{name:'カイ',type:'pickup',rank:'A'},
 {name:'ヒナ',type:'wait',rank:'C'},{name:'ユズ',type:'wait',rank:'B'},{name:'レイ',type:'wait',rank:'A'}]
};
let recruitment={drawn:false,boke:null,partner:null};
function bokeProfile(){return bokeTypes[run?.duo?.boke||'orthodox']}
function partnerProfile(){return partnerTypes[run?.duo?.partner||'instant']}
function bokeRank(){return rankInfo[run?.duo?.bokeRank]||rankInfo.B}
function partnerRank(){return rankInfo[run?.duo?.partnerRank]||rankInfo.B}
function actorName(who){return who==='L'?(run?.duo?.bokeName||'ユウ'):(run?.duo?.partnerName||'レン')}
function castText(line){return String(line??'').replace(/ユウ/g,actorName('L')).replace(/レン(?=です|の|は)/g,actorName('R'))}
function drawRank(r=Math.random()){return r<.5?'C':r<.85?'B':'A'}
function drawPerformer(side){let rank=drawRank();return pick(performers[side].filter(x=>x.rank===rank&&!(needsGuide()&&x.type===(side==='boke'?'absurd':'wait'))))}
function startRecruit(){stopVoice();paused=true;run=null;s=null;recruitment={drawn:false,boke:null,partner:null};duoSelection()}
function recruit(){if(recruitment.drawn)return;recruitment.boke=drawPerformer('boke');recruitment.partner=drawPerformer('partner');recruitment.drawn=true;duoSelection(true)}
function rankDetail(side,x){
 const r=rankInfo[x.rank];
 if(side==='boke')return '得意技の成功時 '+(r.bokeBonus?'笑い＋'+r.bokeBonus:'基礎効果のみ')+(x.type==='schemer'&&r.bokeBonus?'／仕込みの期待も上昇':'');
 if(x.type==='instant')return '的確なツッコミで 笑い＋'+r.instant;
 if(x.type==='pickup')return '拾う余力 '+r.pickMax+' ／ 自然な会話'+r.pickRecharge+'回で1回復';
 return '回収猶予 '+r.holdTurns+'ターン ／ 解放ボーナス＋'+r.release;
}
function makeDuo(b,p){return {boke:b.type,partner:p.type,bokeRank:b.rank,partnerRank:p.rank,bokeName:b.name,partnerName:p.name}}
function newRun(duo){
 if(!duo||!bokeTypes[duo.boke]||!partnerTypes[duo.partner])return;
 let ids=bokeTypes[duo.boke].deck;prepTab='deck';
 run={duo:{...duo},guide:needsGuide(),stage:0,order:tourOrder(),memories:[],deck:ids.map(x=>({id:x,level:0})),results:[],discoveries:new Set(),skills:new Set(),name:drawName(),autoName:true,artists:{boke:newArtist(),partner:newArtist()},pinned:null};showLobby(true)
}

function skill(id){return !!run?.skills?.has(id)}
function skillMax(){return run.duo.partner==='pickup'?partnerRank().pickMax+(skill('pickupPlus')?1:0):(skill('cover')?1:0)}
function rechargeNeed(){return Math.max(1,partnerRank().pickRecharge-(skill('fastPick')?1:0))}
function holdLimit(){return partnerRank().holdTurns+(skill('waitPlus')?1:0)}
let prepTab='deck';
function grade(value,a,b){return value>=a?'A':value>=b?'B':'C'}
function stageEvaluation(verdict){
 let results=s.replayEvents.filter(e=>e.type==='result').map(e=>e.result),jokes=results.filter(r=>r.fit!=null&&r.context?.deviation!=='straight'),target=verdict.target;
 let aligned=jokes.filter(r=>r.fit>=.65&&!r.bad).length,linked=jokes.filter(r=>r.context?.recalled||r.steps.some(x=>x.label==='伏線回収ボーナス')).length;
 let types=new Set(results.map(r=>rhythmGroup(r.chosen?.id)).filter(Boolean)).size,repeatPenalty=jokes.filter(r=>r.steps.some(x=>/同じリズム|同じネタ|連発で慣れ|小ボケの連続/.test(x.label))).length;
 let mode=run.duo.partner,team=mode==='pickup'?jokes.filter(r=>r.steps.some(x=>x.label==='相方が拾った設定を広げた')).length:mode==='wait'?s.releaseCount:jokes.filter(r=>r.steps.some(x=>x.label.includes('的確なツッコミ'))).length;
 return [
 {label:'笑いの総量',rank:grade(s.score/target,1,.75),detail:verdict.rows?s.score+'点 ・ '+rankText(verdict):s.score+' / 目標 '+target+'点'},
 {label:'文脈とのつながり',rank:jokes.length<2?'C':grade(aligned/jokes.length,.8,.5),detail:'つながったボケ・演技 '+aligned+' / '+jokes.length+' 回'},
 {label:'展開・伏線回収',rank:grade(linked,4,2),detail:'以前の設定を活用 '+linked+' 回'},
 {label:'変化・メリハリ',rank:grade(Math.max(0,types-repeatPenalty),6,4),detail:'リズム '+types+' 種類 ／ 慣れによる減点 '+repeatPenalty+' 回'},
 {label:'コンビ連携',rank:grade(team,mode==='instant'?6:2,mode==='instant'?3:1),detail:mode==='pickup'?'拾った設定を広げた '+team+' 回':mode==='wait'?'泳がせたフリを回収 '+team+' 回':'的確なツッコミ '+team+' 回'}
 ]
}
function evaluationMarkup(items){
 return `<div class="eval-heading"><h3>漫才の評価</h3><small>プレイデータから判定</small></div><div class="eval-list">${items.map(x=>`<div class="eval-row"><div><b>${x.label}</b><small>${x.detail}</small></div><span class="rank-chip rank-${x.rank} eval-rank">${x.rank}</span></div>`).join('')}</div>`
}

function startingDeck(deck){
 let starters=[],p=bokeProfile();for(let id of [...(run.pinned?[run.pinned]:[]),...p.starter,...(run.guide&&!run.stage?['big']:[])]){let i=deck.findIndex(c=>c.id===id);if(i>=0)starters.push(deck.splice(i,1)[0])}
 // Leave a playable mix of jokes and setups, even for an absurdist.
 if(run.duo.boke==='absurd'){
  const odd=c=>D(c.id).cat==='奇行';
  while(starters.length<5){
   const at=starters.filter(odd).length>=2?deck.findIndex(c=>!odd(c)):0;
   starters.push(deck.splice(Math.max(0,at),1)[0]);
  }
 }
 return [...shuffle([...starters,...deck.splice(0,5-starters.length)]),...deck];
}
const PE=(fact,reply,prompt,normal,ack,micro,tsuk,large,bigTsuk)=>({fact,reply,prompt,normal,ack,micro,tsuk,large,bigTsuk});
const pickups=[
 {
 dance:PE('内見ダンス','なんやその踊り！ 内見で踊るサービスでも始めたんか？','さっきの内見ダンス、部屋のどこでも踊れるんですか？','広いリビングなら踊れますよ。','広さの確認にもなるんですね。','リビングなら踊れます。踊ったあとに家具の置き場所も分かります。','家具と足で測量すな！','家中で踊れるように、各部屋に専属振付師がいます。','不動産屋やなくダンス学校や！'),
 sleep:PE('内見で試し寝','待って、もう寝るん！？ 寝心地まで試す内見なんか？','試し寝できる内見なら、寝室はどれくらい静かですか？','窓を閉めれば静かに眠れます。','寝心地は大事ですからね。','静かです。僕が試し寝で一度寝坊しました。','仕事中に熟睡すな！','内見には一泊二日コースもあって、翌朝出勤できます。','それもう引っ越しやん！'),
 song:PE('歌う物件案内','物件案内を歌にしてるんか！ CMみたいやな。','その物件案内の歌、どんな部屋を紹介してるんですか？','日当たりのいいリビングです。','日当たりは気になりますね。','日当たりのいい部屋です。サビだけは南向きです。','歌のサビに方角あるんか！','部屋ごとに専用テーマ曲があって、家賃には印税も込みです。','家に音楽レーベルつくるな！'),
 bow:PE('お辞儀付き内見','何でそんな頭下げるん？ 家にも挨拶する内見なんか？','内見で家に挨拶するって、どんな手順なんですか？','玄関から順番に見ていきます。','普通に見ればいいんですね。','玄関で一礼します。帰るときだけ僕が先に礼をします。','部屋じゃなくお前への礼儀かい！','部屋ごとに家主の代わりの礼儀講師が待っています。','物件見学でマナー講座受けさすな！'),
 cry:PE('泣ける物件案内','泣いてるやん！ 売るのが寂しいくらい思い入れある家なんか？','そこまで思い入れがあるなら、どの部屋が気に入ってるんですか？','日当たりのいいリビングですね。','気に入ってるんですね。','リビングです。内見のたび別れの挨拶してます。','毎回お別れするな！','ご契約時に僕と家の卒業式があります。','家に卒業証書渡すんかい！'),
 mic:PE('マイク付き内見','なんでマイクに向かってるん？ モデルルームの実況中継か？','その内見の実況、何を紹介してるんですか？','部屋の広さを紹介しています。','広さは気になるところです。','広さを実況してます。廊下だけは実況が途切れます。','何でそこだけ放送事故や！','各部屋に実況席があって、契約の瞬間は生中継です。','不動産契約をスポーツにすな！')
 },
 {
 dance:PE('配膳ダンス','急に踊るんか！ ダンスしながら運ぶのがこの店のサービス？','その配膳ダンス、お皿はちゃんと届くんですか？','はい、料理は席までお届けします。','落とさなければいいですけど。','届きます。スープの日だけ振り付けを小さくします。','料理でダンス変えるんや！','全料理をダンス競技の審査員が採点して配膳します。','注文のたびに大会すな！'),
 sleep:PE('食後の昼寝サービス','寝るん！？ 食後に昼寝できる店なんか？','昼寝できるって、食べ終わったら席はどれくらい使えます？','混雑していなければゆっくりできます。','それは助かります。','ゆっくりどうぞ。店員の僕が先に寝てたら起こしてください。','客が店員を起こすんかい！','食後は全員に部屋着と枕が配られます。','レストランが宿泊施設になっとる！'),
 song:PE('歌う注文','注文を歌で受ける店なん！？ ほな料理名にもメロディあるんか。','その歌う注文、普通の定食でも頼めますか？','はい、日替わり定食も注文できます。','普通に注文できるんですね。','日替わり定食なら歌詞は毎日変わります。','覚えるの大変やろ！','メニューの最後まで歌い切った人だけ注文成立です。','飯食うのにオーディションすな！'),
 bow:PE('料理へのお辞儀','そんな頭下げるん？ 料理を出すたび一礼が必要な店なんか。','料理へのお辞儀って、食べる前にするんですか？','お客様は普通に食べてください。','それなら安心です。','僕だけ一礼します。今日の定食とはまだ初対面なので。','定食と人間関係作るな！','料理ごとに礼法が違って、メニューに作法が載ってます。','レストランで礼法検定すな！'),
 cry:PE('泣ける定食','もう泣いてる！ そんな感動する定食なんか？','そんな感動するなら、どんな味の定食なんですか？','家庭的な味の日替わり定食です。','それはおいしそうです。','家庭的です。僕だけ試食で実家を思い出して泣きます。','毎日実家思い出すんか！','完食したら毎回お別れの式を開きます。','昼飯で卒業式すな！'),
 mic:PE('料理の実況','マイクで何してん！ 料理を実況してくれる店なんか？','料理の実況って、厨房の様子も分かるんですか？','はい、調理の様子をご案内できます。','待ち時間が分かりますね。','分かります。焼ける音が一番いい場面です。','料理番組みたいな山場やな！','オムライスの実況に解説者が三人つきます。','飯一皿の放送陣が豪華すぎる！')
 },
 {
 dance:PE('踊る面接','急に踊った！ ダンスも選考に入る会社なんか？','さっきの面接のダンス、採用では何を見てるんですか？','仕事への姿勢や協調性を見ています。','評価基準は普通ですね。','協調性です。僕と振りが合わなくても減点しません。','そらそうやろ！','踊りをそろえられた人から部署に配属します。','会社やなくダンスチームや！'),
 sleep:PE('仮眠面接','面接官が寝た！ 仮眠も会社の選考に入るんか？','仮眠の選考って、寝るのが得意だと採用されます？','仕事への適性を見ています。','寝るだけでは駄目ですね。','適性を見ます。僕が面接中に寝ても採点しないでください。','面接官を採点する側になるんか！','合格者は一晩寝てもらって、寝相で配属先を決めます。','人事にそんな診断いらん！'),
 song:PE('歌う面接','面接を歌でやるんか！ 自己PRも歌う会社？','歌う自己PRって、歌が苦手でも受けられますか？','はい、経験と志望動機を見ています。','歌唱力は関係ないんですね。','大丈夫です。僕も説明のサビしか覚えてません。','面接官が説明を忘れるな！','応募者と面接官のデュエットが最終選考です。','採用面接を音楽番組にすな！'),
 bow:PE('お辞儀面接','そんなに頭下げるん！？ お辞儀も選考してるんか。','お辞儀も選考に入るなら、何を基準に見るんですか？','基本的な仕事への姿勢を見ています。','礼儀だけではないんですね。','姿勢です。僕のお辞儀の角度は採点対象外です。','面接官の角度知らんわ！','お辞儀の角度ごとに入社できる部署が違います。','角度で配属するな！'),
 cry:PE('感動する面接官','泣くの早いな！ 応募者の話で泣いたら採用なんか？','感動したら採用なんですか？ 基準はあります？','経験と仕事への姿勢で評価します。','それなら安心です。','経験を見ます。僕の涙の量は評価とは関係ありません。','さっき泣いてた理由なんや！','面接官の涙を計量して合否を決めます。','人事にそんな診断いらん！'),
 mic:PE('面接の実況','マイクに向かって喋るん！？ 面接を実況する会社なんか？','その面接実況、どんな内容を紹介するんですか？','これまでの経験を確認しています。','普通の面接ですね。','経験ですね。僕が言い間違えた時は実況で訂正します。','普通に自分で訂正せえ！','面接を生中継して、視聴者投票で合否を決めます。','採用が人気投票になっとる！')
 }
];
function pickupKey(id){return ({danceBow:'dance',musical:'song',neverStop:'song',rageSong:'song',sleepAgain:'sleep',pillow:'sleep',apologize:'bow',micSolo:'mic'})[id]||id}
function currentPickup(){return s.thread&&s.thread.turn===s.turn?s.thread:null}
function pickupBeat(base){
 let t=currentPickup();if(!t)return base;
 let x=t.data;return {...base,normalCue:null,name:'相方が拾った設定',prompt:x.prompt,normal:x.normal,reply:x.ack,ordinary:x.fact+'を受け入れた',micro:{line:x.micro,reply:x.tsuk,fact:x.fact+'の展開'},large:{line:x.large,reply:x.bigTsuk,fact:x.fact+'の大展開'},active:false,questionKey:'pickup:'+t.key,recalled:x.fact,requires:[x.fact],pickup:true};
}
function partnerResponse(c,o){
 const mode=run.duo.partner,b=s.beat;
 if(o.bit)return o;
 if(b.iv)o=assessInterview(c,o,b);
 if((mode==='pickup'||skill('cover')&&D(c.id).cat==='奇行')&&(o.fit<.6||o.threadFit==='aside'&&o.kind==='hit')&&!b.final&&!b.pickup&&b.part<2&&s.pickEnergy>0&&!s.pickUsed.has(pickupKey(c.id))){
  let key=pickupKey(c.id),data=pickups[packIdx()][key]||(skill('pickupPlus')&&key==='leave'?exitLines[packIdx()]:null);
  if(data)return {...o,reply:data.reply,originalFit:o.fit,fit:.72,aligned:true,kind:'hit',fact:data.fact,commit:data.fact,partnerEvent:'pickup',thread:{key,data,turn:s.turn+1},context:{question:b.questionKey,matched:false,required:[],missing:[],recalled:null,commit:data.fact,deviation:'rescued',originalFit:o.fit,partner:'相方が意味を作った'}};
 }
 if(mode==='wait'&&o.fit>=.65&&o.kind!=='setup'&&o.kind!=='rest'){
  let held=s.held,recalled=o.context?.recalled,required=o.context?.required||[];
  if(held&&(recalled===held.fact||required.includes(held.fact))&&sharedHas(held.fact))
   return {...o,reply:'待て待て！ '+plainVoice(o.reply),partnerEvent:'release',context:{...o.context,partner:'泳がせた「'+held.fact+'」を回収'}};
  let canFollow=b.iv?!!o.commit&&b.iv.early&&b.part<2:!b.final&&!b.pickup&&b.part<2&&o.commit&&(o.commit===b.fact||followContext[b.root]?.[b.part]?.[o.commit]);
  if(!held&&canFollow&&o.kind!=='link'){
   let replies=holdLines;
   return {...o,reply:b.iv&&quietVoice(o.reply)||replies[(showVary()+s.heldCount)%replies.length],partnerEvent:'hold',context:{...o.context,partner:'相方がツッコまず泳がせた'}};
  }
 }
 return learnedRetort(c,o);
}
function partnerResolve(o,res){
 if(o.partnerEvent==='pickup'){s.pickEnergy--;s.pickUsed.add(o.thread.key);s.thread=o.thread;s.pickCount++;s.pickGround=0}
 else if(run.duo.partner==='pickup'&&o.fit>=.82&&(o.context?.deviation==='small'||o.context?.deviation==='straight'))pickupRecharge();
 if(o.partnerEvent==='hold'){s.held={fact:o.commit,turn:s.turn,bank:res.heldGain||0};s.heldCount++}
 if(o.partnerEvent==='release'){s.held=null;s.releaseCount++}
}
function pickupRecharge(){if(run.duo.partner!=='pickup')return;if(s.pickEnergy>=skillMax()){s.pickGround=0;return}if(++s.pickGround>=rechargeNeed()){s.pickEnergy++;s.pickGround=0}}
const openingLines=[
 [['R','最近、引っ越しを考えてるんですよ。'],['L','じゃあ、僕が不動産屋さんやりますよ。'],['R','お、内見させてもらっていいですか？']],
 [['R','最近、外でゆっくりご飯食べてなくてね。'],['L','じゃあ僕がファミレスの店員やりますよ。'],['R','ええな。じゃあ、お客さんやります。']],
 [['R','実はちょっと転職を考えてましてね。'],['L','じゃあ、僕が面接官やりますよ。'],['R','練習になるな。よろしくお願いします。']]
];
// A straight conversation exists before a joke. Each phrase is an actual interruption window.
function replayBoard(){return {laugh:s.laugh,tension:s.tension,expect:s.expect,score:s.score}}
function replayOptions(){
 const make=(c,key,fixed=false)=>c?{key,id:c.id,label:name(c),intent:ivHint(c),glyph:D(c.id).i,cat:D(c.id).cat,level:c.level,fixed,special:specials.has(c.id)}:{key,label:'空き',glyph:'—',empty:true};
 return [make({id:'basicBoke',level:0},'basicBoke',true),make({id:'basicPass',level:0},'basicPass',true),...s.hand.map((c,i)=>make(c,'slot'+i))]
}
function recordReplay(type,data={}){
 let turn=s.opening?-1:s.closing||s.turn>=TOTAL_TURNS?TOTAL_TURNS:s.turn;
 s.replayEvents.push({type,turn,topic:s.opening?'挨拶・導入':s.closing?'締め':s.beat?.name||'',board:replayBoard(),pose:s.pose||'',...data})
}
function recordChoice(c,slot,interrupted){
 const options=replayOptions(),key=slot===null?c.id:'slot'+slot,chosen=options.find(x=>x.key===key);
 s.replayChoice={chosen,options,before:replayBoard(),interrupted,alternative:alternateFor(options,chosen)};
 recordReplay('choice',{choice:s.replayChoice})
}
function recordOutcome(result,notes=[]){
 const choice=s.replayChoice;if(!choice)return;
 const after=replayBoard(),before=choice.before;
 recordReplay('result',{result:{chosen:choice.chosen,streak:consecutiveUses(choice.chosen.id),rhythm:result.rhythm||null,alternative:choice.alternative,interrupted:choice.interrupted,before,after,gain:after.score-before.score,steps:result.steps||[],fit:result.fit,context:result.context||null,tag:s.feedback,notes:[...notes],bad:!!result.bad,cardNotice:s.cardNotice}});
 s.replayChoice=null
}

function utter(who,line){let phase=s.phase;
 const plan=delivery(who,phase==='opening'?line:castText(line),phase,phase==='own'?s.pending?.c.id:'',phase==='reply'?s.pending?.o.partnerEvent:'');
 if(phase==='opening'){
  plan.at=plan.at.map(t=>t*.68);plan.end*=.68;
  plan.hold=Math.max(.78,plan.hold*.7);
 }
 let u={who,line,id:++s.speechId,cut:false,plan,phase,event:s.pending?.o.partnerEvent,act:s.pending?.o.echo||s.pending?.c.id,pose:s.pose};
 s.phaseLeft=plan.hold;
 if(phase==='talk')s.talkDuration=plan.hold;
 s.transcript.push(u);s.speaking=who;if(who==='L')s.own=line;else s.reply=line;recordReplay('speech',{u,options:who==='R'&&s.phase==='talk'?replayOptions():null});return u}
function openingNext(){
 let q=s.openingQueue.shift();
 if(!q){s.opening=false;s.pose='';s.feedback='';startTalk(true);return}
 let [who,line]=q;s.phase='opening';s.pose=s.speechId===0?'bow':'';utter(who,line);s.feedback=s.speechId<=2?'＼ 拍手 ／':'';s.feedbackKind='';render()
}
// A finite, ordered routine. Each chapter has three different questions;
// an established absurd premise changes the later questions, not their order.
const J=(line,reply,fact)=>({line,reply,fact});
const B=(prompt,normal,reply,light,large)=>({prompt,normal,reply,light,large});
const routines=[
 [
  {name:'駅からの距離',root:'station',fact:'駅が歩く',beats:[
   B('通勤しやすい家がいいんです。この物件、駅から近いですか？','はい、徒歩5分です。','それなら便利ですね。',J('徒歩5分です。駅の方が歩いてきます。','駅がこっちに来るんかい！'),J('最短0分です。駅を玄関まで派遣できます。','駅を出前みたいに扱うな！')),
   B('朝の通勤時間も気になります。時間はいつも同じですか？','時間帯によらず、だいたい同じですよ。','朝も計算しやすいですね。',J('朝だけ駅の歩幅が小さいので、7分くらいです。','駅の歩幅で時間変わるん！？'),J('通勤ラッシュは駅が疲れて、途中で休憩します。','通勤する側が駅を待つシステムか！')),
   B('終電がなくなった日も帰りやすいですか？','大通りから近いので、タクシーでも帰れます。','安心しました。',J('駅に電話したら迎えに来てくれますよ。','駅がタクシーになっとる！'),J('終電はなくなっても、駅が家まで送ってくれます。','最後は駅に送迎させるんか！'))
  ]},
  {name:'部屋の住み心地',root:'walls',fact:'壁が薄すぎる',beats:[
   B('次は部屋を見せてください。防音はしっかりしています？','一般的な防音設備はあります。','なるほど、落ち着けそうです。',J('隣人の独り言にも返事ができるくらいですね。','それ防音できてないやん！'),J('壁は海苔くらいの厚さです。音も気持ちも通ります。','壁に求める機能おかしいわ！')),
   B('例えば、隣のテレビの音は聞こえませんか？','普通の音量なら、ほとんど聞こえません。','それなら問題ないですね。',J('隣がテレビを消すと、うちの部屋も静かになります。','テレビ共同視聴やん！'),J('チャンネル変える音まで聞こえるので、リモコン不要です。','勝手に他人のテレビで生活すな！')),
   B('夜は静かに寝たいんです。騒音対策はありますか？','窓を閉めれば、落ち着いて眠れます。','夜も安心ですね。',J('お隣と同じ時間に寝てもらえば完璧です。','生活リズムで防音するな！'),J('寝息がそろえば騒音にならないので、全戸で同時就寝です。','マンションを合宿所にすな！'))
  ]},
  {name:'家賃と契約',root:'owner',fact:'大家は駅員',beats:[
   B('住み心地は分かりました。家賃は誰に払うんですか？','大家さんの指定口座へ振り込みです。','分かりました。',J('大家さんが駅員なので、改札で払ってください。','家賃が電車賃になってるやん！'),J('毎月の家賃は改札を30日連続で通ると自動精算です。','家賃のために出勤させるな！')),
   B('契約の手続きは簡単ですか？','申込書を書いていただければ大丈夫です。','それなら早そうですね。',J('改札で切符を買う感覚で契約できます。大家が駅員なので。','入居契約を乗車券扱いするな！'),J('契約書は駅の時刻表の裏にあります。','大家の職場で事務処理すな！')),
   B('もし退去するときは、どう連絡すればいいですか？','大家さんに事前にご連絡ください。','了解です。',J('大家さんに「終点です」と言ってください。','退去の手続きが車内放送かい！'),J('白線の内側まで下がってから退去してください。','住居をホーム扱いすな！'))
  ]}
 ],
 [
  {name:'料理の注文',root:'menu',fact:'定食は30秒で替わる',beats:[
   B('いやあ、お腹空きました。今日のおすすめは？','日替わり定食がおすすめです。','じゃあ、それがいいですね。',J('今はハンバーグです。あ、今は煮魚です。','日替わりの周期おかしいやろ！'),J('日替わり定食は30秒で変わるので、今すぐ決めてください。','秒替わりやないか！')),
   B('注文してから、どれくらいで料理が出ます？','10分くらいでお持ちします。','それなら待てます。',J('注文した定食は、出る頃には前のメニューになっています。','食う前から過去のメニューやん！'),J('30秒ごとに変わるので、お持ちするのは20品目目です。','途中の19品はどこ行った！')),
   B('できれば温かいうちに食べたいんですよ。','出来上がり次第すぐ運びます。','ありがとうございます。',J('早く食べないと、次の日替わりに上書きされますよ。','料理を更新するな！'),J('食べ終わった頃には明日の日替わりも出ています。','ご飯で時間飛び越えるな！'))
  ]},
  {name:'飲み物',root:'drink',fact:'ドリンクバーは面接制',beats:[
   B('料理を待つ間、飲み物も頼みたいんです。','ドリンクバーもご利用いただけます。','じゃあ、お願いします。',J('ドリンクバーは面接に通った方だけです。','飲み物に採用されるん！？'),J('ドリンクごとに採用試験がありまして、炭酸水が一番難しいです。','ジュースに学歴求めるな！')),
   B('ドリンクバーって、おかわりも自由ですか？','はい、何度でもどうぞ。','ありがたいですね。',J('一度合格すればおかわり自由です。','入社後の福利厚生みたいに言うな！'),J('面接に落ちた方は水を飲むところから再受験です。','飲み物に受験勉強させんな！')),
   B('じゃあ、先にコーヒーをいただけますか？','はい、あちらの機械でどうぞ。','行ってきます。',J('コーヒーは事前に志望動機を書いていただきます。','飲みたい以外に何があんねん！'),J('コーヒーの面接官に「熱意」をアピールしてください。アイスでも。','熱意で温度変えるな！'))
  ]},
  {name:'配膳と会計',root:'robot',fact:'ロボに好き嫌い',beats:[
   B('お、料理を運んでるロボットがありますね。','はい、最近導入したんです。','面白いですね。',J('ロボが好きな料理だけ運んでくれるんです。','食べるのは俺やねん！'),J('ロボの食べたい料理を客に注文してもらいます。','客が試食係になってる！')),
   B('注文した料理は、ちゃんと席まで運んでくれますか？','はい、お席までお持ちします。','安心しました。',J('ロボが苦手な料理だと人間が運びます。','ロボに好き嫌い許すな！'),J('ロボが嫌いだと、皿だけ返してきます。','料理は持って来いや！')),
   B('食べ終わったら、会計はどうすればいいです？','レジへ伝票をお持ちください。','分かりました。',J('ロボが満足したかどうか、口コミを先にお願いします。','飯食うよりロボの機嫌かい！'),J('ロボが嫌いな料理をご注文すると、ロボにお詫び代がかかります。','誰のための店やねん！'))
  ]}
 ],
 [
  {name:'会社の紹介',root:'boss',fact:'社長は新入社員',beats:[
   B('今日はよろしくお願いします。どんな会社なんですか？','サービスの企画と運営をしています。','そうなんですね。',J('社長以外は全員、入社して長いです。','社長が一番新人なん！？'),J('今朝入社した新卒が、午後から社長をしています。','昇進の速度えぐいな！')),
   B('入社後は、どんな研修を受けるんですか？','先輩から仕事を教わっていただきます。','研修があるなら安心です。',J('まず社長と一緒に新人研修を受けてください。','社長と同期なんかい！'),J('社長も新人なので、部下が付きっきりで仕事を教えます。','どっちが上司なんや！')),
   B('長く働いたら、昇進もできる会社ですか？','もちろん、経験に応じて評価します。','やりがいがありそうです。',J('社長が新人なので、まずはその下の役職からです。','社長から下が出世階段かい！'),J('新人社長は来年、平社員になる予定です。','出世の進行方向が逆や！'))
  ]},
  {name:'面接そのもの',root:'chair',fact:'椅子が面接官',beats:[
   B('では面接をお願いします。この椅子に座っていいですか？','はい、どうぞお掛けください。','失礼します。',J('はい、今日の面接官ですから。','面接官に座ってしもた！'),J('一次面接官が椅子で、二次面接官が背もたれです。','同じ家具の中で面接すな！')),
   B('面接では、どんなところを見られるんですか？','経験や仕事への姿勢を伺います。','姿勢も大事ですね。',J('椅子が沈む深さで意欲を判断します。','圧迫面接が物理的やん！'),J('背もたれに頼ったら自主性がないと判定されます。','椅子に依存度を測らすな！')),
   B('採用されたら、まず何をすることになりますか？','まずは仕事の流れを覚えてもらいます。','分かりました。',J('合格すると、椅子と同じ部署に配属されます。','家具と同期になるの！？'),J('初日には面接官の椅子に座られる側を経験します。','人間の職種から外れすぎや！'))
  ]},
  {name:'履歴書と結果',root:'resume',fact:'未来の履歴書',beats:[
   B('履歴書も持ってきました。この内容で大丈夫ですか？','はい、拝見しますね。','お願いします。',J('あ、来年の経歴が空欄です。','まだ来年になってへんわ！'),J('十年後の顔写真も貼っていただかないと。','時空超えさせんなや！')),
   B('職歴は、これまでの仕事だけ書けばいいですか？','はい、これまでの内容で結構です。','了解しました。',J('これからの退職理由も先に書いてください。','採用より先に退職させんな！'),J('来年の自分の推薦状をつけてきていただけますか？','未来のコネ要求すな！')),
   B('合否の結果は、いつ頃いただけますか？','一週間程度でご連絡します。','ありがとうございます。',J('未来の履歴書を見る限り、明日通知が届いています。','未来知ってるなら今言うてくれ！'),J('来年の不採用通知がまだ届いていないなら、今日は合格です。','時間の順序で採用を決めんな！'))
  ]}
 ]
];
const finals=[
 {prompt:'ひととおり見ました。で、結局この家、契約しても大丈夫なんですか？',normal:'ご検討いただいて、納得してからご契約ください。',reply:'じゃあ、いったん持ち帰りますね。',light:J('もちろん。まずは家に一晩考えてもらいましょう。','考えるのは俺や！'),large:J('お客様の家を決める面接は、以上で終了です。','最後まで不動産屋の説明ちゃうやん！'),
  callbacks:{station:J('大丈夫です。ご契約いただければ、駅が毎日玄関まで迎えに来ます。','最後まで駅を歩かすんかい！'),walls:J('ご契約は結構です。隣の部屋にも話が聞こえてますので。','勝手に隣に契約さすな！'),owner:J('では契約書はこちら。切符売り場で改札をお願いします。','家を買うのに最後も駅かい！')}},
 {prompt:'お腹もいっぱいです。で、結局お会計はいくらですか？',normal:'伝票の金額だけで結構です。',reply:'ごちそうさまでした。',light:J('ごちそうさまのお気持ちだけ。あと1,200円です。','しっかり金取るやないか！'),large:J('お支払いは、食べた料理の思い出でお願いします。','そんな店つぶれるわ！'),
  callbacks:{menu:J('今なら会計も日替わり価格です。あ、今は明日の値段です。','最後まで30秒で変わるんかい！'),drink:J('会計前に、ドリンクバーの退職面接を受けてください。','飲んだだけで退職手続きかい！'),robot:J('お会計はロボへ。サラダを頼んだ人は割引です。','最後までロボの好みかい！')}},
 {prompt:'いろいろ分かりました。では、結局私は採用になりますか？',normal:'審査の上で改めてご連絡します。',reply:'ありがとうございました。',light:J('今のところ、質問が一番多かった人として採用したいです。','職種、質問係かい！'),large:J('採用です。面接官の私の代わりをお願いします。','いきなり面接官にするな！'),
  callbacks:{boss:J('採用です。では、明日から社長研修に来てください。','俺も新人社長になるんかい！'),chair:J('では合格です。面接官の椅子によろしくお伝えください。','最後まで家具が決めるんかい！'),resume:J('合格です。来年のあなたがもう入社していますので。','未来の俺が先に入社してるやん！')}}
];
// Each response has an explicit question contract and a remembered commitment.
// A small joke preserves the ordinary world; only a large deviation introduces a surreal root.
const Micro=(line,reply,fact)=>({line,reply,fact});
const Fact=(ordinary,micro)=>({ordinary,micro});
const Follow=(prompt,normal,reply,ordinary,micro)=>({prompt,normal,reply,ordinary,micro});
const contextBeats={
 station:[
  Fact('駅まで徒歩5分',Micro('徒歩5分です。僕の早歩き基準ですけど。','客の足で測ってくれ！','早歩きで徒歩5分')),
  Fact('朝も所要時間は同じ',Micro('だいたい同じです。信号の手前で青になるように祈ってます。','祈りを所要時間に入れるな！','信号は祈り頼み')),
  Fact('終電後はタクシーで帰れる',Micro('大通りからタクシーで帰れます。運転手さんとはもう顔なじみです。','終電逃しすぎやろ！','終電後のタクシー常連'))
 ],
 walls:[
  Fact('一般的な防音設備',Micro('一般的な防音設備はあります。くしゃみはなるべく控えてください。','防音に自信ないやん！','くしゃみは控えめ')),
  Fact('普通のテレビ音はほぼ聞こえない',Micro('普通の音量ならほとんど聞こえません。スポーツの決勝だけは保証外です。','盛り上がりで保証変えるな！','決勝戦は防音保証外')),
  Fact('窓を閉めれば静かに眠れる',Micro('窓を閉めると静かですよ。目覚ましも聞こえないくらい熟睡しました。','あんたが寝た感想やん！','自分で寝て防音を確認'))
 ],
 owner:[
  Fact('家賃は指定口座への振込',Micro('大家さんの口座へ振り込みです。毎月、僕もその口座を見ると緊張します。','何でお前も緊張すんねん！','振込日に緊張する不動産屋')),
  Fact('契約は申込書で手続き',Micro('申込書を書くだけです。ハンコを押すときだけ緊張感を出してください。','儀式みたいに言うな！','ハンコだけ厳粛')),
  Fact('退去は事前に大家へ連絡',Micro('事前に大家さんへご連絡ください。寂しがるので、できれば早めに。','大家さんの気持ち優先かい！','寂しがりの大家'))
 ],
 menu:[
  Fact('おすすめは日替わり定食',Micro('日替わり定食です。僕が昨日も食べたので、味は保証します。','昨日と今日、違うんちゃうん！？','昨日の日替わりを試食')),
  Fact('料理は注文から10分',Micro('10分ほどです。そのうち、最後の30秒は僕が盛り付けを見守ります。','その時間、仕事したらええやん！','盛り付けを見守る店員')),
  Fact('出来上がり次第すぐ提供',Micro('出来上がり次第すぐ運びます。皿だけは僕より熱いです。','店員の熱意と比べんな！','皿の方が熱意がある'))
 ],
 drink:[
  Fact('ドリンクバー利用可',Micro('ドリンクバーもどうぞ。コーヒーだけは、僕より機械の方が上手です。','それはそうやろ！','コーヒーは機械の方が上手')),
  Fact('おかわり自由',Micro('何度でもどうぞ。店員の視線だけ気にしないでください。','気にするようなこと言うな！','おかわり時の店員の視線')),
  Fact('コーヒーはセルフサービス',Micro('あちらの機械でどうぞ。押し間違えたら、僕より先に機械に謝ってください。','機械に気を遣わせんな！','機械に謝るコーヒー'))
 ],
 robot:[
  Fact('配膳ロボを最近導入',Micro('最近導入したんです。まだ僕の方が名前を覚えてもらえてません。','ロボに覚えてもらう側かい！','ロボに名前を覚えてほしい店員')),
  Fact('料理は席まで配膳',Micro('はい、お席まで運びます。僕が後ろから付いていくと散歩みたいです。','仕事中に散歩すんな！','ロボの後ろを歩く店員')),
  Fact('会計は伝票をレジへ',Micro('レジへ伝票をお持ちください。僕の笑顔は伝票には載ってません。','載ってたら困るわ！','笑顔は無料'))
 ],
 boss:[
  Fact('サービス企画・運営の会社',Micro('サービスの企画と運営の会社です。会議の企画だけは特に得意です。','会議を企画して終わるなよ！','会議の企画が得意')),
  Fact('先輩が仕事を教える',Micro('先輩から教わります。最初の研修は先輩の名前を覚えるところからです。','そら大事やけど仕事も教えてくれ！','先輩の名前から研修')),
  Fact('経験に応じて昇進',Micro('経験に応じて評価します。社内のコピー機を使いこなすのも経験の一つです。','コピー機で出世できんの！？','コピー機も評価対象'))
 ],
 chair:[
  Fact('普通の椅子に着席',Micro('はい、どうぞ。私がさっき座り心地を確認しました。','面接官が念入りすぎるわ！','面接官が座り心地を確認')),
  Fact('経験と仕事への姿勢を評価',Micro('経験と仕事への姿勢を見ます。今の座り姿勢は満点です。','そこは仕事の姿勢ちゃうやろ！','座り姿勢は満点')),
  Fact('入社後は仕事の流れを覚える',Micro('まず仕事の流れを覚えてください。給湯室への近道も重要です。','仕事より休憩の研修かい！','給湯室への近道も研修'))
 ],
 resume:[
  Fact('履歴書を確認する',Micro('はい、拝見します。字がきれいで、内容より先に感心しました。','内容もちゃんと見てくれ！','履歴書の字がきれい')),
  Fact('職歴は過去の仕事を書く',Micro('これまでの内容で結構です。小学校の係活動までは書かなくて大丈夫です。','どこまで職歴だと思ってるんや！','係活動は職歴に含めない')),
  Fact('合否は一週間程度で通知',Micro('一週間程度です。僕の母親はもっと早く結果を聞きたがりますけど。','あんたが面接受けたみたいやな！','面接官の母も結果待ち'))
 ]
};
// The next question and the response change only when the exact prior commitment was spoken.
// Prior regular answer -> a concrete follow-up; prior playful answer -> a follow-up to that joke.
const followContext={
 station:[
  {
   '駅まで徒歩5分':Follow('さっき徒歩5分とおっしゃいましたね。朝も同じ時間で行けますか？','はい、朝も5分ほどです。','朝も5分なら便利ですね。','朝も徒歩5分',Micro('朝も5分です。寝坊した日は、僕なら半分に縮められます。','走った時間を広告にすな！','寝坊の日は半分の時間')),
   '早歩きで徒歩5分':Follow('早歩きで5分って言いましたよね。普通に歩いたら朝は何分ですか？','普通に歩くなら8分ほどです。','最初から8分って言ってください。','普通に歩くと徒歩8分',Micro('普通に歩けば8分です。僕、物件案内のときだけ速くなるんです。','営業モードで歩幅変わるんかい！','営業モードで早歩き'))
  },{
   '朝も徒歩5分':Follow('朝も5分なら安心です。終電を逃した日はどう帰ればいいですか？','大通りからタクシーで帰れます。','それなら安心です。','終電後はタクシーで帰れる',Micro('タクシーなら家の前までです。行きの5分、帰りは財布との相談です。','駅近の話が急にお金の話になった！','帰りは財布と相談')),
   '普通に歩くと徒歩8分':Follow('じゃあ普通に歩くと8分ですね。疲れてる夜、終電を逃したらどう帰るんです？','大通りからタクシーで帰れます。','それなら助かります。','終電後はタクシーで帰れる',Micro('タクシーで家の前までです。帰りだけは僕も早歩きさせません。','やっぱり行きは走らせる気かい！','帰りは早歩きなし')),
   '営業モードで早歩き':Follow('営業中だけ早歩きなんですね。疲れてる夜は、終電を逃したらどう帰るんです？','大通りからタクシーで帰れます。','そうします。','終電後はタクシーで帰れる',Micro('タクシーで家の前までです。営業モードも夜は終了します。','不動産屋も足止まるんかい！','夜は営業モード終了'))
  }
 ],
 walls:[
  {
   '一般的な防音設備':Follow('防音設備があるんですね。隣のテレビの音は聞こえませんか？','普通の音量ならほとんど聞こえません。','それなら安心です。','普通のテレビ音はほぼ聞こえない',Micro('普通の音量なら聞こえません。サスペンスの悲鳴だけは僕もドキッとします。','テレビと現実間違えるな！','サスペンスの悲鳴に驚く')),
   'くしゃみは控えめ':Follow('くしゃみを控えろって言いましたけど、テレビの音は大丈夫なんですか？','普通の音量ならほとんど聞こえません。','テレビは普通に見られるんですね。','普通のテレビ音はほぼ聞こえない',Micro('テレビ程度なら大丈夫です。くしゃみの方が僕には突然なので。','あんたのびっくり度で判断すな！','突然音に弱い不動産屋'))
  },{
   '普通のテレビ音はほぼ聞こえない':Follow('テレビは聞こえないなら、夜も静かに眠れますか？','窓を閉めれば静かに眠れます。','それならよかった。','窓を閉めれば静かに眠れる',Micro('窓を閉めれば眠れます。僕のいびきで試したら自分だけ起きました。','お前のいびきの話かい！','いびきで自分が起きる')),
   '突然音に弱い不動産屋':Follow('びっくりしやすい人でも、夜は静かに眠れますか？','窓を閉めれば静かに眠れます。','安心しました。','窓を閉めれば静かに眠れる',Micro('窓を閉めれば眠れます。驚かないよう目覚ましは優しい音にしてます。','自分の生活の話ばっかりやな！','優しい目覚まし'))
  }
 ],
 owner:[
  {
   '家賃は指定口座への振込':Follow('振込先は分かりました。その前に契約手続きは簡単ですか？','申込書を書いていただければ大丈夫です。','それなら早そうですね。','契約は申込書で手続き',Micro('申込書を書くだけです。振込先の数字より楽ですよ。','口座番号と契約書を競わせるな！','口座番号より簡単な契約')),
   '振込日に緊張する不動産屋':Follow('家賃の日に緊張するんですね。契約する時も緊張するんですか？','いえ、申込書を書くだけです。','契約は簡単なんですね。','契約は申込書で手続き',Micro('申込書で大丈夫です。緊張するのは僕がハンコをまっすぐ押す瞬間だけです。','誰の契約やねん！','ハンコで緊張'))
  },{
   '契約は申込書で手続き':Follow('契約は申込書だけですね。じゃあ退去したい時は？','事前に大家さんへ連絡してください。','分かりました。','退去は事前に大家へ連絡',Micro('大家さんへ連絡です。入居よりちょっとだけ寂しい声でお願いします。','声色まで指定すな！','退去は寂しい声')),
   'ハンコで緊張':Follow('ハンコで緊張するのは分かりました。退去するときも手続きは簡単ですか？','大家さんに事前に連絡すれば大丈夫です。','ハンコはいらないんですね。','退去は事前に大家へ連絡',Micro('大家さんへ連絡するだけです。最後のハンコは僕が練習しておきます。','まだハンコ気にしてんの！？','退去までハンコ練習'))
  }
 ],
 menu:[
  {
   'おすすめは日替わり定食':Follow('じゃあ日替わり定食で。注文してから何分くらいで出ます？','10分ほどでお持ちします。','10分なら待てます。','料理は注文から10分',Micro('10分です。お腹が鳴るタイミングには責任持てません。','そっちは客の問題や！','空腹の音は保証外')),
   '昨日の日替わりを試食':Follow('昨日の味しか知らないんですよね。今日の定食は注文して何分ですか？','10分ほどでお持ちします。','じゃあ今日のは自分で確かめます。','料理は注文から10分',Micro('10分です。今日の味見は僕がする前に、お客様にお出しします。','先に食べる前提やめてくれ！','今日の味見は客が先'))
  },{
   '料理は注文から10分':Follow('10分くらいですね。出来上がったら温かいうちに持ってきてください。','出来上がり次第すぐ運びます。','ありがとうございます。','出来上がり次第すぐ提供',Micro('10分後に熱々でお持ちします。僕の手だけが先に冷えてます。','店員の手の温度はいらん！','店員の手は冷たい')),
   '今日の味見は客が先':Follow('今日のは僕が最初に食べるんですよね。温かいうちにお願いします。','出来上がり次第すぐ運びます。','お願いします。','出来上がり次第すぐ提供',Micro('熱々のうちに運びます。味見の感想だけ、後で僕にも教えてください。','店員が客に食レポ求めんな！','客から味見の感想を聞く'))
  }
 ],
 drink:[
  {
   'ドリンクバー利用可':Follow('ドリンクバーも使えるんですね。おかわりは自由ですか？','何度でもどうぞ。','ありがたいですね。','おかわり自由',Micro('何度でもどうぞ。帰り道のトイレだけは自己責任です。','そんな注意書きいらんわ！','飲みすぎは自己責任')),
   'コーヒーは機械の方が上手':Follow('機械の方がコーヒー上手って言いましたよね。おかわりも自由ですか？','はい、何度でもどうぞ。','機械にお願いしますね。','おかわり自由',Micro('何度でもどうぞ。機械にはおかわりされても嫉妬しません。','機械に張り合うな！','コーヒー機械に嫉妬'))
  },{
   'おかわり自由':Follow('何度でもなら、まずはコーヒーをいただきます。どこで取ればいいですか？','あちらの機械でどうぞ。','行ってきます。','コーヒーはセルフサービス',Micro('あちらの機械です。おかわりのたびに僕に報告はいりません。','誰も報告する気ないわ！','おかわり報告不要')),
   'コーヒー機械に嫉妬':Follow('機械に張り合わないでくださいね。まずコーヒーはどこで取れますか？','あちらの機械でどうぞ。','機械にお願いしてきます。','コーヒーはセルフサービス',Micro('あちらの機械です。僕より丁寧にボタンを押さないでください。','機械に嫉妬してるやん！','ボタンの扱いに嫉妬'))
  }
 ],
 robot:[
  {
   '配膳ロボを最近導入':Follow('導入したばかりなんですね。注文した料理はちゃんと席まで届きますか？','はい、お席まで運びます。','安心しました。','料理は席まで配膳',Micro('お席まで運びます。ロボより僕の方が迷うので、先にロボを行かせます。','新人はどっちやねん！','ロボより迷う店員')),
   'ロボに名前を覚えてほしい店員':Follow('ロボに名前覚えてもらってないんですね。席番号は覚えてるんですか？','はい、席番号で料理をお届けします。','席は覚えてるんですね。','ロボは席番号で配膳',Micro('席番号は覚えてます。僕の名前より優先順位が上です。','席番号に負けるな！','名前より席番号が優先'))
  },{
   '料理は席まで配膳':Follow('料理は席まで届くんですね。食べ終わったあと、会計は？','レジへ伝票をお持ちください。','分かりました。','会計は伝票をレジへ',Micro('レジへ伝票をお願いします。ロボには笑顔でお別れするだけで大丈夫です。','見送りまでロボの話か！','ロボとは笑顔で別れる')),
   '名前より席番号が優先':Follow('席番号が大事なんですね。会計も番号で呼ばれるんですか？','会計はレジへ伝票をお持ちください。','じゃあレジに行きます。','会計は伝票をレジへ',Micro('レジへ伝票をお願いします。僕の名前だけは最後に覚えて帰ってください。','会計で自己紹介すな！','会計で名前を覚えてほしい'))
  }
 ],
 boss:[
  {
   'サービス企画・運営の会社':Follow('サービス企画の会社なんですね。入社したらどんな研修を受けますか？','先輩から仕事を教わっていただきます。','研修があるなら安心です。','先輩が仕事を教える',Micro('先輩から教わります。まず会議の場所を覚えるところからです。','会議の場所からスタートかい！','会議室から研修')),
   '会議の企画が得意':Follow('会議の企画が得意なんですね。新人研修も会議から始まるんですか？','先輩から実務を教わっていただきます。','実務を教えてもらえるんですね。','先輩が仕事を教える',Micro('先輩から実務を教わります。研修の前に研修について会議します。','会議好きすぎやろ！','研修前の会議'))
  },{
   '先輩が仕事を教える':Follow('先輩に教わる仕組みなんですね。長く働いたら昇進できますか？','経験に応じて評価します。','やりがいがありそうです。','経験に応じて昇進',Micro('経験に応じて評価します。教えてくれた先輩より仕事ができた時だけ、少し気まずいです。','上司の気まずさは評価に入れんな！','先輩より仕事ができると気まずい')),
   '研修前の会議':Follow('研修の前にも会議するんですよね。昇進するにも会議ですか？','経験を見て評価します。','ちゃんと経験で決まるんですね。','経験に応じて昇進',Micro('経験で評価します。昇進が決まったことを報告する会議は長いです。','会議のために出世するんか！','昇進報告の会議が長い'))
  }
 ],
 chair:[
  {
   '普通の椅子に着席':Follow('では座らせてもらいます。面接では何を評価するんですか？','経験や仕事への姿勢を伺います。','なるほど。','経験と仕事への姿勢を評価',Micro('経験と仕事への姿勢です。背筋だけは、今のところ満点です。','仕事の姿勢と背筋を混ぜんな！','背筋は満点')),
   '面接官が座り心地を確認':Follow('座り心地まで確認したんですね。面接では座り方も評価するんですか？','経験や仕事への姿勢を評価します。','座り方の試験じゃないんですね。','経験と仕事への姿勢を評価',Micro('仕事への姿勢を評価します。座り方は僕の方が悪いので採点外です。','自分に不利やから外したんかい！','面接官の座り方は採点外'))
  },{
   '経験と仕事への姿勢を評価':Follow('経験を見ていただけるんですね。採用されたら最初は何をしますか？','まず仕事の流れを覚えてもらいます。','分かりました。','入社後は仕事の流れを覚える',Micro('まず仕事の流れです。僕の説明が長くても、そこは我慢を。','入社初日から覚悟がいるんか！','説明が長い面接官')),
   '面接官の座り方は採点外':Follow('座り方は採点外なんですね。採用されたら、まず何をするんですか？','まず仕事の流れを覚えていただきます。','分かりました。','入社後は仕事の流れを覚える',Micro('まず仕事の流れです。座り方だけは僕を反面教師にしてください。','最後まで自信ないやん！','座り方は反面教師'))
  }
 ],
 resume:[
  {
   '履歴書を確認する':Follow('履歴書をお願いします。職歴はこれまでの仕事だけでいいですか？','はい、これまでの内容で結構です。','了解しました。','職歴は過去の仕事を書く',Micro('これまでで結構です。アルバイトの失敗談まで書かなくて大丈夫です。','わざわざ思い出させんな！','失敗談は記入不要')),
   '履歴書の字がきれい':Follow('字がきれいと言っていただきましたが。職歴はこれまでの仕事だけでいいんですか？','はい、これまでの内容で結構です。','内容も読んでくださいね。','職歴は過去の仕事を書く',Micro('これまでの内容で結構です。余白の美しさは評価に入れません。','まだ見た目に気を取られてるやん！','余白の美しさは採点外'))
  },{
   '職歴は過去の仕事を書く':Follow('これまでの職歴ですね。合否はいつ頃いただけますか？','一週間程度でご連絡します。','ありがとうございます。','合否は一週間程度で通知',Micro('一週間です。僕より先に結果を予想しないでください。','面接官が予想に負けてどうすんねん！','結果の先読み禁止')),
   '余白の美しさは採点外':Follow('余白は評価しないんですね。合否の連絡はいつ頃ですか？','一週間程度でご連絡します。','ありがとうございます。','合否は一週間程度で通知',Micro('一週間です。通知の余白は僕がきれいに整えておきます。','結局そこに力入れるんかい！','通知の余白にこだわる'))
  }
 ]
};
// Light responses within already-established fictional premises. They add detail, not a new unrelated premise.
const branchMicro={
 station:Fact('駅の到着時刻で通勤',''),
 station2:Fact('玄関まで駅が来るので歩かずに済む',Micro('駅まで歩かなくていいんです。玄関で靴を履く時間だけは必要です。','そこだけ普通の生活やな！','靴を履く時間は必要')),
 walls:Fact('隣の生活音がかなり聞こえる',Micro('隣のテレビの音です。最近、番組の時間だけ覚えてしまいました。','視聴習慣まで共有すな！','隣の番組時間を覚えた')),
 walls2:Fact('各自で生活音を抑える必要がある',Micro('お互いに音を控えるしかないです。隣人に注意する声も小声でお願いします。','注意の声まで聞こえるんか！','注意も小声')),
 owner:Fact('駅員の大家の案内に従って払う',Micro('大家さんの案内に従って振り込みです。振込名義だけ駅員さんに読み上げられます。','案内まで駅員っぽいな！','振込名義を読み上げる')),
 owner2:Fact('大家が住まいの相談に乗る',Micro('暮らしの相談に乗ってくれます。説明がついつい車内放送っぽくなるんです。','職業病出とるやないか！','相談も車内放送風')),
 menu:Fact('好きなメニューの表示中に注文',Micro('表示中のものを注文してください。読み終わる前にまず指を差してください。','注文だけ反射神経いるんか！','メニューは先に指差し')),
 menu2:Fact('届いた時の定食を出す',Micro('厨房を出た時は唐揚げです。……あ、今そばになりました。','急いで！ 俺、そば好きやねん！','唐揚げからそばに')),
 drink:Fact('飲みたい理由を尋ねられる',Micro('飲みたい理由を聞きます。理由は短くて大丈夫です、喉が渇いてますから。','ほんまにただ飲みたいだけやねん！','短い志望動機')),
 drink2:Fact('合格後はドリンクが飲める',Micro('合格したら飲み放題です。合格の拍手はコップを置いてからお願いします。','合格発表の式典いらんねん！','拍手はコップを置いてから')),
 robot:Fact('ロボの好みに合う料理を注文',Micro('ロボが好きなものなら運びやすいです。苦手な料理は僕が代わりに運びます。','人間がフォローしてるんか！','苦手な料理は店員が配膳')),
 robot2:Fact('ロボは配膳担当で客が主役',Micro('いえ、お客様が主役です。ロボが満足そうな顔してても、そこは変わりません。','ロボの満足度いらんて！','ロボは満足している')),
 boss:Fact('新人社長は仕事を覚える',Micro('まず仕事を覚えます。社員の顔と名前を覚えるまでは社長も名札必須です。','社長も新人と同じ扱いかい！','新人社長は名札必須')),
 boss2:Fact('社長の研修後に次の役割が決まる',Micro('研修後に次の役割が決まります。本人も、自分の席がまだ落ち着かないそうです。','一番偉いのに配属待ちかい！','社長は席が落ち着かない')),
 chair:Fact('椅子は座っている様子を評価',Micro('座っている時の様子を見ます。浅く腰掛けると、椅子は少し寂しそうです。','椅子の感情に配慮する面接かい！','椅子は浅く座ると寂しい')),
 chair2:Fact('合格後は普通に働く',Micro('ほかの社員と同じように働いていただきます。椅子にも先に挨拶だけお願いします。','面接官にずっと気を遣わすな！','入社後も椅子に挨拶')),
 resume:Fact('未来の予定を履歴書に書く',Micro('今の時点の予定を書いてください。予定が変わったら修正テープで大丈夫です。','未来を書き直すのに修正テープかい！','未来は修正テープで修正')),
 resume2:Fact('未来の情報と今日の話を参考にする',Micro('未来の情報も参考にしますが、今日もお話を聞きます。未来の履歴書だけだと本人確認できませんから。','それは普通の面接っぽいな！','今日の本人確認'))
};
branchMicro.station.micro=Micro('駅が来る時間に合わせて出れば大丈夫です。朝だけは駅にも目覚ましをかけてもらっています。','駅の寝坊対策まであるんかい！','駅にも目覚まし');
// Strong deviations explicitly state the new premise, even when it was not introduced earlier.
const strongContext={
 station:[
  J('最短0分です。駅の方が玄関まで歩いて迎えに来ます。','駅を出前みたいに扱うな！'),
  J('朝の時間は変わります。駅もこっちへ歩いてくるので、途中で出会えば半分で着きます。','駅と待ち合わせするんかい！'),
  J('終電がなくなったら、駅に電話してください。駅が家まで歩いて送ってくれます。','駅に送迎させるんかい！')
 ],
 walls:[
  J('防音は正直弱いです。壁が海苔くらいの薄さなので、隣の気持ちまで伝わってきます。','その壁、家に使うな！'),
  J('聞こえますね。壁が薄すぎて隣がチャンネルを変える音だけで番組が分かります。','勝手に他人のテレビで生活すな！'),
  J('壁が薄すぎるので、夜は全戸で同時に寝る決まりです。寝息がそろえば静かです。','マンションを合宿所にすな！')
 ],
 owner:[
  J('大家さんが駅員なので、毎月の家賃は改札にタッチして払ってください。','家賃を電車賃にすな！'),
  J('申込書で大丈夫です。実は大家さんが駅員なので、提出先は切符売り場です。','入居契約を切符売り場でやるな！'),
  J('大家さんは駅員なので、退去するときは「終点です」と連絡してください。白線の内側で待っててくださいね。','退去を終点の案内にすな！')
 ],
 menu:[
  J('日替わり定食です。ただ、30秒ごとに変わるので今すぐ決めてください。','秒替わりやないか！'),
  J('10分ほどです。ただ定食は30秒で替わるので、お出しする頃には20品目目です。','途中の19品はどこ行った！'),
  J('すぐ運びます。ただ定食は30秒で替わるので、冷める前に次の料理が上書きされます。','料理を更新データにすな！')
 ],
 drink:[
  J('ドリンクバーは使えます。ただ飲み物ごとに採用面接があります。炭酸水が一番難関です。','ジュースに学歴求めるな！'),
  J('おかわり自由です。ただし最初にドリンクバーの面接に合格してからです。','飲み物に入社するんかい！'),
  J('コーヒーですね。実はドリンクバーは面接制なので、まず志望動機をお願いします。','飲みたい以外に何があんねん！')
 ],
 robot:[
  J('はい。実はロボが好き嫌いするので、客にロボが食べたい料理を頼んでもらいます。','客がロボの試食係になってる！'),
  J('席までは来ます。ただロボに好き嫌いがあって、嫌いな料理は皿だけ運んできます。','料理も運べや！'),
  J('レジへ伝票をどうぞ。ロボに好き嫌いがあるので、苦手な料理を頼んだ方はロボへのお詫び代もかかります。','誰のための店やねん！')
 ],
 boss:[
  J('サービス企画会社です。今朝入社した新卒が午後から社長をやっています。','昇進の速度えぐいな！'),
  J('先輩から教わります。社長も今朝入った新人なので、一緒に研修を受けてください。','社長と同期なんかい！'),
  J('経験で評価します。社長は新人なので来年は平社員になる予定です。','出世の進行方向が逆や！')
 ],
 chair:[
  J('はい、どうぞ。実はその椅子が一次面接官で、背もたれが二次面接官です。','同じ家具の中で面接すな！'),
  J('仕事への姿勢です。実は座っている椅子が面接官なので、背もたれに頼ると自主性がないと判断されます。','椅子に依存度を測らすな！'),
  J('仕事の流れを覚えます。ちなみに面接官はあの椅子なので、入社初日にまず椅子へ挨拶に行ってください。','人間の上司より家具が先かい！')
 ],
 resume:[
  J('拝見しますね。未来の履歴書も必要なんです。十年後の顔写真がありません。','時空超えさせんなや！'),
  J('過去だけでは足りません。未来の履歴書として、これから辞める仕事の退職理由も先にお願いします。','採用より先に退職さすな！'),
  J('今すぐ分かります。未来の履歴書を見れば一週間後の合否通知も書いてありますから。','未来知ってるなら今言うてくれ！')
 ]
};
const finalShared=[
 [
  ['早歩きで徒歩5分','station',J('大丈夫です。契約特典として、駅まで5分で歩く練習に付き合います。','家じゃなくて歩き方を買うんかい！')],
  ['営業モードで早歩き','station',J('大丈夫です。引っ越したら僕の営業モードの歩き方を教えますよ。','物件じゃなく競歩の契約やん！')],
  ['普通に歩くと徒歩8分','station',J('大丈夫です。広告も徒歩8分に直しておきます。契約のときはゆっくり考えてください。','最初から直しといてくれ！')],
  ['駅まで徒歩5分','station',J('大丈夫です。駅まで5分ですが、契約まで5分で決める必要はありませんから。','そこは急かさんでええんかい！')],
  ['くしゃみは控えめ','walls',J('大丈夫です。くしゃみをしたくなったら駅前の公園も近いですし。','くしゃみするために外出るんかい！')],
  ['一般的な防音設備','walls',J('ご検討ください。防音設備がありますので、家族への相談は大きな声でしていただいても。','そこまで大声で相談せえへんわ！')],
  ['振込日に緊張する不動産屋','owner',J('大丈夫です。家賃の日は、僕も遠くから緊張して待ってますので。','大家でもないのに心配すな！')],
  ['家賃は指定口座への振込','owner',J('ご納得いただいてからで大丈夫です。契約する前に振り込んだら、僕も困ります。','そらそうやろ！')]
 ],
 [
  ['昨日の日替わりを試食','menu',J('1,200円です。昨日の試食代は僕が払っておきましたから。','当たり前や！今日の飯の話や！')],
  ['今日の味見は客が先','menu',J('1,200円です。今日の味見の感想をいただければ、明日のおすすめに反映します。','味見要員も兼ねてたんかい！')],
  ['おすすめは日替わり定食','menu',J('日替わり定食で1,200円です。お会計だけは日替わりじゃないのでご安心を。','値段まで日替わりやったら困るわ！')],
  ['料理は注文から10分','menu',J('1,200円です。料理は10分でお出ししたので、お会計は10秒で頑張ります。','いきなりタイムアタックすな！')],
  ['コーヒーは機械の方が上手','drink',J('1,200円です。コーヒーの売上だけは機械に負けないよう僕がレジを担当します。','機械と売上で勝負すんな！')],
  ['おかわり自由','drink',J('1,200円です。おかわりの回数だけは数えてません。安心してください。','自由や言うてたやろ！')],
  ['ロボに名前を覚えてほしい店員','robot',J('1,200円です。レシートに僕の名前も書いておきました。','ロボより客に名前覚えさすな！')],
  ['会計は伝票をレジへ','robot',J('伝票は1,200円です。僕の笑顔はレシートには印刷されません。','印刷せんでええわ！')]
 ],
 [
  ['会議の企画が得意','boss',J('採用は検討します。まず合否について会議を企画します。','最後まで会議好きやな！')],
  ['研修前の会議','boss',J('採用は検討します。内定の連絡前に、内定の連絡方法について会議します。','会議が増えてくだけやん！')],
  ['サービス企画・運営の会社','boss',J('前向きに検討します。もし採用なら、最初の企画はこの面接の改善案でお願いします。','受けた面接をすぐ作り直さすな！')],
  ['面接官が座り心地を確認','chair',J('前向きに検討します。座り心地のアンケートは採用とは関係ありません。','誰もそんなアンケート受けてへんわ！')],
  ['経験と仕事への姿勢を評価','chair',J('経験は十分です。姿勢の評価だけは最後まで背筋を伸ばしていたので加点します。','仕事の姿勢ちゃうねん！')],
  ['履歴書の字がきれい','resume',J('前向きに検討します。採用通知の字は、あなたに負けないよう丁寧に書きます。','字で対抗せんでええわ！')],
  ['合否は一週間程度で通知','resume',J('一週間後にお知らせします。今の質問で、その一週間を短縮することはできません。','念押ししすぎやろ！')]
 ]
];
const finalSharedBig={
 '早歩きで徒歩5分':J('大丈夫です。僕が駅まで5分で着けるよう、毎朝玄関まで来て全力で伴走します。','家賃に専属トレーナーつけんな！'),
 '営業モードで早歩き':J('大丈夫です。契約特典で営業モードの競歩教室を毎朝開きます。','不動産屋が競歩スクール始めんな！'),
 '普通に歩くと徒歩8分':J('大丈夫です。徒歩8分で遅刻したら、僕が駅まで背負って運びます。','そんな保証いらんわ！'),
 '駅まで徒歩5分':J('大丈夫です。駅まで5分を保証します。6分かかったら駅の方を動かします。','駅を動かして帳尻合わすな！'),
 'くしゃみは控えめ':J('大丈夫です。くしゃみが隣に漏れそうな時は、僕が壁の向こうで同時にくしゃみします。','隣で音を足すな！'),
 '一般的な防音設備':J('大丈夫です。万一音が漏れたら僕が隣に住んで、お客さんの音だけ拍手でかき消します。','防音よりうるさいわ！'),
 '振込日に緊張する不動産屋':J('ご契約いただければ、振込日には僕が銀行の前で緊張しながら応援団をやります。','家賃払うだけで応援団くるな！'),
 '家賃は指定口座への振込':J('大丈夫です。振込のたびに僕が銀行まで行って、入金をアナウンスします。','個人情報や！'),
 '昨日の日替わりを試食':J('1,200円です。ただ、昨日から僕が毎日試食しているので、ひと月後にはあなたに給料を請求します。','試食が有料の専属業務になってるやん！'),
 '今日の味見は客が先':J('1,200円です。ただし味見の結果次第では、明日から料理長として働いていただきます。','食べに来て厨房任されるんかい！'),
 'おすすめは日替わり定食':J('1,200円です。定食が明日の日替わりに変わる前に、今すぐ払ってください。','もう食べ終わってんねん！'),
 '料理は注文から10分':J('1,200円です。注文から10分より長くいた時間は、時給としてお支払いします。','食事がアルバイトになってる！'),
 'コーヒーは機械の方が上手':J('1,200円です。コーヒーの分は優秀な機械の給料として直接振り込んでください。','機械に専用口座あんのかい！'),
 'おかわり自由':J('1,200円です。おかわり自由なので、今後10年間レジに来ていただいても大丈夫です。','10年通う宣言してへんわ！'),
 'ロボに名前を覚えてほしい店員':J('1,200円です。ロボが僕の名前を覚えるまで、ロボの前で会員登録していただきます。','客を研修係にすな！'),
 '会計は伝票をレジへ':J('1,200円です。レジに伝票を持ってきた人には、次のレジ当番をお願いしてます。','店員になる条件ゆるすぎるわ！'),
 '会議の企画が得意':J('採用は検討します。もし入社されたら、最初の業務は自分の合否を決める会議への参加です。','採用が永遠に決まらんやん！'),
 '研修前の会議':J('前向きに検討します。採用通知が届く前に、通知を出すための研修に参加してください。','まだ社員ちゃうねん！'),
 'サービス企画・運営の会社':J('採用です。まずは新サービスとして、あなた自身を採用する会社を企画してください。','この会社の面接やったやろ！'),
 '面接官が座り心地を確認':J('前向きに検討します。面接官の座り心地を確認する専任部署を明日から作ります。','どんな部署やねん！'),
 '経験と仕事への姿勢を評価':J('採用です。姿勢を評価したので、社内の全員の立ち方を指導してもらいます。','仕事への姿勢の話やろ！'),
 '履歴書の字がきれい':J('採用です。履歴書の字がきれいなので、採用通知もご自身で書いてください。','合否通知セルフサービスかい！'),
 '合否は一週間程度で通知':J('一週間後に通知します。待てない方は今から時計を進める部署に配属です。','時間まで操作すんな！')
};
const finalLightDefault=[
 J('ご検討ください。今日中に決めなくて大丈夫です。僕が先に帰る時間だけ決めてください。','あんたの帰宅時間知らんわ！'),
 J('ごちそうさまのお気持ちだけ。あと1,200円です。','しっかり金取るやないか！'),
 J('前向きに検討します。質問の多さについては高得点です。','そこ採点してたんかい！')
];
const finalPremiseMicro={
 station:J('大丈夫です。駅が玄関に来たら、念のためチャイムだけ鳴らしてもらいます。','宅配便みたいに駅を使うな！'),
 walls:J('大丈夫です。隣に契約内容が聞こえないよう、最後だけ小声で読みます。','最後まで壁が薄いやん！'),
 owner:J('契約は大丈夫です。大家さんに「ご乗車ありがとうございます」と言われても気にしないでください。','契約なのに乗車なんや！'),
 menu:J('今のところ1,200円です。注文時刻で金額を固定しておきました。','最後だけ価格の時間止めたんかい！'),
 drink:J('1,200円です。ドリンクの合格通知はレジに提出しなくて結構です。','最後まで飲み物が採用試験やん！'),
 robot:J('1,200円です。ロボが好きな料理を選んでも、チップは不要です。','最後までロボに気を遣うんかい！'),
 boss:J('前向きに検討します。新人社長にも伝えますので、返事は研修後になるかもしれません。','社長の研修待ちかい！'),
 chair:J('前向きに検討します。最後に椅子の面接官の座り心地はいかがでした？','面接官の座り心地て！'),
 resume:J('前向きに検討します。来年の履歴書は、今日の結果と食い違わないようお願いします。','未来の整合性まで任されるんかい！')
};
function sharedEntry(label){return [...s.shared].reverse().find(x=>x.label===label&&!x.withdrawn)}
function sharedHas(label){return !!label&&!s.retracted.has(label)&&(!!sharedEntry(label)||s.facts.has(label))}
function commitShared(label,mode){
 if(!label)return;
 let b=s.beat;
 s.shared.push({label,mode,root:b.root,part:b.part,turn:s.turn,answer:s.own,withdrawn:false});
}
function contextForTurn(base,ch,part,active,scene){
 const meta=active?branchMicro[scene]:contextBeats[ch.root][part];
 let b={...base,name:ch.name,root:ch.root,fact:ch.fact,part,active,questionKey:active?scene:ch.root+':'+part,ordinary:meta.ordinary,micro:meta.micro,recalled:null,requires:active?[ch.fact]:[]};
 if(!active&&part>0){
  let last=s.shared.findLast(x=>x.turn===s.turn-1&&x.root===ch.root&&!x.withdrawn);
  let matched=last&&followContext[ch.root]?.[part-1]?.[last.label];
  if(matched){Object.assign(b,matched,{recalled:last.label,requires:[last.label]});}
 }
 b.large=strongContext[ch.root][part];
 return b;
}
// A question contract evaluates recorded prerequisites and which specific prompt was actually spoken.
// It is a deterministic dialogue system, not an NLP judgement.
function certify(o,b,{deviation='small',requires=b.requires||[],recalled=b.recalled||null,commit=null,direct=true,setupMissing=false}={}){
 const matched=!!b.questionKey&&typeof s.prompt==='string'&&s.prompt.endsWith(b.prompt);
 const missing=requires.filter(f=>!sharedHas(f));
 const fit=(!matched||!direct) ? .38 : missing.length ? .48 : clamp(.83+(requires.length ? .10 : .035)+(recalled ? .035 : 0)-(setupMissing ? .10 : 0),.2,.99);
 return {...o,fit,aligned:matched&&direct&&!missing.length,commit,context:{question:b.questionKey,matched,required:[...requires],missing,recalled:!missing.length?recalled:null,commit,deviation,setupMissing}};
}

function selectBeat(){
 let pi=packIdx(),idx=s.turn;
 const custom=scriptedBeat(pi,idx);
 if(custom){s.scene='start';return custom.final?custom:pickupBeat(custom)}
 if(idx===TOTAL_TURNS-1){s.scene='start';return {...finals[pi],name:'オチ',root:'final',part:0,final:true,active:false,questionKey:'final',ordinary:null,requires:[],recalled:null};}
 let ch=routines[pi][Math.floor(idx/3)],part=idx%3,base=ch.beats[part],active=part>0&&s.facts.has(ch.fact)&&!s.retracted.has(ch.fact);
 s.scene=active?(part===1?ch.root:ch.root+'2'):'start';
 if(active){let n=node(),p=acceptLines[pi][s.scene];base={...base,prompt:n.prompt,normal:p[2],reply:branchAcks[s.scene]};}
 return pickupBeat(contextForTurn(base,ch,part,active,s.scene));
}

const offReplies={pass:'流すな、ちゃんと答えて！',change:'話変えるの早すぎるやろ！',ignore:'こっち見て答えて！',selflaugh:'自分で笑うな！',restart:'もう始まってるわ！',fear:'何がそんな怖いねん！',rageWake:'寝てたんかい！'};
// After an off-topic act, the partner closes it in a word and returns to the talk.
const offCarry={dance:'ステップはもうええから。',danceBow:'踊りはもうええから。',bow:'顔上げてください。',apologize:'謝らんでええから。',clap:'拍手はもうええわ。',freeze:'動いてください。',ignore:'こっち向いてください。',stare:'こっち向いてください。',audience:'お客さんやなくて、僕に。',mic:'マイクやなくて、僕に。',micSolo:'マイクやなくて、僕に。',fear:'怖がらんでええから。',explain:'解説はええから。',change:'その話はあとで。',pass:'流さんといて。',selflaugh:'笑てんと聞いて。',restart:'もう始まってますよ。',rageWake:'まあ落ち着いて。',cry:'泣かんでええから。',exist:'ちゃんとおるから大丈夫。',ask:'こっちが聞いてるんです。',whisper:'普通の声でええから。',count:'数えんでええから。',reopen:'はい、切り替えて。',zureCash:'はい、切り替えて。'};
function showVary(){
 // One number per show, taken from the shuffled deck, so previews and the real line agree.
 if(s.vary==null)s.vary=[...s.deck,...s.hand].filter(Boolean).reduce((n,c,i)=>(n*31+(c.id.length*7+c.id.charCodeAt(0))*(i+1))%9973,run.stage+1);
 return s.vary;
}
const offCarryMore={reopen:['次、行こか。','ほな、続けるで。'],zureCash:['話、戻すで。','ほな、続けるで。'],dance:['もう踊らんでええから。','息、整えて。'],whisper:['もっと大きい声で。','みんなに聞こえる声で。'],ask:['聞き返さんといて。','質問で返さんといて。'],apologize:['もう謝らんといて。']};
function offCarryLine(id){
 const more=[offCarry[id],...(offCarryMore[id]||[])].filter(Boolean);
 return more.length?more[(showVary()+s.turn)%more.length]:'';
}
// ネタの前提になる言葉。ここまでに一度も出ていなければ、次の質問の頭で確かめる
const storyFacts={1:{key:'feel',word:'ハンバーグ',from:2,lead:'ハンバーグ、楽しみやなあ。'},7:{word:'コロッケ',from:3,lead:'つまり、コロッケ一個の話やな。'}};
function startTalk(){
 s.beat=rehearseBeat(selectBeat(),packIdx(),s.turn);
 openRiff();
 let line=s.beat.prompt;
 if(s.turn>0){
  const last=previous();
  // A small transition acknowledges ongoing physical acting without repeating the last question.
  const carry=last?.pose==='sleep'?'起きてくださいよ。':last?.pose==='leave'?'戻ってきてください。':last?.pose==='sing'?'はい、歌はそこまで。':
   last&&(last.fit<.6||last.fit<.8&&!['change','restart','reopen','zureCash'].includes(last.id))&&offCarryLine(last.id)||'';
  // Close the act first, then name the subject being returned to.
  if(!s.beat.pickup&&s.thread?.turn===s.turn-1)line=returnToStory(packIdx(),s.turn,line);
  if(carry&&!s.beat.pickup)line=carry+line;
  const fact=storyFacts[packIdx()];
  if(fact&&!s.beat.pickup&&(!fact.key||s.beat.iv?.key===fact.key)&&s.turn>=fact.from&&!s.history.some(h=>[h.asked,h.line,h.reply].join('').includes(fact.word))){
   // 質問の判定にも同じ文を渡す（渡さないと、どの札も質問とずれた扱いになる）
   const at=line.lastIndexOf('。')+1,start=line.endsWith(s.beat.prompt)?line.length-s.beat.prompt.length:-1;
   line=line.slice(0,at)+fact.lead+line.slice(at);
   if(start>=0&&at>start)s.beat={...s.beat,prompt:line.slice(start)};
  }
 }
 s.prompt=line;s.phase='talk';s.flowRequested=false;s.pose='';s.segmentQuestion=true;
 s.lastDraw=-1;
 utter('R',line);render()
}
function advanceTurn(){
 restoreRiff();
 s.pending=null;s.flowRequested=false;s.pose='';s.speaking='';
 s.turn++;
 if(s.held&&s.turn-s.held.turn>holdLimit()){s.held=null;s.missedHolds++;s.feedback='フリの回収期限が過ぎた…';s.feedbackKind='bad'}
 if(s.turn>=TOTAL_TURNS){s.closing=true;s.closingQueue=[['R',s.laugh>=28||s.score>=70?'もうええわ！ どうもありがとうございました！':'はい、今日はこの辺で。どうもありがとうございました！'],['L','ありがとうございました〜！']];
 if(packIdx()===9&&previous()?.reply==='……ええよ。'){
  s.closingQueue.unshift(['L','どうも〜！'],['R','切り替え早すぎるやろ！']);
 }
 closingNext();return;}
 // The crowd evolves by completed turns, never by the player's thinking time.
 s.laugh=cap(s.laugh*.79);s.tension=cap(s.tension-(s.protectThreshold?0:1));s.protectThreshold=false;s.expect=cap(s.expect-1);
 s.wave.push(s.laugh);s.wave.shift();startTalk()
}
function closingNext(){
 let item=s.closingQueue.shift();
 if(!item){s.closing=false;finish();return;}
 let [who,line]=item;s.phase='closing';s.feedback='＼ 終演・拍手 ／';s.feedbackKind='good';utter(who,line);render()
}

function canAct(){return !!s&&!(s.introTour&&s.phase==='talk')&&!window.festival?.busy&&!paused&&!modalMode&&!s.ended&&!s.flowRequested&&(s.phase==='talk'||s.phase==='ready')}

// An active straight response is not a pass: it accepts the partner's premise,
// answers ordinary questions and keeps the existing fictional facts intact.
const acceptLines=[
 {start:[
  ['そうですよね、通勤のしやすさは大事です。','毎日のことですもんね。','はい、徒歩5分くらいです。'],
  ['どうぞ、ゆっくり見てください。','やっぱり、家は落ち着ける方がいいですよね。','一般的な防音設備はついてますよ。'],
  ['ありがとうございます。','はい、毎月の負担も大事ですよね。','大家さんの指定口座へ振り込んでいただきます。']
 ],station:['なるほど、時間が気になるんですね。','毎日乗る電車ですからね。','駅が来る時間に合わせて出れば大丈夫です。','駅が来る予定時刻を確認しておけば安心ですよ。'],
 station2:['そうですよね、暮らしてみてからが大事です。','休みの日は余裕を持ちたいですよね。','駅まで行く手間が省けますからね。','その日は駅が来るのを当てにせずに過ごしましょう。'],
 owner:['ええ、長い付き合いになりますからね。','毎月、忘れずにお願いします。','大家さんの案内に従って払っていただきます。','はい。大家さんと相談して進めてください。'],
 owner2:['契約後も安心したいですよね。','ええ、困ったことがあればご相談ください。','住まいの相談には乗ってくれると思います。','まず大家さんに退去の相談をしてください。'],
 walls:['静かな方がいいですよね。','ええ、お互いに気をつける必要はあります。','生活音がかなり聞こえますね。','普通に生活していても、声が聞こえるくらいです。'],
 walls2:['睡眠は大事ですからね。','そうですね、生活時間は人によります。','お互いに生活音に配慮して暮らしていただきます。','できる範囲で防音の工夫は必要ですね。']},
 {start:[
  ['お待たせしました。','それなら、早く出るものがいいですね。','日替わり定食がおすすめです。'],
  ['はい、お飲み物からでも結構です。','先にお水もお持ちしますね。','はい、ご自由にどうぞ。'],
  ['そうなんですよ。最近は増えましたね。','ぜひ見てみてください。','はい、ご注文の料理を席まで運びます。']
 ],drink:['まず飲みたいですよね。','少し手間がかかりますけどね。','飲みたい理由を聞かれるんですよ。','飲み物が好きだと伝えればいいんです。'],
 drink2:['ええ、結果が出るまでお待ちください。','なるべく早い方がいいですよね。','合格したら、ドリンクを飲めるようになります。','飲み物を選べるようになりますね。'],
 menu:['ありがとうございます。','確かに、すぐ決めないといけませんね。','お好きなものが出た時に注文してください。','表示されている間に注文してください。'],
 menu2:['ええ、席でお待ちくださいね。','もう少しだけお待ちください。','お席に着いた瞬間の定食です。','食べ終わったら、またメニューが変わっていると思います。'],
 robot:['最近ではそういうお店も多いですよね。','せっかくですからね。','ロボが気に入っている料理を注文してください。','ええ、好みに合わせてあげてください。'],
 robot2:['確かに、よく見られてますね。','気になるのも分かります。','ロボは配膳を担当しています。お客様が主役ですよ。','もちろんお客様です。']},
 {start:[
  ['こちらこそ、ありがとうございます。','事前に調べていただいたんですね。','主にサービスの企画と運営をしている会社です。'],
  ['はい、よろしくお願いします。','ええ、そちらへどうぞ。','本日は私が面接を担当します。'],
  ['ありがとうございます。','準備していただいて助かります。','はい、拝見させていただきます。']
 ],chair:['面接の基準は気になりますよね。','はい、そのままで大丈夫です。','座っている時の様子を見て判断するようです。','椅子があなたの座り方を見ているんです。'],
 chair2:['はい、ぜひ前向きに考えてください。','入社後のことも大切ですよね。','ほかの社員と同じように働いていただきます。','まずは仕事を覚えていただきます。'],
 boss:['そうですね、責任も大きいです。','ええ、判断が必要な仕事です。','まず、会社の仕事を覚えるところからです。','ええ。新入社員ですから、研修も受けます。'],
 boss2:['長く働くなら気になりますね。','会社の仕組みも知っておきたいですよね。','研修が終わったら、次の役割が決まる予定です。','研修後の評価に合わせて役割が変わります。'],
 resume:['ええ、準備していただいたんですね。','まだ分からないこともありますよね。','現時点で考えられる予定を書いていただきます。','今の時点では予定として扱う形です。'],
 resume2:['結果が出るまで気になりますよね。','ええ、緊張しますよね。','未来の情報も参考にしますが、今日のお話も聞きます。','今日のお話と照らし合わせるためですね。']}
];

function acceptLine(){return s.beat.normal}
function flow(){
 if(!canAct())return;
 recordChoice({id:'basicPass',level:0},null,false);s.flowRequested=true;s.fixedUses++;s.cardNotice='基本行動：受けて続ける（カード消費なし）';
 if(s.phase==='ready'){beginAccept();return}
 s.feedback='相方が話し終わったら受け答えする';s.feedbackKind='';render()
}
function beginAccept(){chime('card');
 let line=acceptLine();s.phase='accept';s.pose='';s.lastDraw=-1;
 s.feedback='相方の話を受けて続ける';s.feedbackKind='';utter('L',line);render()
}
function finishAccept(){
 s._zBad=false;
 s.accepts++;s.straight=Math.min(3,s.straight+1);s.streak=0;
 let boost=(s.expect<52?10:6)+(run.duo.boke==='schemer'?4:run.duo.boke==='orthodox'?2:0)+(run.duo.boke==='schemer'||run.duo.boke==='orthodox'?bokeRank().bokeBonus:0)+(skill('bFlow1')?3:0);pickupRecharge();
 s.expect=cap(s.expect+boost);s.tension=cap(s.tension-6);s.laugh=cap(s.laugh*.74);s.chain=0;
 const line=s.beat.normal,reply=s.beat.reply;
 commitShared(s.beat.ordinary,'ordinary');
 s.history.push({id:'basicPass',line,reply,cue:s.beat.normalCue,asked:s.prompt,normal:s.beat.normal,gain:0,developed:s.beat.pickup?s.beat.recalled:null,fact:null,root:s.beat.root,scene:s.scene,fit:1,pose:''});
 s.feedback=(skill('bFlow1')?'✦ フリ上手！':'話を受けた！')+'　期待 ＋'+Math.min(boost,Math.round(s.expect-s.replayChoice.before.expect));s.feedbackKind='good';s.phase='acceptReply';utter('R',reply).feedback=s.feedback;
 recordOutcome({steps:[{label:skill('bFlow1')?'スキル：フリ上手（期待をさらに＋3）':'普通の受け答え（期待を高める）',delta:0}],fit:null,bad:false,context:{recalled:s.beat.recalled,commit:s.beat.ordinary,deviation:'straight'}});render()
}

function startStage(){if(!run||modalMode!=='duo')return;logStart(run);rewardOptions=[];run.bonus=null;setCast();stopVoice();$('hand').replaceChildren();$('dialogue').dataset.key='';document.querySelectorAll('.cardflight').forEach(x=>x.remove());let deck=startingDeck(shuffle(run.deck.map(c=>card(c.id,c.level))));let pack=run.order[run.stage];s={pack,pickEnergy:skillMax(),pickGround:0,pickUsed:new Set(),pickCount:0,thread:null,held:null,heldCount:0,releaseCount:0,missedHolds:0,scene:pack.start,turn:0,beat:null,straight:0,usedCallbacks:new Set(),retracted:new Set(),closing:false,elapsed:0,laugh:8,tension:10,expect:35,score:0,peak:0,actions:0,waits:0,accepts:0,chain:0,maxChain:0,history:[],log:[],facts:new Set(),shared:[],seen:new Set(),discoveries:new Set(),uses:{},hand:deck.splice(0,5),deck,discard:[],phase:'opening',phaseLeft:0,waitLeft:0,streak:0,ended:false,pending:null,prompt:'',own:'',reply:'',feedback:'',feedbackKind:'',wave:Array(100).fill(0),waveAcc:0,pose:'',speaking:'',lastDraw:-1,lastResult:0,cardNotice:'',fixedUses:0,opening:true,neutralTrack:0,speechId:0,transcript:[],replayEvents:[],replayChoice:null,talkVisits:{},talkQueue:[],flowRequested:false,segmentQuestion:false};s.guided=!run.stage&&run.guide;s.introTour=!!(s.guided&&window.festival&&!window.festival.demo);run.guide=false;if(s.guided&&!s.introTour)rememberGuide();s.openingQueue=[['L','どうも〜！'],['R',duoName()+'です。よろしくお願いします！'],['L','よろしくお願いします。'],...openingFor(pack)];paused=false;closeModal();openingNext()}
// Only the replacement draw is biased. Starters, pinned bits and held cards are untouched.
// One rule for the draw, score, on-stage prompts and replay.
const deviation={
 min:23, expect:50, cap:50,
 weight(t){return t<this.min?1:1+Math.min(this.cap,t)/25},
 bonus(t){return Math.min(this.cap,t)*.4+6}
};
function tensionWeight(c,tension){
 const boosted=boldMove(c.id)||c.id==='zureCash'||D(c.id).mode==='recall';
 return boosted?deviation.weight(tension):1;
}
// 同じ札が手札に2枚並ぶと、選ぶ意味が薄れる。山札に別の札があれば、引き直す
function draw(){
 const c=drawOne(),held=s.hand?.some(x=>x&&c&&x.id===c.id);
 if(!held)return c;
 const i=s.deck.findIndex(x=>!s.hand.some(y=>y&&y.id===x.id));
 if(i<0)return c;
 const other=s.deck.splice(i,1)[0];
 s.deck.splice(Math.min(i+1,s.deck.length),0,c);
 return other;
}
function drawOne(){
 if(!s.deck.length){s.deck=shuffle(s.discard);s.discard=[]}
 const cards=s.deck;
 if(!cards.length)return null;
 const weights=cards.map(c=>tensionWeight(c,s.tension));
 if(weights.every(w=>w===weights[0]))return cards.shift();
 let target=Math.random()*weights.reduce((total,w)=>total+w,0);
 for(let i=0;i<cards.length;i++){
  target-=weights[i];
  if(target<0)return cards.splice(i,1)[0];
 }
 return cards.pop();
}
function remember(f){if(f)s.facts.add(f)}
function count(id){return s.uses[id]||0}
function previous(){return s.history.at(-1)}
// Light and heavy responses indexed by the specific branch question.
const branchChoices={station:[0,5],station2:[3,1],walls:[0,1],walls2:[0,4],owner:[0,1],owner2:[0,3],menu:[0,5],menu2:[0,3],drink:[0,5],drink2:[0,3],robot:[0,4],robot2:[4,3],boss:[3,0],boss2:[0,3],chair:[0,5],chair2:[5,4],resume:[0,5],resume2:[0,5]};
const branchHeavy={station2:C('歩く必要がなくなります。ただし駅の方から交通費を請求されます。','駅の通勤費を払うんかい！','station','flip','駅の交通費'),walls2:C('全戸で同時に消灯する決まりです。静かに寝たい人は住民を全員招集します。','マンションを合宿所にすな！','walls','build','全戸同時消灯'),boss2:C('研修が終わったら一段下の部長です。功績が増えるほど役職が下がります。','頑張るほど降格するんかい！','boss','flip','功績で役職が下がる'),menu2:C('（皿を置く）お待たせしました。いまの三十秒は、お皿です。','空白の三十秒に持ってくるな！','menu','build','空白の三十秒')};
const branchAcks={station:'来る時間に合わせればええんですね。',station2:'なるほど、自分が歩かなくていいんですね。',walls:'えらい聞こえるんですね。',walls2:'そこまで配慮せなあかんのか。',owner:'大家さんの案内を確認しますわ。',owner2:'住んでからも相談できるんですね。',menu:'表示を見てすぐ頼めばいいんですね。',menu2:'着くまで分からんのか。',drink:'志望動機か。念入りやな。',drink2:'合格してようやく飲めるんですね。',robot:'ロボに合わせるんやな。',robot2:'一応、お客が主役なんですね。',boss:'まず仕事を覚えるのは普通なんですね。',boss2:'研修のあとに決まるんですね。',chair:'椅子が見てるんか。分かりました。',chair2:'入社後は普通に働くんですね。',resume:'今の予定を書けばええんですね。',resume2:'今日の話も参考にするわけですね。'};
const exactLinks={
 walls:[['駅が歩く','壁が薄すぎる','駅が近づく足音まで、隣の部屋に聞こえます。','町内全体の目覚ましになってる！','駅の足音が目覚まし']],
 owner:[['駅が歩く','大家は駅員','大家さんの代わりに駅が家賃を集金しに来ます。','最後も駅を動かすんかい！','駅が集金する']],
 owner2:[['壁が薄すぎる','大家は駅員','苦情は隣の壁越しに直接、大家さんへ伝わるサービスです。','防音の問題を相談窓口にすな！','壁越しの苦情窓口']],
 drink:[['定食は30秒で替わる','ドリンクバーは面接制','日替わりが8回替わる間に志望動機を答えてください。','どっちも時間制限厳しすぎや！','面接が定食のタイマー']],
 drink2:[['定食は30秒で替わる','ドリンクバーは面接制','内定を承諾する頃には定食が明日のメニューです。','飲む暇ないまま昼休み終わるわ！','面接中に定食が替わる']],
 robot:[['定食は30秒で替わる','ロボに好き嫌い','ロボの好きな日替わりが表示される30秒以内に注文してください。','客がロボの好き嫌いに合わせる反射神経ゲームかい！','ロボが日替わりを選ぶ']],
 robot2:[['定食は30秒で替わる','ロボに好き嫌い','ロボの気分が30秒で変わるので定食も替えています。','完全にロボの機嫌で経営してるやん！','ロボが日替わりを決める']],
 chair:[['社長は新入社員','椅子が面接官','新人社長の指導もする椅子なので、座り方のマナーに厳しいです。','社長も椅子に教育されてるんかい！','椅子が社長を指導']],
 chair2:[['社長は新入社員','椅子が面接官','社長より偉い椅子に配属されます。','人間の会社やなくなってる！','椅子が社長より偉い']],
 resume2:[['社長は新入社員','未来の履歴書','未来のあなたは社長です。来年、新卒として入社します。','また偉いところから入社するんかい！','未来の社長は新入社員']]
};
function authored(id){
 let b=s.beat,large=['big','exaggerate','rush'].includes(id);
 if(b.scripted&&!b.pickup)return scriptedJoke(id,b,large);
 if(b.pickup){let j=large?b.large:b.micro;return certify({...j,kind:id==='ride'?'build':'hit',pose:'',next:s.scene},b,{deviation:large?'large':'small',requires:b.requires,recalled:b.recalled,commit:j.fact});}
 if(b.final){
  const chapters=routines[packIdx()],keys=Object.keys(b.callbacks).filter(k=>{let ch=chapters.find(c=>c.root===k);return ch&&sharedHas(ch.fact)});
  const remembered=finalShared[packIdx()].find(([label,root])=>sharedHas(label)&&sharedEntry(label)&&!keys.includes(root));
  // An established surreal world is still the reference frame: a tiny detail in that world is a small joke.
  if(keys.length&&(large||!remembered)){
   let k=keys.find(k=>!s.usedCallbacks.has(k))||keys[0],rootFact=chapters.find(c=>c.root===k).fact;
   let j=large?b.callbacks[k]:finalPremiseMicro[k];
   return certify({...j,kind:'link',usedFact:k,pose:'',next:s.scene},b,{deviation:large?'large':'small',requires:[rootFact],recalled:rootFact});
  }
  if(remembered){
   let [label,root,j]=remembered;
   if(large)j=finalSharedBig[label];
   if(j)return certify({...j,kind:'link',usedFact:root,pose:'',next:s.scene},b,{deviation:large?'large':'small',requires:[label],recalled:label});
  }
  return certify({...(large?b.large:finalLightDefault[packIdx()]),kind:'hit',pose:'',next:s.scene},b,{deviation:large?'large':'small'});
 }
 if(b.active&&(large||id==='ride')){
  let link=(exactLinks[s.scene]||[]).find(x=>sharedHas(x[0])&&sharedHas(x[1])&&!s.seen.has(x[2]));
  if(link&&['big','rush','ride'].includes(id))
   return certify({line:link[2],reply:link[3],fact:link[4],kind:'link',pose:'',next:s.scene},b,{deviation:'link',requires:[link[0],link[1]],recalled:link[0],commit:link[4]});
  if(large){
   let index=branchChoices[s.scene]?.[1],selected=branchHeavy[s.scene]||node().options[index];
   if(selected)return certify({...selected,pose:'',next:s.scene},b,{deviation:'large',requires:[b.fact],recalled:b.fact,commit:selected.fact});
  }
 }
 if(large){
  // This answer explicitly introduces the chapter's new premise. It never assumes that a small joke established it.
  let j=b.large;
  return certify({...j,fact:b.fact,kind:'seed',pose:'',next:s.scene},b,{deviation:'large',requires:[],recalled:null,commit:b.fact});
 }
 let j=b.micro,anchored=b.active||!!b.recalled;
 return certify({...j,kind:id==='ride'&&anchored?'build':'hit',pose:'',next:s.scene},b,{deviation:'small',requires:b.requires,recalled:b.recalled||(b.active?b.fact:null),commit:j.fact,setupMissing:id==='ride'&&!anchored});
}

function performCard(c){
 let id=c.id,d=D(id),b=s.beat,prev=previous(),p=b.prompt,lastSame=prev?.id===id;
 if(d.bit)return bitMove(d.bit);
 if(b.iv){const move=ivAnswer(c,b);if(move)return move}
 if(b.pickup&&b.normal&&liveSpecials[c.id]){const x=specialMove(c,b);return certify({line:x.line,reply:x.reply,pose:'',fact:null,kind:'hit',next:s.scene},b,{deviation:'act',commit:null,recalled:b.recalled})}
 if(b.livePlan?.id===id)return playRiff(b.livePlan);
 const special=bringBack(id,b)||stageImprovisation(id,b);if(special)return special;
 let o={line:d.line,reply:d.reply,next:s.scene,fact:null,kind:d.mode,fit:.23,pose:d.pose||'',reason:'唐突な振る舞い'};
 const set=(line,reply,fit,kind=d.mode,fact=null)=>Object.assign(o,{line,reply,fit,kind,fact});
 const contextual=(line,reply,fit=.86,kind=d.mode,fact=null)=>set(line,reply,fit,kind,fact);
 const past=(...ids)=>s.history.some(h=>ids.includes(h.id));
 if(['basicBoke','small','big','ride','exaggerate','rush'].includes(id)){o=authored(id);if(id==='ride'&&o.kind!=='link'&&!b.final&&!b.pickup&&!b.scripted)o=rideLine(o,b);}
 else if(id==='serious')o=certify({line:b.normal,reply:b.reply,cue:b.normalCue,kind:'setup',fact:null,pose:'',next:s.scene},b,{deviation:'straight',commit:b.ordinary});
 else if(['repeat','rewind','encore'].includes(id))o=returnLine(id,b,prev);
 else if(id==='tease'){
  let q={...innTeasing,station:'駅との距離ばっかり気にして、駅と付き合ってるんですか？',walls:'隣のことまで気にして、もう管理組合の会長みたいですね。',owner:'契約書を読む顔、税務調査の人みたいですね。',menu:'メニューを見る目が、レストランの審査員なんですよ。',drink:'飲み物へのこだわり、すごいですね。もうソムリエですか？',robot:'ロボを見つめすぎです。お客さん、転職希望ですか？',boss:'会社のこと調べすぎです。もう役員の顔してますよ。',chair:'座り方が綺麗すぎて、こっちが面接されてる気分です。',resume:'履歴書の字が丁寧すぎて、書道の先生かと思いました。',final:'最後だけめちゃくちゃ真剣な顔するじゃないですか。'}[b.root];
  contextual(q,teaseReplies[b.root]||'そこいじる必要ある！？',s.turn>=2?.86:.70,'hit','レンはいじられ役');
 }
 else if(id==='song'||id==='musical'||id==='neverStop'||id==='rageSong'){
  let related=/おすすめ|注文|自己紹介|自己PR|研修|温かい/.test(p),combo=past('song')&&prev&&['anger','song','rageSong','musical'].includes(prev.id);
  if(related||combo)contextual((id==='rageSong'?'♪なんで聞くねん〜 ':'♪ ') + b.normal.replace(/[。！]$/,'')+'〜♪',id==='rageSong'?'怒りながら歌わんでええ！':'歌にせんでも伝わるわ！',combo?.93:.87,combo?'link':'hit','歌で説明するユウ');
  else set('♪ ラララ〜、'+b.name+'〜♪','歌ってる場合ちゃうねん！',.20,'chaos','歌い出すユウ');
 }
 else if(id==='sleep'||id==='sleepAgain'||id==='pillow'){
  let natural=/寝|夜|眠/.test(p);
  let callback=(id!=='sleep'&&past('sleep','sleepAgain')&&prev&&['sleep','sleepAgain','tease'].includes(prev.id));
  if((natural||callback)&&!(b.root==='bedding'&&id==='sleep'))contextual(id==='pillow'?'（レンの肩で寝る）こうすればよく眠れます。':'じゃあ、実際に寝心地を試します。（寝転がる）',id==='pillow'?'俺を寝具にするな！':'試す場所ちゃうやろ！',natural?.96:.88,callback?'link':'hit','質問されると寝る');
  else set(d.line||'（その場で寝る）','今それする場面ちゃうやろ！',.17,'chaos','質問されると寝る');
 }
 else if(id==='rageWake'){
  if(prev&&['sleep','sleepAgain','pillow'].includes(prev.id))contextual('（飛び起きて）起こさんといて！今いいとこやったのに！','寝る方がおかしいねん！',.98,'link','寝起きで逆ギレするユウ');
 }
 else if(id==='dance'||id==='danceBow'){
  if(b.root==='robot'&&/運ん|運ぶ|動き/.test(p))contextual('（配膳ロボの動きを踊って実演）こんな感じで運びます。','ロボの再現を身体でやるな！',.94,'hit','ロボを踊って説明するユウ');
  else if(id==='danceBow'&&prev&&['bow','dance','apologize'].includes(prev.id))contextual('（踊りながら深く頭を下げる）申し訳ございません！','謝るんか踊るんかどっちや！',.94,'link');
 }
 else if(id==='anger'||id==='rageFlip'){
  let complaint=/困|不安|薄|騒音|苦手|退去|合否|失敗|大丈夫/.test(p),contrast=prev?.id==='serious'||prev?.id==='basicPass';
  if(complaint&&contrast||id==='rageFlip'&&contrast||complaint&&s.expect>=48)contextual('（笑顔から一転）そこまで心配せんでも大丈夫やって！','心配になる態度を自分で増やすな！',contrast?.92:.78,contrast?'link':'hit','急に怒るユウ');
 }
 else if(id==='apologize'||id==='bow'){
  if(/困|騒音|退去|聞こえ|合否|大丈夫|合格/.test(p)&&s.tension>=20)contextual('申し訳ございません！（深々と頭を下げる）','まだ責めてへんがな！',.86,'hit','すぐ謝るユウ');
 }
 else if(id==='cry'){
  if(b.final||/退去|不採用|合否|終電/.test(p))contextual('（涙ぐむ）いよいよお別れかと思うと……。','まだ決まってもないねん！',.88,'hit','すぐ泣くユウ');
 }
 else if(id==='leave'){
  if(b.final)contextual('では、僕はこの辺で失礼します。','答えてから帰れや！',.93,'hit','途中で帰るユウ');
 }
 else if(id==='confess'){
  if(/会社|研修|配膳|手続き|担当|契約/.test(p))contextual('実は僕、今日からこの仕事を始めたんです。','説明する側が一番不安やん！',.91,'burst','説明役は今日が初日');
 }
 else if(id==='retract'){
  if(prev?.root===b.root&&prev.fact&&s.facts.has(prev.fact))contextual('さっきの説明、いったん撤回します。'+b.normal,'今さら普通に戻すんかい！',.93,'flip',null);
 }
 else if(id==='reverse'){
  if(/面接|契約|注文/.test(p)&&s.expect>=42)contextual('じゃあ、ここからは立場を逆にして、あなたが説明してください。','お客の立場まで変えるな！',.83,'burst');
 }
 else if(id==='imitate'){
  contextual('（レンの口調を真似して）「'+p+'」','俺の話を返すだけやん！',.71,'hit');
 }
 else if(id==='whisper'||id==='ask'||id==='audience'||id==='silence'||id==='count'){
  if(id==='whisper'&&/家賃|契約|履歴書|合否|防音|面接/.test(p))contextual('（声をひそめて）実はですね……。'+b.normal,'なんで内緒にすんねん。',.88,'setup');
  else if(id==='ask')contextual('その点、もう少し確認したいということですね。','そうそう。',.73,'setup');
  else if(id==='audience')contextual('お客さんなら、どう思います？（客席を見る）','客席に聞くんかい。',.61,'setup');
  else if(id==='silence')contextual('……（少し間を置く）','ゆっくりでええけど。',.74,'rest');
  else if(id==='count'&&/時間|何分|どれくらい|金額|いくら/.test(p))contextual('いち、に、さん……。今、計算してます。','指で数えるなや！',.86,'setup');
 }
 else if(id==='praise'||id==='clap'){
  if(/合格|採用|昇進|面接|履歴書/.test(p))contextual(id==='clap'?'（大きな拍手）その意欲、素晴らしいですね！':'その質問ができるって、天才ですね。','そこまで褒められることちゃうわ！',.81,'hit');
 }
 else if(id==='bossy'||id==='lecture'){
  if(/会社|研修|昇進|暮らし|契約|手続き/.test(p))contextual(id==='bossy'?'その点に気づいたのは高く評価します。'+b.normal:'この話には私の人生がかかってるんですよ。'+b.normal,'普通の説明に熱量かけすぎやねん！',.81,'build');
 }
 else if(id==='micSolo'){
  if(prev&&['mic','ignore'].includes(prev.id))contextual('マイクさん、今の話、どう思います？ ……ですよね。','話し相手をまた機材にするな！',.88,'link');
 }
 else if(id==='change'||id==='restart'){
  if(b.part===2&&!b.final)contextual(id==='restart'?'では改めまして、ここからが本題です。':'じゃあ、その次の話もしていいですか？','ええけど、今の話はどうなったん？',.63,'setup');
 }
 if(o.fit<.6&&acts[id])o=sceneAct(c,o,b);
 if(o.fit<.6&&id==='song'&&['相方が拾った設定','オチ'].includes(b.name))o.line='♪ ラララ〜、聞いてるよ〜♪';
 // Repeated throwaway lines are recognized, never treated as a fresh surprise.
 if(o.fit<.6&&s.seen.has(o.line))o.reply='また同じことしてるやん。話を進めよ。';
 else if(o.fit<.6&&offBeat[pickupKey(id)])o.reply=offBeatReply(id,o.reply);
 else if(o.fit<.6&&s.turn>0&&!['repeat','rewind','encore','song','sleep'].includes(id)){
  const responses=['今はそれ聞いてへんねん。','ちょっと待って、話と関係ないやろ。','何の流れでそうなるん！？'];
  // A few acts get the line that names what was done.
  o.reply=offReplies[id]||responses[(s.turn+id.length)%responses.length];
 }
 if(!o.line)o.line='（'+d.n+'）';
 if(!o.reply)o.reply='それ、今やることか？';
 if(!o.aligned&&!o.fact&&o.fit>=.65&&d.cat==='奇行')o.fact=d.n+'するユウ';
 return o;
}
// The audience hears a style of delivery, not the source button or card.
function rhythmGroup(id){
 if(id==='basicBoke'||id==='small')return 'light';
 if(boldMove(id))return 'bold';
 return id;
}
function consecutiveUses(id){
 const group=rhythmGroup(id);
 let n=0;
 for(let i=s.history.length-1;i>=0&&rhythmGroup(s.history[i].id)===group;i--)n++;
 return n;
}
// Two full cycles must have been heard before an audience can anticipate
// a two- or three-beat pattern. Count only the matching tail, never previews.
function repeatedPattern(group){
 const heard=s.history.map(x=>rhythmGroup(x.id));
 heard.push(group);
 for(const period of [2,3]){
  if(heard.length<=period*2||new Set(heard.slice(-period)).size<2)continue;
  let i=heard.length-1;
  while(i>=period&&heard[i]===heard[i-period])i--;
  const length=heard.length-1-i+period;
  if(length>period*2)return {period,cycle:Math.ceil(length/period)};
 }
 return null;
}
function crowdRhythm(id,o){
 if(o.fit<.6||o.kind==='setup'||o.kind==='rest'||id==='poker'||o.partnerEvent==='pickup')return null;
 const group=rhythmGroup(id),streak=consecutiveUses(id)+1;
 const pattern=streak<3?repeatedPattern(group):null;
 if(!pattern&&streak<3)return null;
 // Apply just one curve. A callback is less predictable than an ordinary beat.
 const rate=pattern?Math.min(48,26+10*(pattern.cycle-3)):
  [0,0,0,15,34,55,72,82,87,90,92][Math.min(10,streak)];
 const callback=o.kind==='link';
 const percent=Math.round(rate*(o.ivStep&&o.context?.recalled?.length ? .5 : callback ? .84 : 1));
 const name=group==='light'?'小ボケ':group==='bold'?'大ボケ':D(id).n;
 return {streak,percent,callback,name,group,pattern};
}
function outcome(c,o,preview=false){
 const id=c.id,d=D(id),L=s.laugh,T=s.tension,E=s.expect,fit=o.fit??.25,
  repeated=s.seen.has(o.line),rep=count(id),same=previous()?.id===id,
  novel=!!o.fact&&!s.facts.has(o.fact),isSetup=o.kind==='setup'||d.mode==='setup'&&o.kind!=='link',
  rest=o.kind==='rest',heavy=['big','rush','exaggerate','confess','reverse'].includes(id)||d.mode==='burst',
  callback=o.kind==='link',built=o.kind==='build'||d.mode==='build',straight=Math.min(3,s.straight||0);
 let gain=0,dt=0,de=0,tag='',bad=false,heldGain=0;
 const steps=[];let displayed=0;
 // Differences of rounded running totals preserve the exact final integer score.
 function mark(label){let now=Math.max(0,Math.round(gain)),delta=now-displayed;if(delta!==0)steps.push({label,delta});displayed=now;}
 if(fit<.6){gain=Math.min(2,Math.round((fit/.6)*2+(L>50?1:0)));mark('文脈不一致による低評価');dt=12+Math.round((.6-fit)*10);de=-13;bad=true;tag=missReason(c,o);}
 else if(rest){gain=L>35?4:1;mark('間をつなぐ笑い');dt=-6;de=5;tag=L>35?'笑いを受け止めた':'間をつないだ';}
 else if(isSetup){gain=2;mark('仕込みの基礎点');gain+=c.level;mark('カード強化');dt=9;de=13;tag='いいフリ：次のボケへの期待が上昇';}
 else {
  const base=id==='basicBoke'?9:id==='small'?11:heavy?11:built?8:9;
  gain=base;mark('行動の基礎点');
  gain+=E*.105;mark('観客の期待');
  gain+=L*.045;mark('直前の笑いの余韻');
  gain+=straight*3;mark('普通の受け答えによる仕込み');
  gain+=novel?2:0;mark('新しい設定');
  gain*=((fit-.5)*1.25+.4);mark('文脈とのつながり補正');
  const setup=bigRoute(E,T);
  if(heavy){if(setup==='release'){gain+=deviation.bonus(T);mark('緊張からの解放');tag='ズレ'+T+'を笑いに変えた！';dt=-Math.min(T,26);}else if(setup==='setup'){gain+=9;mark('自然な会話からの大きなズレ');tag='フリを活かした大ボケ！';dt=-12;}else if(setup==='planned'){gain+=9;mark('話の流れに乗った大ボケ');tag='流れを活かした大ボケ！';dt=-12;}else{gain*=.78;mark('フリ不足');dt=-8;tag='大きなズレ：まだフリが足りない';}}
  else if(built){gain+=4;mark('展開ボーナス');dt=15;de=7;tag='ナイス展開！';}
  else{dt=-8;de=4;tag=id==='basicBoke'?'自然な小ボケ！':'文脈に乗ったボケ！';}
  if(o.context?.recalled&&!callback){gain+=3;mark('実際に共有した設定を活かす');de+=2;}
  if(callback){gain+=13+(E>=45?5:0);mark('伏線回収ボーナス');dt=-Math.min(T,22);de=4;tag='ナイス伏線回収！';}
  if(fit>=.82&&!callback&&T>=35&&E>=50&&!heavy){gain+=4;mark('流れを活かしたボケ');dt-=6;tag='流れを活かしたボケ！';}
  if(novel)de+=4;
  if(E<28&&T>58){gain*=.65;mark('観客の困惑');de-=3;tag='観客がまだ困惑している…';}
  gain+=c.level*2;mark('カード強化');
  if(heavy&&!callback&&E<50)de-=7;
 }
 if(fit>=.6){
  let style=run.duo.boke,dev=o.context?.deviation,small=dev==='small',odd=dev==='large'||dev==='rescued'||D(id).cat==='奇行';
  if(isSetup&&style==='schemer'){de+=4+bokeRank().bokeBonus;gain+=1;mark('策略型：仕込み')}
  if(!isSetup&&!rest){
   if(style==='orthodox'){if(small&&fit>=.82){gain+=3;mark('正統派：自然なズレ')}else if(heavy||odd){gain-=2;mark('正統派：大胆な行動は苦手')}}
   if(style==='absurd'){if(odd&&novel){gain+=4;mark('不条理型：新しい意外性')}else if(small&&!callback){gain-=2;mark('不条理型：小さなズレは控えめ')}}
   if(style==='schemer'){if(callback||o.partnerEvent==='release'){gain+=4;mark('策略型：仕込みを回収')}else if(o.context?.recalled){gain+=3;mark('策略型：過去の設定を活かす')}else{gain-=4;mark('策略型：単発の笑いは控えめ')}}
   if(run.duo.partner==='instant'&&fit>=.82){gain+=partnerRank().instant;mark('正統派の相方（'+(run.duo.partnerRank||'B')+'）：的確なツッコミ')}
   if(run.duo.partner==='pickup'&&s.beat.pickup&&o.context?.recalled&&fit>=.82){gain+=5;mark('相方が拾った設定を広げた')}
   const specialty=(style==='orthodox'&&small&&fit>=.82)||(style==='absurd'&&odd&&novel&&fit>=.65)||(style==='schemer'&&(callback||o.context?.recalled||o.partnerEvent==='release'));
   if(specialty&&bokeRank().bokeBonus){gain+=bokeRank().bokeBonus;mark('芸人ランク '+(run.duo.bokeRank||'B')+'：得意技の実力')}
   if(specialty&&skill('bTalent1')){gain+=2;mark('スキル：ここ一番')}
   if(skill('pTalent1')&&fit>=.82){gain+=2;mark('スキル：ツッコミのキレ')}
   if(o.context?.recalled&&skill('bFlow2')){gain+=3;mark('スキル：ネタをつなぐ')}
   if(o.context?.recalled&&skill('pFlow1')){gain+=2;mark('スキル：記憶力')}
   if(callback&&skill('pFlow2')){gain+=4;mark('スキル：名コンビ')}
  }
 }
 if(repeated&&!callback){gain*=.35;mark('同じネタの繰り返し');dt+=4;de-=7;tag='同じネタが続いている…';bad=true;}
 const rhythm=crowdRhythm(id,o);
 if(rhythm){
  gain*=1-rhythm.percent/100;mark('同じリズムへの慣れ');
  de-=rhythm.pattern?4:Math.min(15,2*rhythm.streak+2);
  tag=callback?'伏線回収！ リズムは読まれた…':rhythm.pattern?'同じ流れを読まれた…':rhythm.streak<5?'客席が慣れてきた…':'客席が飽きてきた…';
 }
 if(o.partnerEvent==='pickup'){gain+=3;mark('相方が新しい意味を作った');gain=Math.min(partnerRank().pickCap+(skill('fastPick')?2:0),gain);mark('拾うだけでは笑いは控えめ（相方ランク '+(run.duo.partnerRank||'B')+'）');dt=-2;de=3;tag='相方が拾った！ 次で広げよう'}
 if(o.partnerEvent==='hold'){heldGain=Math.max(1,Math.round(Math.max(0,gain)*.45));gain=Math.max(0,gain-heldGain);mark('泳がせ：笑いを温存');dt+=11;de+=10;tag='相方が泳がせた…'}
 if(o.partnerEvent==='release'){gain+=(s.held?.bank||0)+partnerRank().release;mark('泳がせたフリの解放');if(skill('waitPlus')){gain+=4;mark('スキル：泳がせの間')}dt-=12;de+=4;tag='相方がフリを回収！'}
 if(o.context?.deviation==='echo'&&fit>=.65){gain+=5;mark('直前のひと言を反復');tag='天丼が決まった！'}
 if(!bad&&!isSetup&&!rest)for(const [ability,value] of skillScores(c,o,steps,fit,E)){
  gain+=value;mark('スキル：'+talentInfo[ability][0])
 }
 if(o.ivStep&&!bad&&!isSetup&&!rest&&o.partnerEvent!=='hold'){
  gain+=o.ivStep[1];mark(o.ivStep[0]);
 }
 let chain=s.chain;
 if(fit>=.65&&gain>=13)chain=L>=15?chain+1:1;else if(gain<8)chain=0;
 if(!preview){s.chain=chain;s.maxChain=Math.max(s.maxChain,chain)}
 // An act that does not answer the question gets its laugh from the comeback only.
 if(fit<.8&&gain>12&&(actNouns[id]||id==='imitate')){gain=12;mark('フリへの答えではないので控えめ')}
 gain=Math.max(0,Math.round(gain));mark('端数調整');
 if(gain>=18&&!bad&&!rhythm&&chain>=3&&!callback&&!o.partnerEvent&&o.context?.deviation!=='echo')tag='笑いの連鎖 ×'+chain+'！';
 if(!bad&&!rhythm&&!o.partnerEvent&&!isSetup&&!rest){
  if(o.threadFit==='shift')tag='別の角度からひとボケ';
  if(o.threadFit==='aside')tag='ここでちょっと脱線';
 }
 if(o.bit)tag=o.ready?'前の舞台から伏線回収！':'持ちネタを披露！';
 if(o.ivStep&&steps.some(x=>x.label===o.ivStep[0]))tag=o.ivStep[0]+(rhythm?' リズムには慣れ気味':'');
 const proc=steps.find(x=>x.label.startsWith('スキル：'));
 if(proc)tag+='　✦ '+proc.label.slice(4);
 return {gain,dt,de,rhythm,tag:tag+'  ＋'+gain+' 笑い',bad,fit,steps,heldGain,context:o.context||null};
}

function grant(id,mode,slot){if(s.discoveries.has(id))return false;s.discoveries.add(id);run.discoveries.add(id);if(mode==='hand'){let at=s.hand.findIndex((x,i)=>x&&i!==slot&&((id==='rageSong'&&x.id==='song')||(id==='pillow'&&x.id==='sleep')||(id==='rageFlip'&&x.id==='anger')||(id==='rush'&&['small','big'].includes(x.id))));if(at>=0){let old=s.hand[at];s.hand[at]={...old,id};return true}}s.deck.unshift(card(id));return true}
function evolve(c,res,slot){if(res.fit<.65||res.gain<12)return [];let notes=[],id=c.id;function g(x,mode='draw'){if(grant(x,mode,slot))notes.push('「'+D(x).n+'」誕生！')}
if(id==='anger'&&count('sleep')>=1||id==='sleep'&&count('anger')>=1)g('rageWake');
if(id==='anger'&&count('song')>=1||id==='song'&&count('anger')>=1||id==='anger'&&s.hand.some(x=>x?.id==='song'))g('rageSong','hand');
if(id==='tease'&&count('sleep')>=1||id==='sleep'&&count('tease')>=1)g('pillow','hand');
if(id==='anger'&&count('serious')>=2||id==='serious'&&count('serious')>=2&&s.hand.some(x=>x?.id==='anger'))g('rageFlip','hand');
if((id==='dance'&&count('bow')>=1)||(id==='bow'&&count('dance')>=1))g('danceBow');if(id==='mic'&&count('ignore')>=1||id==='ignore'&&count('mic')>=1)g('micSolo');
if(s.chain>=3&&s.laugh>=42)g('rush','hand');if(id==='song'&&count('song')===2&&res.gain>16)g('musical');if(id==='song'&&count('song')>=3&&res.bad)g('neverStop');if(s.tension>80&&s.expect<32&&D(id).mode==='chaos')g('freeze');if(id==='rewind'&&res.gain>26)g('encore');
// Recycle successful sleeping action as a strengthened callback, preserving its physical card ID.
if(id==='sleep'&&res.gain>=18&&!s.discoveries.has('sleepAgain')){s.discoveries.add('sleepAgain');run.discoveries.add('sleepAgain');c.id='sleepAgain';notes.push('「また寝る」に変化！')}
return notes}
function act(i){if(!canAct()||!s.hand[i])return;beginAction(s.hand[i],i)}
function fixedAct(id){if(!canAct())return;if(id==='basicPass'){flow();return}beginAction({id,level:0},null)}
function beginAction(c,i){chime('card');let fixed=i===null,interrupted=s.phase==='talk';recordChoice(c,i,interrupted);let o=partnerResponse(c,performCard(c)),res=outcome(c,o);if(interrupted&&s.transcript.length){let u=s.transcript.at(-1);u.cut=true;u.cutSize=tracks.get($('dialogue'))?.n??u.plan.chars.length;u.cutAt=Math.max(0,s.talkDuration-s.phaseLeft)}if(!fixed){flyCard($('hand').children[i],null,'play');s.hand[i]=null;s.cardNotice='「'+name(c)+'」を使用'}else{s.fixedUses++;s.cardNotice='基本行動：'+name(c)+'（手札はそのまま）'}s.actions++;s.pending={c,o,res,slot:i,from:s.scene,fixed,interrupted};s.pose=o.pose;s.phase='own';utter('L',o.line);s.feedback=o.bit?'「'+o.bit.source+'」の持ちネタ！':interrupted?'相方の話に割り込んだ':'';s.feedbackKind='';s.lastDraw=-1;s.waitLeft=0;render()}
function afterOwn(){let p=s.pending;if(s.transcript.some(u=>u.who==='R'&&u.line===p.o.reply)&&!p.o.aligned&&p.o.fit<.65)p.o.reply=['また同じことしてるやん。次行こか。','今度は'+D(p.c.id).n+'かい。話を進めよ。','まだその話してへんのに。'][s.turn%3];s.phase='reply';utter('R',p.o.reply);render()}
function resolve(){let {c,o,res,slot,from,fixed}=s.pending,id=c.id;s.uses[id]=count(id)+1;s.laugh=cap(s.laugh*.7+res.gain);s.tension=cap(s.tension+res.dt);s.expect=cap(s.expect+res.de);s.peak=Math.max(s.peak,s.laugh);s.score+=res.gain;s.lastResult=res.gain;s.streak=0;s.seen.add(o.line);if(o.fit>=.65){if(o.commit)commitShared(o.commit,o.context?.deviation||'small');remember(o.fact);if(o.fact)s.retracted.delete(o.fact);if(o.usedFact)s.usedCallbacks.add(o.usedFact);if(id==='retract'&&s.beat.fact&&!s.beat.iv){s.retracted.add(s.beat.fact);let old=s.shared.findLast(x=>x.root===s.beat.root&&!x.withdrawn);if(old){old.withdrawn=true;s.retracted.add(old.label)}}}partnerResolve(o,res);if((o.kind==='setup'||id==='serious')&&o.fit>=.6){s.straight=Math.min(3,s.straight+1)}else if(res.gain>=10){s.straight=0}s.history.push({id,line:o.line,punch:o.punch||null,reply:o.reply,cue:o.fit>=.65?o.cue:null,asked:s.prompt,normal:s.beat.normal,gain:res.gain,developed:s.beat.pickup&&o.context?.recalled===s.beat.recalled&&o.fit>=.65?s.beat.recalled:null,fact:o.fit>=.65?o.fact:null,scene:from,root:s.beat.root,fit:o.fit,pose:o.pose,deviation:o.context?.deviation||null,recalled:o.fit>=.65?o.context?.recalled||null:null});let notes=[];
 const riff=s.riffSlot?.one===c;
 if(riff){
  flyCard($('hand').children[slot],null,'discard',name(c),id);
  restoreRiff();s.lastDraw=slot;s.cardNotice='「'+name(c)+'」から話が広がった！';
  if(!s.beat.iv)notes.push('オチへの仕込み！');
 }else if(!fixed){let original=D(id).n;notes=evolve(c,res,slot);flyCard($('hand').children[slot],$('discardN'),'discard',original,id);s.discard.push(c);s.hand[slot]=draw();s.lastDraw=slot;s.cardNotice=original+' → 捨て札　／　'+(s.hand[slot]?name(s.hand[slot])+' を補充':'山札なし');pulseCounter('discardN');pulseCounter('deckN')}else{s.lastDraw=-1;s.cardNotice='基本行動：'+D(id).n+'（カード消費なし）'}restoreRiff();dealDiscoveries(res,slot,notes);s.log.unshift({action:D(id).n,line:o.line,reply:o.reply,tag:notes.length?notes.join(' / '):res.tag});s.feedback=[res.tag,...notes].filter(Boolean).join('　✦ ');s.feedbackKind=res.bad&&!notes.length?'bad':'good';if(s.transcript.length)s.transcript.at(-1).feedback=s.feedback;s.phase='reaction';s.phaseLeft=res.bad?1.85:s.laugh>75?2.0:1.4;s.speaking='';s.pose='';recordOutcome(res,notes);render();celebrate(res)}

function follow(){advanceTurn()}
function ready(){heardPartner(s);if(s.flowRequested){beginAccept();return}s.phase='ready';s.speaking='';s.pose='';render()}
function tick(dt){
 if(window.festival?.busy)return;
 if(modalMode==='sound'){demoTick(dt);return}
 if(modalMode==='review'){replayTick(dt);return;}
 if(!s||paused||modalMode||s.ended)return;
 if(s.phase==='ready')return;
 dt*=pace;
 const u=s.transcript.at(-1);
 if(u&&s.phase!=='reaction'){
  const elapsed=u.plan.hold-s.phaseLeft;
  dt=writeLetters($('dialogue'),elapsed+dt)-elapsed;
 }
 s.elapsed+=dt;s.phaseLeft-=dt;
 if(s.phaseLeft<=0){
  if(s.phase==='opening')openingNext();
  else if(s.phase==='own')afterOwn();
  else if(s.phase==='reply')resolve();
  else if(s.phase==='reaction')follow();
  else if(s.phase==='talk')ready();
  else if(s.phase==='accept')finishAccept();
  else if(s.phase==='acceptReply')advanceTurn();
  else if(s.phase==='closing')closingNext()
 }
}

function pulseCounter(id){let el=$(id).parentElement;el.classList.remove('deckpulse');void el.offsetWidth;el.classList.add('deckpulse')}
function flyCard(el,target,kind,label,icon){if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;let rect=el.getBoundingClientRect();if(!rect.width||!rect.height)return;let g=el.cloneNode(true);g.removeAttribute('data-slot');g.removeAttribute('id');g.setAttribute('aria-hidden','true');g.className='action cardflight';g.disabled=false;if(icon)g.dataset.cat=D(icon).cat;g.style.cssText=`left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px;`;if(label){g.innerHTML=`<span class="glyph">${glyph(icon)}</span><span class="action-name">${esc(label)}</span>`;g.style.borderColor='var(--gold)'}document.body.append(g);let t=target?.getBoundingClientRect(),visible=t&&t.width&&t.height&&t.top>=0&&t.top<innerHeight;let dx=visible?t.left+t.width/2-rect.left-rect.width/2:0,dy=visible?t.top+t.height/2-rect.top-rect.height/2:-36;let frames=kind==='play'?[{transform:'scale(1)',opacity:1},{transform:'translateY(-14px) scale(1.1)',opacity:1,offset:.35},{transform:'translateY(-42px) rotate(-7deg) scale(.83)',opacity:0}]:[{transform:'scale(.98)',opacity:1},{transform:`translate(${dx*.35}px,${dy*.35-10}px) scale(.85)`,opacity:1,offset:.3},{transform:`translate(${dx}px,${dy}px) scale(.2)`,opacity:0}];let anim=g.animate(frames,{duration:kind==='play'?420:460,easing:'ease-in-out',fill:'forwards'});anim.onfinish=()=>g.remove();anim.oncancel=()=>g.remove()}
function renderHand(){
 const root=$('hand'),desk=$('desk'),live=canAct(),prev=desk.dataset.state;
 const state=live?(s.phase==='talk'?'cut':'ready'):'wait';
 for(let i=0;i<5;i++){
  const c=s.hand[i],key=c?[c.uid,c.id,c.level].join(':'):'empty';
  let el=root.children[i],old=el?.dataset.key;
  if(old!==key){
   const b=document.createElement('button');
   b.dataset.key=key;b.dataset.slot=i;b.setAttribute('aria-keyshortcuts',String(i+1));
   if(c){
    const def=D(c.id),special=specials.has(c.id)||!!def.bit,same=old?.split(':')[0]===String(c.uid);
    b.className='action'+(special?' special':'')+(def.bit?' carry':'')+(c.level?' boost':'');
    b.dataset.cat=def.cat;
    b.setAttribute('aria-label',name(c)+'、'+(special?'特殊':def.cat)+'カード');
    const mark=c===s.riffSlot?.one?'今だけ':special?'特殊':c.level?'＋'+c.level:def.cat;
    b.innerHTML='<small>'+ (i+1) +'</small><span class="tag">'+mark+'</span><span class="glyph">'+glyph(c.id)+'</span><span class="action-name">'+esc(def.n)+'</span>'+(old?'<span class="fresh-mark">'+(same?'変化！':'NEW')+'</span>':'');
    if(old)b.classList.add(same?'mutate':'arrive');
    b.onclick=()=>tapHand(i);
    if(old)b.addEventListener('animationend',event=>{
     if(event.animationName==='freshOut')event.target.remove();
     if(event.animationName==='deal')b.classList.remove('arrive','mutate');
    });
   }else{
    b.className='action slotempty';
    b.innerHTML='<span class="glyph">'+glyph(s.pending?.c.id)+'</span><span class="action-name">使用中</span>';
   }
   if(el)el.replaceWith(b);else root.append(b);
   el=b;
  }
  el.disabled=!live||!c;
 }
 for(let id of ['basicBoke','basicPass']){
  const b=$(id);b.disabled=!live;
  b.classList.toggle('active',!!(id==='basicPass'&&s.flowRequested||s.pending?.fixed&&s.pending.c.id===id));
 }
 desk.dataset.state=state;
 if(state!==prev){
  if(state==='ready'&&s.lastCue!==s.turn){s.lastCue=s.turn;chime('ready')}
  if(!live&&!paused&&s.phase!=='reaction')root.querySelectorAll('.fresh-mark').forEach(node=>node.remove());
 }
 $('cardnotice').textContent=s.cardNotice||'';
}
function finish(){if(s.ended)return;stopVoice();s.ended=true;paused=true;let unfinished=s.pending&&s.phase!=='reaction';if(unfinished){if(!s.pending.fixed)s.discard.push(s.pending.c);s.pending=null}run.memories[run.stage]=s.history.map(({id,line,reply,fit,deviation,gain})=>({id,line,reply,fit,deviation,gain}));run.results.push(stageReport());run.lastTraining=run.results.at(-1);logResult(run,run.lastTraining);s.feedback='＼ 終演・拍手 ／';s.feedbackKind='good';render();revealResult()}
function buildReplayFrames(events){
 let turn=null,options=[],choice=null,result=null,dialogue=[];
 return events.map(e=>{
  if(e.turn!==turn){turn=e.turn;options=[];choice=null;result=null;}
  if(e.type==='speech'){dialogue=[...dialogue,e.u].slice(-2);if(e.options)options=e.options;}
  if(e.type==='choice'){choice=e.choice;options=choice.options;result=null;}
  if(e.type==='result')result=e.result;
  const hold=e.type==='speech'?(e.u.cut&&Number.isFinite(e.u.cutAt)?clamp(e.u.cutAt+.15,.75,e.u.plan.hold):e.u.plan.hold):e.type==='choice'?1.15:3.8;
  return {...e,options,choice,result,dialogue:[...dialogue],hold};
 })
}
function openReplay(turn=-1,inspect=false){
 const frames=buildReplayFrames(s.replayEvents);
 if(!frames.length)return;
 modal(`<div class="rep-header"><div><div class="eyebrow">REPLAY</div><h2>漫才の振り返り</h2><div class="rep-sub">${esc(s.pack.title)} ／ ${venues[run.stage].name}</div></div><button class="quiet" id="repSheet">ターン別の点</button><button class="quiet" id="repBack">結果に戻る</button></div>
 <div class="rep-controls">
  <button id="repPlay" class="rep-play">❚❚ 一時停止</button><button id="repPrev" class="quiet" aria-label="前のターン">‹ 前のターン</button><button id="repNext" class="quiet" aria-label="次のターン">次のターン ›</button>
  <label class="rep-speed">速度 <select id="repSpeed"><option value=".75">0.75倍</option><option value="1" selected>1倍</option><option value="1.5">1.5倍</option><option value="2">2倍</option></select></label>
  <button id="repVoice" class="quiet">音 ${sound?'ON':'OFF'}</button>
 </div>
 <button type="button" class="quiet" id="ivWatch" aria-pressed="false">点数と手札を隠す</button>
 <div class="rep-progress"><input id="repSeek" type="range" min="0" max="${frames.length-1}" value="0" aria-label="再生位置"><span id="repPosition"></span></div>
 <div class="rep-grid">
  <div class="rep-main">
   <div class="stage rep-stage" id="repStage"><div class="row stagetop"><b id="repTopic"></b><span id="repTurn"></span></div><div class="dialogue" id="repDialogue" aria-live="polite"></div>
    <div class="actors"><div class="actor" id="repActorL"><img src="${sprite(run.duo.boke)}" alt=""><label>${actorName('L')}</label></div><div class="stand"></div><div class="actor right" id="repActorR"><img src="${sprite(run.duo.partner)}" alt=""><label>${actorName('R')}</label></div></div>
    <div class="crowd" id="repCrowd">${Array.from({length:24},()=>'<i></i>').join('')}</div><div class="reaction" id="repReaction"></div>
    <div class="feedback" id="repFeedback"></div>
   </div>
   <button id="repMini" hidden></button><section class="rep-options"><div class="row"><h3>その時の選択肢</h3><span id="repChoiceStatus"></span></div><div id="repOptions"></div></section>
  </div>
  <aside class="rep-analysis">
   <div class="rep-sum"><span>累計 笑いポイント</span><b id="repScore">0</b><small id="repStageTarget"></small></div>
   ${replaySummary()}
   <div class="rep-detail" id="repDetail"></div>
   <div class="rep-air"><div class="rep-air-title">会場の空気</div><div id="repMeters"></div></div>
  </aside>
 </div>`,'review');
 $('modal').classList.add('replay-modal');
 replay={frames,index:0,left:0,speed:1,playing:true,ended:false};
 $('repBack').onclick=()=>showResult();
 $('ivWatch').onclick=()=>{
  const on=$('modal').classList.toggle('iv-watch');
  $('ivWatch').textContent=on?'点数と手札を表示':'点数と手札を隠す';
  $('ivWatch').setAttribute('aria-pressed',String(on));
 };
 $('repPlay').onclick=toggleReplay;
 $('repPrev').onclick=()=>seekReplayTurn(-1);
 $('repNext').onclick=()=>seekReplayTurn(1);
 $('repSpeed').onchange=e=>{replay.speed=Number(e.target.value)||1;};
 $('repSeek').oninput=e=>{replay.ended=false;$('modal').classList.remove('ledger');$('repSheet').textContent='ターン別の点';replayGoto(Number(e.target.value));};
 $('repVoice').onclick=()=>{setAudio(!sound);if(sound&&replay.playing)playReplayVoice()};
 syncSound();
 initSheet();
 if(inspect){gotoScore(turn);return}
 replayGoto(typeof turn==='number'&&turn>=0?Math.max(0,frames.findIndex(f=>f.turn===turn)):0)
}
function replayTurnLabel(turn){return turn<0?'導入':turn>=TOTAL_TURNS?'終演':'TURN '+String(turn+1).padStart(2,'0')+' / '+TOTAL_TURNS}
function replayControls(){
 const r=replay;if(!r)return;const f=r.frames[r.index];
 $('repPlay').textContent=r.ended?'↻ 最初から再生':r.playing?'❚❚ 一時停止':'▶ 再生';
 $('repSeek').value=r.index;$('repPosition').textContent=(r.index+1)+' / '+r.frames.length+(r.ended?'　再生完了':'');
 const ledger=$('modal').classList.contains('ledger');
 $('repPrev').disabled=f.turn===(ledger?0:r.frames[0].turn);$('repNext').disabled=f.turn===(ledger?TOTAL_TURNS-1:r.frames.at(-1).turn);
}
function replayGoto(index){
 if(!replay)return;
 let r=replay;r.index=clamp(Math.round(index),0,r.frames.length-1);r.left=r.frames[r.index].hold;r.ended=false;
 stopVoice();renderReplayFrame(true);replayControls();if(r.playing)playReplayVoice()
}
function playReplayVoice(){
 let f=replay?.frames[replay.index];if(f?.type==='speech')say(spoken(f.u),f.u.who==='R',Math.min(1.8,replay.speed))
}
function toggleReplay(){
 let r=replay;if(!r)return;
 if(!r.playing){$('modal').classList.remove('ledger');$('repSheet').textContent='ターン別の点'}
 if(r.ended){r.playing=true;replayGoto(0);return}
 r.playing=!r.playing;
 if(!r.playing){stopVoice();renderReplayFrame()}else {const f=r.frames[r.index];
  if(r.seekPaused){r.left=f.hold;renderReplayFrame(true)}else renderReplayFrame();
  playReplayVoice()}
 replayControls()
}
function seekReplayTurn(direction){
 if(!replay)return;let r=replay,turn=r.frames[r.index].turn+direction;
 if($('modal').classList.contains('ledger')&&turn>=0&&turn<TOTAL_TURNS){gotoScore(turn);return}
 let index=r.frames.findIndex(f=>f.turn===turn);
 if(index>=0)replayGoto(index)
}
function replayTick(dt){
 let r=replay;if(!r||!r.playing||r.ended)return;
 const f=r.frames[r.index];
 const elapsed=f.hold-r.left+dt*r.speed;
 r.left=f.hold-(f.type==='speech'?writeLetters($('repDialogue'),elapsed):elapsed);
 if(r.left>0)return;
 if(r.index<r.frames.length-1)replayGoto(r.index+1);
 else{r.playing=false;r.ended=true;stopVoice();renderReplayFrame();replayControls();}
}
function replaySigned(n){return n>0?'+'+n:n<0?'−'+Math.abs(n):'0'}
function replayMeter(name,key,css,board,result){
 let now=Math.round(board[key]),before=result?Math.round(result.before[key]):now,after=result?Math.round(result.after[key]):now,delta=after-before;
 return `<div class="rep-meter"><div class="row"><span>${name}</span><b>${result?`${before} → ${after} <em class="${delta>0?'rep-pos':delta<0?'rep-neg':''}">${replaySigned(delta)}</em>`:now}</b></div><div class="track"><div class="fill ${css}" style="width:${board[key]}%"></div></div></div>`
}
function replayCards(f){
 if(!f.options.length)return '<div class="rep-empty">この場面では行動選択はありません。</div>';
 const card=x=>`<div class="rep-card ${f.choice?.chosen?.key===x.key?'chosen':''} ${x.empty?'empty-card':''} ${x.special?'special-card':''}" data-key="${x.key}"><span class="rep-glyph">${glyph(x.id)}</span><span>${esc(x.label)}${x.intent&&x.intent!=='今だけ'?'<small class="rep-aim">'+esc(x.intent)+'</small>':''}</span>${f.choice?.chosen?.key===x.key?'<small class="rep-selected">選択</small>':''}</div>`;
 return `<div class="rep-basic">${f.options.filter(x=>x.fixed).map(card).join('')}</div><div class="rep-hand">${f.options.filter(x=>!x.fixed).map(card).join('')}</div>`
}
function renderReplayFrame(redraw=false){
 if(!replay)return;let r=replay,f=r.frames[r.index],b=f.board,res=f.result;
 $('repTopic').textContent=f.topic||s.pack.title;$('repTurn').textContent=replayTurnLabel(f.turn);
 if(redraw)r.seekPaused=!r.playing;
 displayDialogue($('repDialogue'),f.dialogue,f.type==='speech'&&!r.seekPaused,redraw&&f.type==='speech');
 const speaker=f.type==='speech'&&r.playing?f.u.who:'';
 $('repActorL').className='actor '+(f.pose||'')+(speaker==='L'?' speaking':'');
 $('repActorR').className='actor right'+(speaker==='R'?' speaking':'');
 stagePoses(f);
 $('repCrowd').className='crowd '+(b.laugh>=65?'hot':b.laugh>=25?'warm':'');$('repStage').classList.toggle('hot',b.laugh>=78);$('repStage').classList.toggle('opening',f.turn<0);
 $('repReaction').textContent=f.turn<0||f.turn>=TOTAL_TURNS?'＼ パチパチパチ ／':b.laugh>=80?'＼ ドッハハハハ！！ ／':b.laugh>=54?'＼ ワハハハ！ ／':b.laugh>=25?'クスクス……':b.tension>65&&b.expect<42?'……ざわ……':'…………';
 if(window.festival)window.audience.show($('repStage'),f.type==='result'?res:null,b.laugh,f.turn,!replay.playing);
 $('repFeedback').textContent=res?res.tag:f.choice?'選択：'+f.choice.chosen.label:f.turn<0?'挨拶・ネタの導入':f.turn>=TOTAL_TURNS?'＼ 終演・拍手 ／':'相方の話にどう返す？';
 $('repFeedback').className='feedback '+(res?(res.bad?'bad':'good'):'');
 $('repChoiceStatus').textContent=f.choice?'選択：'+f.choice.chosen.label:f.options.length?'選択前':'';
 $('repOptions').innerHTML=replayCards(f);
 $('repScore').textContent=b.score+'点';
 $('repMeters').innerHTML=replayMeter('笑い','laugh','laughfill',b,res)+replayMeter('ズレ','tension','tensionfill',b,res)+replayMeter('期待','expect','expectfill',b,res);
 showSheet(f);
}

function reward(i){
 if(modalMode!=='reward'||!run.bonus)return;
 const r=run.bonus[i];
 if(!r)return;
 const title=D(r.id||run.deck[r.idx].id).n;
 run.bonusText='「'+title+'」を'+({add:'追加',upgrade:'強化',remove:'デッキから削除'})[r.type]+'しました';
 if(r.type==='add')run.deck.push({id:r.id,level:0});
 if(r.type==='upgrade')run.deck[r.idx].level++;
 if(r.type==='remove')run.deck.splice(r.idx,1);
 run.bonus=null;
 chime('buy');showLobby()
}
