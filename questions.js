// JLPT N2 文字語彙 問題6 — 語彙の使い方（用法）問題バンク
// 全42問。各問題の正解は 1〜4（options の 1-based index）。
// 例文中の <u>〜</u> が題目詞、<ruby>〜<rt>〜</rt></ruby> が N2 外語の振り仮名。
const QUESTIONS = [
  {
    id: 1,
    word: "目立つ",
    kana: "めだつ",
    meaning: "顯眼、醒目（僅用於視覺上引人注意）",
    options: [
      { text: "彼は背が高く、<ruby>人々<rt>ひとびと</rt></ruby>の中でもよく<u>目立つ</u>。", translation: "他個子高，在人群中很顯眼。" },
      { text: "遠くでサイレンの音が<u>目立って</u>、眠れなかった。", translation: "遠處的警笛聲很突出，睡不著。" },
      { text: "このスープは塩が多く、味が<u>目立つ</u>。", translation: "這碗湯鹽放很多，味道很突出。" },
      { text: "彼女の<ruby>香水<rt>こうすい</rt></ruby>の匂いが<ruby>部屋中<rt>へやじゅう</rt></ruby>に<u>目立った</u>。", translation: "她的香水味在整個房間裡很顯眼。" }
    ],
    answer: 1,
    explanation: "「<ruby>目立つ<rt>めだつ</rt></ruby>」只用來形容視覺上與眾不同、引人注目。聲音要用「<ruby>響く<rt>ひびく</rt></ruby>／<ruby>聞こえる<rt>きこえる</rt></ruby>」，味道要用「<ruby>効く<rt>きく</rt></ruby>／しみる」，氣味要用「<ruby>匂う<rt>におう</rt></ruby>／<ruby>漂う<rt>ただよう</rt></ruby>」。因此選項2、3、4都是把「<ruby>目立つ<rt>めだつ</rt></ruby>」用在不適合的感官上。"
  },
  {
    id: 2,
    word: "単純",
    kana: "たんじゅん",
    meaning: "單純、簡單（想法或結構；也可用「単純に」表示「不加思考地」）",
    options: [
      { text: "相手の話も聞かずに、彼は<u>単純に</u>信じてしまった。", translation: "連對方的話都沒聽，他就單純地相信了。" },
      { text: "来年の予定はまだ<u>単純に</u>決まっていない。", translation: "明年的計畫還沒單純地決定下來。" },
      { text: "この料理は味が<u>単純</u>で、子どもには不人気だ。", translation: "這道菜味道單純，不受小孩歡迎。" },
      { text: "彼女は<u>単純</u>な<ruby>服装<rt>ふくそう</rt></ruby>で、パーティーに現れた。", translation: "她穿著單純的服裝出現在派對上。" }
    ],
    answer: 1,
    explanation: "「<ruby>単純<rt>たんじゅん</rt></ruby>」指想法天真或結構簡單；「<ruby>単純<rt>たんじゅん</rt></ruby>に」意為「單純地、不深入思考地」。不能用來表示「大致、尚未決定」（應說「まだ<ruby>決まっていない<rt>きまっていない</rt></ruby>／<ruby>大まかに<rt>おおまかに</rt></ruby>」），也不能形容味道或服裝（應說「<ruby>薄い<rt>うすい</rt></ruby>／<ruby>地味<rt>じみ</rt></ruby>」）。"
  },
  {
    id: 3,
    word: "発揮",
    kana: "はっき",
    meaning: "發揮、展現（實力、能力、威力等）",
    options: [
      { text: "彼は<ruby>本番<rt>ほんばん</rt></ruby>で<ruby>実力<rt>じつりょく</rt></ruby>を十分に<u>発揮</u>した。", translation: "他在正式場合充分發揮了實力。" },
      { text: "会議で新しい<ruby>企画<rt>きかく</rt></ruby>が<u>発揮</u>され、活発な議論が行われた。", translation: "會議中新的企畫被發揮，進行了熱烈的討論。" },
      { text: "<ruby>台風<rt>たいふう</rt></ruby>の影響で、電車のダイヤが大きく<u>発揮</u>した。", translation: "受颱風影響，電車時刻表大幅發揮了。" },
      { text: "彼女の演技は観客に感動を<u>発揮</u>した。", translation: "她的演技帶給觀眾感動「發揮」。" }
    ],
    answer: 1,
    explanation: "「<ruby>発揮<rt>はっき</rt></ruby>」是把自己擁有的能力、實力、威力實際展現出來，常見搭配有「<ruby>実力<rt>じつりょく</rt></ruby>を<ruby>発揮<rt>はっき</rt></ruby>する」「<ruby>威力<rt>いりょく</rt></ruby>を<ruby>発揮<rt>はっき</rt></ruby>する」。企畫要說「<ruby>発表される<rt>はっぴょうされる</rt></ruby>／<ruby>提案される<rt>ていあんされる</rt></ruby>」，時刻表要說「<ruby>乱れる<rt>みだれる</rt></ruby>」，感動要說「<ruby>与える<rt>あたえる</rt></ruby>／<ruby>呼ぶ<rt>よぶ</rt></ruby>」。"
  },
  {
    id: 4,
    word: "役目",
    kana: "やくめ",
    meaning: "職責、任務、角色（應盡的責任或功能）",
    options: [
      { text: "部下に仕事を教えるのは、<ruby>課長<rt>かちょう</rt></ruby>の<u>役目</u>だ。", translation: "教導下屬工作是科長的職責。" },
      { text: "次の<ruby>公演<rt>こうえん</rt></ruby>で、私は医者の<u>役目</u>を演じる。", translation: "下次公演我扮演醫生的「役目」。" },
      { text: "健康のために、毎朝散歩するのが<u>役目</u>になっている。", translation: "為了健康，每天早上散步變成了「役目」。" },
      { text: "彼は忙しくて、約束の<u>役目</u>を忘れてしまった。", translation: "他很忙，忘了約定的「役目」。" }
    ],
    answer: 1,
    explanation: "「<ruby>役目<rt>やくめ</rt></ruby>」指被交付的任務、職責或功能，如「<ruby>役目<rt>やくめ</rt></ruby>を<ruby>果たす<rt>はたす</rt></ruby>」。演員扮演的角色是「<ruby>役<rt>やく</rt></ruby>（やく）」，不是「<ruby>役目<rt>やくめ</rt></ruby>」；習慣性行為要用「<ruby>日課<rt>にっか</rt></ruby>／<ruby>習慣<rt>しゅうかん</rt></ruby>」；忘記約定直接說「<ruby>約束<rt>やくそく</rt></ruby>を<ruby>忘れる<rt>わすれる</rt></ruby>」。"
  },
  {
    id: 5,
    word: "気配",
    kana: "けはい",
    meaning: "跡象、氣息（間接感覺到的徵兆）",
    options: [
      { text: "誰かが<ruby>背後<rt>はいご</rt></ruby>にいる<u>気配</u>がして、思わず振り返った。", translation: "感覺背後有人，忍不住回頭看。" },
      { text: "彼がうそをついている<u>気配</u>が、<ruby>証拠<rt>しょうこ</rt></ruby>ではっきりした。", translation: "他說謊的「氣配」被證據證實了。" },
      { text: "彼女の怒りの<u>気配</u>が、表情にはっきり現れた。", translation: "她的怒氣「氣配」清楚地表現在臉上。" },
      { text: "地震の<u>気配</u>を、テレビの<ruby>速報<rt>そくほう</rt></ruby>で知った。", translation: "從電視快報得知地震的「氣配」。" }
    ],
    answer: 1,
    explanation: "「<ruby>気配<rt>けはい</rt></ruby>」指不是直接看到，而是隱約感覺到的徵兆，如「<ruby>気配<rt>けはい</rt></ruby>がする」「<ruby>気配<rt>けはい</rt></ruby>を<ruby>消す<rt>けす</rt></ruby>」。已被證據證實、表現在表情上、經由快報得知都屬於明確資訊，不適合用「<ruby>気配<rt>けはい</rt></ruby>」。"
  },
  {
    id: 6,
    word: "扱う",
    kana: "あつかう",
    meaning: "處理、對待、經營（商品、人物、問題等）",
    options: [
      { text: "この店は<ruby>輸入品<rt>ゆにゅうひん</rt></ruby>の服を<u>扱う</u>。", translation: "這家店經營進口服飾。" },
      { text: "彼は毎朝、車を<u>扱っ</u>て会社へ行く。", translation: "他每天早上「處理」車子去公司。" },
      { text: "この薬は一日三回、食後に<u>扱う</u>。", translation: "這個藥一天三次，飯後「處理」。" },
      { text: "彼は上司に<u>扱わ</u>れて、昇進した。", translation: "他被上司「處理」，升職了。" }
    ],
    answer: 1,
    explanation: "「<ruby>扱う<rt>あつかう</rt></ruby>」用於買賣商品、對待人、處理問題或操作機器，如「<ruby>商品<rt>しょうひん</rt></ruby>を<ruby>扱う<rt>あつかう</rt></ruby>」「<ruby>客<rt>きゃく</rt></ruby>を<ruby>扱う<rt>あつかう</rt></ruby>」。吃藥要用「<ruby>服用する<rt>ふくようする</rt></ruby>／<ruby>飲む<rt>のむ</rt></ruby>」，開車要用「<ruby>運転する<rt>うんてんする</rt></ruby>」，受到上司賞識要用「<ruby>評価される<rt>ひょうかされる</rt></ruby>／<ruby>可愛がられる<rt>かわいがられる</rt></ruby>」。"
  },
  {
    id: 7,
    word: "こだわる",
    kana: "こだわる",
    meaning: "講究、執著於（對特定事物有強烈偏好）",
    options: [
      { text: "彼はコーヒーの味に<u>こだわり</u>を持っている。", translation: "他對咖啡的味道很講究。" },
      { text: "彼女は<u>こだわって</u>日本語を勉強している。", translation: "她「執著地」學日語。" },
      { text: "事故の原因が複雑に<u>こだわって</u>いる。", translation: "事故原因複雜地「執著」。" },
      { text: "彼は<u>こだわって</u>友達を助けた。", translation: "他「執著地」幫了朋友。" }
    ],
    answer: 1,
    explanation: "「こだわる」指對某件事有執著、講究，如「<ruby>味<rt>あじ</rt></ruby>にこだわる」「<ruby>細部<rt>さいぶ</rt></ruby>にこだわる」。熱心學習要用「<ruby>熱心に<rt>ねっしんに</rt></ruby>」，情況複雜要用「<ruby>複雑に<rt>ふくざつに</rt></ruby>／<ruby>絡み合って<rt>からみあって</rt></ruby>」，主動幫忙要用「<ruby>進んで<rt>すすんで</rt></ruby>」。"
  },
  {
    id: 8,
    word: "落ち着く",
    kana: "おちつく",
    meaning: "冷靜下來、安定、沉穩（也可用於顏色樸素）",
    options: [
      { text: "試験の前は緊張したが、問題を見て気持ちが<u>落ち着い</u>た。", translation: "考前很緊張，但看到題目後心情冷靜下來了。" },
      { text: "彼女は怒りで、気持ちが<u>落ち着い</u>た。", translation: "她因為生氣，心情「冷靜下來」了。" },
      { text: "彼は毎日遅くまで働き、体が<u>落ち着い</u>た。", translation: "他每天工作到很晚，身體「安定」了。" },
      { text: "この料理は味が<u>落ち着い</u>ていて、まずい。", translation: "這道菜味道「沉穩」，很難吃。" }
    ],
    answer: 1,
    explanation: "「<ruby>落ち着く<rt>おちつく</rt></ruby>」指心情平靜、情況穩定，或顏色、味道給人沉穩的感覺（多為正面）。生氣時心情是「<ruby>高ぶる<rt>たかぶる</rt></ruby>」，疲勞要用「<ruby>疲れる<rt>つかれる</rt></ruby>」，味道不好要直接說「まずい／<ruby>薄い<rt>うすい</rt></ruby>」。"
  },
  {
    id: 9,
    word: "果たす",
    kana: "はたす",
    meaning: "履行、達成（任務、職責、目的等）",
    options: [
      { text: "彼はリーダーとして重要な<ruby>役割<rt>やくわり</rt></ruby>を<u>果たし</u>た。", translation: "他作為領導者發揮了重要作用。" },
      { text: "彼は長い<ruby>入院<rt>にゅういん</rt></ruby>生活と<u>果たし</u>て、やっと<ruby>退院<rt>たいいん</rt></ruby>した。", translation: "他與長期的住院生活「履行」，終於出院了。" },
      { text: "彼女は朝食を<u>果たし</u>て、すぐ出かけた。", translation: "她「履行」了早餐，馬上出門。" },
      { text: "彼は柔らかい椅子に<u>果たし</u>て、新聞を読んだ。", translation: "他「履行」在柔軟的椅子上看報紙。" }
    ],
    answer: 1,
    explanation: "「<ruby>果たす<rt>はたす</rt></ruby>」是「實際執行並完成任務、職責、目的」，如「<ruby>役割<rt>やくわり</rt></ruby>を<ruby>果たす<rt>はたす</rt></ruby>」「<ruby>目的<rt>もくてき</rt></ruby>を<ruby>果たす<rt>はたす</rt></ruby>」。與疾病對抗要用「<ruby>闘う<rt>たたかう</rt></ruby>」，吃早餐要用「<ruby>済ませる<rt>すませる</rt></ruby>／<ruby>食べる<rt>たべる</rt></ruby>」，坐在椅子上要用「<ruby>座る<rt>すわる</rt></ruby>」。"
  },
  {
    id: 10,
    word: "及ぼす",
    kana: "およぼす",
    meaning: "帶來、造成（影響、損害等，他動詞）",
    options: [
      { text: "<ruby>睡眠不足<rt>すいみんふそく</rt></ruby>は健康に悪<ruby>影響<rt>えいきょう</rt></ruby>を<u>及ぼす</u>。", translation: "睡眠不足對健康造成不良影響。" },
      { text: "彼は声を<u>及ぼし</u>て、みんなに呼びかけた。", translation: "他「造成」聲音，呼喚大家。" },
      { text: "彼は努力を<u>及ぼし</u>て、試験に合格した。", translation: "他「造成」努力，通過了考試。" },
      { text: "彼は病気を家族に<u>及ぼし</u>て、心配した。", translation: "他把疾病「造成」給家人，很擔心。" }
    ],
    answer: 1,
    explanation: "「<ruby>及ぼす<rt>およぼす</rt></ruby>」是他動詞，表示把影響、損害等施加給對方，如「<ruby>影響<rt>えいきょう</rt></ruby>を<ruby>及ぼす<rt>およぼす</rt></ruby>」「<ruby>被害<rt>ひがい</rt></ruby>を<ruby>及ぼす<rt>およぼす</rt></ruby>」。自動詞「<ruby>及ぶ<rt>およぶ</rt></ruby>」表示範圍擴及。呼喊要用「<ruby>声<rt>こえ</rt></ruby>をかける」，努力要用「<ruby>努力<rt>どりょく</rt></ruby>を<ruby>尽くす<rt>つくす</rt></ruby>」，疾病傳給家人要用「<ruby>病気<rt>びょうき</rt></ruby>を<ruby>移す<rt>うつす</rt></ruby>」。"
  },
  {
    id: 11,
    word: "浴びる",
    kana: "あびる",
    meaning: "淋浴、沐浴；承受（光線、批判等）",
    options: [
      { text: "彼は朝、シャワーを<u>浴び</u>てから出かける。", translation: "他早上淋浴後出門。" },
      { text: "彼女は新しい服を<u>浴び</u>て、パーティーへ行った。", translation: "她「沐浴」新衣服去派對。" },
      { text: "彼は<ruby>香水<rt>こうすい</rt></ruby>を<u>浴び</u>すぎて、周りが驚いた。", translation: "他「沐浴」太多香水，周圍的人都驚訝。" },
      { text: "彼は暗い部屋で、太陽の光を<u>浴び</u>た。", translation: "他在黑暗的房間裡沐浴陽光。" }
    ],
    answer: 1,
    explanation: "「<ruby>浴びる<rt>あびる</rt></ruby>」是用來表示全身承受水、光、批判等，如「シャワーを<ruby>浴びる<rt>あびる</rt></ruby>」「<ruby>批判<rt>ひはん</rt></ruby>を<ruby>浴びる<rt>あびる</rt></ruby>」。穿衣服要用「<ruby>着る<rt>きる</rt></ruby>」，擦香水要用「つける」，在暗室晒太陽在前後文上也矛盾。"
  },
  {
    id: 12,
    word: "被る",
    kana: "かぶる",
    meaning: "戴（帽子等）；蒙受（損害、損失）",
    options: [
      { text: "彼は帽子を<u>被っ</u>て、外に出た。", translation: "他戴著帽子出門了。" },
      { text: "彼女はコートを<u>被っ</u>て、寒さをしのいだ。", translation: "她「戴」大衣禦寒。" },
      { text: "会社は大きな<ruby>利益<rt>りえき</rt></ruby>を<u>被っ</u>た。", translation: "公司蒙受了巨大的「利益」。" },
      { text: "彼は靴を<u>被っ</u>て、走り出した。", translation: "他「戴」著鞋跑出去。" }
    ],
    answer: 1,
    explanation: "「<ruby>被る<rt>かぶる</rt></ruby>」用於把帽子等戴在頭上，或表示蒙受損害、損失，如「<ruby>被害<rt>ひがい</rt></ruby>を<ruby>被る<rt>かぶる</rt></ruby>」。衣服要用「<ruby>着る<rt>きる</rt></ruby>」，鞋子要用「<ruby>履く<rt>はく</rt></ruby>」，利益要用「<ruby>得る<rt>える</rt></ruby>」。"
  },
  {
    id: 13,
    word: "触れる",
    kana: "ふれる",
    meaning: "輕觸、碰到；提及（話題等）",
    options: [
      { text: "<ruby>展示品<rt>てんじひん</rt></ruby>は壊れやすいので、<u>触れ</u>ないでください。", translation: "展示品容易損壞，請勿觸摸。" },
      { text: "彼は車を<u>触れ</u>て、運転した。", translation: "他「輕觸」車子後開車。" },
      { text: "彼女は本を<u>触れ</u>て、読み始めた。", translation: "她「輕觸」書後開始讀。" },
      { text: "彼はボタンを<u>触れ</u>て、機械を動かした。", translation: "他「輕觸」按鈕啟動了機器。" }
    ],
    answer: 1,
    explanation: "「<ruby>触れる<rt>ふれる</rt></ruby>」指輕輕碰到表面，或提到某個話題，如「<ruby>話題<rt>わだい</rt></ruby>に<ruby>触れる<rt>ふれる</rt></ruby>」。實際操作機械要說「ボタンを<ruby>押す<rt>おす</rt></ruby>」，開車要說「<ruby>運転する<rt>うんてんする</rt></ruby>」，翻書要說「ページをめくる」。"
  },
  {
    id: 14,
    word: "訪れる",
    kana: "おとずれる",
    meaning: "造訪（地點）；（時機）來臨",
    options: [
      { text: "彼は初めて京都を<u>訪れ</u>た。", translation: "他第一次造訪京都。" },
      { text: "彼は古い友人を<u>訪れ</u>て、昔の話をした。", translation: "他「造訪」老朋友，聊了往事。" },
      { text: "彼女は<ruby>合格<rt>ごうかく</rt></ruby>の知らせを<u>訪れ</u>た。", translation: "她「造訪」了合格的通知。" },
      { text: "彼は午後、駅に<u>訪れ</u>て電車を待った。", translation: "他下午「造訪」車站等電車。" }
    ],
    answer: 1,
    explanation: "「<ruby>訪れる<rt>おとずれる</rt></ruby>」主要用於造訪地點，或表示時間、季節的到來，如「<ruby>春<rt>はる</rt></ruby>が<ruby>訪れる<rt>おとずれる</rt></ruby>」。拜訪人要用「<ruby>訪ねる<rt>たずねる</rt></ruby>」，消息要用「<ruby>届く<rt>とどく</rt></ruby>／<ruby>受け取る<rt>うけとる</rt></ruby>」，到車站要用「<ruby>着く<rt>つく</rt></ruby>／<ruby>行く<rt>いく</rt></ruby>」。"
  },
  {
    id: 15,
    word: "寄る",
    kana: "よる",
    meaning: "順路拜訪、稍微停留（途中順便去某處）",
    options: [
      { text: "彼は<ruby>帰り道<rt>かえりみち</rt></ruby>、コンビニに<u>寄っ</u>て、牛乳を買った。", translation: "他回家的路上順便去便利商店買了牛奶。" },
      { text: "彼女は毎晩、家に<u>寄っ</u>て、寝る。", translation: "她每晚「順路去」家裡睡覺。" },
      { text: "彼は海に<u>寄っ</u>て、泳いだ。", translation: "他「順路去」海邊游泳。" },
      { text: "彼女は友達に<u>寄っ</u>て、相談した。", translation: "她「順路去」朋友那裡商量。" }
    ],
    answer: 1,
    explanation: "「<ruby>寄る<rt>よる</rt></ruby>」表示在前往某地的途中短暫停留、順便去，如「<ruby>駅<rt>えき</rt></ruby>に<ruby>寄る<rt>よる</rt></ruby>」「<ruby>寄り道<rt>よりみち</rt></ruby>する」。回家要用「<ruby>帰る<rt>かえる</rt></ruby>」，去海邊要用「<ruby>行く<rt>いく</rt></ruby>」，找朋友商量要用「<ruby>相談する<rt>そうだんする</rt></ruby>／<ruby>訪ねる<rt>たずねる</rt></ruby>」。"
  },
  {
    id: 16,
    word: "整える",
    kana: "ととのえる",
    meaning: "整理、調整、準備妥當（使混亂的東西變整齊）",
    options: [
      { text: "彼は出かける前に、髪を<u>整え</u>た。", translation: "他出門前整理了頭髮。" },
      { text: "彼女はケーキを<u>整え</u>て、食べた。", translation: "她「整理」蛋糕後吃了。" },
      { text: "彼は時間を<u>整え</u>て、待った。", translation: "他「整理」時間等待。" },
      { text: "彼女は服を<u>整え</u>て、暖かくした。", translation: "她「整理」衣服取暖。" }
    ],
    answer: 1,
    explanation: "「<ruby>整える<rt>ととのえる</rt></ruby>」是把頭髮、服裝、資料、準備等整理調整到適當狀態，如「<ruby>髪<rt>かみ</rt></ruby>を<ruby>整える<rt>ととのえる</rt></ruby>」「<ruby>準備<rt>じゅんび</rt></ruby>を<ruby>整える<rt>ととのえる</rt></ruby>」。吃蛋糕要用「<ruby>食べる<rt>たべる</rt></ruby>」，時間要用「<ruby>調整する<rt>ちょうせいする</rt></ruby>／<ruby>守る<rt>まもる</rt></ruby>」，保暖要用「<ruby>着る<rt>きる</rt></ruby>」。"
  },
  {
    id: 17,
    word: "揃える",
    kana: "そろえる",
    meaning: "備齊、使一致、使整齊（把同類物品全部集中或對齊）",
    options: [
      { text: "彼は新しい<ruby>道具<rt>どうぐ</rt></ruby>を<u>揃え</u>て、仕事を始めた。", translation: "他備齊了新工具後開始工作。" },
      { text: "彼女は料理を<u>揃え</u>て、客に出した。", translation: "她「備齊」料理端給客人。" },
      { text: "彼は時間を<u>揃え</u>て、待ち合わせた。", translation: "他「備齊」時間相約見面。" },
      { text: "彼女は本を<u>揃え</u>て、読んだ。", translation: "她「備齊」書後讀了。" }
    ],
    answer: 1,
    explanation: "「<ruby>揃える<rt>そろえる</rt></ruby>」是將同類物品全部集齊或使左右、顏色一致，如「<ruby>道具<rt>どうぐ</rt></ruby>を<ruby>揃える<rt>そろえる</rt></ruby>」「<ruby>靴<rt>くつ</rt></ruby>を<ruby>揃える<rt>そろえる</rt></ruby>」。做菜要用「<ruby>作る<rt>つくる</rt></ruby>」，相約時間要用「<ruby>時間<rt>じかん</rt></ruby>を<ruby>合わせる<rt>あわせる</rt></ruby>」，讀書要用「<ruby>読む<rt>よむ</rt></ruby>」。"
  },
  {
    id: 18,
    word: "荒れる",
    kana: "あれる",
    meaning: "（天氣、皮膚、言行為等）變得粗獷、惡劣、混亂",
    options: [
      { text: "<ruby>天気<rt>てんき</rt></ruby>が<u>荒れ</u>て、船が出られない。", translation: "天氣惡劣，船無法出航。" },
      { text: "彼は性格が<u>荒れ</u>て、みんなに好かれている。", translation: "他性格「惡劣」，大家都喜歡他。" },
      { text: "彼は部屋が<u>荒れ</u>て、片づけた。", translation: "他房間「惡劣」，打掃了。" },
      { text: "彼女は<ruby>予定<rt>よてい</rt></ruby>が<u>荒れ</u>て、がっかりした。", translation: "她行程「惡劣」，很失望。" }
    ],
    answer: 1,
    explanation: "「<ruby>荒れる<rt>あれる</rt></ruby>」用於天氣變壞、皮膚粗糙、言行粗暴等，如「<ruby>天気<rt>てんき</rt></ruby>が<ruby>荒れる<rt>あれる</rt></ruby>」「<ruby>肌<rt>はだ</rt></ruby>が<ruby>荒れる<rt>あれる</rt></ruby>」。性格溫和要用「<ruby>優しい<rt>やさしい</rt></ruby>」，房間凌亂要用「<ruby>散らかる<rt>ちらかる</rt></ruby>」，行程亂掉要用「<ruby>狂う<rt>くるう</rt></ruby>／<ruby>崩れる<rt>くずれる</rt></ruby>」。"
  },
  {
    id: 19,
    word: "乱れる",
    kana: "みだれる",
    meaning: "混亂、凌亂（頭髮、秩序、思緒等失去條理）",
    options: [
      { text: "彼女は風で髪が<u>乱れ</u>た。", translation: "她被風吹得頭髮凌亂。" },
      { text: "彼は<ruby>時計<rt>とけい</rt></ruby>が<u>乱れ</u>て、時間が分からない。", translation: "他手表「凌亂」，不知道時間。" },
      { text: "彼女は字が<u>乱れ</u>て、賞を取った。", translation: "她字「凌亂」，得了獎。" },
      { text: "彼は<ruby>道路<rt>どうろ</rt></ruby>が<u>乱れ</u>て、歩きにくい。", translation: "他道路「凌亂」，很難走。" }
    ],
    answer: 1,
    explanation: "「<ruby>乱れる<rt>みだれる</rt></ruby>」指頭髮、秩序、心情等變得沒有條理，如「<ruby>髪<rt>かみ</rt></ruby>が<ruby>乱れる<rt>みだれる</rt></ruby>」「<ruby>生活<rt>せいかつ</rt></ruby>が<ruby>乱れる<rt>みだれる</rt></ruby>」。時計故障要用「<ruby>止まる<rt>とまる</rt></ruby>／<ruby>狂う<rt>くるう</rt></ruby>」，字寫得好要用「<ruby>上手<rt>じょうず</rt></ruby>」，道路施工要用「<ruby>工事<rt>こうじ</rt></ruby>している」。"
  },
  {
    id: 20,
    word: "終える",
    kana: "おえる",
    meaning: "做完、結束（親自完成某項工作或學業）",
    options: [
      { text: "彼は夜遅くまで仕事を<u>終え</u>た。", translation: "他工作到很晚才做完。" },
      { text: "彼女は本を<u>終え</u>て、ベッドに入った。", translation: "她「做完」書後上床了。" },
      { text: "彼は大学を<u>終え</u>て、会社に<ruby>就職<rt>しゅうしょく</rt></ruby>した。", translation: "他「做完」大學後到公司就職。" },
      { text: "彼女は料理を<u>終え</u>て、出した。", translation: "她「做完」料理後端了出來。" }
    ],
    answer: 1,
    explanation: "「<ruby>終える<rt>おえる</rt></ruby>」表示自己動手把工作、學業等做到最後，如「<ruby>仕事<rt>しごと</rt></ruby>を<ruby>終える<rt>おえる</rt></ruby>」「<ruby>学業<rt>がくぎょう</rt></ruby>を<ruby>終える<rt>おえる</rt></ruby>」。讀完書要說「<ruby>読み終える<rt>よみおえる</rt></ruby>」，大學畢業要用「<ruby>卒業する<rt>そつぎょうする</rt></ruby>」，料理完成要用「できあがる」。"
  },
  {
    id: 21,
    word: "済ませる",
    kana: "すませる",
    meaning: "做完、解決（吃飯、辦事等）；也指湊合、將就",
    options: [
      { text: "彼は<ruby>朝食<rt>ちょうしょく</rt></ruby>を<u>済ませ</u>て、出かけた。", translation: "他吃完早餐後出門了。" },
      { text: "彼は質問に<u>済ませ</u>て、答えた。", translation: "他「解決」問題後回答了。" },
      { text: "彼女はお金を<u>済ませ</u>て、買い物した。", translation: "她「解決」錢後購物。" },
      { text: "彼はドアを<u>済ませ</u>て、閉めた。", translation: "他「解決」門後關上了。" }
    ],
    answer: 1,
    explanation: "「<ruby>済ませる<rt>すませる</rt></ruby>」用於把吃飯、手續、事情等事先處理完畢，如「<ruby>食事<rt>しょくじ</rt></ruby>を<ruby>済ませる<rt>すませる</rt></ruby>」「<ruby>手続き<rt>てつづき</rt></ruby>を<ruby>済ませる<rt>すませる</rt></ruby>」。回答問題要用「<ruby>答える<rt>こたえる</rt></ruby>」，付錢要用「<ruby>払う<rt>はらう</rt></ruby>」，關門要用「<ruby>閉める<rt>しめる</rt></ruby>」。"
  },
  {
    id: 22,
    word: "営む",
    kana: "いとなむ",
    meaning: "經營（店鋪、事業）；從事、過（生活）",
    options: [
      { text: "彼は小さな店を<u>営ん</u>でいる。", translation: "他經營著一家小店。" },
      { text: "彼女は毎日、散歩を<u>営ん</u>でいる。", translation: "她每天「經營」散步。" },
      { text: "彼女は子どもを<u>営ん</u>で、<ruby>教育<rt>きょういく</rt></ruby>した。", translation: "她「經營」孩子並教育。" },
      { text: "彼は時間を<u>営ん</u>で、待った。", translation: "他「經營」時間等待。" }
    ],
    answer: 1,
    explanation: "「<ruby>営む<rt>いとなむ</rt></ruby>」指持續經營店鋪、事業，或過著某種生活，如「<ruby>店<rt>みせ</rt></ruby>を<ruby>営む<rt>いとなむ</rt></ruby>」「<ruby>生活<rt>せいかつ</rt></ruby>を<ruby>営む<rt>いとなむ</rt></ruby>」。散步要用「する」，養育孩子要用「<ruby>育てる<rt>そだてる</rt></ruby>」，打發時間要用「<ruby>時間<rt>じかん</rt></ruby>をつぶす」。"
  },
  {
    id: 23,
    word: "催す",
    kana: "もよおす",
    meaning: "舉辦（集會、活動）；（情感）湧現",
    options: [
      { text: "彼はパーティーを<u>催し</u>た。", translation: "他舉辦了派對。" },
      { text: "彼女は料理を<u>催し</u>て、出した。", translation: "她「舉辦」料理端了出來。" },
      { text: "彼は<ruby>電話<rt>でんわ</rt></ruby>を<u>催し</u>て、連絡した。", translation: "他「舉辦」電話聯繫了。" },
      { text: "彼女は本を<u>催し</u>て、読んだ。", translation: "她「舉辦」書後讀了。" }
    ],
    answer: 1,
    explanation: "「<ruby>催す<rt>もよおす</rt></ruby>」用於舉辦聚會、活動，如「<ruby>集会<rt>しゅうかい</rt></ruby>を<ruby>催す<rt>もよおす</rt></ruby>」，也可用於「<ruby>笑い<rt>わらい</rt></ruby>を<ruby>催す<rt>もよおす</rt></ruby>」等感情自然湧現。做菜要用「<ruby>作る<rt>つくる</rt></ruby>」，打電話要用「かける」，讀書要用「<ruby>読む<rt>よむ</rt></ruby>」。"
  },
  {
    id: 24,
    word: "設ける",
    kana: "もうける",
    meaning: "設置、制定、新設（規則、制度、設備等）",
    options: [
      { text: "彼は新しい<ruby>規則<rt>きそく</rt></ruby>を<u>設け</u>た。", translation: "他制定了新規則。" },
      { text: "彼女は<ruby>机<rt>つくえ</rt></ruby>を<u>設け</u>て、勉強した。", translation: "她「制定」桌子學習。" },
      { text: "彼は家を<u>設け</u>て、住んだ。", translation: "他「制定」房子居住。" },
      { text: "彼女は<ruby>約束<rt>やくそく</rt></ruby>を<u>設け</u>て、待った。", translation: "她「制定」約定等待。" }
    ],
    answer: 1,
    explanation: "「<ruby>設ける<rt>もうける</rt></ruby>」是為某個目的新設規則、制度、設備、席位等，如「<ruby>規則<rt>きそく</rt></ruby>を<ruby>設ける<rt>もうける</rt></ruby>」「<ruby>会議<rt>かいぎ</rt></ruby>を<ruby>設ける<rt>もうける</rt></ruby>」。擺桌子要用「<ruby>置く<rt>おく</rt></ruby>」，蓋房子要用「<ruby>建てる<rt>たてる</rt></ruby>」，約定要用「<ruby>約束<rt>やくそく</rt></ruby>する」。"
  },
  {
    id: 25,
    word: "敷く",
    kana: "しく",
    meaning: "鋪設（棉被、地毯）；施行（制度等）",
    options: [
      { text: "彼は<ruby>床<rt>ゆか</rt></ruby>に<ruby>布団<rt>ふとん</rt></ruby>を<u>敷い</u>て、寝た。", translation: "他在地板上鋪好棉被睡了。" },
      { text: "彼女は本を<u>敷い</u>て、読んだ。", translation: "她「鋪」書後讀了。" },
      { text: "彼は会社に<ruby>電話<rt>でんわ</rt></ruby>を<u>敷い</u>た。", translation: "他向公司「鋪」了電話。" },
      { text: "彼女は料理を<u>敷い</u>て、出した。", translation: "她「鋪」料理端了出來。" }
    ],
    answer: 1,
    explanation: "「<ruby>敷く<rt>しく</rt></ruby>」指把棉被、地毯等平鋪開來，也可用於「<ruby>制度<rt>せいど</rt></ruby>を<ruby>敷く<rt>しく</rt></ruby>」。翻書要用「<ruby>開く<rt>あける</rt></ruby>」，打電話要用「かける」，擺放料理要用「<ruby>並べる<rt>ならべる</rt></ruby>」。"
  },
  {
    id: 26,
    word: "貼る",
    kana: "はる",
    meaning: "貼上、黏貼（紙、布等於表面）",
    options: [
      { text: "彼は<ruby>壁<rt>かべ</rt></ruby>にポスターを<u>貼っ</u>た。", translation: "他把海報貼在牆上。" },
      { text: "彼女は服にアイロンを<u>貼っ</u>た。", translation: "她在衣服上「貼」熨斗。" },
      { text: "彼は手に水を<u>貼っ</u>た。", translation: "他在手上「貼」水。" },
      { text: "彼女は紙に文字を<u>貼っ</u>た。", translation: "她在紙上「貼」文字。" }
    ],
    answer: 1,
    explanation: "「<ruby>貼る<rt>はる</rt></ruby>」是用來把紙、海報、膏藥等貼附在表面上，如「ポスターを<ruby>貼る<rt>はる</rt></ruby>」「<ruby>膏薬<rt>こうやく</rt></ruby>を<ruby>貼る<rt>はる</rt></ruby>」。熨衣服要用「アイロンをかける」，用水要用「<ruby>水<rt>みず</rt></ruby>をつける」，寫字要用「<ruby>書く<rt>かく</rt></ruby>」。"
  },
  {
    id: 27,
    word: "占める",
    kana: "しめる",
    meaning: "占據（比例、面積、位置等）",
    options: [
      { text: "<ruby>女性<rt>じょせい</rt></ruby>は<ruby>会社員<rt>かいしゃいん</rt></ruby>の半分を<u>占め</u>ている。", translation: "女性占公司職員的一半。" },
      { text: "彼は時間を<u>占め</u>て、待った。", translation: "他「占據」時間等待。" },
      { text: "彼女は部屋に<u>占め</u>て、住んだ。", translation: "她「占據」房間居住。" },
      { text: "彼は仕事を<u>占め</u>て、忙しい。", translation: "他「占據」工作，很忙。" }
    ],
    answer: 1,
    explanation: "「<ruby>占める<rt>しめる</rt></ruby>」表示占據一定的比例、面積或位置，如「<ruby>割合<rt>わりあい</rt></ruby>を<ruby>占める<rt>しめる</rt></ruby>」「<ruby>席<rt>せき</rt></ruby>を<ruby>占める<rt>しめる</rt></ruby>」。花時間要用「<ruby>時間<rt>じかん</rt></ruby>を<ruby>使う<rt>つかう</rt></ruby>」，住在房間要用「<ruby>部屋<rt>へや</rt></ruby>に<ruby>住む<rt>すむ</rt></ruby>」，承擔工作要用「<ruby>仕事<rt>しごと</rt></ruby>を<ruby>抱える<rt>かかえる</rt></ruby>」。"
  },
  {
    id: 28,
    word: "閉じる",
    kana: "とじる",
    meaning: "合上（書本、眼睛、蓋子等）",
    options: [
      { text: "彼は本を<u>閉じ</u>て、眠った。", translation: "他合上書睡著了。" },
      { text: "彼はドアを<u>閉じ</u>て、<ruby>鍵<rt>かぎ</rt></ruby>をかけた。", translation: "他「合上」門並上了鎖。" },
      { text: "彼女は<ruby>窓<rt>まど</rt></ruby>を<u>閉じ</u>て、風を入れた。", translation: "她「合上」窗戶讓風進來。" },
      { text: "彼女はカーテンを<u>閉じ</u>て、光を遮った。", translation: "她「合上」窗簾遮住光線。" }
    ],
    answer: 1,
    explanation: "「<ruby>閉じる<rt>とじる</rt></ruby>」主要用於合上書本、眼睛、蓋子等，如「<ruby>本<rt>ほん</rt></ruby>を<ruby>閉じる<rt>とじる</rt></ruby>」「<ruby>目<rt>め</rt></ruby>を<ruby>閉じる<rt>とじる</rt></ruby>」。門窗要用「<ruby>閉める<rt>しめる</rt></ruby>」，傘要用「<ruby>開く<rt>あける</rt></ruby>／さす」，所以選項2、3、4的動詞都不搭配。"
  },
  {
    id: 29,
    word: "解ける",
    kana: "とける",
    meaning: "解開、解決（問題、繩結、誤會等自然解除）",
    options: [
      { text: "難しい問題が<u>解け</u>て、嬉しかった。", translation: "難題解開了，很高興。" },
      { text: "彼女はバターが<u>解け</u>て、塗った。", translation: "她奶油「解開」後塗上。" },
      { text: "彼は約束が<u>解け</u>て、喜んだ。", translation: "他約定「解開」，很高興。" },
      { text: "彼女は<ruby>氷<rt>こおり</rt></ruby>が<u>解け</u>て、冷たくなった。", translation: "她冰塊「解開」，變冷了。" }
    ],
    answer: 1,
    explanation: "「<ruby>解ける<rt>とける</rt></ruby>」指問題被解開、繩結鬆開、誤會消除等，如「<ruby>問題<rt>もんだい</rt></ruby>が<ruby>解ける<rt>とける</rt></ruby>」「<ruby>誤解<rt>ごかい</rt></ruby>が<ruby>解ける<rt>とける</rt></ruby>」。奶油、冰塊融化要用「<ruby>溶ける<rt>とける</rt></ruby>」，約定取消要用「<ruby>破る<rt>やぶる</rt></ruby>／<ruby>取り消す<rt>とりけす</rt></ruby>」。"
  },
  {
    id: 30,
    word: "明ける",
    kana: "あける",
    meaning: "（夜、年）明亮、到來、結束",
    options: [
      { text: "夜が<u>明け</u>て、外が明るくなった。", translation: "天亮了，外面變亮了。" },
      { text: "彼はカーテンが<u>明け</u>て、光が入った。", translation: "他窗簾「亮了」，光進來了。" },
      { text: "彼女は雨が<u>明け</u>て、晴れた。", translation: "她雨「亮了」，放晴了。" },
      { text: "彼は<ruby>新年<rt>しんねん</rt></ruby>を<u>明け</u>て、祝った。", translation: "他「明亮」新年來慶祝。" }
    ],
    answer: 1,
    explanation: "「<ruby>明ける<rt>あける</rt></ruby>」只用於夜、天、年等時間的結束或到來，如「<ruby>夜<rt>よる</rt></ruby>が<ruby>明ける<rt>あける</rt></ruby>」「<ruby>年<rt>とし</rt></ruby>が<ruby>明ける<rt>あける</rt></ruby>」。窗簾要用「<ruby>開く<rt>あける</rt></ruby>／<ruby>開ける<rt>あける</rt></ruby>」，雨停要用「やむ」。選項4前後文也不自然。"
  },
  {
    id: 31,
    word: "暮れる",
    kana: "くれる",
    meaning: "（天色）變暗、（一年）結束",
    options: [
      { text: "日が<u>暮れ</u>て、道が暗くなった。", translation: "天黑了，路上變暗了。" },
      { text: "彼は友達と<u>暮れ</u>て、楽しんだ。", translation: "他和朋友「天黑」，玩得很開心。" },
      { text: "彼女は<ruby>体力<rt>たいりょく</rt></ruby>が<u>暮れ</u>て、風邪をひいた。", translation: "她體力「天黑」，感冒了。" },
      { text: "彼は<ruby>火<rt>ひ</rt></ruby>が<u>暮れ</u>て、暖かかった。", translation: "他火「天黑」，很溫暖。" }
    ],
    answer: 1,
    explanation: "「<ruby>暮れる<rt>くれる</rt></ruby>」指太陽下山天色變暗，或一年到尾，如「<ruby>日<rt>ひ</rt></ruby>が<ruby>暮れる<rt>くれる</rt></ruby>」「<ruby>年<rt>とし</rt></ruby>が<ruby>暮れる<rt>くれる</rt></ruby>」。與朋友共度要用「<ruby>過ごす<rt>すごす</rt></ruby>」，體力下降要用「<ruby>落ちる<rt>おちる</rt></ruby>」，火勢減弱要用「<ruby>弱まる<rt>よわまる</rt></ruby>」。"
  },
  {
    id: 32,
    word: "過ごす",
    kana: "すごす",
    meaning: "度過（時間、季節、日子等）",
    options: [
      { text: "彼は<ruby>夏休み<rt>なつやすみ</rt></ruby>を海で<u>過ごし</u>た。", translation: "他在海邊度過了暑假。" },
      { text: "彼は質問を<u>過ごし</u>て、答えた。", translation: "他「度過」問題後回答了。" },
      { text: "彼女はお金を<u>過ごし</u>て、買い物した。", translation: "她「度過」錢後購物。" },
      { text: "彼は<ruby>病気<rt>びょうき</rt></ruby>を<u>過ごし</u>て、元気になった。", translation: "他「度過」疾病後康復了。" }
    ],
    answer: 1,
    explanation: "「<ruby>過ごす<rt>すごす</rt></ruby>」搭配時間、季節、日子，表示度過，如「<ruby>夏<rt>なつ</rt></ruby>を<ruby>過ごす<rt>すごす</rt></ruby>」「<ruby>時間<rt>じかん</rt></ruby>を<ruby>過ごす<rt>すごす</rt></ruby>」。回答問題要用「<ruby>答える<rt>こたえる</rt></ruby>」，花錢要用「<ruby>使う<rt>つかう</rt></ruby>」，治病要用「<ruby>治す<rt>なおす</rt></ruby>／<ruby>克服する<rt>こくふくする</rt></ruby>」。"
  },
  {
    id: 33,
    word: "迎える",
    kana: "むかえる",
    meaning: "迎接（人、新年、時期等）",
    options: [
      { text: "彼は<ruby>空港<rt>くうこう</rt></ruby>で友人を<u>迎え</u>た。", translation: "他在機場迎接朋友。" },
      { text: "彼は電車を<u>迎え</u>て、乗った。", translation: "他「迎接」電車後上車。" },
      { text: "彼女は知らせを<u>迎え</u>て、驚いた。", translation: "她「迎接」消息，很驚訝。" },
      { text: "彼は友達を<u>迎え</u>て、駅で別れた。", translation: "他「迎接」朋友後在車站道別。" }
    ],
    answer: 1,
    explanation: "「<ruby>迎える<rt>むかえる</rt></ruby>」是用於迎接人或迎接新年、新時期，如「<ruby>客<rt>きゃく</rt></ruby>を<ruby>迎える<rt>むかえる</rt></ruby>」「<ruby>新年<rt>しんねん</rt></ruby>を<ruby>迎える<rt>むかえる</rt></ruby>」。等電車要用「<ruby>待つ<rt>まつ</rt></ruby>」，收到消息要用「<ruby>受け取る<rt>うけとる</rt></ruby>」，送別朋友要用「<ruby>見送る<rt>みおくる</rt></ruby>」。"
  },
  {
    id: 34,
    word: "見送る",
    kana: "みおくる",
    meaning: "送行；暫緩、擱置（計畫等）",
    options: [
      { text: "彼は駅で友達を<u>見送っ</u>た。", translation: "他在車站送別朋友。" },
      { text: "彼女は手紙を<u>見送っ</u>て、出した。", translation: "她「送別」信後寄出了。" },
      { text: "彼は時間を<u>見送っ</u>て、待った。", translation: "他「送別」時間等待。" },
      { text: "彼女は<ruby>電話<rt>でんわ</rt></ruby>を<u>見送っ</u>て、かけた。", translation: "她「送別」電話後撥打了。" }
    ],
    answer: 1,
    explanation: "「<ruby>見送る<rt>みおくる</rt></ruby>」表示送人離開，或把計畫延期，如「<ruby>計画<rt>けいかく</rt></ruby>を<ruby>見送る<rt>みおくる</rt></ruby>」。寄信要用「<ruby>送る<rt>おくる</rt></ruby>／<ruby>投函する<rt>とうかんする</rt></ruby>」，等待要用「<ruby>待つ<rt>まつ</rt></ruby>」，打電話要用「かける」。"
  },
  {
    id: 35,
    word: "見つめる",
    kana: "みつめる",
    meaning: "凝視、盯著看（集中視線於一點）",
    options: [
      { text: "彼女は彼の顔をじっと<u>見つめ</u>た。", translation: "她凝視著他的臉。" },
      { text: "彼は本を<u>見つめ</u>て、読み始めた。", translation: "他「凝視」書後開始讀。" },
      { text: "彼女は時計を<u>見つめ</u>て、<ruby>修理<rt>しゅうり</rt></ruby>した。", translation: "她「凝視」手錶後修理了。" },
      { text: "彼は写真を<u>見つめ</u>て、<ruby>撮影<rt>さつえい</rt></ruby>した。", translation: "他「凝視」照片後進行了攝影。" }
    ],
    answer: 1,
    explanation: "「<ruby>見つめる<rt>みつめる</rt></ruby>」指把視線集中在某一點持續注視，如「<ruby>顔<rt>かお</rt></ruby>を<ruby>見つめる<rt>みつめる</rt></ruby>」。翻書要用「<ruby>開く<rt>あける</rt></ruby>」，檢查手錶要用「<ruby>調べる<rt>しらべる</rt></ruby>」，拍照片要用「<ruby>撮る<rt>とる</rt></ruby>」。"
  },
  {
    id: 36,
    word: "見渡す",
    kana: "みわたす",
    meaning: "眺望、放眼望去（從高處或廣泛地看）",
    options: [
      { text: "彼は<ruby>山頂<rt>さんちょう</rt></ruby>から<ruby>景色<rt>けしき</rt></ruby>を<u>見渡し</u>た。", translation: "他從山頂眺望景色。" },
      { text: "彼女は<ruby>顕微鏡<rt>けんびきょう</rt></ruby>で<ruby>細胞<rt>さいぼう</rt></ruby>を<u>見渡し</u>た。", translation: "她用顯微鏡「眺望」細胞。" },
      { text: "彼は<ruby>住所<rt>じゅうしょ</rt></ruby>を<u>見渡し</u>て、書いた。", translation: "他「眺望」地址後寫了。" },
      { text: "彼女は本のページを<u>見渡し</u>て、読んだ。", translation: "她「眺望」書頁後讀了。" }
    ],
    answer: 1,
    explanation: "「<ruby>見渡す<rt>みわたす</rt></ruby>」是從高處或大範圍放眼望去，如「<ruby>景色<rt>けしき</rt></ruby>を<ruby>見渡す<rt>みわたす</rt></ruby>」。用顯微鏡看要用「<ruby>観察する<rt>かんさつする</rt></ruby>」，寫地址要用「<ruby>書く<rt>かく</rt></ruby>」，翻書頁要用「めくる」。"
  },
  {
    id: 37,
    word: "見逃す",
    kana: "みのがす",
    meaning: "錯過（機會、節目等）；放過（錯誤等）",
    options: [
      { text: "彼は大事な<ruby>試合<rt>しあい</rt></ruby>を<u>見逃し</u>た。", translation: "他錯過了重要的比賽。" },
      { text: "彼はドアを<u>見逃し</u>て、閉めた。", translation: "他「錯過」門後關上了。" },
      { text: "彼女は<ruby>電話<rt>でんわ</rt></ruby>を<u>見逃し</u>て、かけた。", translation: "她「錯過」電話後撥打了。" },
      { text: "彼は友達を<u>見逃し</u>て、話した。", translation: "他「錯過」朋友後聊了天。" }
    ],
    answer: 1,
    explanation: "「<ruby>見逃す<rt>みのがす</rt></ruby>」指沒能看到機會、節目，或故意放过错误，如「チャンスを<ruby>見逃す<rt>みのがす</rt></ruby>」。關門要用「<ruby>閉める<rt>しめる</rt></ruby>」，打電話要用「かける」，和朋友說話要用「<ruby>話す<rt>はなす</rt></ruby>」。"
  },
  {
    id: 38,
    word: "見習う",
    kana: "みならう",
    meaning: "以⋯為榜樣學習、見習",
    options: [
      { text: "彼は<ruby>先輩<rt>せんぱい</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>ぶりに<u>見習う</u>。", translation: "他以學長的工作方式為榜樣學習。" },
      { text: "彼女は友達の服を<u>見習う</u>て、買った。", translation: "她「見習」朋友的衣服買了。" },
      { text: "彼は先生に<u>見習う</u>て、<ruby>質問<rt>しつもん</rt></ruby>した。", translation: "他向老師「見習」後提問。" },
      { text: "彼女は<u>見習う</u>て、<ruby>料理<rt>りょうり</rt></ruby>を作った。", translation: "她「見習」後做了菜。" }
    ],
    answer: 1,
    explanation: "「<ruby>見習う<rt>みならう</rt></ruby>」指把优秀的人或行為當作榜樣模仿學習，如「<ruby>先輩<rt>せんぱい</rt></ruby>に<ruby>見習う<rt>みならう</rt></ruby>」。模仿衣服要用「<ruby>真似する<rt>まねする</rt></ruby>」，向老師提問要用「<ruby>質問<rt>しつもん</rt></ruby>する／<ruby>聞く<rt>きく</rt></ruby>」，學做菜要用「<ruby>習う<rt>ならう</rt></ruby>」。"
  },
  {
    id: 39,
    word: "真似る",
    kana: "まねる",
    meaning: "模仿、仿效（動作、聲音、言行等）",
    options: [
      { text: "彼女は<ruby>歌手<rt>かしゅ</rt></ruby>の<ruby>歌い方<rt>うたいかた</rt></ruby>を<u>真似し</u>た。", translation: "她模仿歌手的唱法。" },
      { text: "彼は先生に<u>真似し</u>て、質問した。", translation: "他「模仿」老師後提問。" },
      { text: "彼女は時計を<u>真似し</u>て、時間を知った。", translation: "她「模仿」手錶後知道時間。" },
      { text: "彼は車を<u>真似し</u>て、運転した。", translation: "他「模仿」車子後開車。" }
    ],
    answer: 1,
    explanation: "「<ruby>真似<rt>まね</rt></ruby>る」是照著別人的動作、聲音、說話方式模仿，如「<ruby>物真似<rt>ものまね</rt></ruby>をする」。向老師提問要用「<ruby>聞く<rt>きく</rt></ruby>」，看手錶要用「<ruby>見る<rt>みる</rt></ruby>」，開車要用「<ruby>運転する<rt>うんてんする</rt></ruby>」。"
  },
  {
    id: 40,
    word: "貯める",
    kana: "ためる",
    meaning: "積存、攢（金錢、物品等）",
    options: [
      { text: "彼は<ruby>毎月<rt>まいつき</rt></ruby>、<ruby>給料<rt>きゅうりょう</rt></ruby>の一部を<u>貯め</u>ている。", translation: "他每個月存一部分薪水。" },
      { text: "彼女は本を<u>貯め</u>て、読んだ。", translation: "她「積存」書後讀了。" },
      { text: "彼は時間を<u>貯め</u>て、待った。", translation: "他「積存」時間等待。" },
      { text: "彼女は野菜を<u>貯め</u>て、冷蔵庫に入れた。", translation: "她「積存」蔬菜放進冰箱。" }
    ],
    answer: 1,
    explanation: "「<ruby>貯める<rt>ためる</rt></ruby>」主要用於攢錢、存錢，如「<ruby>お金<rt>おかね</rt></ruby>を<ruby>貯める<rt>ためる</rt></ruby>」。收集書要用「<ruby>集める<rt>あつめる</rt></ruby>」，花時間要用「<ruby>使う<rt>つかう</rt></ruby>」，把食物放進冰箱要用「<ruby>入れる<rt>いれる</rt></ruby>／<ruby>保存する<rt>ほぞんする</rt></ruby>」。"
  },
  {
    id: 41,
    word: "稼ぐ",
    kana: "かせぐ",
    meaning: "賺取（金錢、利益）；爭取（時間、分數）",
    options: [
      { text: "彼はアルバイトでお金を<u>稼い</u>だ。", translation: "他打工賺了錢。" },
      { text: "彼は友人を<u>稼い</u>で、助かった。", translation: "他「賺取」朋友，得到了幫助。" },
      { text: "彼女は水を<u>稼い</u>で、飲んだ。", translation: "她「賺取」水喝了。" },
      { text: "彼は荷物を<u>稼い</u>で、運んだ。", translation: "他「賺取」行李搬運了。" }
    ],
    answer: 1,
    explanation: "「<ruby>稼ぐ<rt>かせぐ</rt></ruby>」用來表示賺錢、獲取利益，也可搭配「<ruby>時間<rt>じかん</rt></ruby>を<ruby>稼ぐ<rt>かせぐ</rt></ruby>」「<ruby>得点<rt>とくてん</rt></ruby>を<ruby>稼ぐ<rt>かせぐ</rt></ruby>」。增加朋友要用「<ruby>増やす<rt>ふやす</rt></ruby>」，取水要用「<ruby>汲む<rt>くむ</rt></ruby>」，搬運行李要用「<ruby>運ぶ<rt>はこぶ</rt></ruby>」。"
  },
  {
    id: 42,
    word: "焦る",
    kana: "あせる",
    meaning: "著急、慌張（因時間或機會紧迫而心情不安）",
    options: [
      { text: "彼は時間がなくて、<u>焦っ</u>た。", translation: "他因為沒時間而著急了。" },
      { text: "彼女は良い知らせを聞いて、<u>焦っ</u>た。", translation: "她聽到好消息後「著急」了。" },
      { text: "彼は問題が解けて、<u>焦っ</u>た。", translation: "他問題解開後「著急」了。" },
      { text: "彼女は暖かい部屋で、<u>焦っ</u>た。", translation: "她在溫暖的房間裡「著急」了。" }
    ],
    answer: 1,
    explanation: "「<ruby>焦る<rt>あせる</rt></ruby>」指因為時間不夠或怕錯過機會而心慌著急，如「<ruby>時間<rt>じかん</rt></ruby>がなくて<ruby>焦る<rt>あせる</rt></ruby>」。聽到好消息要用「<ruby>喜ぶ<rt>よろこぶ</rt></ruby>」，問題解開要用「<ruby>安心<rt>あんしん</rt></ruby>する」，在舒適房間要用「くつろぐ」。"
  },
  {
    id: 43,
    word: "見落とす",
    kana: "みおとす",
    meaning: "漏看、看漏（檢查或閱讀時沒注意到）",
    options: [
      { text: "彼は<ruby>書類<rt>しょるい</rt></ruby>の<ruby>誤字<rt>ごじ</rt></ruby>を<u>見落とし</u>た。", translation: "他漏看了文件裡的錯字。" },
      { text: "彼は電車を<u>見落とし</u>て、遅刻した。", translation: "他「漏看」了電車而遲到。" },
      { text: "彼女は友達を<u>見落とし</u>て、<ruby>挨拶<rt>あいさつ</rt></ruby>した。", translation: "她「漏看」了朋友並打招呼。" },
      { text: "彼はチャンスを<u>見落とし</u>て、後悔した。", translation: "他「漏看」了機會而後悔。" }
    ],
    answer: 1,
    explanation: "「<ruby>見落とす<rt>みおとす</rt></ruby>」は書類や計算を確認するときに見逃す意。電車は「<ruby>乗り遅れる<rt>のりおくれる</rt></ruby>」，人は「<ruby>見つける<rt>みつける</rt></ruby>」，チャンスは「<ruby>見逃す<rt>みのがす</rt></ruby>」を使う。"
  },
  {
    id: 44,
    word: "及ぶ",
    kana: "およぶ",
    meaning: "波及、擴及（範圍擴大到…；自動詞）",
    options: [
      { text: "<ruby>被害<rt>ひがい</rt></ruby>は町から<ruby>村<rt>むら</rt></ruby>へ<u>及ん</u>だ。", translation: "災害從城鎮擴及到村子。" },
      { text: "彼は声を<u>及ん</u>で、<ruby>呼びかけ<rt>よびかけ</rt></ruby>た。", translation: "他「擴及」聲音呼喚大家。" },
      { text: "彼女は影響を<u>及ん</u>で、<ruby>説得<rt>せっとく</rt></ruby>した。", translation: "她「擴及」影響說服了對方。" },
      { text: "彼は努力を<u>及ん</u>で、合格した。", translation: "他「擴及」努力通過了考試。" }
    ],
    answer: 1,
    explanation: "「<ruby>及ぶ<rt>およぶ</rt></ruby>」は自動詞で範囲が広がる意。「<ruby>声<rt>こえ</rt></ruby>を<ruby>響かせる<rt>ひびかせる</rt></ruby>」「<ruby>影響<rt>えいきょう</rt></ruby>を<ruby>及ぼす<rt>およぼす</rt></ruby>」「<ruby>努力<rt>どりょく</rt></ruby>を<ruby>尽くす<rt>つくす</rt></ruby>」は他動詞の別の語を使う。"
  },
  {
    id: 45,
    word: "響く",
    kana: "ひびく",
    meaning: "回響、響徹；（話語）打動人心",
    options: [
      { text: "彼の声が<ruby>広い<rt>ひろい</rt></ruby>ホールに<u>響い</u>た。", translation: "他的聲音在寬廣的大廳裡回響。" },
      { text: "彼女の笑顔が部屋に<u>響い</u>た。", translation: "她的笑容在房間裡「回響」。" },
      { text: "彼女の<ruby>香水<rt>こうすい</rt></ruby>の匂いが部屋に<u>響い</u>た。", translation: "她的香水味在房間裡「回響」。" },
      { text: "彼は時計を<u>響い</u>て、時間を知った。", translation: "他「回響」了時鐘而知道時間。" }
    ],
    answer: 1,
    explanation: "「<ruby>響く<rt>ひびく</rt></ruby>」は音が反響する意。笑顔は「<ruby>映える<rt>はえる</rt></ruby>」，匂いは「<ruby>漂う<rt>ただよう</rt></ruby>」，時計は「<ruby>見る<rt>みる</rt></ruby>」が適切。"
  },
  {
    id: 46,
    word: "務める",
    kana: "つとめる",
    meaning: "擔任、履行（職務或角色）",
    options: [
      { text: "彼はチームでリーダーの<ruby>役割<rt>やくわり</rt></ruby>を<u>務め</u>た。", translation: "他在團隊中擔任了領導者的角色。" },
      { text: "彼は<ruby>銀行<rt>ぎんこう</rt></ruby>に<u>務め</u>ている。", translation: "他在銀行「擔任」工作。" },
      { text: "彼女は約束を<u>務め</u>た。", translation: "她「擔任」了約定。" },
      { text: "彼は病気と<u>務め</u>た。", translation: "他與疾病「擔任」。" }
    ],
    answer: 1,
    explanation: "「<ruby>務める<rt>つとめる</rt></ruby>」は役割や任務を果たす意。会社や銀行で働くは「<ruby>勤める<rt>つとめる</rt></ruby>」，約束は「<ruby>守る<rt>まもる</rt></ruby>」，病気とは「<ruby>闘う<rt>たたかう</rt></ruby>」。"
  },
  {
    id: 47,
    word: "防ぐ",
    kana: "ふせぐ",
    meaning: "防止、預防（事故、疾病等）",
    options: [
      { text: "彼は事故を<u>防ぐ</u>ために、ベルトを<ruby>締め<rt>しめ</rt></ruby>た。", translation: "為了防止事故，他繫上了安全帶。" },
      { text: "彼は人を<u>防ぐ</u>ために、道を曲がった。", translation: "他為了「防止」人而拐彎。" },
      { text: "彼女は質問を<u>防ぐ</u>ために、答えなかった。", translation: "她為了「防止」提問而沒回答。" },
      { text: "彼は<ruby>所得税<rt>しょとくぜい</rt></ruby>を<u>防ぐ</u>ために、<ruby>領収書<rt>りょうしゅうしょ</rt></ruby>を集めた。", translation: "他為了「防止」所得稅而收集收據。" }
    ],
    answer: 1,
    explanation: "「<ruby>防ぐ<rt>ふせぐ</rt></ruby>」は事故や被害を未然に防ぐ意。人や質問を避けるは「<ruby>避ける<rt>さける</rt></ruby>」，税金は「<ruby>逃れる<rt>のがれる</rt></ruby>」。"
  },
  {
    id: 48,
    word: "避ける",
    kana: "さける",
    meaning: "避開、迴避（人、場面、問題等）",
    options: [
      { text: "彼は<ruby>混雑<rt>こんざつ</rt></ruby>を<u>避け</u>て、早い電車に乗った。", translation: "他為了避開擁擠而搭了早一班電車。" },
      { text: "彼は事故を<u>避け</u>て、ベルトを締めた。", translation: "他為了「避開」事故而繫上安全帶。" },
      { text: "彼女は風邪を<u>避け</u>て、薬を飲んだ。", translation: "她為了「避開」感冒而吃藥。" },
      { text: "彼は<ruby>地震<rt>じしん</rt></ruby>を<u>避け</u>て、家を建てた。", translation: "他為了「避開」地震而蓋了房子。" }
    ],
    answer: 1,
    explanation: "「<ruby>避ける<rt>さける</rt></ruby>」は人や場面をさける意。事故や風邪を未然に防ぐは「<ruby>防ぐ<rt>ふせぐ</rt></ruby>」，地震には「<ruby>耐える<rt>たえる</rt></ruby>」を使う。"
  },
  {
    id: 49,
    word: "耐える",
    kana: "たえる",
    meaning: "忍受、耐得住（痛苦、地震、壓力等）",
    options: [
      { text: "彼は<ruby>地震<rt>じしん</rt></ruby>に<u>耐え</u>られる家を<ruby>建て<rt>たて</rt></ruby>た。", translation: "他蓋了能耐住地震的房子。" },
      { text: "彼女は<ruby>嬉しさ<rt>うれしさ</rt></ruby>に<u>耐え</u>て、泣いた。", translation: "她「忍受」喜悅而哭了。" },
      { text: "彼は友達に<u>耐え</u>て、助かった。", translation: "他「忍受」朋友而得到了幫助。" },
      { text: "彼女は仕事に<u>耐え</u>て、<ruby>昇進<rt>しょうしん</rt></ruby>した。", translation: "她「忍受」工作而升職了。" }
    ],
    answer: 1,
    explanation: "「<ruby>耐える<rt>たえる</rt></ruby>」は痛みや地震などにこらえる意。喜びは「<ruby>嬉しさ<rt>うれしさ</rt></ruby>のあまり」，人は「<ruby>頼る<rt>たよる</rt></ruby>」，仕事は「<ruby>こなす<rt>こなす</rt></ruby>」。"
  },
  {
    id: 50,
    word: "表す",
    kana: "あらわす",
    meaning: "表達、表示（情感、意見、結果等）",
    options: [
      { text: "彼は<ruby>感謝<rt>かんしゃ</rt></ruby>の<ruby>気持ち<rt>きもち</rt></ruby>を<ruby>言葉<rt>ことば</rt></ruby>で<u>表し</u>た。", translation: "他用言語表達了感謝的心情。" },
      { text: "彼女は嬉しさに<u>表し</u>て、笑った。", translation: "她「表達」喜悅而笑了。" },
      { text: "彼は結果を<u>表し</u>て、<ruby>満足<rt>まんぞく</rt></ruby>した。", translation: "他「表達」結果而感到滿意。" },
      { text: "彼女は時間を<u>表し</u>て、待った。", translation: "她「表達」時間而等待。" }
    ],
    answer: 1,
    explanation: "「<ruby>表す<rt>あらわす</rt></ruby>」は気持ちや意見を言葉などで示す意。嬉しい様子は「<ruby>表れる<rt>あらわれる</rt></ruby>／<ruby>出る<rt>でる</rt></ruby>」，結果は「<ruby>出る<rt>でる</rt></ruby>」，時間は「<ruby>守る<rt>まもる</rt></ruby>」。"
  }
];


const DETAILS = {
  "1": [
    "正確：「<ruby>目立つ<rt>めだつ</rt></ruby>」是視覺上的醒目，形容人在人群中格外顯眼最貼切。",
    "錯誤：聲音不能用「<ruby>目立つ<rt>めだつ</rt></ruby>」，應說「<ruby>音<rt>おと</rt></ruby>が<ruby>響く<rt>ひびく</rt></ruby>／<ruby>聞こえる<rt>きこえる</rt></ruby>」。",
    "錯誤：味道不能用「<ruby>目立つ<rt>めだつ</rt></ruby>」，應說「<ruby>味<rt>あじ</rt></ruby>が<ruby>効く<rt>きく</rt></ruby>／しみる」。",
    "錯誤：氣味不能用「<ruby>目立つ<rt>めだつ</rt></ruby>」，應說「<ruby>匂い<rt>におい</rt></ruby>が<ruby>漂う<rt>ただよう</rt></ruby>」。"
  ],
  "2": [
    "正確：「<ruby>単純<rt>たんじゅん</rt></ruby>に」表示不加深入思考地相信，符合句意。",
    "錯誤：尚未決定應說「まだ<ruby>決まっていない<rt>きまっていない</rt></ruby>」，「<ruby>単純<rt>たんじゅん</rt></ruby>に」不能表示大概。",
    "錯誤：味道濃淡應說「<ruby>味<rt>あじ</rt></ruby>が<ruby>薄い<rt>うすい</rt></ruby>」，不能用「<ruby>単純<rt>たんじゅん</rt></ruby>」。",
    "錯誤：服裝樸素應說「<ruby>地味<rt>じみ</rt></ruby>な<ruby>服装<rt>ふくそう</rt></ruby>」，不能用「<ruby>単純<rt>たんじゅん</rt></ruby>」。"
  ],
  "3": [
    "正確：「<ruby>実力<rt>じつりょく</rt></ruby>を<ruby>発揮<rt>はっき</rt></ruby>する」是固定搭配，表示充分展現能力。",
    "錯誤：企畫應說「<ruby>企画<rt>きかく</rt></ruby>が<ruby>発表される<rt>はっぴょうされる</rt></ruby>」，不能被「<ruby>発揮<rt>はっき</rt></ruby>」。",
    "錯誤：時刻表混亂應說「ダイヤが<ruby>乱れる<rt>みだれる</rt></ruby>」，不是「<ruby>発揮<rt>はっき</rt></ruby>」。",
    "錯誤：感動應說「<ruby>感動<rt>かんどう</rt></ruby>を<ruby>与える<rt>あたえる</rt></ruby>」，不是「<ruby>発揮<rt>はっき</rt></ruby>」。"
  ],
  "4": [
    "正確：「<ruby>課長<rt>かちょう</rt></ruby>の<ruby>役目<rt>やくめ</rt></ruby>」表示科長應盡的職責，用法正確。",
    "錯誤：演員扮演的是「<ruby>役<rt>やく</rt></ruby>」，不是表任務的「<ruby>役目<rt>やくめ</rt></ruby>」。",
    "錯誤：每天散步是「<ruby>日課<rt>にっか</rt></ruby>」，不是被指派的「<ruby>役目<rt>やくめ</rt></ruby>」。",
    "錯誤：忘記約定直接說「<ruby>約束<rt>やくそく</rt></ruby>を<ruby>忘れる<rt>わすれる</rt></ruby>」，不搭配「<ruby>役目<rt>やくめ</rt></ruby>」。"
  ],
  "5": [
    "正確：「<ruby>気配<rt>けはい</rt></ruby>がする」表示隱約感覺到有人，最貼切。",
    "錯誤：已被證據證實要用「<ruby>証拠<rt>しょうこ</rt></ruby>」，不是靠感覺的「<ruby>気配<rt>けはい</rt></ruby>」。",
    "錯誤：表現在臉上的是「<ruby>表情<rt>ひょうじょう</rt></ruby>」，不是「<ruby>気配<rt>けはい</rt></ruby>」。",
    "錯誤：快報是明確資訊，應用「<ruby>速報<rt>そくほう</rt></ruby>で<ruby>知る<rt>しる</rt></ruby>」，不是「<ruby>気配<rt>けはい</rt></ruby>」。"
  ],
  "6": [
    "正確：「<ruby>服<rt>ふく</rt></ruby>を<ruby>扱う<rt>あつかう</rt></ruby>」表示店裡經營服飾，正確。",
    "錯誤：開車應說「<ruby>車<rt>くるま</rt></ruby>を<ruby>運転する<rt>うんてんする</rt></ruby>」，不是「<ruby>扱う<rt>あつかう</rt></ruby>」。",
    "錯誤：吃藥應說「<ruby>薬<rt>くすり</rt></ruby>を<ruby>服用する<rt>ふくようする</rt></ruby>」，不是「<ruby>扱う<rt>あつかう</rt></ruby>」。",
    "錯誤：受上司賞識應說「<ruby>評価される<rt>ひょうかされる</rt></ruby>」，不是「<ruby>扱われる<rt>あつかわれる</rt></ruby>」。"
  ],
  "7": [
    "正確：「<ruby>味<rt>あじ</rt></ruby>にこだわりを<ruby>持つ<rt>もつ</rt></ruby>」表示對味道講究，正確。",
    "錯誤：熱心學習應說「<ruby>熱心に<rt>ねっしんに</rt></ruby><ruby>勉強<rt>べんきょう</rt></ruby>する」，不是「こだわって」。",
    "錯誤：原因錯綜應說「<ruby>複雑に<rt>ふくざつに</rt></ruby><ruby>絡み合う<rt>からみあう</rt></ruby>」，不是「こだわる」。",
    "錯誤：主動幫忙應說「<ruby>進んで<rt>すすんで</rt></ruby><ruby>助ける<rt>たすける</rt></ruby>」，不是「こだわって」。"
  ],
  "8": [
    "正確：「<ruby>気持ち<rt>きもち</rt></ruby>が<ruby>落ち着く<rt>おちつく</rt></ruby>」表示心情平靜，正確。",
    "錯誤：生氣時心情是「<ruby>高ぶる<rt>たかぶる</rt></ruby>」，不是「<ruby>落ち着く<rt>おちつく</rt></ruby>」。",
    "錯誤：疲勞應說「<ruby>疲れる<rt>つかれる</rt></ruby>」，不是「<ruby>落ち着く<rt>おちつく</rt></ruby>」。",
    "錯誤：味道難吃應說「まずい」，不是「<ruby>落ち着く<rt>おちつく</rt></ruby>」。"
  ],
  "9": [
    "正確：「<ruby>役割<rt>やくわり</rt></ruby>を<ruby>果たす<rt>はたす</rt></ruby>」表示充分履行角色任務，正確。",
    "錯誤：與疾病對抗應說「<ruby>病気<rt>びょうき</rt></ruby>と<ruby>闘う<rt>たたかう</rt></ruby>」，不是「<ruby>果たす<rt>はたす</rt></ruby>」。",
    "錯誤：吃早餐應說「<ruby>朝食<rt>ちょうしょく</rt></ruby>を<ruby>済ませる<rt>すませる</rt></ruby>」，不是「<ruby>果たす<rt>はたす</rt></ruby>」。",
    "錯誤：坐在椅子上應說「<ruby>椅子<rt>いす</rt></ruby>に<ruby>座る<rt>すわる</rt></ruby>」，不是「<ruby>果たす<rt>はたす</rt></ruby>」。"
  ],
  "10": [
    "正確：「<ruby>悪影響<rt>あくえいきょう</rt></ruby>を<ruby>及ぼす<rt>およぼす</rt></ruby>」表示帶來不良影響，正確。",
    "錯誤：呼喊應說「<ruby>声<rt>こえ</rt></ruby>をかける」，不是「<ruby>及ぼす<rt>およぼす</rt></ruby>」。",
    "錯誤：付出努力應說「<ruby>努力<rt>どりょく</rt></ruby>を<ruby>尽くす<rt>つくす</rt></ruby>」，不是「<ruby>及ぼす<rt>およぼす</rt></ruby>」。",
    "錯誤：疾病傳給家人應說「<ruby>病気<rt>びょうき</rt></ruby>を<ruby>移す<rt>うつす</rt></ruby>」，不是「<ruby>及ぼす<rt>およぼす</rt></ruby>」。"
  ],
  "11": [
    "正確：「シャワーを<ruby>浴びる<rt>あびる</rt></ruby>」是固定搭配，正確。",
    "錯誤：穿衣服應說「<ruby>服<rt>ふく</rt></ruby>を<ruby>着る<rt>きる</rt></ruby>」，不是「<ruby>浴びる<rt>あびる</rt></ruby>」。",
    "錯誤：擦香水應說「<ruby>香水<rt>こうすい</rt></ruby>をつける」，不是「<ruby>浴びる<rt>あびる</rt></ruby>」。",
    "錯誤：暗室沒有陽光，且「<ruby>光<rt>ひかり</rt></ruby>を<ruby>浴びる<rt>あびる</rt></ruby>」需要光源，前後矛盾。"
  ],
  "12": [
    "正確：「<ruby>帽子<rt>ぼうし</rt></ruby>を<ruby>被る<rt>かぶる</rt></ruby>」表示戴帽子，正確。",
    "錯誤：穿大衣應說「コートを<ruby>着る<rt>きる</rt></ruby>」，不是「<ruby>被る<rt>かぶる</rt></ruby>」。",
    "錯誤：獲得利益應說「<ruby>利益<rt>りえき</rt></ruby>を<ruby>得る<rt>える</rt></ruby>」，不是「<ruby>被る<rt>かぶる</rt></ruby>」。",
    "錯誤：穿鞋應說「<ruby>靴<rt>くつ</rt></ruby>を<ruby>履く<rt>はく</rt></ruby>」，不是「<ruby>被る<rt>かぶる</rt></ruby>」。"
  ],
  "13": [
    "正確：「<ruby>触れない<rt>ふれない</rt></ruby>でください」表示請勿觸碰展示品，正確。",
    "錯誤：開車應說「<ruby>運転する<rt>うんてんする</rt></ruby>」，不是「<ruby>触れる<rt>ふれる</rt></ruby>」。",
    "錯誤：翻書應說「ページをめくる」，不是「<ruby>触れる<rt>ふれる</rt></ruby>」。",
    "錯誤：按按鈕應說「ボタンを<ruby>押す<rt>おす</rt></ruby>」，不是「<ruby>触れる<rt>ふれる</rt></ruby>」。"
  ],
  "14": [
    "正確：「<ruby>京都<rt>きょうと</rt></ruby>を<ruby>訪れる<rt>おとずれる</rt></ruby>」表示造訪地點，正確。",
    "錯誤：拜訪人應說「<ruby>友人<rt>ゆうじん</rt></ruby>を<ruby>訪ねる<rt>たずねる</rt></ruby>」，不是「<ruby>訪れる<rt>おとずれる</rt></ruby>」。",
    "錯誤：收到消息應說「<ruby>知らせ<rt>しらせ</rt></ruby>を<ruby>受け取る<rt>うけとる</rt></ruby>」，不是「<ruby>訪れる<rt>おとずれる</rt></ruby>」。",
    "錯誤：到車站應說「<ruby>駅<rt>えき</rt></ruby>に<ruby>着く<rt>つく</rt></ruby>」，不是「<ruby>訪れる<rt>おとずれる</rt></ruby>」。"
  ],
  "15": [
    "正確：「コンビニに<ruby>寄る<rt>よる</rt></ruby>」表示途中順便去，正確。",
    "錯誤：回家應說「<ruby>家に帰る<rt>いえにかえる</rt></ruby>」，不是「<ruby>寄る<rt>よる</rt></ruby>」。",
    "錯誤：去海邊應說「<ruby>海<rt>うみ</rt></ruby>に<ruby>行く<rt>いく</rt></ruby>」，不是「<ruby>寄る<rt>よる</rt></ruby>」。",
    "錯誤：找朋友商量應說「<ruby>相談する<rt>そうだんする</rt></ruby>」，不是「<ruby>寄る<rt>よる</rt></ruby>」。"
  ],
  "16": [
    "正確：「<ruby>髪<rt>かみ</rt></ruby>を<ruby>整える<rt>ととのえる</rt></ruby>」表示整理頭髮，正確。",
    "錯誤：吃蛋糕應說「ケーキを<ruby>食べる<rt>たべる</rt></ruby>」，不是「<ruby>整える<rt>ととのえる</rt></ruby>」。",
    "錯誤：調整時間應說「<ruby>時間<rt>じかん</rt></ruby>を<ruby>調整する<rt>ちょうせいする</rt></ruby>」，不是「<ruby>整える<rt>ととのえる</rt></ruby>」。",
    "錯誤：保暖應說「<ruby>服<rt>ふく</rt></ruby>を<ruby>着る<rt>きる</rt></ruby>」，不是「<ruby>整える<rt>ととのえる</rt></ruby>」。"
  ],
  "17": [
    "正確：「<ruby>道具<rt>どうぐ</rt></ruby>を<ruby>揃える<rt>そろえる</rt></ruby>」表示備齊工具，正確。",
    "錯誤：做菜應說「<ruby>料理<rt>りょうり</rt></ruby>を<ruby>作る<rt>つくる</rt></ruby>」，不是「<ruby>揃える<rt>そろえる</rt></ruby>」。",
    "錯誤：相約時間應說「<ruby>時間<rt>じかん</rt></ruby>を<ruby>合わせる<rt>あわせる</rt></ruby>」，不是「<ruby>揃える<rt>そろえる</rt></ruby>」。",
    "錯誤：讀書應說「<ruby>本<rt>ほん</rt></ruby>を<ruby>読む<rt>よむ</rt></ruby>」，不是「<ruby>揃える<rt>そろえる</rt></ruby>」。"
  ],
  "18": [
    "正確：「<ruby>天気<rt>てんき</rt></ruby>が<ruby>荒れる<rt>あれる</rt></ruby>」表示天氣惡劣，正確。",
    "錯誤：性格溫和應說「<ruby>優しい<rt>やさしい</rt></ruby>」，不是「<ruby>荒れる<rt>あれる</rt></ruby>」。",
    "錯誤：房間凌亂應說「<ruby>散らかる<rt>ちらかる</rt></ruby>」，不是「<ruby>荒れる<rt>あれる</rt></ruby>」。",
    "錯誤：行程亂掉應說「<ruby>予定<rt>よてい</rt></ruby>が<ruby>狂う<rt>くるう</rt></ruby>」，不是「<ruby>荒れる<rt>あれる</rt></ruby>」。"
  ],
  "19": [
    "正確：「<ruby>髪<rt>かみ</rt></ruby>が<ruby>乱れる<rt>みだれる</rt></ruby>」表示頭髮凌亂，正確。",
    "錯誤：時計故障應說「<ruby>時計<rt>とけい</rt></ruby>が<ruby>止まる<rt>とまる</rt></ruby>／<ruby>狂う<rt>くるう</rt></ruby>」，不是「<ruby>乱れる<rt>みだれる</rt></ruby>」。",
    "錯誤：字寫得好應說「<ruby>字<rt>じ</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby>」，不是「<ruby>乱れる<rt>みだれる</rt></ruby>」。",
    "錯誤：道路施工應說「<ruby>工事<rt>こうじ</rt></ruby>している」，不是「<ruby>乱れる<rt>みだれる</rt></ruby>」。"
  ],
  "20": [
    "正確：「<ruby>仕事<rt>しごと</rt></ruby>を<ruby>終える<rt>おえる</rt></ruby>」表示做完工作，正確。",
    "錯誤：讀完書應說「<ruby>本<rt>ほん</rt></ruby>を<ruby>読み終える<rt>よみおえる</rt></ruby>」，不是「<ruby>終える<rt>おえる</rt></ruby>」。",
    "錯誤：大學畢業應說「<ruby>大学<rt>だいがく</rt></ruby>を<ruby>卒業する<rt>そつぎょうする</rt></ruby>」，不是「<ruby>終える<rt>おえる</rt></ruby>」。",
    "錯誤：料理完成應說「できあがる」，不是「<ruby>終える<rt>おえる</rt></ruby>」。"
  ],
  "21": [
    "正確：「<ruby>朝食<rt>ちょうしょく</rt></ruby>を<ruby>済ませる<rt>すませる</rt></ruby>」表示吃完早餐，正確。",
    "錯誤：回答問題應說「<ruby>質問<rt>しつもん</rt></ruby>に<ruby>答える<rt>こたえる</rt></ruby>」，不是「<ruby>済ませる<rt>すませる</rt></ruby>」。",
    "錯誤：付錢應說「<ruby>お金<rt>おかね</rt></ruby>を<ruby>払う<rt>はらう</rt></ruby>」，不是「<ruby>済ませる<rt>すませる</rt></ruby>」。",
    "錯誤：關門應說「ドアを<ruby>閉める<rt>しめる</rt></ruby>」，不是「<ruby>済ませる<rt>すませる</rt></ruby>」。"
  ],
  "22": [
    "正確：「<ruby>店<rt>みせ</rt></ruby>を<ruby>営む<rt>いとなむ</rt></ruby>」表示經營店鋪，正確。",
    "錯誤：散步應說「<ruby>散歩<rt>さんぽ</rt></ruby>する」，不是「<ruby>営む<rt>いとなむ</rt></ruby>」。",
    "錯誤：養育孩子應說「<ruby>子ども<rt>こども</rt></ruby>を<ruby>育てる<rt>そだてる</rt></ruby>」，不是「<ruby>営む<rt>いとなむ</rt></ruby>」。",
    "錯誤：打發時間應說「<ruby>時間<rt>じかん</rt></ruby>をつぶす」，不是「<ruby>営む<rt>いとなむ</rt></ruby>」。"
  ],
  "23": [
    "正確：「パーティーを<ruby>催す<rt>もよおす</rt></ruby>」表示舉辦派對，正確。",
    "錯誤：做菜應說「<ruby>料理<rt>りょうり</rt></ruby>を<ruby>作る<rt>つくる</rt></ruby>」，不是「<ruby>催す<rt>もよおす</rt></ruby>」。",
    "錯誤：打電話應說「<ruby>電話<rt>でんわ</rt></ruby>をかける」，不是「<ruby>催す<rt>もよおす</rt></ruby>」。",
    "錯誤：讀書應說「<ruby>本<rt>ほん</rt></ruby>を<ruby>読む<rt>よむ</rt></ruby>」，不是「<ruby>催す<rt>もよおす</rt></ruby>」。"
  ],
  "24": [
    "正確：「<ruby>規則<rt>きそく</rt></ruby>を<ruby>設ける<rt>もうける</rt></ruby>」表示制定規則，正確。",
    "錯誤：擺桌子應說「<ruby>机<rt>つくえ</rt></ruby>を<ruby>置く<rt>おく</rt></ruby>」，不是「<ruby>設ける<rt>もうける</rt></ruby>」。",
    "錯誤：蓋房子應說「<ruby>家<rt>いえ</rt></ruby>を<ruby>建てる<rt>たてる</rt></ruby>」，不是「<ruby>設ける<rt>もうける</rt></ruby>」。",
    "錯誤：約定應說「<ruby>約束<rt>やくそく</rt></ruby>する」，不是「<ruby>設ける<rt>もうける</rt></ruby>」。"
  ],
  "25": [
    "正確：「<ruby>布団<rt>ふとん</rt></ruby>を<ruby>敷く<rt>しく</rt></ruby>」表示鋪棉被，正確。",
    "錯誤：翻書應說「<ruby>本<rt>ほん</rt></ruby>を<ruby>開く<rt>あける</rt></ruby>」，不是「<ruby>敷く<rt>しく</rt></ruby>」。",
    "錯誤：打電話應說「<ruby>電話<rt>でんわ</rt></ruby>をかける」，不是「<ruby>敷く<rt>しく</rt></ruby>」。",
    "錯誤：擺放料理應說「<ruby>料理<rt>りょうり</rt></ruby>を<ruby>並べる<rt>ならべる</rt></ruby>」，不是「<ruby>敷く<rt>しく</rt></ruby>」。"
  ],
  "26": [
    "正確：「ポスターを<ruby>貼る<rt>はる</rt></ruby>」表示貼海報，正確。",
    "錯誤：熨衣服應說「アイロンをかける」，不是「<ruby>貼る<rt>はる</rt></ruby>」。",
    "錯誤：用水應說「<ruby>水<rt>みず</rt></ruby>をつける」，不是「<ruby>貼る<rt>はる</rt></ruby>」。",
    "錯誤：寫字應說「<ruby>文字<rt>もじ</rt></ruby>を<ruby>書く<rt>かく</rt></ruby>」，不是「<ruby>貼る<rt>はる</rt></ruby>」。"
  ],
  "27": [
    "正確：「<ruby>半分<rt>はんぶん</rt></ruby>を<ruby>占める<rt>しめる</rt></ruby>」表示占一半比例，正確。",
    "錯誤：花時間應說「<ruby>時間<rt>じかん</rt></ruby>を<ruby>使う<rt>つかう</rt></ruby>」，不是「<ruby>占める<rt>しめる</rt></ruby>」。",
    "錯誤：住房間應說「<ruby>部屋<rt>へや</rt></ruby>に<ruby>住む<rt>すむ</rt></ruby>」，不是「<ruby>占める<rt>しめる</rt></ruby>」。",
    "錯誤：承擔工作應說「<ruby>仕事<rt>しごと</rt></ruby>を<ruby>抱える<rt>かかえる</rt></ruby>」，不是「<ruby>占める<rt>しめる</rt></ruby>」。"
  ],
  "28": [
    "正確：「<ruby>本<rt>ほん</rt></ruby>を<ruby>閉じる<rt>とじる</rt></ruby>」表示合上書本，正確。",
    "錯誤：門應說「ドアを<ruby>閉める<rt>しめる</rt></ruby>」，不是「<ruby>閉じる<rt>とじる</rt></ruby>」。",
    "錯誤：窗戶應說「<ruby>窓<rt>まど</rt></ruby>を<ruby>閉める<rt>しめる</rt></ruby>」，不是「<ruby>閉じる<rt>とじる</rt></ruby>」。",
    "錯誤：窗簾應說「カーテンを<ruby>閉める<rt>しめる</rt></ruby>」，不是「<ruby>閉じる<rt>とじる</rt></ruby>」。"
  ],
  "29": [
    "正確：「<ruby>問題<rt>もんだい</rt></ruby>が<ruby>解ける<rt>とける</rt></ruby>」表示問題被解開，正確。",
    "錯誤：奶油融化應說「バターが<ruby>溶ける<rt>とける</rt></ruby>」，不是「<ruby>解ける<rt>とける</rt></ruby>」。",
    "錯誤：約定取消應說「<ruby>約束<rt>やくそく</rt></ruby>を<ruby>取り消す<rt>とりけす</rt></ruby>」，不是「<ruby>解ける<rt>とける</rt></ruby>」。",
    "錯誤：冰塊融化應說「<ruby>氷<rt>こおり</rt></ruby>が<ruby>溶ける<rt>とける</rt></ruby>」，不是「<ruby>解ける<rt>とける</rt></ruby>」。"
  ],
  "30": [
    "正確：「<ruby>夜<rt>よる</rt></ruby>が<ruby>明ける<rt>あける</rt></ruby>」表示天亮，正確。",
    "錯誤：窗簾應說「カーテンを<ruby>開ける<rt>あける</rt></ruby>」，不是「<ruby>明ける<rt>あける</rt></ruby>」。",
    "錯誤：雨停應說「<ruby>雨<rt>あめ</rt></ruby>がやむ」，不是「<ruby>明ける<rt>あける</rt></ruby>」。",
    "錯誤：新年應搭配「<ruby>新年<rt>しんねん</rt></ruby>を<ruby>迎える<rt>むかえる</rt></ruby>」，不能說「<ruby>新年<rt>しんねん</rt></ruby>を<ruby>明ける<rt>あける</rt></ruby>」。"
  ],
  "31": [
    "正確：「<ruby>日<rt>ひ</rt></ruby>が<ruby>暮れる<rt>くれる</rt></ruby>」表示天黑，正確。",
    "錯誤：和朋友共度應說「<ruby>過ごす<rt>すごす</rt></ruby>」，不是「<ruby>暮れる<rt>くれる</rt></ruby>」。",
    "錯誤：體力下降應說「<ruby>体力<rt>たいりょく</rt></ruby>が<ruby>落ちる<rt>おちる</rt></ruby>」，不是「<ruby>暮れる<rt>くれる</rt></ruby>」。",
    "錯誤：火勢減弱應說「<ruby>火<rt>ひ</rt></ruby>が<ruby>弱まる<rt>よわまる</rt></ruby>」，不是「<ruby>暮れる<rt>くれる</rt></ruby>」。"
  ],
  "32": [
    "正確：「<ruby>夏休み<rt>なつやすみ</rt></ruby>を<ruby>過ごす<rt>すごす</rt></ruby>」表示度過暑假，正確。",
    "錯誤：回答問題應說「<ruby>質問<rt>しつもん</rt></ruby>に<ruby>答える<rt>こたえる</rt></ruby>」，不是「<ruby>過ごす<rt>すごす</rt></ruby>」。",
    "錯誤：花錢應說「<ruby>お金<rt>おかね</rt></ruby>を<ruby>使う<rt>つかう</rt></ruby>」，不是「<ruby>過ごす<rt>すごす</rt></ruby>」。",
    "錯誤：治病應說「<ruby>病気<rt>びょうき</rt></ruby>を<ruby>治す<rt>なおす</rt></ruby>」，不是「<ruby>過ごす<rt>すごす</rt></ruby>」。"
  ],
  "33": [
    "正確：「<ruby>友人<rt>ゆうじん</rt></ruby>を<ruby>迎える<rt>むかえる</rt></ruby>」表示迎接朋友，正確。",
    "錯誤：等電車應說「<ruby>電車<rt>でんしゃ</rt></ruby>を<ruby>待つ<rt>まつ</rt></ruby>」，不是「<ruby>迎える<rt>むかえる</rt></ruby>」。",
    "錯誤：收到消息應說「<ruby>知らせ<rt>しらせ</rt></ruby>を<ruby>受け取る<rt>うけとる</rt></ruby>」，不是「<ruby>迎える<rt>むかえる</rt></ruby>」。",
    "錯誤：送別朋友應說「<ruby>友達<rt>ともだち</rt></ruby>を<ruby>見送る<rt>みおくる</rt></ruby>」，不是「<ruby>迎える<rt>むかえる</rt></ruby>」。"
  ],
  "34": [
    "正確：「<ruby>友達<rt>ともだち</rt></ruby>を<ruby>見送る<rt>みおくる</rt></ruby>」表示送別朋友，正確。",
    "錯誤：寄信應說「<ruby>手紙<rt>てがみ</rt></ruby>を<ruby>送る<rt>おくる</rt></ruby>」，不是「<ruby>見送る<rt>みおくる</rt></ruby>」。",
    "錯誤：等待應說「<ruby>時間<rt>じかん</rt></ruby>を<ruby>待つ<rt>まつ</rt></ruby>」，不是「<ruby>見送る<rt>みおくる</rt></ruby>」。",
    "錯誤：打電話應說「<ruby>電話<rt>でんわ</rt></ruby>をかける」，不是「<ruby>見送る<rt>みおくる</rt></ruby>」。"
  ],
  "35": [
    "正確：「<ruby>顔<rt>かお</rt></ruby>を<ruby>見つめる<rt>みつめる</rt></ruby>」表示凝視臉龐，正確。",
    "錯誤：翻書應說「<ruby>本<rt>ほん</rt></ruby>を<ruby>開く<rt>あける</rt></ruby>」，不是「<ruby>見つめる<rt>みつめる</rt></ruby>」。",
    "錯誤：檢查手錶應說「<ruby>時計<rt>とけい</rt></ruby>を<ruby>調べる<rt>しらべる</rt></ruby>」，不是「<ruby>見つめる<rt>みつめる</rt></ruby>」。",
    "錯誤：拍照應說「<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮る<rt>とる</rt></ruby>」，不是「<ruby>見つめる<rt>みつめる</rt></ruby>」。"
  ],
  "36": [
    "正確：「<ruby>景色<rt>けしき</rt></ruby>を<ruby>見渡す<rt>みわたす</rt></ruby>」表示眺望景色，正確。",
    "錯誤：顯微鏡觀察應說「<ruby>観察する<rt>かんさつする</rt></ruby>」，不是「<ruby>見渡す<rt>みわたす</rt></ruby>」。",
    "錯誤：寫地址應說「<ruby>住所<rt>じゅうしょ</rt></ruby>を<ruby>書く<rt>かく</rt></ruby>」，不是「<ruby>見渡す<rt>みわたす</rt></ruby>」。",
    "錯誤：翻書頁應說「ページをめくる」，不是「<ruby>見渡す<rt>みわたす</rt></ruby>」。"
  ],
  "37": [
    "正確：「<ruby>試合<rt>しあい</rt></ruby>を<ruby>見逃す<rt>みのがす</rt></ruby>」表示錯過比賽，正確。",
    "錯誤：關門應說「ドアを<ruby>閉める<rt>しめる</rt></ruby>」，不是「<ruby>見逃す<rt>みのがす</rt></ruby>」。",
    "錯誤：打電話應說「<ruby>電話<rt>でんわ</rt></ruby>をかける」，不是「<ruby>見逃す<rt>みのがす</rt></ruby>」。",
    "錯誤：和朋友說話應說「<ruby>友達<rt>ともだち</rt></ruby>と<ruby>話す<rt>はなす</rt></ruby>」，不是「<ruby>見逃す<rt>みのがす</rt></ruby>」。"
  ],
  "38": [
    "正確：「<ruby>先輩<rt>せんぱい</rt></ruby>に<ruby>見習う<rt>みならう</rt></ruby>」表示以學長為榜樣，正確。",
    "錯誤：模仿衣服應說「<ruby>服<rt>ふく</rt></ruby>を<ruby>真似する<rt>まねする</rt></ruby>」，不是「<ruby>見習う<rt>みならう</rt></ruby>」。",
    "錯誤：向老師提問應說「<ruby>先生<rt>せんせい</rt></ruby>に<ruby>質問<rt>しつもん</rt></ruby>する」，不是「<ruby>見習う<rt>みならう</rt></ruby>」。",
    "錯誤：學做菜應說「<ruby>料理<rt>りょうり</rt></ruby>を<ruby>習う<rt>ならう</rt></ruby>」，不是「<ruby>見習う<rt>みならう</rt></ruby>」。"
  ],
  "39": [
    "正確：「<ruby>歌い方<rt>うたいかた</rt></ruby>を<ruby>真似<rt>まね</rt></ruby>る」表示模仿唱法，正確。",
    "錯誤：向老師提問應說「<ruby>先生<rt>せんせい</rt></ruby>に<ruby>聞く<rt>きく</rt></ruby>」，不是「<ruby>真似<rt>まね</rt></ruby>る」。",
    "錯誤：看手錶應說「<ruby>時計<rt>とけい</rt></ruby>を<ruby>見る<rt>みる</rt></ruby>」，不是「<ruby>真似<rt>まね</rt></ruby>る」。",
    "錯誤：開車應說「<ruby>車<rt>くるま</rt></ruby>を<ruby>運転する<rt>うんてんする</rt></ruby>」，不是「<ruby>真似<rt>まね</rt></ruby>る」。"
  ],
  "40": [
    "正確：「<ruby>お金<rt>おかね</rt></ruby>を<ruby>貯める<rt>ためる</rt></ruby>」表示存錢，正確。",
    "錯誤：收集書應說「<ruby>本<rt>ほん</rt></ruby>を<ruby>集める<rt>あつめる</rt></ruby>」，不是「<ruby>貯める<rt>ためる</rt></ruby>」。",
    "錯誤：花時間應說「<ruby>時間<rt>じかん</rt></ruby>を<ruby>使う<rt>つかう</rt></ruby>」，不是「<ruby>貯める<rt>ためる</rt></ruby>」。",
    "錯誤：放冰箱應說「<ruby>冷蔵庫<rt>れいぞうこ</rt></ruby>に<ruby>入れる<rt>いれる</rt></ruby>」，不是「<ruby>貯める<rt>ためる</rt></ruby>」。"
  ],
  "41": [
    "正確：「<ruby>お金<rt>おかね</rt></ruby>を<ruby>稼ぐ<rt>かせぐ</rt></ruby>」表示賺錢，正確。",
    "錯誤：增加朋友應說「<ruby>友人<rt>ゆうじん</rt></ruby>を<ruby>増やす<rt>ふやす</rt></ruby>」，不是「<ruby>稼ぐ<rt>かせぐ</rt></ruby>」。",
    "錯誤：取水應說「<ruby>水<rt>みず</rt></ruby>を<ruby>汲む<rt>くむ</rt></ruby>」，不是「<ruby>稼ぐ<rt>かせぐ</rt></ruby>」。",
    "錯誤：搬行李應說「<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>運ぶ<rt>はこぶ</rt></ruby>」，不是「<ruby>稼ぐ<rt>かせぐ</rt></ruby>」。"
  ],
  "42": [
    "正確：「<ruby>時間<rt>じかん</rt></ruby>がなくて<ruby>焦る<rt>あせる</rt></ruby>」表示因時間不足而著急，正確。",
    "錯誤：聽到好消息應說「<ruby>喜ぶ<rt>よろこぶ</rt></ruby>」，不是「<ruby>焦る<rt>あせる</rt></ruby>」。",
    "錯誤：問題解開應說「<ruby>安心<rt>あんしん</rt></ruby>する」，不是「<ruby>焦る<rt>あせる</rt></ruby>」。",
    "錯誤：放鬆應說「くつろぐ」，不是「<ruby>焦る<rt>あせる</rt></ruby>」。"
  ],
  "43": [
    "正確：「<ruby>書類<rt>しょるい</rt></ruby>の<ruby>誤字<rt>ごじ</rt></ruby>を<ruby>見落とす<rt>みおとす</rt></ruby>」は確認時に見逃す意で最も自然。",
    "錯誤：電車に乗り遅れる場合は「<ruby>電車<rt>でんしゃ</rt></ruby>を<ruby>乗り遅れる<rt>のりおくれる</rt></ruby>」。",
    "錯誤：人を見つける場合は「<ruby>友達<rt>ともだち</rt></ruby>を<ruby>見つける<rt>みつける</rt></ruby>」。",
    "錯誤：チャンスを逃す場合は「チャンスを<ruby>見逃す<rt>みのがす</rt></ruby>」。"
  ],
  "44": [
    "正確：「<ruby>被害<rt>ひがい</rt></ruby>が<ruby>村<rt>むら</rt></ruby>へ<ruby>及ぶ<rt>およぶ</rt></ruby>」は影響範囲が広がる意で正しい。",
    "錯誤：声を出す場合は「<ruby>声<rt>こえ</rt></ruby>を<ruby>響かせる<rt>ひびかせる</rt></ruby>」。",
    "錯誤：影響を与える場合は「<ruby>影響<rt>えいきょう</rt></ruby>を<ruby>及ぼす<rt>およぼす</rt></ruby>」。",
    "錯誤：努力をする場合は「<ruby>努力<rt>どりょく</rt></ruby>を<ruby>尽くす<rt>つくす</rt></ruby>」。"
  ],
  "45": [
    "正確：「<ruby>声<rt>こえ</rt></ruby>がホールに<ruby>響く<rt>ひびく</rt></ruby>」は音の反響で正しい。",
    "錯誤：笑顔は「<ruby>笑顔<rt>えがお</rt></ruby>が<ruby>映える<rt>はえる</rt></ruby>」。",
    "錯誤：匂いは「<ruby>匂い<rt>におい</rt></ruby>が<ruby>漂う<rt>ただよう</rt></ruby>」。",
    "錯誤：時計は「<ruby>時計<rt>とけい</rt></ruby>を<ruby>見る<rt>みる</rt></ruby>」。"
  ],
  "46": [
    "正確：「<ruby>役割<rt>やくわり</rt></ruby>を<ruby>務める<rt>つとめる</rt></ruby>」は任務を果たす意で正しい。",
    "錯誤：銀行で働く場合は「<ruby>銀行<rt>ぎんこう</rt></ruby>に<ruby>勤める<rt>つとめる</rt></ruby>」。",
    "錯誤：約束は「<ruby>約束<rt>やくそく</rt></ruby>を<ruby>守る<rt>まもる</rt></ruby>」。",
    "錯誤：病気とは「<ruby>病気<rt>びょうき</rt></ruby>と<ruby>闘う<rt>たたかう</rt></ruby>」。"
  ],
  "47": [
    "正確：「<ruby>事故<rt>じこ</rt></ruby>を<ruby>防ぐ<rt>ふせぐ</rt></ruby>」は未然に防ぐ意で正しい。",
    "錯誤：人をさける場合は「<ruby>人<rt>ひと</rt></ruby>を<ruby>避ける<rt>さける</rt></ruby>」。",
    "錯誤：質問をさける場合は「<ruby>質問<rt>しつもん</rt></ruby>を<ruby>避ける<rt>さける</rt></ruby>」。",
    "錯誤：税金は「<ruby>税金<rt>ぜいきん</rt></ruby>を<ruby>逃れる<rt>のがれる</rt></ruby>」。"
  ],
  "48": [
    "正確：「<ruby>混雑<rt>こんざつ</rt></ruby>を<ruby>避ける<rt>さける</rt></ruby>」は混雑をさける意で正しい。",
    "錯誤：事故は「<ruby>事故<rt>じこ</rt></ruby>を<ruby>防ぐ<rt>ふせぐ</rt></ruby>」。",
    "錯誤：風邪は「<ruby>風邪<rt>かぜ</rt></ruby>を<ruby>防ぐ<rt>ふせぐ</rt></ruby>」。",
    "錯誤：地震には「<ruby>地震<rt>じしん</rt></ruby>に<ruby>耐える<rt>たえる</rt></ruby>」。"
  ],
  "49": [
    "正確：「<ruby>地震<rt>じしん</rt></ruby>に<ruby>耐える<rt>たえる</rt></ruby>」は揺れにこらえる意で正しい。",
    "錯誤：喜びの場合は「<ruby>嬉しさ<rt>うれしさ</rt></ruby>のあまり」。",
    "錯誤：人に助けられる場合は「<ruby>人<rt>ひと</rt></ruby>に<ruby>頼る<rt>たよる</rt></ruby>」。",
    "錯誤：仕事をやり遂げる場合は「<ruby>仕事<rt>しごと</rt></ruby>を<ruby>こなす<rt>こなす</rt></ruby>」。"
  ],
  "50": [
    "正確：「<ruby>感謝<rt>かんしゃ</rt></ruby>の<ruby>気持ち<rt>きもち</rt></ruby>を<ruby>表す<rt>あらわす</rt></ruby>」は気持ちを示す意で正しい。",
    "錯誤：喜びの様子は「<ruby>喜び<rt>よろこび</rt></ruby>が<ruby>表れる<rt>あらわれる</rt></ruby>」。",
    "錯誤：結果は「<ruby>結果<rt>けっか</rt></ruby>が<ruby>出る<rt>でる</rt></ruby>」。",
    "錯誤：時間は「<ruby>時間<rt>じかん</rt></ruby>を<ruby>守る<rt>まもる</rt></ruby>」。"
  ]
};
// 難易度：1=易／2=中／3=難
const LEVELS = {
  1: 1, 2: 3, 3: 2, 4: 2, 5: 3, 6: 2, 7: 2, 8: 2, 9: 2, 10: 3,
  11: 1, 12: 1, 13: 3, 14: 2, 15: 2, 16: 2, 17: 1, 18: 2, 19: 2, 20: 2,
  21: 2, 22: 2, 23: 3, 24: 3, 25: 2, 26: 1, 27: 1, 28: 2, 29: 2, 30: 3,
  31: 3, 32: 1, 33: 1, 34: 2, 35: 1, 36: 2, 37: 3, 38: 3, 39: 2, 40: 1,
  41: 1, 42: 1,
  43: 3, 44: 3, 45: 2, 46: 3, 47: 1, 48: 2, 49: 2, 50: 1
};
QUESTIONS.forEach(q => { q.details = DETAILS[q.id]; q.level = LEVELS[q.id]; });
