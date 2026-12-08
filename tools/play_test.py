#!/usr/bin/env python3
"""Run the numerical tests of the 2D playground (tools/play_test.html) in headless Edge/Chrome.

    py tools/play_test.py
Exit code 0 = all tests passed.
"""
import html
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from check import ROOT, find_browser  # noqa: E402


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except AttributeError:
        pass
    exe = find_browser()
    if not exe:
        print("ERROR: no Edge/Chrome found")
        return 1
    url = (ROOT / "tools" / "play_test.html").as_uri()
    with tempfile.TemporaryDirectory(prefix="mfat-play-", ignore_cleanup_errors=True) as prof:
        cmd = [exe, "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
               "--disable-extensions", "--allow-file-access-from-files", f"--user-data-dir={prof}",
               "--virtual-time-budget=60000", "--dump-dom", url]
        res = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=300)
    found = re.findall(r'<pre id="report">(.*?)</pre>', res.stdout, re.S)
    if not found:
        print("ERROR: no report (the test page crashed before writing it)")
        return 1
    rep = json.loads(html.unescape(found[-1]))
    bad = 0
    for t in rep["tests"]:
        bad += 0 if t["ok"] else 1
        v = t["value"]
        print(f"{'ok  ' if t['ok'] else 'FAIL'} {t['name']}: {v:.3e} (tol {t['tol']}) {t['info']}")
    if rep.get("fatal"):
        print("FATAL:", rep["fatal"])
        bad += 1
    print("All playground tests passed." if not bad else f"{bad} test(s) failed.")
    return 0 if not bad else 1


if __name__ == "__main__":
    sys.exit(main())
