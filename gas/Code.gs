/**
 * BASICサッカースクール 管理システム（Google Apps Script）
 *  - ブログ・お知らせの管理（写真アップロード対応）
 *  - ワンポイント動画の管理（Instagram / YouTube のURLを登録）
 *  - 公開サイトへのデータ配信（?api=all）
 *  - 無料体験・お問い合わせフォームの受付（シート記録＋メール通知）
 *
 * 初回だけ setup() を実行してください。
 */

const SHEETS = {
  posts:  { name: '記事', head: ['ID', '日付', '種別', 'タイトル', '本文', '画像URL', '公開'],
            keys: ['id', 'date', 'kind', 'title', 'body', 'image', 'published'] },
  videos: { name: '動画', head: ['ID', '日付', 'タイトル', '動画URL', 'カテゴリ', '解説', '公開'],
            keys: ['id', 'date', 'title', 'url', 'category', 'note', 'published'] }
};
const SHEET_FORM = '申込';
const FORM_HEAD = ['受付日時', '種別', '保護者名', 'お子さま名', '学年', '電話', 'メール', '希望日', '内容'];
const IMAGE_FOLDER = 'BASIC ブログ画像';

/* ---------- 初期設定 ---------- */
function setup() {
  const ss = SpreadsheetApp.getActive();
  Object.values(SHEETS).forEach(s => {
    const sh = ss.getSheetByName(s.name) || ss.insertSheet(s.name);
    if (sh.getLastRow() === 0) sh.appendRow(s.head);
    sh.setFrozenRows(1);
    sh.getRange('A:B').setNumberFormat('@'); // ID・日付を文字列で保持
  });
  const fsh = ss.getSheetByName(SHEET_FORM) || ss.insertSheet(SHEET_FORM);
  if (fsh.getLastRow() === 0) fsh.appendRow(FORM_HEAD);
  fsh.setFrozenRows(1);
  imageFolder_();

  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('ADMIN_PASS')) p.setProperty('ADMIN_PASS', 'basic' + Math.floor(1000 + Math.random() * 9000));
  if (!p.getProperty('NOTIFY_EMAIL')) p.setProperty('NOTIFY_EMAIL', Session.getActiveUser().getEmail());
  Logger.log('管理画面パスワード: ' + p.getProperty('ADMIN_PASS'));
  Logger.log('通知先メール: ' + p.getProperty('NOTIFY_EMAIL'));
}

/* ---------- Web入口 ---------- */
function doGet(e) {
  const api = e && e.parameter.api;
  if (api) {
    const cache = CacheService.getScriptCache();
    let body = cache.get('public');
    if (!body) {
      body = JSON.stringify({ posts: list_('posts', true), videos: list_('videos', true) });
      cache.put('public', body, 300);
    }
    return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
  }
  return HtmlService.createHtmlOutputFromFile('Admin')
    .setTitle('BASIC 管理画面')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// 無料体験・お問い合わせフォーム
function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return json_({ ok: true }); // スパム対策
  if (!p.parent || !p.tel || !p.email) return json_({ ok: false });

  const row = [new Date(), p.type, p.parent, p.child, p.grade, p.tel, p.email, p.date, p.message]
    .map(v => (typeof v === 'string' ? v.slice(0, 2000) : v));
  SpreadsheetApp.getActive().getSheetByName(SHEET_FORM).appendRow(row);

  const to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL');
  if (to) {
    const body = FORM_HEAD.map((h, i) => `${h}：${i === 0 ? Utilities.formatDate(row[0], 'Asia/Tokyo', 'yyyy/MM/dd HH:mm') : (row[i] || '')}`).join('\n');
    MailApp.sendEmail({
      to: to, replyTo: p.email,
      subject: `【BASIC】${p.type || '申込'}：${p.parent} 様`,
      body: body + '\n\n※このメールに返信すると申込者へ届きます。'
    });
  }
  return json_({ ok: true });
}

/* ---------- 管理画面から呼ぶ関数 ---------- */
function adminLogin(pass) {
  auth_(pass);
  return { posts: list_('posts', false), videos: list_('videos', false) };
}

function adminSave(pass, type, item) {
  auth_(pass);
  const def = SHEETS[type];
  const sh = SpreadsheetApp.getActive().getSheetByName(def.name);
  if (!item.id) item.id = String(Date.now());
  const rec = def.keys.map(k => k === 'published' ? (item.published ? 'TRUE' : 'FALSE') : String(item[k] || ''));
  const r = findRow_(sh, item.id);
  if (r) sh.getRange(r, 1, 1, rec.length).setValues([rec]);
  else sh.appendRow(rec);
  clearCache_();
  return list_(type, false);
}

function adminDelete(pass, type, id) {
  auth_(pass);
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEETS[type].name);
  const r = findRow_(sh, id);
  if (r) sh.deleteRow(r);
  clearCache_();
  return list_(type, false);
}

// ブログ写真のアップロード（管理画面で縮小済みのJPEGを受け取る）
function adminUpload(pass, base64, filename) {
  auth_(pass);
  const blob = Utilities.newBlob(Utilities.base64Decode(base64), 'image/jpeg', filename || 'photo.jpg');
  const file = imageFolder_().createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return 'https://lh3.googleusercontent.com/d/' + file.getId() + '=w1600';
}

/* ---------- 内部処理 ---------- */
function list_(type, publicOnly) {
  const def = SHEETS[type];
  const sh = SpreadsheetApp.getActive().getSheetByName(def.name);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, def.keys.length).getDisplayValues()
    .map(r => {
      const o = {};
      def.keys.forEach((k, i) => o[k] = k === 'published' ? String(r[i]).toUpperCase() === 'TRUE' : r[i]);
      return o;
    })
    .filter(o => o.id && (!publicOnly || o.published))
    .map(o => { if (publicOnly) delete o.published; return o; })
    .sort((a, b) => (b.date || '').localeCompare(a.date || '') || String(b.id).localeCompare(String(a.id)));
}

function findRow_(sh, id) {
  if (!id || sh.getLastRow() < 2) return 0;
  const ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getDisplayValues().map(r => r[0]);
  const i = ids.indexOf(String(id));
  return i < 0 ? 0 : i + 2;
}

function imageFolder_() {
  const it = DriveApp.getFoldersByName(IMAGE_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(IMAGE_FOLDER);
}

function clearCache_() { CacheService.getScriptCache().remove('public'); }

function auth_(pass) {
  if (pass !== PropertiesService.getScriptProperties().getProperty('ADMIN_PASS')) throw new Error('パスワードが違います');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
