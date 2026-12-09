/* ================================================================
   BASICサッカースクール 共通設定・共通処理
   ★ 内容を変えるときは「設定」「スタッフ」「スポンサー」だけ編集
   ================================================================ */

/* ---------- 設定 ---------- */
const CONFIG = {
  // Apps Script（管理画面）をデプロイしたURL。空なら下の「見本データ」を表示
  GAS_URL: "https://script.google.com/macros/s/AKfycbwQGG8kIn990y5hIc6lFyWdqZAcRLKtd8D4QgFhlRefjw38bh1Zj6ZvrMXY7Pz8DQhKVg/exec",
  // 電話番号（空なら非表示）
  TEL: "080-5722-3706",
  INSTAGRAM: "https://www.instagram.com/basic.soccer.school/" // 例 "https://www.instagram.com/xxxx/"（空なら非表示）
};

/* ---------- スタッフ（staff.html とトップに表示） ---------- */
const STAFF = [
  {
    id: "sato", name: "佐藤 玲那也", en: "", kana: "", role: "代表", // en 例 "RENAYA SATO"
    photo: "images/coach1.jpg",
    message: "（子どもたちへのメッセージを入力）",
    career: ["アンフィニ（全国出場）", "旭川実業高校（全国高校サッカー選手権大会 全国大会出場）", "札幌大学（全国大会出場）", "MIOびわこ滋賀（現：JFLレイラック滋賀）"],
    license: [] // 例 ["JFA C級コーチ", "JFA キッズリーダー"]
  },
  {
    id: "utsumi", name: "内海 三矢", en: "", kana: "", role: "コーチ",
    photo: "images/coach2.jpg",
    message: "（子どもたちへのメッセージを入力）",
    career: ["旭川実業高校（全国高校サッカー選手権大会 全国大会出場）", "金沢星稜大学（全国大会出場）"],
    license: []
  },
  {
    id: "ishiguro", name: "石黒 尚", en: "", kana: "", role: "コーチ",
    photo: "images/coach3.jpg",
    message: "（子どもたちへのメッセージを入力）",
    career: ["コンサドーレ札幌U-15（全国出場）", "東海大札幌高校", "札幌大学（全国大会出場）", "小中高大：北海道選抜"],
    license: []
  }
];

/* ---------- 保護者の声（空なら欄ごと非表示） ---------- */
const VOICES = [
  // { text:"子どもが毎週水曜日を楽しみにしています。", who:"小学3年生 保護者 K.S様" },
];

/* ---------- よくある質問 ---------- */
const FAQ = [
  { q:"何歳から参加できますか？", a:"5歳前後から小学6年生までの男女が対象です。サッカーが初めてのお子さまも大歓迎です。" },
  { q:"体験に費用はかかりますか？", a:"初回の体験は無料です。入会金・年会費もかかりません。" },
  { q:"月謝の支払い方法は？", a:"月額6,000円（水曜日が5回ある月は6,500円）を、最初のレッスン日に現金でお支払いください。" },
  { q:"毎週は参加できないのですが…", a:"1回2,000円の単発参加もできます。" },
  { q:"兄弟で通うと割引はありますか？", a:"兄弟姉妹割引があります。詳しくはお問い合わせください。" }
];

/* ---------- スポンサー（空なら欄ごと非表示） ---------- */
const SPONSORS = [
  // { name:"株式会社〇〇", logo:"images/sp1.png", url:"https://..." },  ← url が無ければリンクなし
  { name:"株式会社スタート", logo:"images/sp1.png", url:"https://hokkaido-start.com/" },
  { name:"株式会社SIGNAL", logo:"images/sp2.png", url:"https://www.sapporo-signal.com/" },
  { name:"フッチ・スポーツパーク pivo", logo:"images/sp3.png", url:"https://fsp-pivo.com/" },
  { name:"KJ HOUSEパートナーズ合同会社", logo:"images/sp4.png", url:"https://kj-house-ptn.com/" },
  { name:"合同会社RAY", logo:"images/sp5.jpg" },
  { name:"合同会社熊谷プランニング", logo:"images/sp6.jpg", url:"https://kumanoko2024.com/" },
  { name:"アクアクララ北海道", logo:"images/sp7.jpg", url:"https://hokkaido.aquaclara-web.jp/" },
  { name:"プロショップ スポテック", logo:"images/sp8.png", url:"https://shop.sportec.jp/" },
  { name:"美園すずき整骨院", logo:"images/sp9.png" },
  { name:"みその こどもとおとな整骨院", logo:"images/sp10.jpg", url:"https://www.instagram.com/misono.kodomo.otona0101/" },
  { name:"牧田 隆史 様", logo:"images/sp11.jpg" },
  { name:"数川 直哉 様", logo:"images/sp12.jpg" },
];

/* ---------- 見本データ（GAS_URL 未設定時だけ表示） ---------- */
const SAMPLE = {
  posts: [
    { id:"s1", date:"2026-12-09", kind:"お知らせ", title:"ホームページをリニューアルしました", image:"", body:"いつもBASICサッカースクールをご覧いただきありがとうございます。\nホームページをリニューアルしました。ワンポイント解説の動画集やブログも、順次更新していきます。" },
    { id:"s2", date:"2026-12-08", kind:"ブログ", title:"（見本）今月の練習テーマ", image:"", body:"ここにブログの本文が入ります。\n管理画面から写真つきで投稿できます。" }
  ],
  videos: [
    { id:"v1", date:"2026-12-09", title:"（見本）ワンポイント解説", url:"https://www.instagram.com/reel/DPV_hw1E5Rm/", category:"ドリブル", note:"管理画面からInstagramやYouTubeのURLを貼るだけで追加できます。" }
  ]
};
/* ================================================================ */


/* ---------- 以下は共通処理（通常は編集不要） ---------- */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtDate = d => String(d || "").replace(/-/g, ".");
const linkify = s => esc(s).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
function img(src, alt) {
  if (!src) return '<div class="ph-empty">写真</div>';
  return `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.outerHTML='<div class=&quot;ph-empty&quot;>写真</div>'">`;
}

// 記事・動画の読み込み（1回だけ取得して使い回す）
let _data;
function loadData() {
  if (_data) return _data;
  _data = !CONFIG.GAS_URL ? Promise.resolve(SAMPLE)
    : fetch(CONFIG.GAS_URL + "?api=all").then(r => r.json())
        .then(d => ({ posts: d.posts || [], videos: d.videos || [] }))
        .catch(() => ({ posts: [], videos: [], error: true }));
  return _data;
}

// 動画URL → 埋め込み情報
function embedOf(url) {
  url = String(url || "").trim();
  let m = url.match(/instagram\.com\/(?:[^\/]+\/)?(reel|reels|p|tv)\/([A-Za-z0-9_\-]+)/);
  if (m) return { src: `https://www.instagram.com/${m[1] === "reels" ? "reel" : m[1]}/${m[2]}/embed/`, cls: "ig" };
  m = url.match(/youtube\.com\/shorts\/([A-Za-z0-9_\-]{6,})/);
  if (m) return { src: `https://www.youtube.com/embed/${m[1]}`, cls: "v916" };
  m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_\-]{6,})/);
  if (m) return { src: `https://www.youtube.com/embed/${m[1]}`, cls: "v169" };
  return null;
}

function videoCard(v) {
  const e = embedOf(v.url);
  const frame = e
    ? `<div class="frame ${e.cls}"><iframe src="${e.src}" loading="lazy" allowfullscreen allow="autoplay; encrypted-media; picture-in-picture" title="${esc(v.title)}"></iframe></div>`
    : `<div class="frame v169"><div class="ph-empty" style="position:absolute;inset:0">動画</div></div>`;
  return `<div class="video">${frame}<div class="tx">
    ${v.category ? `<div class="cat">${esc(v.category)}</div>` : ""}
    <h3>${esc(v.title)}</h3>
    ${v.note ? `<p>${esc(v.note)}</p>` : ""}
    ${v.url ? `<a class="open" href="${esc(v.url)}" target="_blank" rel="noopener">元の投稿を開く</a>` : ""}
  </div></div>`;
}

function postCard(p) {
  return `<a class="post-card" href="blog.html?id=${encodeURIComponent(p.id)}">
    <div class="thumb">${p.image ? img(p.image, p.title) : '<div class="ph-empty">BASIC SOCCER SCHOOL</div>'}</div>
    <div class="tx"><div class="meta"><time>${fmtDate(p.date)}</time><span class="kind ${p.kind === "ブログ" ? "blog" : ""}">${esc(p.kind)}</span></div>
    <h3>${esc(p.title)}</h3></div></a>`;
}

// ヘッダー・フッター
(function layout() {
  const page = location.pathname.split("/").pop() || "index.html";
  const items = [
    ["index.html", "ホーム"], ["staff.html", "スタッフ"], ["videos.html", "ワンポイント動画"],
    ["blog.html", "ブログ・お知らせ"], ["index.html#fee", "料金"]
  ];
  const nav = items.map(([h, t]) => `<li><a href="${h}" class="${h === page ? "on" : ""}">${t}</a></li>`).join("");
  document.body.insertAdjacentHTML("afterbegin", `
  <header><div class="wrap hd">
    <a class="logo" href="index.html"><img src="images/logo.png" alt="" onerror="this.remove()">BASIC SOCCER SCHOOL</a>
    <button class="menu-btn" aria-label="メニュー" onclick="document.querySelector('nav').classList.toggle('open')">☰</button>
    <nav><ul>${nav}<li><a class="hd-cta" href="index.html#trial">無料体験</a></li></ul></nav>
  </div></header>`);
  document.body.insertAdjacentHTML("beforeend", `
  <footer><div class="wrap">
    <div class="flogo"><img src="images/logo.png" alt="" onerror="this.remove()">BASIC SOCCER SCHOOL</div>
    <div class="fnav">${items.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="index.html#trial">無料体験</a>
      ${CONFIG.INSTAGRAM ? `<a href="${esc(CONFIG.INSTAGRAM)}" target="_blank" rel="noopener">Instagram</a>` : ""}</div>
    <p>代表　佐藤 玲那也<br>事務所　札幌市西区八軒5条東4丁目1
    ${CONFIG.TEL ? `<br>電話　<a style="color:#fff" href="tel:${esc(CONFIG.TEL)}">${esc(CONFIG.TEL)}</a>` : ""}</p>
    <small>© ${new Date().getFullYear()} BASIC SOCCER SCHOOL</small>
  </div></footer>`);
  document.body.insertAdjacentHTML("beforeend", `<div class="fixed-cta">
    ${CONFIG.TEL ? `<a class="tel" href="tel:${esc(CONFIG.TEL)}" >電話</a>` : ""}
    <a href="index.html#trial">無料体験に申し込む</a></div>`);
  document.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => document.querySelector("nav").classList.remove("open")));

  // フォームが見えている間はスマホ下部のボタンを隠す
  const trial = document.getElementById("trial"), cta = document.querySelector(".fixed-cta");
  if (trial && "IntersectionObserver" in window)
    new IntersectionObserver(([e]) => cta.classList.toggle("hide", e.isIntersecting)).observe(trial);
})();

// スクロールでふわっと表示（.reveal をつけた要素。後から追加された要素にも対応）
(function reveal() {
  if (!("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  const scan = () => document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
  scan(); setTimeout(scan, 0); setTimeout(scan, 1500);
})();
