// ローカル確認用サーバー（GitHub Pages では "_" で始まるフォルダは公開されません）
// 起動：プロジェクトのフォルダで  node _tools/serve.js
// http://localhost:8000/          … 通常表示
// http://localhost:8000/__mobile  … スマホ幅プレビュー（375 / 390 / 414px を並べて表示）
const http = require("http"), fs = require("fs"), path = require("path");
const root = path.resolve(process.argv[2] || path.join(__dirname, "..")), port = +process.argv[3] || 8000;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".webp": "image/webp", ".ico": "image/x-icon" };

const mobile = `<!DOCTYPE html><html lang="ja"><meta charset="utf-8"><title>スマホ幅プレビュー</title>
<style>body{margin:0;background:#333;font-family:sans-serif;color:#fff}
header{padding:10px 16px;display:flex;gap:8px;flex-wrap:wrap;align-items:center}
header a,header button{color:#fff;background:#555;border:0;padding:6px 12px;border-radius:4px;cursor:pointer;text-decoration:none;font-size:14px}
.row{display:flex;gap:24px;padding:0 16px 16px;align-items:flex-start;overflow-x:auto}
figure{margin:0;text-align:center;font-size:13px}figcaption{margin-bottom:14px}
iframe{background:#fff;border:0;border-radius:18px;height:calc(100vh - 110px);box-shadow:0 0 0 8px #111}</style>
<header>ページ：${["index.html", "staff.html", "videos.html", "blog.html"].map(p => `<button onclick="go('${p}')">${p}</button>`).join("")}
<button onclick="document.querySelectorAll('iframe').forEach(f=>f.contentWindow.location.reload())">再読み込み</button>
<a href="/" target="_blank">PC表示を開く</a></header>
<div class="row">${[[375, "iPhone SE/13 mini"], [390, "iPhone 14/15"], [414, "大きめスマホ"]].map(([w, n]) =>
  `<figure><figcaption>${w}px（${n}）</figcaption><iframe width="${w}" src="/index.html"></iframe></figure>`).join("")}</div>
<script>function go(p){document.querySelectorAll('iframe').forEach(f=>f.src='/'+p)}</script></html>`;

http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split("?")[0]);
  if (url === "/__mobile") { res.writeHead(200, { "Content-Type": types[".html"] }); return res.end(mobile); }
  const file = path.join(root, url === "/" ? "index.html" : url);
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); return res.end("404: " + url); }
    res.writeHead(200, { "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(data);
  });
}).listen(port, () => console.log(`http://localhost:${port}/  |  スマホ幅: http://localhost:${port}/__mobile`));
