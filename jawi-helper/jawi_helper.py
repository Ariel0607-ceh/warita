"""
Pembantu tempatan Warita: tukar Rumi -> Jawi melalui eJawiMakmur (Playwright).
Dijalankan di KOMPUTER ANDA sahaja. Halaman admin menghubunginya di http://127.0.0.1:8765

Guna:
  python jawi_helper.py --test "Selamat pagi Malaysia"     (uji sahaja)
  python jawi_helper.py --origin https://NAMA-ANDA.vercel.app   (jalankan pembantu)
Tambah --show untuk lihat tetingkap pelayar, --debug untuk senaraikan kotak/butang di laman.
"""
import argparse, json, time
from http.server import BaseHTTPRequestHandler, HTTPServer
from playwright.sync_api import sync_playwright

URL = "https://www.ejawimakmur.my/"
SEL_IN = "#varumi"    # kotak Rumi (jika tiada, guna textarea pertama)
SEL_OUT = "#vajawi"   # kotak Jawi (jika tiada, guna textarea kedua)
SEL_BTN = "#proses"   # butang terjemah (jika tiada, dianggap tukar automatik)

ORIGINS = set()
PAGE = None
CACHE = {}


def boxes(page):
    a, b = page.locator(SEL_IN), page.locator(SEL_OUT)
    if a.count() and b.count():
        return a.first, b.first
    ta = page.locator("textarea")
    if ta.count() >= 2:
        return ta.nth(0), ta.nth(1)
    raise RuntimeError("Kotak Rumi/Jawi tidak dijumpai di eJawiMakmur. Jalankan dengan --debug.")


def read(el):
    try:
        return el.input_value()
    except Exception:
        return el.inner_text()


def convert_line(page, line):
    box_in, box_out = boxes(page)
    box_in.fill("")
    box_in.dispatch_event("input")
    page.wait_for_timeout(300)
    before = read(box_out).strip()
    box_in.fill(line)
    box_in.dispatch_event("input")
    box_in.dispatch_event("keyup")
    btn = page.locator(SEL_BTN)
    if btn.count():
        btn.first.click()
    start, last, stable = time.time(), "", 0
    while time.time() - start < 25:
        cur = read(box_out).strip()
        if cur and cur == last and (cur != before or time.time() - start > 4):
            stable += 1
            if stable >= 3:
                return cur
        else:
            stable = 0
        last = cur
        time.sleep(0.2)
    raise RuntimeError("Tiada hasil daripada eJawiMakmur (tamat masa).")


def convert_text(page, text):
    out = []
    for raw in text.replace("\r\n", "\n").split("\n"):
        line = raw.strip()
        if not line:
            out.append("")
            continue
        if line not in CACHE:
            CACHE[line] = convert_line(page, line)
        out.append(CACHE[line])
    return "\n".join(out)


class Handler(BaseHTTPRequestHandler):
    def _cors(self):
        o = self.headers.get("Origin", "")
        if o in ORIGINS:
            self.send_header("Access-Control-Allow-Origin", o)
            self.send_header("Vary", "Origin")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
            self.send_header("Access-Control-Allow-Private-Network", "true")

    def _json(self, code, obj):
        data = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self._cors()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_GET(self):
        self._json(200, {"ok": True}) if self.path == "/ping" else self._json(404, {"error": "tiada"})

    def do_POST(self):
        if self.path != "/convert":
            return self._json(404, {"error": "tiada"})
        if self.headers.get("Origin", "") not in ORIGINS:
            return self._json(403, {"error": "Asal laman tidak dibenarkan. Guna --origin."})
        try:
            n = int(self.headers.get("Content-Length") or 0)
            text = str(json.loads(self.rfile.read(n) or b"{}").get("text", ""))[:20000]
            self._json(200, {"jawi": convert_text(PAGE, text)})
        except Exception as e:
            self._json(500, {"error": str(e)})

    def log_message(self, *a):
        pass


def main():
    global PAGE
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=8765)
    ap.add_argument("--origin", action="append", default=[], help="alamat laman admin, cth https://warita.vercel.app")
    ap.add_argument("--show", action="store_true")
    ap.add_argument("--debug", action="store_true")
    ap.add_argument("--test")
    args = ap.parse_args()
    ORIGINS.update(args.origin or [])
    ORIGINS.add("http://localhost:3000")
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=not args.show)
        PAGE = browser.new_page()
        PAGE.goto(URL, wait_until="domcontentloaded")
        PAGE.wait_for_timeout(2000)
        if args.debug:
            for el in PAGE.locator("textarea, input").all():
                print("kotak:", el.get_attribute("id"), el.get_attribute("name"), el.evaluate("e=>e.tagName"))
            for el in PAGE.locator("button, a.btn, input[type=button]").all():
                print("butang:", el.get_attribute("id"), (el.inner_text() or "").strip()[:30])
        if args.test:
            print(convert_text(PAGE, args.test))
            return
        srv = HTTPServer(("127.0.0.1", args.port), Handler)
        print(f"Pembantu sedia di http://127.0.0.1:{args.port}  | asal dibenarkan: {', '.join(sorted(ORIGINS))}")
        print("Biarkan tetingkap ini terbuka. Tekan Ctrl+C untuk berhenti.")
        try:
            srv.serve_forever()
        except KeyboardInterrupt:
            pass
        browser.close()


if __name__ == "__main__":
    main()
