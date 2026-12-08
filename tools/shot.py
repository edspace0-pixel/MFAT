#!/usr/bin/env python3
r"""Screenshot one page of the MFAT site with headless Edge/Chrome, or run a scripted check on it.

    py tools/shot.py OUT.png ROUTE [--w 1920] [--h 1080] [--theme light|dark|system] [--scale 1] [--run JS]
    py tools/shot.py -       ROUTE --run JS [--w ...]            # no picture: print what the script returns
    (--run-file FILE.js instead of --run JS for longer scripts)

ROUTE is a hash route of the site ("#/", "#/p/4", "#/r/toolbox", "#/play/e8") or "play:<query>" for the
playground snapshot page (tools/play_shot.html?<query>, e.g. "play:exp=e7&theme=dark&scroll=panels").

The page is shown inside tools/shot_frame.html: an iframe of exactly W x H pixels, so widths below about 500 px
(phones) work although a headless browser window cannot be that narrow, and the theme can be forced.
The whole page height is not captured automatically: choose --h large enough, or scroll with --run.

--run JS runs JS in the site's window after it has loaded: the body of an async function, so `await` and `return`
work, and MFAT, document and window are the site's. Use it to bring the page into a state before the picture
(open the drawer, scroll, switch the experiment) or, with OUT given as "-", to measure something:

    py tools/shot.py out.png "#/p/4" --w 390 --h 800 --run "document.getElementById('navbtn').click()"
    py tools/shot.py out.png "#/p/4" --run "window.scrollTo(0, 1500); await new Promise(r => setTimeout(r, 200))"
    py tools/shot.py - "#/" --w 3840 --h 2160 --run "return getComputedStyle(document.documentElement).fontSize"

Animation frames do not run reliably in a headless page; for the playground call
MFAT.playground.current().flush(null, 4) in the script to compute and draw at once.

In Git Bash, routes starting with "#/" are rewritten to Windows paths; run  export MSYS_NO_PATHCONV=1  first,
or call the script from PowerShell.
"""
import argparse
import html
import re
import subprocess
import sys
import tempfile
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BROWSERS = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
]


def main():
    ap = argparse.ArgumentParser(description="Screenshot one page of the MFAT site (headless Edge/Chrome).")
    ap.add_argument("out", help="PNG file to write")
    ap.add_argument("route", help='hash route such as "#/p/4", or "play:<query>" for tools/play_shot.html')
    ap.add_argument("--w", type=int, default=1920, help="viewport width in CSS pixels (default 1920)")
    ap.add_argument("--h", type=int, default=1080, help="viewport height in CSS pixels (default 1080)")
    ap.add_argument("--theme", choices=["light", "dark", "system"], default="light")
    ap.add_argument("--scale", default="1", help="device scale factor (2 = sharper picture)")
    ap.add_argument("--run", default="", help="JavaScript to run in the site's window after load (async function body)")
    ap.add_argument("--run-file", default="", help="the same, read from a file (for longer scripts)")
    a = ap.parse_args()
    if a.run_file:
        a.run = Path(a.run_file).read_text(encoding="utf-8")
    dump = a.out == "-"
    if dump and not a.run:
        sys.exit('OUT "-" prints the result of --run; give --run.')

    exe = next((b for b in BROWSERS if Path(b).exists()), None)
    if not exe:
        sys.exit("No Edge or Chrome found; add its path to BROWSERS in tools/shot.py.")
    out = None if dump else Path(a.out).resolve()
    if out:
        out.parent.mkdir(parents=True, exist_ok=True)
    if a.route.startswith("play:"):
        if a.run:
            sys.exit("--run works with site routes only, not with play:<query>.")
        url = (ROOT / "tools" / "play_shot.html").as_uri() + "?" + a.route[5:]
        win_w = a.w
    else:
        q = {"w": a.w, "h": a.h, "r": a.route, "n": out.stem if out else "probe"}
        if a.theme != "system":
            q["theme"] = a.theme
        if a.run:
            q["run"] = a.run
        url = (ROOT / "tools" / "shot_frame.html").as_uri() + "?" + urllib.parse.urlencode(q)
        win_w = max(a.w, 520)
    with tempfile.TemporaryDirectory(prefix="mfat-shot-", ignore_cleanup_errors=True) as prof:
        cmd = [exe, "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
               "--hide-scrollbars", "--allow-file-access-from-files", f"--user-data-dir={prof}",
               f"--window-size={win_w},{a.h}", f"--force-device-scale-factor={a.scale}",
               "--virtual-time-budget=10000", "--dump-dom" if dump else f"--screenshot={out}", url]
        try:
            res = subprocess.run(cmd, capture_output=True, timeout=180)
        except subprocess.TimeoutExpired:
            sys.exit("The headless browser timed out.")
    if dump:
        m = re.search(r'<pre id="result" hidden[^>]*>([^<]*)</pre>', res.stdout.decode("utf-8", "replace"))
        if not m:
            sys.exit("No result from the script (it did not finish, or the page failed to load).")
        sys.stdout.reconfigure(encoding="utf-8")
        print(html.unescape(m.group(1)))
        return
    if not out.exists():
        sys.exit("No screenshot was written.")
    print(out)


if __name__ == "__main__":
    main()
