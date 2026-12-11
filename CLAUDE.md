# BASICサッカースクール ホームページ（basic-soccer.com）

札幌市白石区の子ども向けサッカースクール「BASICサッカースクール」のサイト作り直し。
既存は他者制作の WordPress（OnePress テーマ）。これを静的サイト＋Apps Script に置き換え、ドメインを付け替える。
作業者：牧田（地域おこし協力隊）。更新担当はおそらく代表の佐藤さん（非エンジニア）。

## 方針（決定済み）
- 公開：GitHub Pages（静的サイト）。独自ドメイン basic-soccer.com を付け替え
- 動的データ：Google Apps Script（Webアプリ）＋スプレッドシート
  - 記事（ブログ／お知らせ）・ワンポイント動画の管理画面、無料体験フォームの受付
  - 公開サイトは `GAS_URL?api=all` から JSON を取得（5分キャッシュ）
- ドメインのメール（@basic-soccer.com）は使っていない → DNS は A レコード／CNAME の変更だけで良い
- ベンチマーク：https://www.fcreal.net/ （赤・黄・濃グレー配色、大きな英字見出し、トップ動画背景、バナー、FAQ、スマホ固定の体験ボタン）
- 牧田さんの好み：「足すのではなく削る」。不要な機能は増やさない

## ファイル構成
2026-12 にブランドから全面リニューアル（コンセプト：BEYOND THE BASIC. / MORE THAN A FOOTBALL SCHOOL.）
- index.html … トップ（ヒーロー／パートナー／QUICK INFORMATION／ニュース※／PHILOSOPHY／WHY BASIC／コーチ／保護者の声※／FOOTBALL LAB※／FAQ（4問）／CTA）※データがある時だけ表示。BASIC METHOD・料金・パートナー区分は ABOUT／SCHOOL／PARTNERS に任せて、2026-12-11 にトップから削った
- about.html（BASICについて・最後に GALLERY＝common.js の GALLERY）, school.html（スクール案内・料金・流れ・FAQ）, coaches.html + coach.html?id=（コーチ）
- lab.html（ワンポイント動画一覧・?id= で詳細。管理画面の動画＋common.js の VIDEOS を合わせて表示）, news.html（ニュース一覧・?id= で記事）※GASのデータ
- partners.html（パートナー一覧。10社なので絞り込みは無し）, partner.html?id=（企業ページ）
- trial.html（無料体験＋フォーム）, contact.html（お問い合わせ＋プライバシーポリシー）
- staff.html / videos.html / blog.html … 旧URL。新ページへ転送するだけ
- style.css … デザインシステム。冒頭の CSS 変数（モノトーン＋エンブレム由来の紺 #062750・ミント #5ED2C9）
- common.js … ★データはここ：CONFIG, SCHOOL, STAFF, VOICES, FAQ, PARTNERS（tier/industry/area 等。空欄は非表示）, TIERS, CONTENT_SPONSORS, METHOD, WHY, FLOW。共通処理（ヘッダー・全画面メニュー・スマホ下部ナビ・フッター・フォーム・アニメーション）
- 方針：未確認の情報は空欄のまま＝サイトに出さない。スポンサー区分（tier）は代表が決めたものだけ入れる（勝手にランク付けしない）
  - 2026-12-11 代表の指示：メインスポンサー（MAIN）＝北海葬祭（sp15.svg）、他の企業はすべてオフィシャルスポンサー（OFFICIAL）。個人はサポーター
- CNAME … basic-soccer.com（まだ作っていない。DNS 切り替え時に追加する。先に置くと github.io での試験公開ができない）
- images/ … lab/（FOOTBALL LAB の表紙画像。Instagram の投稿から保存）, emblem.png（エンブレム透過PNG・元画像227px）, hero.jpg（トップ）, og/（SNS共有用 1200×630。ページごとに練習写真を切り出し。og:image で指定）, about.jpg（代表）, coach1-3.jpg, sp*.(png|jpg)（パートナーロゴ）, photos/p01〜（練習風景。牧田さん提供。EXIF削除・長辺1600px・品質72で保存）
- gas/Code.gs, gas/Admin.html, gas/appsscript.json … Apps Script（clasp で管理。.clasp.json がプロジェクトの紐づけ）
  - 更新：`clasp push` → `clasp update-deployment AKfycbwQGG8kIn990y5hIc6lFyWdqZAcRLKtd8D4QgFhlRefjw38bh1Zj6ZvrMXY7Pz8DQhKVg`（URL は変わらない）
  - PowerShell では実行ポリシーで `clasp` が動かないので `clasp.cmd` を使う
- README.md … 公開手順（STEP1〜6）
- 404.html（ページが見つかりません。サブパス /basic-soccer/ でも動くよう base を自動設定）, robots.txt, sitemap.xml（basic-soccer.com 前提）
- index.html に構造化データ（JSON-LD：SportsOrganization）
- _tools/serve.js … ローカル確認用サーバー（`_` 始まりなので GitHub Pages では公開されない）

## 掲載情報（現サイトから確認済み）
- 対象：5歳前後〜小学6年生の男女。押しつけない指導で発想力・判断力・技術力を伸ばす
- 会場：フッチ・スポーツパーク pivo（札幌市白石区北郷）／毎週水曜（月4〜5回）
- クラス（2025-11-22 Instagram）：BASIC Future（初心者〜中級者向け）18:45〜20:00／BASIC Elite（上級者向け）20:00〜21:00。学年だけでなく実力・意識・意欲・目標でクラス決定、飛び級あり
- 料金：初回体験無料、入会金・年会費無料、月謝6,000円（水曜5回の月は6,500円）、単発2,000円、兄弟料金あり（2人：合計10,000円／5回月11,000円、3人：13,000円／14,000円）、初回レッスン日に現金払い
- 代表：佐藤 玲那也（RENAYA SATO）／コーチ：内海 三矢（MITSUYA UCHIUMI）、石黒 尚（NAO ISHIGURO）
- 練習は屋内なので天候に左右されない
- 佐藤・石黒は北海道フォルトゥナFC 所属の現役選手（公式サイト fortunafc.com/team/renaya-sato-2/ ・ nao-ishiguro-2/ 。背番号3・10）。クラブの写真は許可がないため使っていない
- 事務所：札幌市西区八軒5条東4丁目1
- 電話：080-5722-3706（代表：佐藤）
- Instagram：https://www.instagram.com/basic.soccer.school/
- スポンサー：元サイトの12件（sp1〜sp12、順番も元サイトどおり）を common.js の PARTNERS に登録済み。2026-12-11 に株式会社大聖（sp13・札幌市の建設関連）、HOUSE VALUE（sp14・お部屋探し、housevalue.jp）、北海葬祭株式会社（sp15・メインスポンサー、hokkaisousai.jp）を追加

## 未入力・要確認（推測で埋めないこと）
- コーチのメッセージ・資格・読み（kana）　※ローマ字（en）は入力済み
- 保護者の声（了承を得た実際の声のみ）
- 写真一式（現サイトから牧田さんが保存予定）

## 進捗
- [x] サイト一式・管理システムのコード作成
- [ ] 写真・文章の差し替え（練習写真は 2026-12-10 に反映開始）
- [x] Apps Script をデプロイし GAS_URL を common.js に設定（牧田さんの Google アカウント。スプレッドシート「BASIC 管理」に紐づく）
- [x] GitHub リポジトリ作成（https://github.com/makitaka1914-lang/basic-soccer 、公開、ブランチ main）
- [x] GitHub Pages で試験公開（https://makitaka1914-lang.github.io/basic-soccer/ 、main に push すると数分で反映）
- [ ] DNS 切り替え・HTTPS 有効化
- [ ] 旧 WordPress サーバー解約（1〜2週間様子を見てから）

## 作業ルール
- 変更後はローカルでブラウザ表示を確認（スマホ幅も）
  - `node _tools/serve.js` → http://localhost:8000/ （PC）、http://localhost:8000/__mobile （375/390/414px を並べて表示）
  - 画面の自動確認は、iframe で幅を固定して撮る（Chrome ヘッドレスの --window-size だけだと狭い幅を正しく再現できない）
- style.css / common.js を変えたら、全 HTML の `?v=日付` を更新する（スマホのキャッシュで古いCSSのまま表示されるのを防ぐ）
- 文言は日本語。事実が不明な箇所は「（〜を入力）」のまま残す

## クラウド（スマホ・iPad の Claude）から作業するとき
- リポジトリ：https://github.com/makitaka1914-lang/basic-soccer （claude.ai/code のクラウドセッションで開く）
- サイトの表示は GitHub Pages（main ブランチ）から。クラウドで作業ブランチに push した変更は、main に取り込む（PR をマージ）まで公開サイトに出ない
- 確認はスマホで https://makitaka1914-lang.github.io/basic-soccer/ を開く（反映まで数分）
- Apps Script（gas/）の反映はクラウドではできない（clasp のログイン情報は牧田さんの PC にだけある）。gas/ を直したら、PC で `clasp.cmd push` → `clasp.cmd update-deployment …` を実行する
- 写真は、スマホから GitHub のリポジトリ画面（images/ → Add file → Upload files）で直接入れるのが早い
