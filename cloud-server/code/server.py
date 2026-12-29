#!/usr/bin/env python3
"""
Stars Cloud Server - built from scratch, Python standard library only.
No pip installs. Runs on any Linux / Windows / Mac with Python 3.10+.

What it does
  - Registration + login (passwords hashed with PBKDF2, tokens hashed)
  - Every customer gets a name:  <name>.<BASE_DOMAIN>
    e.g. ahmed.starscloud.duckdns.org  ->  their own website
  - Website hosting per customer (upload your own index.html)
  - File storage per customer (upload / list / download / delete)
  - Internal mail between customers (name@BASE_DOMAIN inside the system)
  - Health check + JSON API, usable from anywhere with the domain name

Honest limits
  - This code is the server. To be reachable from the whole internet it must
    run on a machine with a public address (a VPS, or a home computer with
    port forwarding / a tunnel) and a DNS name pointing at it.
  - Internal mail is inside this system only. Sending real internet email
    needs a domain you own + MX/SPF/DKIM/DMARC + a mail server (see README).

Run:   BASE_DOMAIN=starscloud.duckdns.org PORT=8080 python3 server.py
"""
import hashlib, hmac, json, mimetypes, os, re, secrets, sqlite3, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse, parse_qs, unquote

BASE_DOMAIN = os.environ.get("BASE_DOMAIN", "localhost").lower()
PORT = int(os.environ.get("PORT", "8080"))
DATA = Path(os.environ.get("DATA_DIR", "data")).resolve()
MAX_UPLOAD = int(os.environ.get("MAX_UPLOAD_MB", "25")) * 1024 * 1024
RESERVED = {"www", "api", "mail", "admin", "ftp", "smtp", "pop", "imap", "ns1", "ns2"}
SLUG = re.compile(r"^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$")

(DATA / "sites").mkdir(parents=True, exist_ok=True)
(DATA / "storage").mkdir(parents=True, exist_ok=True)
DB = sqlite3.connect(DATA / "cloud.db", check_same_thread=False)
DB.row_factory = sqlite3.Row
DB.executescript("""
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY, name TEXT, email TEXT UNIQUE, tenant TEXT UNIQUE,
  salt TEXT, pass_hash TEXT, created INTEGER);
CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY, user_id INTEGER, created INTEGER);
CREATE TABLE IF NOT EXISTS messages(
  id INTEGER PRIMARY KEY, sender TEXT, recipient TEXT, subject TEXT, body TEXT, created INTEGER, is_read INTEGER DEFAULT 0);
""")
DB.commit()

def hash_pw(password, salt=None):
    salt = salt or secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), 200_000)
    return salt, dk.hex()

def starter_page(tenant):
    return ("<!doctype html><meta charset=utf-8><title>%s</title>"
            "<body style='font-family:Segoe UI,Arial;text-align:center;padding:60px;background:#f5f5f5'>"
            "<h1 style='color:#0f6cbd'>%s.%s</h1><p>Your website is online. "
            "Upload your own index.html from the dashboard to replace this page.</p></body>"
            % (tenant, tenant, BASE_DOMAIN))

DASHBOARD = """<!doctype html><html lang=en><meta charset=utf-8>
<meta name=viewport content='width=device-width,initial-scale=1'>
<title>Stars Cloud Server</title>
<style>body{font-family:'Segoe UI',Arial;margin:0;background:#f5f5f5;color:#222}
header{background:#0f6cbd;color:#fff;padding:18px 22px}main{max-width:860px;margin:auto;padding:20px}
.card{background:#fff;border:1px solid #ddd;border-radius:10px;padding:18px;margin:14px 0}
input,textarea{width:100%;padding:10px;margin:6px 0;border:1px solid #bbb;border-radius:6px;box-sizing:border-box}
button{background:#0f6cbd;color:#fff;border:0;padding:11px 18px;border-radius:6px;cursor:pointer}
code{background:#eef4fb;padding:2px 6px;border-radius:4px}pre{white-space:pre-wrap}</style>
<header><h2 style=margin:0>★ Stars Cloud Server</h2><div>Your own name, website, storage and mail — from one server</div></header>
<main>
<div class=card><h3>Register — get your name</h3>
<input id=name placeholder='Your name'><input id=email placeholder=Email>
<input id=site placeholder='Choose your name (example: ahmed)'>
<input id=pw type=password placeholder=Password>
<button onclick=register()>Register</button><pre id=out></pre></div>
<div class=card><h3>Login</h3><input id=lemail placeholder=Email>
<input id=lpw type=password placeholder=Password>
<button onclick=login()>Login</button></div>
<div class=card><h3>My storage</h3><input id=file type=file>
<button onclick=upload()>Upload file</button>
<button onclick=listFiles()>List my files</button><pre id=files></pre></div>
<div class=card><h3>My website</h3><p>Upload an <code>index.html</code> file and it becomes your site.</p>
<input id=html type=file accept='.html'><button onclick=uploadSite()>Publish my website</button></div>
<div class=card><h3>Mail inside the system</h3>
<input id=to placeholder='To (example: ahmed)'><input id=subj placeholder=Subject>
<textarea id=body placeholder=Message></textarea>
<button onclick=sendMail()>Send</button><button onclick=inbox()>My inbox</button><pre id=mail></pre></div>
</main><script>
let token=localStorage.getItem('stars_token')||'';
const $=id=>document.getElementById(id);
async function api(path,opt={}){opt.headers={...(opt.headers||{}),Authorization:'Bearer '+token};
 const r=await fetch(path,opt);const t=await r.text();try{return JSON.parse(t)}catch(e){return t}}
async function register(){const r=await api('/api/register',{method:'POST',headers:{'Content-Type':'application/json'},
 body:JSON.stringify({name:$('name').value,email:$('email').value,site:$('site').value,password:$('pw').value})});
 $('out').textContent=JSON.stringify(r,null,2);if(r.token){token=r.token;localStorage.setItem('stars_token',token)}}
async function login(){const r=await api('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},
 body:JSON.stringify({email:$('lemail').value,password:$('lpw').value})});
 $('out').textContent=JSON.stringify(r,null,2);if(r.token){token=r.token;localStorage.setItem('stars_token',token)}}
async function upload(){const f=$('file').files[0];if(!f)return;
 $('files').textContent=JSON.stringify(await api('/api/files?name='+encodeURIComponent(f.name),{method:'POST',body:f}),null,2)}
async function listFiles(){$('files').textContent=JSON.stringify(await api('/api/files'),null,2)}
async function uploadSite(){const f=$('html').files[0];if(!f)return;
 $('out').textContent=JSON.stringify(await api('/api/site',{method:'POST',body:f}),null,2)}
async function sendMail(){$('mail').textContent=JSON.stringify(await api('/api/mail',{method:'POST',
 headers:{'Content-Type':'application/json'},body:JSON.stringify({to:$('to').value,subject:$('subj').value,body:$('body').value})}),null,2)}
async function inbox(){$('mail').textContent=JSON.stringify(await api('/api/mail'),null,2)}
</script></html>"""

class Handler(BaseHTTPRequestHandler):
    server_version = "StarsCloud/1.0"
    def log_message(self, fmt, *args):
        print("%s %s" % (self.address_string(), fmt % args))
    # ---------- helpers ----------
    def send_json(self, obj, code=200):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.security_headers(); self.end_headers(); self.wfile.write(body)
    def security_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "SAMEORIGIN")
        self.send_header("Referrer-Policy", "no-referrer")
    def read_body(self):
        n = int(self.headers.get("Content-Length") or 0)
        if n > MAX_UPLOAD:
            raise ValueError("file too large")
        return self.rfile.read(n) if n else b""
    def read_json(self):
        return json.loads(self.read_body() or b"{}")
    def current_user(self):
        auth = self.headers.get("Authorization", "")
        if not auth.startswith("Bearer "):
            return None
        th = hashlib.sha256(auth[7:].encode()).hexdigest()
        row = DB.execute("SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id "
                         "WHERE s.token_hash=?", (th,)).fetchone()
        return row
    def make_token(self, user_id):
        token = secrets.token_urlsafe(32)
        DB.execute("INSERT INTO sessions VALUES(?,?,?)",
                   (hashlib.sha256(token.encode()).hexdigest(), user_id, int(time.time())))
        DB.commit(); return token
    def tenant_from_host(self):
        host = (self.headers.get("Host") or "").split(":")[0].lower()
        if host.endswith("." + BASE_DOMAIN):
            sub = host[: -(len(BASE_DOMAIN) + 1)]
            if "." not in sub and sub not in RESERVED:
                if DB.execute("SELECT 1 FROM users WHERE tenant=?", (sub,)).fetchone():
                    return sub
        return None
    def safe_path(self, root, rel):
        p = (root / unquote(rel).lstrip("/")).resolve()
        return p if str(p).startswith(str(root.resolve())) else None
    # ---------- routing ----------
    def do_GET(self):
        u = urlparse(self.path); path = u.path
        tenant = self.tenant_from_host()
        if tenant and not path.startswith("/api/"):
            return self.serve_site(tenant, path)
        if path == "/":
            body = DASHBOARD.encode()
            self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body))); self.security_headers()
            self.end_headers(); return self.wfile.write(body)
        if path == "/health":
            return self.send_json({"ok": True, "server": "Stars Cloud", "base_domain": BASE_DOMAIN,
                                   "users": DB.execute("SELECT COUNT(*) c FROM users").fetchone()["c"]})
        if path == "/api/me":
            user = self.current_user()
            if not user: return self.send_json({"error": "login required"}, 401)
            return self.send_json({"name": user["name"], "email": user["email"],
                "website": "https://%s.%s" % (user["tenant"], BASE_DOMAIN),
                "mail": "%s@%s" % (user["tenant"], BASE_DOMAIN)})
        if path == "/api/files":
            user = self.current_user()
            if not user: return self.send_json({"error": "login required"}, 401)
            folder = DATA / "storage" / user["tenant"]; folder.mkdir(parents=True, exist_ok=True)
            return self.send_json({"files": [{"name": f.name, "bytes": f.stat().st_size}
                                             for f in sorted(folder.iterdir()) if f.is_file()]})
        if path.startswith("/api/files/"):
            user = self.current_user()
            if not user: return self.send_json({"error": "login required"}, 401)
            p = self.safe_path(DATA / "storage" / user["tenant"], path[len("/api/files/"):])
            if not p or not p.is_file(): return self.send_json({"error": "not found"}, 404)
            body = p.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", mimetypes.guess_type(p.name)[0] or "application/octet-stream")
            self.send_header("Content-Disposition", 'attachment; filename="%s"' % p.name)
            self.send_header("Content-Length", str(len(body))); self.security_headers()
            self.end_headers(); return self.wfile.write(body)
        if path == "/api/mail":
            user = self.current_user()
            if not user: return self.send_json({"error": "login required"}, 401)
            rows = DB.execute("SELECT sender,subject,body,created FROM messages WHERE recipient=? "
                              "ORDER BY id DESC LIMIT 100", (user["tenant"],)).fetchall()
            return self.send_json({"inbox": [dict(r) for r in rows]})
        return self.send_json({"error": "not found"}, 404)
    def serve_site(self, tenant, path):
        root = DATA / "sites" / tenant
        rel = "index.html" if path in ("/", "") else path
        p = self.safe_path(root, rel)
        if p and p.is_dir(): p = p / "index.html"
        if not p or not p.is_file():
            return self.send_json({"error": "page not found on %s.%s" % (tenant, BASE_DOMAIN)}, 404)
        body = p.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", mimetypes.guess_type(p.name)[0] or "application/octet-stream")
        self.send_header("Content-Length", str(len(body))); self.security_headers()
        self.end_headers(); self.wfile.write(body)
    def do_POST(self):
        u = urlparse(self.path); path = u.path
        try:
            if path == "/api/register":
                d = self.read_json()
                tenant = str(d.get("site", "")).strip().lower()
                email = str(d.get("email", "")).strip().lower()
                if not SLUG.match(tenant) or tenant in RESERVED:
                    return self.send_json({"error": "choose a name: letters, numbers, dash, 3-32 characters"}, 400)
                if "@" not in email or len(str(d.get("password", ""))) < 8:
                    return self.send_json({"error": "valid email and password of 8+ characters required"}, 400)
                if DB.execute("SELECT 1 FROM users WHERE tenant=? OR email=?", (tenant, email)).fetchone():
                    return self.send_json({"error": "name or email already taken"}, 409)
                salt, pw = hash_pw(str(d["password"]))
                cur = DB.execute("INSERT INTO users(name,email,tenant,salt,pass_hash,created) VALUES(?,?,?,?,?,?)",
                                 (str(d.get("name", "")), email, tenant, salt, pw, int(time.time())))
                DB.commit()
                site = DATA / "sites" / tenant; site.mkdir(parents=True, exist_ok=True)
                (site / "index.html").write_text(starter_page(tenant), encoding="utf-8")
                (DATA / "storage" / tenant).mkdir(parents=True, exist_ok=True)
                return self.send_json({"ok": True, "token": self.make_token(cur.lastrowid),
                    "website": "https://%s.%s" % (tenant, BASE_DOMAIN),
                    "mail": "%s@%s" % (tenant, BASE_DOMAIN)}, 201)
            if path == "/api/login":
                d = self.read_json()
                user = DB.execute("SELECT * FROM users WHERE email=?",
                                  (str(d.get("email", "")).strip().lower(),)).fetchone()
                if not user:
                    return self.send_json({"error": "wrong email or password"}, 401)
                _, pw = hash_pw(str(d.get("password", "")), user["salt"])
                if not hmac.compare_digest(pw, user["pass_hash"]):
                    return self.send_json({"error": "wrong email or password"}, 401)
                return self.send_json({"ok": True, "token": self.make_token(user["id"]),
                    "website": "https://%s.%s" % (user["tenant"], BASE_DOMAIN)})
            user = self.current_user()
            if not user: return self.send_json({"error": "login required"}, 401)
            if path == "/api/files":
                name = Path(parse_qs(u.query).get("name", ["file"])[0]).name
                if not name: return self.send_json({"error": "file name required"}, 400)
                folder = DATA / "storage" / user["tenant"]; folder.mkdir(parents=True, exist_ok=True)
                (folder / name).write_bytes(self.read_body())
                return self.send_json({"ok": True, "file": name}, 201)
            if path == "/api/site":
                site = DATA / "sites" / user["tenant"]; site.mkdir(parents=True, exist_ok=True)
                (site / "index.html").write_bytes(self.read_body())
                return self.send_json({"ok": True,
                    "website": "https://%s.%s" % (user["tenant"], BASE_DOMAIN)})
            if path == "/api/mail":
                d = self.read_json()
                to = str(d.get("to", "")).strip().lower().split("@")[0]
                if not DB.execute("SELECT 1 FROM users WHERE tenant=?", (to,)).fetchone():
                    return self.send_json({"error": "recipient not found in this system"}, 404)
                DB.execute("INSERT INTO messages(sender,recipient,subject,body,created) VALUES(?,?,?,?,?)",
                           (user["tenant"], to, str(d.get("subject", ""))[:200],
                            str(d.get("body", ""))[:10000], int(time.time())))
                DB.commit(); return self.send_json({"ok": True}, 201)
        except ValueError as e:
            return self.send_json({"error": str(e)}, 413)
        except Exception as e:
            return self.send_json({"error": "server error: %s" % e}, 500)
        return self.send_json({"error": "not found"}, 404)
    def do_DELETE(self):
        u = urlparse(self.path)
        user = self.current_user()
        if not user: return self.send_json({"error": "login required"}, 401)
        if u.path.startswith("/api/files/"):
            p = self.safe_path(DATA / "storage" / user["tenant"], u.path[len("/api/files/"):])
            if p and p.is_file():
                p.unlink(); return self.send_json({"ok": True})
            return self.send_json({"error": "not found"}, 404)
        return self.send_json({"error": "not found"}, 404)

if __name__ == "__main__":
    print("Stars Cloud Server on port %d, base domain %s, data %s" % (PORT, BASE_DOMAIN, DATA))
    ThreadingHTTPServer(("0.0.0.0", PORT), Handler).serve_forever()
