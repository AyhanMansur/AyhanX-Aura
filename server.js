const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = process.env.PORT || 8080;
const DATA_DIR = process.env.DATA_DIR || "/data";
const FILE = path.join(DATA_DIR, "data.json");
const PASSWORD = process.env.ACCESS_PASSWORD || "";
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };
const STATIC = new Set(["index.html", "script.js", "style.css", "login.html", "login.js"]);

fs.mkdirSync(DATA_DIR, { recursive: true });

function authed(req) {
  if (!PASSWORD) return false;
  const a = Buffer.from(String(req.headers["x-access-password"] || ""));
  const b = Buffer.from(PASSWORD);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname === "/api/data") {
    if (!authed(req)) { res.writeHead(401); return res.end(); }
    if (req.method === "GET") {
      if (!fs.existsSync(FILE)) { res.writeHead(204); return res.end(); }
      res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" });
      return fs.createReadStream(FILE).pipe(res);
    }
    if (req.method === "PUT") {
      let body = "";
      req.on("data", (c) => { body += c; if (body.length > 20e6) req.destroy(); });
      req.on("end", () => {
        try {
          JSON.parse(body);
          fs.writeFileSync(FILE + ".tmp", body);
          fs.renameSync(FILE + ".tmp", FILE);
          res.writeHead(204);
        } catch { res.writeHead(400); }
        res.end();
      });
      return;
    }
    res.writeHead(405); return res.end();
  }
  const name = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
  if (!STATIC.has(name)) { res.writeHead(404); return res.end("Not found"); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(name)], "Cache-Control": "no-cache" });
  fs.createReadStream(path.join(__dirname, name)).pipe(res);
}).listen(PORT, "0.0.0.0", () => console.log("listening", PORT));
