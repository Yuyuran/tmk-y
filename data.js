// ============================================================
// tmk.y データ置き場
// キャラクター・シナリオ・プレイマップ・リンクはここを編集します。
// 項目を増やすときは、{ ... }, のひとかたまりをコピーして
// 中身を書き換えてください（詳しくは README.md）。
// ============================================================

const TAKUHOKO_URL = "https://takuhoko.vercel.app/p/p400wgjh9seem8z5?view=calendar";

// ---- キャラクター -------------------------------------------------
// color: その子のテーマカラー / initial: アイコンに入れる一文字
// page: キャラ個別ページへの相対パス。まだ無い子は null（「準備中」表示）
const CHARACTERS = [
  {
    id: "hanaikada", san: 80,
    stats: { STR: 65, CON: 75, POW: 80, DEX: 70, APP: 75, SIZ: 60, INT: 65, EDU: 85 },
    birthFlower: "スオウバナ（豊かな生活）", birthStone: "ローズクォーツ（愛情・慈しみ・自己肯定）",
    name: "花筏 綴抄",
    reading: "はないかだ てっしょう",
    ageSex: "年齢不詳・男",
    job: "甘味処店員・殺し屋",
    birthday: "4月6日",
    pronouns: "僕・あなた",
    personality: "マイペース・おだやか",
    era: "現代",
    system: "CoC7",
    scenarios: ["四季送り"],
    color: "#EB6EA5",
    initial: "綴",
    image: "images/gallery/hanaikada_icon.png", fullImage: "images/gallery/hanaikada.png",
    page: null,
  },
  {
    id: "zaide", san: 84,
    birthFlower: "スイセン（自己愛）", birthStone: "アメジスト（心の平穏・誠実・ひらめき）",
    name: "ザイデ＝ウーラヌス",
    reading: "ざいで・うーらぬす",
    ageSex: "31歳・男",
    job: "時計技師",
    birthday: "1月21日",
    pronouns: "僕・さん付け",
    personality: "苦労人気質・マイペース",
    era: "特殊",
    system: "CoC6",
    scenarios: ["ラプラスのクォーター達", "アナタのネコは月にいる"],
    color: "#EC6800",
    initial: "ザ",
    image: "images/zaide.jpg",
    page: null,
    stats: { STR: 14, CON: 13, POW: 20, DEX: 14, APP: 11, SIZ: 15, INT: 17, EDU: 14 }, // STR/CON/POW/DEX/APP/SIZ/INT/EDU（公開可）。技能値・チャットパレットは載せない // チャットパレット用 { name: "目星", value: 70 }
  },
  {
    id: "iwazu", san: 85,
    birthFlower: "コブシ（友情）", birthStone: "フローライト（集中・明晰・ひらめき）",
    name: "不言",
    reading: "いわず",
    ageSex: "24歳・男",
    job: "信者",
    birthday: "2月20日",
    pronouns: "俺・お前",
    personality: "マイペース・頑固",
    era: "現代",
    system: "CoC6",
    scenarios: ["鰯と柊"],
    color: "#FDD876",
    initial: "不",
    image: "images/iwazu.jpg",
    page: null,
    stats: { STR: 14, CON: 16, POW: 17, DEX: 13, APP: 11, SIZ: 15, INT: 15, EDU: 13 }, // STR/CON/POW/DEX/APP/SIZ/INT/EDU（公開可）。技能値・チャットパレットは載せない // チャットパレット用 { name: "目星", value: 70 }
  },
  {
    id: "arinasaka",
    birthFlower: "ミヤコワスレ（しばしの思い）", birthStone: "ローズクォーツ（愛情・慈しみ・自己肯定）",
    name: "有名坂 柊都",
    reading: "ありなさか しゅうと",
    ageSex: "20歳・男",
    job: "大学生",
    birthday: "4月26日",
    pronouns: "俺・お前",
    personality: "おだやか",
    era: "現代",
    system: "CoC6",
    scenarios: ["辜月のN"],
    color: "#b77b57",
    initial: "柊",
    image: "images/arinasaka.jpg",
    page: null,
    stats: {}, // STR/CON/POW/DEX/APP/SIZ/INT/EDU（公開可）。技能値・チャットパレットは載せない // チャットパレット用 { name: "目星", value: 70 }
  },
  {
    id: "welte", san: 80,
    birthFlower: "パンジー（もの思い）", birthStone: "フローライト（集中・明晰・ひらめき）",
    name: "Welte・Dumortierite",
    reading: "うぇるて・でゅもるちぇらいと",
    ageSex: "23歳・男",
    job: "天使・営業事務",
    birthday: "2月29日",
    pronouns: "俺・君",
    personality: "マイペース・人類愛",
    era: "現代",
    system: "CoC6",
    scenarios: ["エンジェル・デビル・インプロパー"],
    color: "#104E8B",
    initial: "W",
    image: "images/welte.jpg",
    page: null,
    stats: { STR: 11, CON: 14, POW: 16, DEX: 15, APP: 17, SIZ: 12, INT: 18, EDU: 15 }, // STR/CON/POW/DEX/APP/SIZ/INT/EDU（公開可）。技能値・チャットパレットは載せない // チャットパレット用 { name: "目星", value: 70 }
  },
  {
    id: "netzach", san: 54,
    birthFlower: "フクジュソウ（幸せを招く）", birthStone: "ラピスラズリ（知恵・真実・判断）",
    name: "ネツァクス・T・コラプシス",
    reading: "ねつぁくす・とらほど・こらぷしす",
    ageSex: "20歳・女",
    job: "原初のアルカナ",
    birthday: "1月1日",
    pronouns: "私・さん付け",
    personality: "自己犠牲・ネガティブ",
    era: "特殊",
    system: "CoC6",
    scenarios: ["GODARCA"],
    color: "#9e8b8e",
    initial: "ネ",
    image: "images/netzach.jpg",
    page: null,
    stats: { STR: 19, CON: 15, POW: 15, DEX: 7, APP: 6, SIZ: 11, INT: 13, EDU: 14 }, // STR/CON/POW/DEX/APP/SIZ/INT/EDU（公開可）。技能値・チャットパレットは載せない // チャットパレット用 { name: "目星", value: 70 }
  },
  {
    id: "arisu", san: 80,
    birthFlower: "シャクヤク（恥じらい）", birthStone: "翡翠（長寿・健やかさ・徳）",
    name: "有寿 仁凪",
    reading: "ありす にいな",
    ageSex: "24歳・女",
    job: "刑事",
    birthday: "5月4日",
    pronouns: "私・さん付け",
    personality: "マイペース・常時狂気",
    era: "現代",
    system: "CoC7",
    scenarios: ["プルガトリウムの夜"],
    color: "#3E62AD",
    initial: "凪",
    image: "images/arisu.jpg",
    page: null,
    stats: { STR: 75, CON: 40, POW: 80, DEX: 70, APP: 65, SIZ: 60, INT: 70, EDU: 60 }, // STR/CON/POW/DEX/APP/SIZ/INT/EDU（公開可）。技能値・チャットパレットは載せない // チャットパレット用 { name: "目星", value: 70 }
  },
];

// ---- 通過シナリオ -------------------------------------------------
// status: 「継続中」「生還」など。url がある行だけ個別の卓報告へ飛びます（共有ONのものだけ入れる）。
const SCENARIOS = [
  { title: "四季送り", system: "CoC7", pc: "花筏 綴抄", status: "継続中", url: "https://takuhoko.vercel.app/s/fnlz9zg04jio27xn" },
  { title: "GODARCA", system: "CoC6", pc: "ネツァクス・T・コラプシス", status: "通過", url: "https://takuhoko.vercel.app/s/xfb6vk8hg2z5tde2" },
  { title: "プルガトリウムの夜", system: "CoC7", pc: "有寿 仁凪", status: "通過" },
  { title: "辜月のN", system: "CoC6", pc: "有名坂 柊都", status: "通過" },
  { title: "鰯と柊", system: "CoC6", pc: "不言", status: "通過" },
  { title: "ラプラスのクォーター達", system: "CoC6", pc: "ザイデ＝ウーラヌス", status: "通過", url: "https://takuhoko.vercel.app/s/d0tz1gvxcw9ki693" },
  { title: "エンジェル・デビル・インプロパー", system: "CoC6", pc: "Welte・Dumortierite", status: "通過" },
];

// ---- プレイマップ（好き要素） -------------------------------------
// value: 0〜5。マス目の色は自動で付きます。
const PLAYMAP = [
  { label: "クラシック", value: 5 },
  { label: "PvP", value: 3 },
  { label: "秘匿", value: 5 },
  { label: "高難易度", value: 4 },
  { label: "高ロスト", value: 5 },
  { label: "ホラー", value: 4 },
  { label: "シティ", value: 5 },
  { label: "クローズド", value: 5 },
  { label: "エモ", value: 4 },
  { label: "恋愛", value: 4 },
  { label: "うちよそ", value: 5 },
  { label: "戦闘", value: 4 },
  { label: "推理", value: 4 },
  { label: "ギャグ", value: 5 },
  { label: "RP", value: 4 },
  { label: "友情", value: 5 },
  { label: "バディ", value: 5 },
];

// ---- リンク集 -------------------------------------------------------
const LINK_GROUPS = [
  {
    title: "SNS",
    links: [
      { name: "X", url: "https://x.com/non_naruy" },
      { name: "mixi2", url: "https://mixi.social/@yourann" },
      { name: "卓すきー", url: "https://takusuki.com/@yourann" },
      { name: "Misskey", url: "https://misskey.io/@yourann" },
    ],
  },
  {
    title: "Illust",
    links: [
      { name: "クロスフォリオ", url: "https://xfolio.jp/portfolio/non_naruy" },
      { name: "ポイピク", url: "https://poipiku.com/6061154/" },
    ],
  },
  {
    title: "Commission",
    links: [{ name: "Skeb", url: "https://skeb.jp/@non_naruy" }],
  },
  {
    title: "TRPG",
    links: [
      { name: "takuhoko（卓報告・PC一覧・カレンダー）", url: TAKUHOKO_URL },
    ],
  },
  {
    title: "各種参考",
    links: [
      { name: "日比谷花壇「365日の誕生花・花言葉・由来」", url: "https://www.hibiyakadan.com/ext/hanakotoba/" },
      { name: "ジオ「365日の守護石・誕生石一覧」", url: "https://app.geo-stone.net/destiny/birthdays/04-06" },
    ],
  },
];

// ---- イラストギャラリー -------------------------------------------
// 絵を増やすときは、画像ファイルを images/gallery/ に置いて、
// 下の [ ] の中に { src: "images/gallery/ファイル名.jpg", title: "題名" },
// の1行を足してください。title は無くても大丈夫です（"" にする）。
// 新しい絵を上に足していくと、新しい順に並びます。
const GALLERY = [
  { src: "images/gallery/009698836_zsy46mGJK.jpeg", title: "" },
];

// ---- 欠片（感想・呟き） -------------------------------------------
// 増やすときは下の [ ] の中に次の形で足してください。新しいものを上に。
// {
//   scenario: "シナリオ名",
//   kind: "感想",            // 感想 / 呟き / 落書き など自由
//   title: "見出し",          // 無ければ ""
//   body: "本文。改行は \n で入ります。",
//   date: "2026-12-14",
//   flags: { current: true, unplayed: false, party: false },
//   // flags はネタバレ可否。current=現行中でも読んでOK /
//   // unplayed=未通過でも読んでOK / party=自陣・相方なら読んでOK
// },
const FRAGMENTS = [
  { scenario: "四季送り", character: "hanaikada", kind: "感想", title: "HO春PLの記録", body: "", date: "2026-12-10",
    flags: { current: false, unplayed: false, party: false }, url: "https://fusetter.com/tw/5Px4rF5L" },
  { scenario: "庭師は何を口遊む", kind: "感想", title: "PC2の叫び", body: "", date: "2026-12-03",
    flags: { current: false, unplayed: false, party: false }, url: "https://fusetter.com/tw/qgjoLLqk" },
  { scenario: "四季送り", character: "hanaikada", kind: "呟き", title: "PL『蠱毒さんって○…（意訳）』私『わかるけどいいんだそれで』", body: "", date: "2026-11-22",
    flags: { current: false, unplayed: false, party: false }, url: "https://fusetter.com/tw/9IY95gns" },
  { scenario: "四季送り", character: "hanaikada", kind: "呟き", title: "本日の不敬発言。○○○", body: "", date: "2026-11-04",
    flags: { current: false, unplayed: false, party: false }, url: "https://fusetter.com/tw/hAZ9jcni" },
  { scenario: "四季送り", character: "hanaikada", kind: "呟き", title: "俺はHO春！○…！", body: "", date: "2026-10-14",
    flags: { current: false, unplayed: false, party: false }, url: "https://fusetter.com/tw/YA8LFHAt" },
  { scenario: "四季送り", character: "hanaikada", kind: "呟き", title: "私、HO春！こっちに居るのは○…", body: "", date: "2026-10-13",
    flags: { current: false, unplayed: false, party: false }, url: "https://fusetter.com/tw/k73cRSwf" },
  { scenario: "鰯と柊", character: "iwazu", kind: "感想", title: "通過ネタバレ。○…", body: "", date: "2026-08-17",
    flags: { current: false, unplayed: false, party: false }, url: "https://fusetter.com/tw/Uf0KGvqp" },
  { scenario: "葬式すら呼ばない癖に", kind: "感想", title: "是島（PC）の話", body: "", date: "2026-03-30",
    flags: { current: false, unplayed: false, party: false }, url: "https://fusetter.com/tw/g8AZwjlQ" },
  { scenario: "606号室の辺獄", kind: "感想", title: "1陣は読まないで。今進捗○…", body: "", date: "2025-12-24",
    flags: { current: false, unplayed: false, party: false }, url: "https://fusetter.com/tw/ojILHXnQ" },
  { scenario: "606号室の辺獄", kind: "感想", title: "1陣は読まないで。今ね○…", body: "", date: "2025-12-11",
    flags: { current: false, unplayed: false, party: false }, url: "https://fusetter.com/tw/uQhPebhu" },
];

// 最近の更新（新しい順に上に足す）
const UPDATES = [
  { date: "2026-12-30", text: "キャラページを資料集の形に統一。イメージカラーをtakuhokoの色に" },
  { date: "2026-12-29", text: "キャラ図鑑と色相環、誕生花・守護石、ステータスチャートとSANゲージを追加" },
  { date: "2026-12-23", text: "奥の部屋にCoC6版ハウスルールを掲載" },
  { date: "2026-12-18", text: "通過シナリオの個別リンク化、権利表記を追加" },
  { date: "2026-12-14", text: "ピースの棚と曲線ヒーロー、スクロールメニューを追加" },
  { date: "2026-12-11", text: "イラストギャラリーを追加" },
  { date: "2026-12-10", text: "GitHub Pagesに保管庫を開設" }
];
