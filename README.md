# BASICサッカースクール 新ホームページ 公開手順

## ページ構成

| ページ | ファイル | 内容 |
|---|---|---|
| トップ | index.html | ブランドビジュアル・パートナー・基本情報・ニュース・理念・コーチ・動画・料金・FAQ |
| BASICについて | about.html | スクール紹介・代表メッセージ・育成理念・METHOD・特徴 |
| スクール案内 | school.html | 対象・場所・日時・料金・入会までの流れ・FAQ |
| コーチ | coaches.html / coach.html?id= | 一覧・個別プロフィール |
| FOOTBALL LAB | lab.html | ワンポイント動画（絞り込み・検索・詳細） |
| ニュース | news.html | 記事一覧・記事ページ |
| パートナー | partners.html / partner.html?id= / partnership.html | 一覧・企業ページ・パートナー募集 |
| 無料体験・お問い合わせ | trial.html / contact.html | フォーム（Apps Script で受付）・プライバシーポリシー |

## ファイル構成

```
basic-soccer/
├─ index.html / staff.html / videos.html / blog.html
├─ style.css       … デザイン（全ページ共通）
├─ common.js       … ★設定・スタッフ・スポンサー（ここを編集）
├─ CNAME           … 独自ドメイン設定（basic-soccer.com）
├─ images/         … 写真フォルダ
└─ gas/
   ├─ Code.gs      … 管理システム（Apps Script）
   └─ Admin.html   … 管理画面
```
※ gas フォルダは GitHub に上げなくてOK（Apps Script 側に貼り付けて使います）

## 何をどこで更新するか

| 更新したいこと | 方法 | 誰が |
|---|---|---|
| ブログ・お知らせ（写真つき） | 管理画面 | 代表・コーチ |
| ワンポイント動画 | 管理画面にURLを貼るだけ | 代表・コーチ |
| 体験申込の確認 | 通知メール／スプレッドシート「申込」 | 代表 |
| スタッフ・スポンサー・電話番号 | common.js を編集して GitHub へ | 牧田 |
| 料金・場所・写真 | index.html／images を編集して GitHub へ | 牧田 |

---

## STEP 1　写真を用意する（images フォルダ）

今のサイトの画像を長押し／右クリックで保存し、次の名前で images フォルダに入れます。
無い写真は入れなくてもOK（「写真」の枠が表示されます）。

| ファイル名 | 用途 | 推奨 |
|---|---|---|
| logo.png | ロゴ（ヘッダー・ファビコン） | 横長 or 正方形 |
| hero.jpg | トップの背景写真 | 横1600px程度 |
| hero.mp4 | トップの背景動画（任意・無音で再生） | 10〜20秒・5MB以下 |
| about.png | 「BASICサッカースクールについて」の写真（代表） | 縦長 |
| reason1〜3.jpg | 選ばれる理由（発想力・判断力・技術力） | 4:3 |
| coach1.jpg〜coach3.jpg | 佐藤・内海・石黒コーチ | 縦長 4:5 |
| g1.jpg〜g4.jpg | 活動の様子 | 正方形 |
| sp1.png〜 | スポンサーロゴ | 横長 |

1枚 500KB 以下に縮小すると表示が速くなります。

## STEP 2　common.js を編集する

- `TEL` … 電話番号／`INSTAGRAM` … スクールのInstagram URL（フッターに表示）
- `STAFF` … 各スタッフの `message`（メッセージ）・`career`（経歴、1行ずつ）・`license`（資格）
  - スタッフを増やすときは `{ ... },` のかたまりをコピーして追加
- `STAFF` の `en` … ローマ字表記（例 "RENAYA SATO"）、`kana` … ふりがな
- `VOICES` … 保護者の声。空なら欄ごと非表示（ご本人の了承を得た実際の声だけを掲載）
- `FAQ` … よくある質問（現サイトの情報から5問入れてあります）
- `SPONSORS` … 1社1行で追加。空ならスポンサー欄ごと非表示
- 色を変えたいときは style.css 冒頭の `--main`（赤）`--main-d`（濃色）`--accent`（ボタン）
- `SAMPLE` … 管理画面をつなぐ前だけ表示される見本。GAS_URL を入れたら表示されなくなります

## STEP 3　管理システム（Apps Script）を作る

1. Googleドライブで新しいスプレッドシートを作る（名前：BASIC 管理）
2. 拡張機能 → Apps Script
3. `Code.gs` の中身を全部貼り替え
4. ＋ → HTML → 名前を `Admin` にして `Admin.html` の中身を貼る
5. 関数 `setup` を選んで実行 → 権限を許可
   - シート「記事」「動画」「申込」と、ドライブに「BASIC ブログ画像」フォルダができます
   - 実行ログに **管理画面パスワード** と **通知先メール** が出ます
   - 変更：プロジェクトの設定 → スクリプト プロパティ（`ADMIN_PASS` / `NOTIFY_EMAIL`）
   - 申込通知を代表に届けたい場合は `NOTIFY_EMAIL` を代表のアドレスに
6. デプロイ → 新しいデプロイ → 種類「ウェブアプリ」
   - 次のユーザーとして実行：**自分**
   - アクセスできるユーザー：**全員**
7. 表示された URL（…/exec）をコピー
8. common.js の `GAS_URL: ""` の "" の中にその URL を貼る

→ この URL を開くと管理画面（パスワードでログイン）。スマホのホーム画面に追加しておくと便利です。
※ Code.gs を後で修正したら「デプロイを管理 → 編集 → 新バージョン」（URLは変わりません）

### 管理画面の使い方

**ブログ・お知らせ**：種別を選ぶ → タイトル・本文 → 写真（任意・1枚）→ 保存
- 写真はスマホから選ぶだけで自動縮小してアップロード
- 「公開する」のチェックを外すと下書き（非公開）

**ワンポイント動画**：URLを貼る → タイトル・カテゴリ → 保存
- Instagram：リールの「…」→「リンクをコピー」
- YouTube（通常・ショート）もOK
- カテゴリ（ドリブル／シュート など）を付けると、動画ページで絞り込めます
- ※ Instagramのアカウントが**公開アカウント**でないと埋め込み表示されません

保存した内容は最大5分ほどでサイトに反映されます。

## STEP 4　GitHub Pages で試験公開

1. GitHub で新しいリポジトリを作成（例：basic-soccer、Public）
2. HTML4つ・style.css・common.js・images/ をアップロード
   - **最初は CNAME を上げない**でおくと、`ユーザー名.github.io/basic-soccer/` で確認できます
3. Settings → Pages → Branch：main / (root) → Save
4. スマホで全ページ・フォーム送信・記事と動画の表示を確認

## STEP 5　ドメインを付け替える

1. ドメイン管理画面の DNS 設定で、basic-soccer.com の既存の A レコードを削除し、次を追加

   | 種別 | ホスト | 値 |
   |---|---|---|
   | A | （空 or @） | 185.199.108.153 |
   | A | （空 or @） | 185.199.109.153 |
   | A | （空 or @） | 185.199.110.153 |
   | A | （空 or @） | 185.199.111.153 |
   | CNAME | www | ユーザー名.github.io |

2. リポジトリに `CNAME` ファイルを追加（または Settings → Pages → Custom domain に basic-soccer.com）
3. 数十分〜最大24時間で反映。反映後に **Enforce HTTPS** にチェック
4. https://basic-soccer.com で全ページを再確認

## STEP 6　旧サーバーを解約

新サイトで1〜2週間問題がないことを確認してから WordPress のサーバーを解約
（ドメインの契約は解約しないこと）

## 費用

- GitHub Pages・Apps Script・Googleドライブ（写真置き場）：無料
- ドメイン更新：年数千円（現在の契約先のまま）
- WordPress サーバー代：解約後は不要
