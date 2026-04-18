# macbook_air_history_full_comparison

Apple社が発表したMacBook Airシリーズの歴史と仕様比較をしたWebサイトです。

2026年4月時点の情報をClaudeにまとめていただきました。

## ローカル確認

### 手軽さ優先

以下のコマンドを実行

```bash
npx serve .
```

### Node.js 標準モジュール

`server.js`を作成

```javascript:server.js
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const MIME = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "application/javascript",
    ".json": "application/json",
    ".png": "image/png",
    ".ico": "image/x-icon",
    ".webmanifest": "application/manifest+json",
};

http.createServer((req, res) => {
    const filePath = path.join(__dirname, req.url === "/" ? "index.html" : req.url);
    fs.readFile(filePath, (err, data) => {
        if (err) { res.writeHead(404); res.end("Not found"); return; }
        res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] ?? "text/plain" });
        res.end(data);
    });
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
```

以下のコマンドを実行

```bash
node server.js
```
