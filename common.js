/* ================================================================
   BASICサッカースクール 共通設定・共通処理
   ★ 内容を変えるときは「設定」〜「パートナー」のデータ部分だけ編集
   ★ 空欄（"" や []）の項目はサイト上に表示されません。
     事実が確認できたものだけ入力してください。
   ================================================================ */

/* ---------- 設定 ---------- */
const CONFIG = {
  // Apps Script（管理画面）をデプロイしたURL。空なら下の「見本データ」を表示
  GAS_URL: "https://script.google.com/macros/s/AKfycbwQGG8kIn990y5hIc6lFyWdqZAcRLKtd8D4QgFhlRefjw38bh1Zj6ZvrMXY7Pz8DQhKVg/exec",
  TEL: "080-5722-3706",          // 電話番号（空なら非表示）
  INSTAGRAM: "https://www.instagram.com/basic.soccer.school/",
  LINE: "",                      // LINE公式アカウントのURL（あれば）
  HERO_VIDEO: ""                 // トップの背景動画（例 "images/hero.mp4"）。空なら写真
};

/* ---------- スクール情報（現サイトの掲載内容） ---------- */
const SCHOOL = {
  target: "5歳前後〜小学6年生（男女）",
  day: "毎週水曜日",
  count: "月4〜5回",
  time: "18:45〜21:00（クラスにより異なります）",
  venue: "フッチ・スポーツパーク pivo",
  venueArea: "札幌市白石区北郷",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("フッチ・スポーツパーク pivo 札幌市白石区"),
  office: "札幌市西区八軒5条東4丁目1",
  rep: "佐藤 玲那也",
  fees: [
    { label: "初回体験", en: "FREE TRIAL", price: "無料", note: "まずはお気軽にどうぞ", free: true },
    { label: "入会金・年会費", en: "ENTRY FEE", price: "0", unit: "円", note: "かかりません" },
    { label: "月謝", en: "MONTHLY", price: "6,000", unit: "円", note: "月5回の月は6,500円（両クラス共通）", main: true },
    { label: "単発参加", en: "DROP-IN", price: "2,000", unit: "円", note: "1回あたり" }
  ],
  feeNotes: ["兄弟で通う場合は、お得な兄弟料金があります。", "お支払いは最初のレッスン日に現金でお願いします。"],
  // 兄弟料金（2025年11月22日のInstagram投稿より。合計金額）
  siblings: [
    { n: "兄弟2人", m4: "10,000", m5: "11,000" },
    { n: "兄弟3人", m4: "13,000", m5: "14,000" }
  ],
  bring: [],      // 持ち物（例 ["ボール（4号球）", "飲み物", "室内シューズ"]）確認できたら入力
  // クラス（2025年11月22日のInstagram投稿より）
  classes: [
    { name: "BASIC Future", level: "初心者〜中級者向け", time: "18:45〜20:00",
      lead: "サッカーを始めたい！ サッカーを楽しみたい！ 新しい趣味を見つけたい！ そんな選手に向けたクラスです。",
      goal: "サッカーの楽しさを感じながら、基礎技術や考える力を身につけ、自信を持ってプレーできる選手を目指します。" },
    { name: "BASIC Elite", level: "上級者向け", time: "20:00〜21:00",
      lead: "すでにサッカーを経験していて、もっと高いレベルを目指したい！ 高い意識・強度の中で成長したい！ そんな選手に向けた本気のクラスです。",
      goal: "より高い基準を求めながら、技術・判断力・個人戦術を磨き、試合で違いを生み出せる選手を目指します。" }
  ],
  classRule: ["現在の実力", "サッカーへの意識", "成長したいという意欲", "目指している目標"]
};

/* ---------- コーチ ---------- */
// en：ローマ字表記　now：現在の所属（あれば）　profile：[項目, 内容] の一覧　message・license など空欄は非表示
// 佐藤・石黒の now / profile / 経歴の最後の1行は、北海道フォルトゥナFC 公式サイトの選手プロフィール（2026年）より
const STAFF = [
  {
    id: "sato", name: "佐藤 玲那也", en: "RENAYA SATO", kana: "", role: "代表", roleEn: "REPRESENTATIVE",
    photo: "images/coach1.jpg", pos: "50% 30%",
    now: "北海道フォルトゥナFC 所属（背番号3）",
    profile: [["出身地", "北海道札幌市"], ["ニックネーム", "れっくん"], ["特技", "行動力"]],
    message: "", philosophy: "", specialty: [], coaching: [], license: [],
    career: ["アンフィニ（全国出場）", "旭川実業高校（全国高校サッカー選手権大会 全国大会出場）", "札幌大学（全国大会出場）", "MIOびわこ滋賀（現：JFLレイラック滋賀）", "北海道フォルトゥナFC（現所属）"]
  },
  {
    id: "utsumi", name: "内海 三矢", en: "MITSUYA UCHIUMI", kana: "", role: "コーチ", roleEn: "COACH",
    photo: "images/coach2.jpg", pos: "45% 20%",
    message: "", philosophy: "", specialty: [], coaching: [], license: [],
    career: ["旭川実業高校（全国高校サッカー選手権大会 全国大会出場）", "金沢星稜大学（全国大会出場）"]
  },
  {
    id: "ishiguro", name: "石黒 尚", en: "NAO ISHIGURO", kana: "", role: "コーチ", roleEn: "COACH",
    photo: "images/coach3.jpg", pos: "60% 20%",
    now: "北海道フォルトゥナFC 所属（背番号10）",
    profile: [["出身地", "北海道恵庭市"], ["ニックネーム", "ぐろ"], ["特技", "ラテアート"]],
    message: "", philosophy: "", specialty: [], coaching: [], license: [],
    career: ["コンサドーレ札幌U-15（全国出場）", "東海大札幌高校", "札幌大学（全国大会出場）", "北海道フォルトゥナFC（現所属）", "小中高大：北海道選抜"]
  }
];

/* ---------- 保護者の声（了承を得た実際の声だけ。空なら欄ごと非表示） ---------- */
const VOICES = [
  // { catch:"毎週水曜日を楽しみにしています", text:"（本文）", who:"小学3年生 保護者" },
];

/* ---------- よくある質問（確認済みの内容だけ） ---------- */
const FAQ = [
  { q: "サッカーが初めてでも参加できますか？", a: "はい。個々のレベルに応じたレッスンをしているので、これからサッカーを始める初心者の方から、プロや強豪校進学を目指す上級者まで幅広く対応しています。" },
  { q: "何歳から参加できますか？", a: "5歳前後から小学6年生までの男女が対象です。女子選手の指導歴もあり、男女ともに歓迎しています。" },
  { q: "無料体験はできますか？", a: "はい。初回の体験は無料です。このサイトの無料体験フォーム、またはお電話でお申し込みください。" },
  { q: "費用はどのくらいかかりますか？", a: "月謝6,000円（水曜日が5回ある月は6,500円）です。入会金・年会費はかかりません。1回2,000円の単発参加もできます。" },
  { q: "兄弟で通うと割引はありますか？", a: "兄弟料金があります。兄弟2人で月4回の月は合計10,000円（5回の月は11,000円）、3人で合計13,000円（5回の月は14,000円）です。" },
  { q: "クラスはどうやって決まりますか？", a: "学年だけで決めるのではなく、一人ひとりの現在の実力・サッカーへの意識・成長したいという意欲・目指している目標をふまえて決めます。実力や成長に応じた飛び級制度もあります。" },
  { q: "入会方法を教えてください。", a: "まずは無料体験にお申し込みください。担当より折り返しご連絡します。入会後の月謝は、最初のレッスン日に現金でお支払いください。" },
  { q: "雨や雪の日も練習はありますか？", a: "練習は屋内の施設（フッチ・スポーツパーク pivo）で行うので、天気の心配はいりません。" }
  // 確認できたら追加：他チームとの掛け持ち／持ち物／保護者の当番 など
];

/* ---------- パートナー ---------- */
// tier（区分）："MAIN"（メインスポンサー）／"OFFICIAL"（オフィシャルスポンサー）。2026-12-11 代表の指示で設定。
//   新しい企業は区分が決まるまで空欄（区分なしの「PARTNERS」として表示。勝手にランク付けしない）。
// kind："company"（企業・店舗。個別ページあり）／"person"（個人。個別ページなし。tier が空なら「SUPPORTERS」に表示）
// 以下の項目は空欄なら非表示：industry（業種）area（エリア）catch about message services benefits address hours tel sns photo
// about（企業紹介）は各社の公式サイト・公式Instagramの掲載内容より（2026-12-11 確認。KJ HOUSE・RAY・美園すずき整骨院 は BASIC 公式Instagramのスポンサー契約投稿（2025-03）より。大聖は代表からの紹介文より。北海葬祭は公式サイトの会社概要より）
const PARTNERS = [
  { id: "hokkaisousai", name: "北海葬祭株式会社", logo: "images/sp15.svg", url: "https://www.hokkaisousai.jp/", kind: "company", tier: "MAIN", industry: "葬儀・葬祭", area: "札幌市中央区",
    about: "1937年創業、札幌市の葬儀社です。「まごころセレモニー」をモットーに、直葬・家族葬から一般葬・社葬まで、事前相談からお葬式後のアフターサービスまでトータルでサポートしています。札幌市内に直営の「北海斎場」（山鼻・豊平・手稲・中央）があり、24時間365日対応しています。" },
  { id: "start", name: "株式会社スタート", logo: "images/sp1.png", url: "https://hokkaido-start.com/", kind: "company", tier: "OFFICIAL", industry: "不動産・居住支援", area: "札幌市",
    about: "札幌市を中心に、連帯保証人・保証会社の審査不要で入居できる賃貸物件を取り扱っています。北海道知事指定の住宅確保要配慮者居住支援法人として、住まいの確保が難しい方の入居支援や生活保護の申請サポート、就労支援・介護支援にも取り組んでいます。" },
  { id: "signal", name: "株式会社SIGNAL", logo: "images/sp2.png", url: "https://www.sapporo-signal.com/", kind: "company", tier: "OFFICIAL", industry: "訪問看護・グループホーム", area: "札幌市中央区",
    about: "札幌市を中心に、訪問看護事業「CoCoA看護ステーション」と「グループホームCaCaO」を運営しています。医療の現場で求められる「ヒューマンケア」を大切に、利用者様やご家族の声に耳を傾けた看護・介護サービスの提供に努めています。" },
  { id: "pivo", name: "フッチ・スポーツパーク pivo", logo: "images/sp3.png", url: "https://fsp-pivo.com/", kind: "company", tier: "OFFICIAL", industry: "スポーツ施設", area: "札幌市白石区",
    about: "札幌市白石区北郷にあるフットサル場です（運営：合同会社JBSスポーツ）。38m×18mのメインコートと20m×10mのサブコートを備え、キッズスクールや個サル、親子フットサルなどのイベントも開催しています。BASICサッカースクールの活動会場です。" },
  { id: "kjhouse", name: "KJ HOUSEパートナーズ合同会社", logo: "images/sp4.png", url: "https://kj-house-ptn.com/", kind: "company", tier: "OFFICIAL", industry: "不動産", area: "札幌市",
    about: "札幌市で、不動産の管理、新築の企画、プロパティマネジメント、内装・大規模修繕・建物解体、損害保険代理店の業務を手がけています。お部屋探しでは、仲介手数料無料・初期費用を抑えた物件探しにも対応しています。" },
  { id: "ray", name: "合同会社RAY", logo: "images/sp5.jpg", url: "", kind: "company", tier: "OFFICIAL", industry: "相談支援事業所", area: "札幌市",
    about: "札幌市内で相談支援事業所として活動しています。生活の中での困りごとや悩みごとなど、さまざまな相談の解決に向けて一緒に考えながら、地域の社会資源などの情報提供や紹介を行い、ほかの関係機関とも連携して支援しています。" },
  { id: "kumagai", name: "合同会社熊谷プランニング", logo: "images/sp6.jpg", url: "https://kumanoko2024.com/", kind: "company", tier: "OFFICIAL", industry: "障がい者グループホーム", area: "札幌市",
    about: "札幌市豊平区で、軽度の知的障がい・精神障がいをお持ちの方向けのグループホーム「くまのこ」を運営しています（2024年9月開設）。利用者さんを「我が子のように大切にする」という想いから名付けられました。" },
  { id: "aquaclara", name: "アクアクララ北海道", logo: "images/sp7.jpg", url: "https://hokkaido.aquaclara-web.jp/", kind: "company", tier: "OFFICIAL", industry: "ウォーターサーバー", area: "札幌市白石区",
    about: "アクアクララ北海道（株式会社アクアクララレモン北海道支店）は、札幌市・石狩市を中心に、ウォーターサーバーのレンタルとおいしいお水の宅配サービスを展開しています。" },
  { id: "sportec", name: "プロショップ スポテック", logo: "images/sp8.png", url: "https://shop.sportec.jp/", kind: "company", tier: "OFFICIAL", industry: "スポーツ用品店", area: "",
    about: "アウトドア・レジャー用品やスポーツ用品を取り扱うショップです。オンラインショップ「SPORTEC.JP」も運営しています。" },
  { id: "suzuki", name: "美園すずき整骨院", logo: "images/sp9.png", url: "", kind: "company", tier: "OFFICIAL", industry: "整骨院", area: "札幌市",
    about: "スポーツ中のケガやその予防、交通事故によるケガやむちうちの治療を行っています。BASICサッカースクールと提携しているので、治療を受けるときは受付で「BASICサッカースクールに通っている」または「佐藤の紹介」と伝えてください。" },
  { id: "misono", name: "みその こどもとおとな整骨院", logo: "images/sp10.jpg", url: "", kind: "company", tier: "OFFICIAL", industry: "整骨院", area: "札幌市豊平区",
    about: "札幌市豊平区美園にある、球技に特化した整骨院です。スポーツのケガや障害に対応し、こどもからプロ選手まで、年代を問わずケガからの復帰をサポートしています。",
    sns: { instagram: "https://www.instagram.com/misono.kodomo.otona0101/" } },
  { id: "taisei", name: "株式会社大聖", logo: "images/sp13.jpg", url: "", kind: "company", tier: "OFFICIAL", industry: "建設関連", area: "札幌市",
    about: "札幌市を拠点に建設関連の事業を手がけ、地域を支える企業として活動しています。",
    sns: { instagram: "https://www.instagram.com/taisei__08041001/" } },
  { id: "housevalue", name: "ハウスバリュー株式会社", logo: "images/sp14.jpg", url: "https://housevalue.jp/", kind: "company", tier: "OFFICIAL", industry: "不動産（お部屋探し）", area: "札幌市",
    about: "お部屋探しサービス「HOUSE VALUE（ハウスバリュー）」を運営する、北海道知事免許の不動産会社です。仲介手数料0円で、札幌市内全エリアの賃貸物件を紹介しています。24時間の無料相談にも対応しています。" },
  { id: "makita", name: "牧田 隆史 様", logo: "images/sp11.jpg", kind: "person", tier: "OFFICIAL" },
  { id: "kazukawa", name: "数川 直哉 様", logo: "images/sp12.jpg", kind: "person", tier: "OFFICIAL" }
];

// パートナー区分（表示名と順番）
const TIERS = [
  { key: "MAIN", en: "MAIN SPONSOR", jp: "メインスポンサー" },
  { key: "OFFICIAL", en: "OFFICIAL SPONSOR", jp: "オフィシャルスポンサー" },
  { key: "", en: "PARTNERS", jp: "パートナー企業・店舗" }
];

// コンテンツスポンサー（協賛が正式に決まったものだけ。例 lab:{ label:"PRESENTED BY", partner:"sportec" }）
const CONTENT_SPONSORS = {
  lab: null,   // BASIC FOOTBALL LAB（ワンポイント動画）
  news: null   // ニュース
};

/* ---------- 活動の様子（ABOUTページのギャラリー。images/photos/ に入れた写真を並べる順に） ---------- */
const GALLERY = [
  { src: "images/photos/p18.jpg", alt: "スクール生とコーチの集合写真", wide: true },
  { src: "images/photos/p16.jpg", alt: "笑顔でボールを追いかける子ども" },
  { src: "images/photos/p01.jpg", alt: "試合中、ベンチで試合を見つめる子どもたち" },
  { src: "images/photos/p12.jpg", alt: "ボールを足元に置いて笑う子ども" },
  { src: "images/photos/p04.jpg", alt: "体育館でボールを使ったウォーミングアップ" },
  { src: "images/photos/p09.jpg", alt: "コーンの間をドリブルする練習" },
  { src: "images/photos/p13.jpg", alt: "ボールに足をのせて練習を待つ選手" },
  { src: "images/photos/p19.jpg", alt: "練習後の集合写真" },
  { src: "images/photos/p20.jpg", alt: "練習後の集合写真" }
];

/* ---------- ニュースのカテゴリ（管理画面の「種別」→ 英字表記） ---------- */
const NEWS_CATS = {
  "お知らせ": "INFORMATION", "ブログ": "STORIES", "活動レポート": "REPORT", "トレーニング": "TRAINING",
  "イベント": "EVENT", "パートナー": "PARTNER", "地域": "COMMUNITY"
};

/* ---------- 育成メソッド・選ばれる理由・入会の流れ（現サイトの掲載内容にもとづく） ---------- */
const METHOD = [
  { en: "THINK", jp: "発想力", text: "自由な発想でプレーを生み出す力を育てます。", photo: "images/photos/p03.jpg", alt: "作戦ボードを使ってコーチの説明を聞く子どもたち" },
  { en: "DECIDE", jp: "判断力", text: "答えを押しつけず、試合の中で自分で考えてプレーを選ぶ力を伸ばします。", photo: "images/photos/p15.jpg", alt: "ボールを奪い合うゲーム形式の練習" },
  { en: "PLAY", jp: "技術力", text: "イメージをプレーで表現するための、ボールコントロールの基礎を身につけます。個々のレベルに応じたレッスンで、一人ひとりの技術を伸ばします。", photo: "images/photos/p10.jpg", alt: "ボールコントロールの練習" }
];
const WHY = [
  { t: "全国大会を経験したコーチ陣", d: "高校・大学の全国大会で活躍した選手や、JFL（日本フットボールリーグ）の元選手が在籍。選手として身につけた知見と技術を、惜しみなく伝えます。" },
  { t: "自主性を重視した指導", d: "押しつけ型の指導ではなく、子どもたち自身が考え、判断し、表現する力を伸ばします。" },
  { t: "初心者から上級者まで", d: "個々のレベルに応じたレッスン。プロや強豪校進学を目指す子から、これからサッカーを始める子まで幅広く対応します。" },
  { t: "通いやすい料金体系", d: "入会金・年会費は0円、月謝6,000円。1回2,000円の単発参加や兄弟料金もあります。" },
  { t: "一人ひとりの成長を大切に", d: "女子選手の指導歴もあり、男女ともに歓迎。自分のため・チームのために活躍できる選手を育てます。" }
];
const FLOW = [
  { t: "申し込み", d: "無料体験フォーム、またはお電話でお申し込みください。" },
  { t: "日程の確認", d: "担当より折り返しご連絡し、体験日を決めます。" },
  { t: "無料体験", d: "水曜日のレッスンに参加。初回の体験は無料です。" },
  { t: "入会検討", d: "体験後、ご家庭でご検討ください。入会後の月謝は最初のレッスン日に現金でお支払いいただきます。" }
];

/* ---------- 見本データ（GAS_URL 未設定時だけ表示） ---------- */
/* ---------- FOOTBALL LAB の動画（サイトに直接のせる分） ---------- */
// 管理画面（スプレッドシート）に登録した動画と合わせて表示します。同じURLは1つにまとめます。
// 文章は Instagram の投稿文より。thumb（一覧の表紙画像）は images/lab/ に保存。
const VIDEOS = [
  { id: "ig-DPV_hw1E5Rm", thumb: "images/lab/DPV_hw1E5Rm.jpg", date: "2025-10-03", title: "個人戦術がチーム力を上げる。判断・決断・実行", url: "https://www.instagram.com/reel/DPV_hw1E5Rm/", category: "戦術",
    note: "チーム戦術と個人戦術をうまく掛け合わせて、いいチーム、いい選手が生まれる。\n個人戦術がチーム力を上げて、チーム戦術が個人力を上げる。\nBASICサッカースクールでは、個人戦術、グループ戦術を中心に指導しています。\n\nサッカーには同じ現象なんて無い。\nパススピード、シュートスピード、相手の距離、味方の動き、トラップの位置、声かけ。全ての現象が変わる。\nその中で大切な事は、対応力。色々な現象を想定して練習する事。\n判断、決断、実行。\n結果が出た時には、もっとサッカーが楽しくなる。\n楽しいの質を上げて、高いレベルで楽しもう。" },
  { id: "ig-DNeaeC6y56-", thumb: "images/lab/DNeaeC6y56-.jpg", date: "2025-08-18", title: "守備：ボールを奪い切る", url: "https://www.instagram.com/reel/DNeaeC6y56-/", category: "守備",
    note: "ボールを奪い切る。\n奪った後が1番大切。\n粘り強く、手・体・足の使い方やタイミングが大切です。" },
  { id: "ig-DNc6XcDRwiQ", thumb: "images/lab/DNc6XcDRwiQ.jpg", date: "2025-08-17", title: "声で伝える、体で伝える。現役選手のコーチング", url: "https://www.instagram.com/reel/DNc6XcDRwiQ/", category: "コーチング", coach: "sato",
    note: "佐藤コーチが現在も現役でプレーしているからこそ、伝えられる事がある。\n声で伝える、体で伝える（コーチング・お手本）。\n\nBASICサッカースクールで1番大切にしている事は、来てくれた子どもたちにサッカーを楽しんでもらう事。そこから、その子に合ったアドバイスをします。\nコーチ3人体制の手厚いスクールで、個人スキルを伸ばすために一緒に考え、一緒に成長します。\n\nチームで思うような活躍ができない、練習を毎日しているけれどなかなか結果が出ない、周りに比べて特徴がない。\nどうしたらその悩みを解決できるかを一緒に考え、時には子どもたちの試合を実際に見に行き、できている事・できていない事を整理して一緒に解決していきます。\n\nBASICに来てくれている子どもたちを、試合で活躍させられるように全力を尽くします。" }
];

const SAMPLE = {
  posts: [{ id: "s1", date: "2026-12-09", kind: "お知らせ", title: "ホームページをリニューアルしました", image: "", body: "ホームページをリニューアルしました。" }],
  videos: [{ id: "v1", date: "2026-12-09", title: "（見本）ワンポイント解説", url: "https://www.instagram.com/reel/DPV_hw1E5Rm/", category: "ドリブル", note: "" }]
};
/* ================================================================ */


/* ---------- 以下は共通処理（通常は編集不要） ---------- */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = d => String(d || "").replace(/-/g, ".");
const linkify = s => esc(s).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
const $ = (s, el = document) => el.querySelector(s);
const has = v => Array.isArray(v) ? v.length > 0 : !!(v && String(v).trim());
const catEn = k => NEWS_CATS[k] || "NEWS";
const partnerById = id => PARTNERS.find(p => p.id === id);
const companies = () => PARTNERS.filter(p => p.kind !== "person");
const persons = () => PARTNERS.filter(p => p.kind === "person");
// 区分ごとの一覧（区分のある個人も含む。区分なしの個人は SUPPORTERS へ）
const tierList = key => PARTNERS.filter(p => (p.tier || "") === key && (p.tier || p.kind !== "person"));
const ARROW = '<svg class="arw" viewBox="0 0 24 12" aria-hidden="true"><path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

function img(src, alt, cls = "") {
  if (!src) return `<div class="ph-empty ${cls}"><span>PHOTO</span></div>`;
  return `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.outerHTML='<div class=&quot;ph-empty&quot;><span>PHOTO</span></div>'">`;
}
function btn(href, jp, cls = "", en = "") {
  return `<a class="btn ${cls}" href="${href}">${en ? `<span class="btn-en">${en}</span>` : ""}<span>${jp}</span>${ARROW}</a>`;
}
// セクション見出し（番号は CSS で自動採番）
function head(en, jp, opt = {}) {
  return `<div class="sh ${opt.cls || ""}"><div class="sh-k"><span class="sh-n"></span><span class="sh-line"></span>${opt.kicker || en}</div>
    <h2 class="sh-t"><span class="en">${en}</span><span class="jp">${jp}</span></h2></div>`;
}

// 記事・動画の読み込み（1回だけ取得して使い回す）
let _data;
// 管理画面の動画 ＋ VIDEOS（同じURLは管理画面側を優先）を、日付の新しい順に
function mergeVideos(list) {
  const key = u => String(u || "").replace(/[?#].*$/, "").replace(/\/$/, "");
  const have = new Set((list || []).map(v => key(v.url)));
  return (list || []).concat(VIDEOS.filter(v => !have.has(key(v.url)))).sort((a, b) => String(b.date).localeCompare(String(a.date)));
}
function loadData() {
  if (_data) return _data;
  // 同じタブ内では5分間、取得結果を使い回す（ページ移動のたびに待たないように）
  try { const c = JSON.parse(sessionStorage.getItem("basicData2") || "null"); if (c && Date.now() - c.t < 300000) return (_data = Promise.resolve(c.d)); } catch (e) {}
  _data = !CONFIG.GAS_URL ? Promise.resolve(SAMPLE)
    : fetch(CONFIG.GAS_URL + "?api=all").then(r => r.json())
      .then(d => { d = { posts: d.posts || [], videos: mergeVideos(d.videos) }; try { sessionStorage.setItem("basicData2", JSON.stringify({ t: Date.now(), d })); } catch (e) {} return d; })
      .catch(() => ({ posts: [], videos: mergeVideos([]), error: true }));
  return _data;
}

// 動画URL → 埋め込み情報
function embedOf(url) {
  url = String(url || "").trim();
  let m = url.match(/instagram\.com\/(?:[^\/]+\/)?(reel|reels|p|tv)\/([A-Za-z0-9_\-]+)/);
  if (m) return { src: `https://www.instagram.com/${m[1] === "reels" ? "reel" : m[1]}/${m[2]}/embed/`, cls: "ig", type: "Instagram" };
  m = url.match(/youtube\.com\/shorts\/([A-Za-z0-9_\-]{6,})/);
  if (m) return { src: `https://www.youtube.com/embed/${m[1]}`, cls: "v916", thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`, type: "YouTube" };
  m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_\-]{6,})/);
  if (m) return { src: `https://www.youtube.com/embed/${m[1]}`, cls: "v169", thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`, type: "YouTube" };
  return null;
}

// 動画カード（一覧用：サムネイル＋再生ボタン → 詳細ページへ）
function videoCard(v, cls = "") {
  const e = embedOf(v.url), coach = STAFF.find(s => s.name === v.coach || s.id === v.coach);
  const t = v.thumb || (e && e.thumb);
  const thumb = t ? `<img src="${esc(t)}" alt="" loading="lazy">`
    : `<div class="vthumb-gfx"><span>${esc(v.category || "ONE POINT")}</span></div>`;
  return `<a class="vcard ${cls}" href="lab.html?id=${encodeURIComponent(v.id)}">
    <div class="vthumb">${thumb}<span class="play" aria-hidden="true"></span>${e ? `<span class="vsrc">${e.type}</span>` : ""}</div>
    <div class="vtx">${v.category ? `<span class="cat">${esc(v.category)}</span>` : ""}
      <h3>${esc(v.title)}</h3>${coach ? `<p class="by">COACH｜${esc(coach.name)}</p>` : ""}</div></a>`;
}

// 記事カード
function postCard(p, cls = "") {
  return `<a class="pcard ${cls}" href="news.html?id=${encodeURIComponent(p.id)}">
    <div class="pthumb">${p.image ? img(p.image, p.title) : `<div class="pthumb-gfx"><span>${catEn(p.kind)}</span></div>`}</div>
    <div class="ptx"><div class="meta"><span class="cat">${catEn(p.kind)}</span><time>${fmtDate(p.date)}</time></div>
    <h3>${esc(p.title)}</h3>${cls.includes("big") && p.body ? `<p class="ex">${esc(String(p.body).slice(0, 90))}${String(p.body).length > 90 ? "…" : ""}</p>` : ""}</div></a>`;
}

// コンテンツスポンサー表記（協賛が決まっているときだけ）
function sponsorTag(key) {
  const s = CONTENT_SPONSORS[key], p = s && partnerById(s.partner);
  if (!p) return "";
  return `<a class="sp-tag" href="partner.html?id=${p.id}"><span class="lbl">${esc(s.label || "SUPPORTED BY")}</span>
    ${p.logo ? `<img src="${esc(p.logo)}" alt="">` : ""}<span class="nm">${esc(p.name)}</span><span class="ad">協賛</span></a>`;
}

// パートナーロゴ（企業は個別ページへ、個人はリンクなし）
function partnerLogo(p, cls = "") {
  const inner = p.logo ? `<img src="${esc(p.logo)}" alt="${esc(p.name)}" loading="lazy">` : `<span>${esc(p.name)}</span>`;
  return p.kind === "person" ? `<div class="plogo ${cls}" title="${esc(p.name)}">${inner}</div>`
    : `<a class="plogo ${cls}" href="partner.html?id=${p.id}" title="${esc(p.name)}">${inner}</a>`;
}

// パートナー一覧（区分ごと。区分が未設定の企業はまとめて「PARTNERS」）
function tiersHTML(withPersons = true) {
  const groups = TIERS.map(t => ({ t, list: tierList(t.key) })).filter(g => g.list.length);
  const ps = withPersons ? persons().filter(p => !p.tier) : [];
  return groups.map(g => `<div class="tier ${g.t.key}"><div class="tier-h"><span class="en">${g.t.en}</span><span class="jp">${g.t.jp}</span></div>
    <div class="plogos">${g.list.map(p => partnerLogo(p)).join("")}</div></div>`).join("")
    + (ps.length ? `<div class="tier person"><div class="tier-h"><span class="en">SUPPORTERS</span><span class="jp">個人サポーター</span></div>
    <div class="plogos">${ps.map(p => partnerLogo(p)).join("")}</div></div>` : "");
}

// ページ末尾の体験CTA
function ctaBand(l1 = "START YOUR", l2 = "JOURNEY.", jp = "最初の一歩を、BASICで。") {
  return `<section class="fcta pitch-draw">${PITCH}<div class="ph"><img src="images/photos/p08.jpg" alt="" loading="lazy"></div>
    <div class="wrap"><h2 class="rv"><span>${l1}</span><span>${l2}</span></h2><p class="jp rv">${jp}</p>
    <div class="btns rv">${btn("trial.html", "無料体験に申し込む")}${btn("contact.html", "お問い合わせ", "btn-line")}</div></div></section>`;
}

// 無料体験・お問い合わせフォーム（既存の Apps Script 受付をそのまま使用）
function formHTML(type = "無料体験の申し込み") {
  const opt = ["無料体験の申し込み", "お問い合わせ"];
  return `<form class="form" id="trialForm" novalidate>
    <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="f"><label for="f-type">種別<em>必須</em></label>
      <select id="f-type" name="type" required>${opt.map(o => `<option${o === type ? " selected" : ""}>${o}</option>`).join("")}</select></div>
    <div class="f2">
      <div class="f"><label for="f-parent">保護者のお名前<em>必須</em></label><input id="f-parent" name="parent" required autocomplete="name"></div>
      <div class="f"><label for="f-child">お子さまのお名前</label><input id="f-child" name="child"></div>
    </div>
    <div class="f2">
      <div class="f"><label for="f-grade">学年</label>
        <select id="f-grade" name="grade"><option value="">選択してください</option>${["未就学", "小学1年", "小学2年", "小学3年", "小学4年", "小学5年", "小学6年"].map(g => `<option>${g}</option>`).join("")}</select></div>
      <div class="f"><label for="f-date">体験希望日（水曜日）</label><input id="f-date" name="date" type="date"></div>
    </div>
    <div class="f2">
      <div class="f"><label for="f-tel">電話番号<em>必須</em></label><input id="f-tel" name="tel" type="tel" required autocomplete="tel"></div>
      <div class="f"><label for="f-email">メールアドレス<em>必須</em></label><input id="f-email" name="email" type="email" required autocomplete="email"></div>
    </div>
    <div class="f"><label for="f-msg">ご質問・ご要望</label><textarea id="f-msg" name="message"></textarea></div>
    <p class="f-note">ご入力いただいた個人情報は、お問い合わせへの対応にのみ使用します。<a href="contact.html#privacy">プライバシーポリシー</a></p>
    <button class="btn btn-wide" type="submit"><span>送信する</span>${ARROW}</button>
    <p class="form-msg" id="formMsg" role="status"></p>
  </form>`;
}
function bindForm() {
  const f = $("#trialForm"); if (!f) return;
  f.addEventListener("submit", async e => {
    e.preventDefault();
    const msg = $("#formMsg"), b = f.querySelector("button");
    if (!f.checkValidity()) { msg.className = "form-msg ng"; msg.textContent = "必須項目（保護者のお名前・電話番号・メールアドレス）をご入力ください。"; f.reportValidity(); return; }
    if (!CONFIG.GAS_URL) { msg.textContent = "現在フォームの準備中です。お手数ですがお電話でお問い合わせください。"; return; }
    b.disabled = true; b.querySelector("span").textContent = "送信中…";
    try {
      const fd = new FormData(f);
      await fetch(CONFIG.GAS_URL, { method: "POST", mode: "no-cors", body: new URLSearchParams(fd) });
      f.reset(); msg.className = "form-msg ok"; msg.textContent = "送信しました。担当より折り返しご連絡します。";
    } catch (err) {
      msg.className = "form-msg ng"; msg.textContent = "送信できませんでした。時間をおいて再度お試しいただくか、お電話でお問い合わせください。";
    }
    b.disabled = false; b.querySelector("span").textContent = "送信する";
  });
}

// ピッチラインのグラフィック（ブランド共通の背景）
const PITCH = `<svg class="pitch" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5">
  <rect x="40" y="40" width="1120" height="680"/><line x1="600" y1="40" x2="600" y2="720"/><circle cx="600" cy="380" r="110"/>
  <rect x="40" y="200" width="170" height="360"/><rect x="40" y="290" width="60" height="180"/><path d="M210 310a90 90 0 0 1 0 140"/>
  <rect x="990" y="200" width="170" height="360"/><rect x="1100" y="290" width="60" height="180"/><path d="M990 310a90 90 0 0 0 0 140"/></g></svg>`;
// 戦術図パターン
const TACTIC = `<svg class="tactic" viewBox="0 0 600 400" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6">
  <circle cx="90" cy="300" r="12"/><circle cx="250" cy="120" r="12"/><circle cx="420" cy="250" r="12"/>
  <path d="M100 290 C170 220 200 160 238 128" stroke-dasharray="6 7"/><path d="M262 130 C330 160 370 200 408 240" stroke-dasharray="6 7"/>
  <path d="M432 244 L540 150"/><path d="M528 146 L540 150 L536 162"/>
  <path d="M150 90l18 18M168 90l-18 18M330 330l18 18M348 330l-18 18M500 320l18 18M518 320l-18 18"/></g></svg>`;

// ヘッダー・フッター・ナビゲーション
const NAV = [
  ["about.html", "ABOUT", "BASICについて"], ["school.html", "SCHOOL", "スクール案内"], ["coaches.html", "COACHES", "コーチ紹介"],
  ["lab.html", "FOOTBALL LAB", "上達コンテンツ"], ["news.html", "NEWS", "ニュース"], ["partners.html", "PARTNERS", "パートナー"]
];
(function layout() {
  const page = location.pathname.split("/").pop() || "index.html";
  const cur = { "coach.html": "coaches.html", "partner.html": "partners.html" }[page] || page;
  const main = companies().find(p => p.tier === "MAIN");
  const navHTML = NAV.map(([h, en, jp]) => `<li><a href="${h}"${h === cur ? ' class="on" aria-current="page"' : ""}><span class="en">${en}</span><span class="jp">${jp}</span></a></li>`).join("");

  document.body.insertAdjacentHTML("afterbegin", `
  <a class="skip" href="#main">本文へ移動</a>
  <header class="gh" id="gh"><div class="gh-in">
    <a class="brand" href="index.html" aria-label="BASICサッカースクール ホーム">
      <span class="brand-mark"><img src="images/emblem.png" alt=""></span>
      <span class="brand-tx"><b>BASIC</b><small>SOCCER SCHOOL</small></span></a>
    <nav class="gnav" aria-label="メインメニュー"><ul>${navHTML}</ul></nav>
    <div class="gh-r">
      ${main ? `<a class="gh-sp" href="partner.html?id=${main.id}"><small>MAIN SPONSOR</small><img src="${esc(main.logo)}" alt="${esc(main.name)}"></a>` : ""}
      <a class="gh-cta" href="trial.html"><span>無料体験に申し込む</span>${ARROW}</a>
      <button class="menu-btn" id="menuBtn" aria-label="メニューを開く" aria-expanded="false" aria-controls="ovl"><i></i><i></i><span>MENU</span></button>
    </div>
  </div></header>
  <div class="ovl" id="ovl" aria-hidden="true">${PITCH}
    <div class="ovl-in">
      <ul class="ovl-nav"><li><a href="index.html"><span class="en">HOME</span><span class="jp">ホーム</span></a></li>${navHTML}
        <li><a href="trial.html"><span class="en">FREE TRIAL</span><span class="jp">無料体験</span></a></li>
        <li><a href="contact.html"><span class="en">CONTACT</span><span class="jp">お問い合わせ</span></a></li></ul>
      <div class="ovl-side">
        ${btn("trial.html", "無料体験に申し込む", "btn-wide")}
        ${CONFIG.TEL ? `<a class="ovl-tel" href="tel:${esc(CONFIG.TEL)}"><small>TEL｜代表 佐藤</small>${esc(CONFIG.TEL)}</a>` : ""}
        <p class="ovl-sns">${CONFIG.INSTAGRAM ? `<a href="${esc(CONFIG.INSTAGRAM)}" target="_blank" rel="noopener">INSTAGRAM</a>` : ""}${CONFIG.LINE ? `<a href="${esc(CONFIG.LINE)}" target="_blank" rel="noopener">LINE</a>` : ""}</p>
      </div>
    </div></div>`);

  const plist = PARTNERS.map(p => partnerLogo(p)).join("");
  document.body.insertAdjacentHTML("beforeend", `
  <footer class="gf">
    ${PARTNERS.length && !["partners.html", "partner.html"].includes(page) ? `<div class="gf-partners"><div class="wrap">
      <div class="gf-ph"><p class="en">OUR PARTNERS</p><p class="jp">BASICサッカースクールは、以下の企業・個人の皆さまに支えられています。</p></div>
      <div class="gf-logos">${plist}</div>
      <div class="gf-plinks"><a class="tlink" href="partners.html">パートナー一覧 ${ARROW}</a></div>
    </div></div>` : ""}
    <div class="gf-main">${PITCH}<div class="wrap">
      <div class="gf-top">
        <div class="gf-brand">
          <a class="brand" href="index.html"><span class="brand-mark"><img src="images/emblem.png" alt=""></span><span class="brand-tx"><b>BASIC</b><small>SOCCER SCHOOL</small></span></a>
          <p class="gf-copy">MORE THAN A FOOTBALL SCHOOL.</p>
          <dl class="gf-info"><dt>会場</dt><dd>${esc(SCHOOL.venue)}（${esc(SCHOOL.venueArea)}）</dd>
            <dt>日時</dt><dd>${esc(SCHOOL.day)} ${esc(SCHOOL.time)}</dd>
            <dt>事務所</dt><dd>${esc(SCHOOL.office)}</dd>
            <dt>代表</dt><dd>${esc(SCHOOL.rep)}</dd>
            ${CONFIG.TEL ? `<dt>電話</dt><dd><a href="tel:${esc(CONFIG.TEL)}">${esc(CONFIG.TEL)}</a></dd>` : ""}</dl>
        </div>
        <div class="gf-map">
          <ul><li><a href="index.html">HOME</a></li>${NAV.map(([h, en, jp]) => `<li><a href="${h}">${en}<small>${jp}</small></a></li>`).join("")}</ul>
          <ul><li><a href="trial.html">FREE TRIAL<small>無料体験</small></a></li><li><a href="contact.html">CONTACT<small>お問い合わせ</small></a></li>
            ${CONFIG.INSTAGRAM ? `<li><a href="${esc(CONFIG.INSTAGRAM)}" target="_blank" rel="noopener">INSTAGRAM<small>公式インスタグラム</small></a></li>` : ""}</ul>
        </div>
        <div class="gf-cta">${btn("trial.html", "無料体験に申し込む", "btn-wide")}${btn("contact.html", "お問い合わせ", "btn-line btn-wide")}</div>
      </div>
      <div class="gf-big" aria-hidden="true">BEYOND THE BASIC.</div>
      <div class="gf-bottom"><a href="contact.html#privacy">プライバシーポリシー</a><small>© ${new Date().getFullYear()} BASIC SOCCER SCHOOL</small></div>
    </div></div>
  </footer>
  <nav class="bnav" aria-label="クイックメニュー">
    <a href="index.html"${cur === "index.html" ? ' class="on"' : ""}><span class="en">HOME</span><span>ホーム</span></a>
    <a href="school.html"${cur === "school.html" ? ' class="on"' : ""}><span class="en">SCHOOL</span><span>スクール案内</span></a>
    <a href="school.html#schedule"><span class="en">SCHEDULE</span><span>日程</span></a>
    <a href="partners.html"${cur === "partners.html" ? ' class="on"' : ""}><span class="en">PARTNERS</span><span>パートナー</span></a>
    <a class="bnav-cta" href="trial.html"><span class="en">FREE TRIAL</span><span>無料体験</span></a>
  </nav>`);

  // メニュー開閉
  const ovl = $("#ovl"), mb = $("#menuBtn");
  const setMenu = open => {
    document.body.classList.toggle("menu-open", open); ovl.setAttribute("aria-hidden", !open);
    mb.setAttribute("aria-expanded", open); mb.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  };
  mb.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  ovl.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  // スクロールでヘッダーの背景を変える
  const gh = $("#gh"), onScroll = () => gh.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
})();

// アニメーション（スクロールで表示・ページ遷移）。動きを減らす設定では無効
(function motion() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js-motion");
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -10% 0px" });
  const scan = () => document.querySelectorAll(".rv:not(.in), .sh:not(.in), .pitch-draw:not(.in)").forEach(el => io.observe(el));
  window.rescan = scan;
  scan(); addEventListener("load", scan);
  // 同じサイト内のリンクは短くフェードしてから移動
  document.addEventListener("click", e => {
    const a = e.target.closest("a");
    if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || a.hasAttribute("download")) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.pathname === location.pathname || /^(tel|mailto):/.test(a.href)) return;
    e.preventDefault(); document.body.classList.add("leaving");
    setTimeout(() => location.href = a.href, 180);
  });
  addEventListener("pageshow", () => document.body.classList.remove("leaving"));
})();
window.rescan = window.rescan || (() => {});

// 動画・記事がまだ1件もないあいだは、メニューから FOOTBALL LAB／NEWS を外す（空のページに案内しない）
if (CONFIG.GAS_URL) loadData().then(d => {
  if (d.error) return;
  const page = location.pathname.split("/").pop();
  [["videos", "lab.html"], ["posts", "news.html"]].forEach(([k, h]) => {
    if (d[k].length || page === h) return;
    document.querySelectorAll(`.gnav a[href="${h}"], .ovl-nav a[href="${h}"], .gf-map a[href="${h}"]`).forEach(a => a.parentElement.remove());
  });
});
