#!/usr/bin/env python3
r"""Check MFAT content files: static rules + a real render in headless Edge/Chrome.

Run from anywhere:
    py tools/check.py content/part4a.js [more files ...]   check these files
    py tools/check.py --all                                  whole site + completeness against the manifest
    py tools/check.py --json ...                             print the raw render report as JSON
Exit code 0 = no errors (warnings are allowed), 1 = errors found.

Static rules (per content file):
  * each MFAT.addPart / addSteps / addRef call wraps ONE String.raw`...` template; no backtick and no "${"
    inside the content
  * math delimiters \( \) and \[ \] properly paired and never nested ("\\[4pt]" line breaks are fine)
  * every "<name" is a known HTML / SVG / content tag -- write  a \lt b  (or "a < b" with spaces) in math
  * no curly quotes as attribute delimiters, no $...$ math
Render rules (headless browser, real renderer from js/core.js):
  * no KaTeX errors, no stray unknown elements, no unrendered delimiters, no broken internal links,
    no JavaScript errors, required step fields present
"""
import html
import json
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
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
]
HTML_TAGS = set("""a abbr b br caption cite code col colgroup dd del details dfn div dl dt em figcaption figure
h3 h4 h5 hr i ins kbd li mark ol p q s samp small span strong sub summary sup table tbody td tfoot th thead tr
u ul var wbr section article aside header footer nav label input select option button""".split())
CONTENT_TAGS = set("""part lead context step does key connect derive numbers watch pdfnote fig demo background
example ref group entry oneline explain more block""".split())
SVG_TAGS = set("""svg g defs marker path line polyline polygon rect circle ellipse text tspan title desc use symbol
clippath lineargradient radialgradient stop pattern mask foreignobject textpath""".split())
KNOWN = HTML_TAGS | CONTENT_TAGS | SVG_TAGS
CALL_RE = re.compile(r"MFAT\.(addPart|addSteps|addRef|addPage)\s*\(\s*(?:\"[^\"]*\"\s*,\s*)?String\.raw`")


def line_of(text, pos):
    return text.count("\n", 0, pos) + 1


def static_check(path):
    errors, warnings = [], []
    text = path.read_text(encoding="utf-8")
    rel = path.relative_to(ROOT).as_posix()
    if rel.startswith("js/"):
        if rel.startswith("js/demo_") and "MFAT.demo(" not in text:
            errors.append(f"{rel}: demo file does not call MFAT.demo(name, mount)")
        return errors, warnings
    calls = list(CALL_RE.finditer(text))
    if not calls:
        errors.append(f"{rel}: no MFAT.addPart / addSteps / addRef call with String.raw` found")
        return errors, warnings
    for m in calls:
        start = m.end()
        end = text.find("`", start)
        if end < 0:
            errors.append(f"{rel}:{line_of(text, start)}: String.raw template is never closed")
            continue
        after = text[end + 1:end + 40].lstrip()
        if not after.startswith(")"):
            errors.append(f"{rel}:{line_of(text, end)}: a backtick inside the content ends the template early "
                          f"(content must not contain ` characters) -- near: {text[max(0, end - 60):end + 1]!r}")
        body = text[start:end]
        base = start

        for mm in re.finditer(r"\$\{", body):
            errors.append(f"{rel}:{line_of(text, base + mm.start())}: '${{' inside content (template substitution)")

        # math delimiters: \\ is one token (line break), so \\[4pt] is not a display opener
        i, mode, opened = 0, None, 0
        while i < len(body) - 1:
            if body[i] == "\\":
                nxt = body[i + 1]
                if nxt == "\\":
                    i += 2
                    continue
                tok = "\\" + nxt
                if tok in ("\\(", "\\["):
                    if mode:
                        errors.append(f"{rel}:{line_of(text, base + i)}: '{tok}' opened inside an unclosed "
                                      f"'{mode}' (opened line {line_of(text, base + opened)})")
                    mode, opened = tok, i
                elif tok in ("\\)", "\\]"):
                    want = "\\(" if tok == "\\)" else "\\["
                    if mode != want:
                        errors.append(f"{rel}:{line_of(text, base + i)}: '{tok}' without matching '{want}'")
                    mode = None
                i += 2
                continue
            i += 1
        if mode:
            errors.append(f"{rel}:{line_of(text, base + opened)}: '{mode}' is never closed")

        for mm in re.finditer(r"</?([A-Za-z][A-Za-z0-9-]*)(.?)", body):
            name, nxt = mm.group(1).lower(), mm.group(2)
            if name not in KNOWN or nxt not in (" ", "\n", "\t", "\r", ">", "/"):
                ctx = body[max(0, mm.start() - 40):mm.end() + 30].replace("\n", " ")
                errors.append(f"{rel}:{line_of(text, base + mm.start())}: '{mm.group(0)}' is not a proper tag -- "
                              f"in math write \\lt (or '< ' with a space). Context: {ctx!r}")
        for mm in re.finditer(r"=\s*[\u201c\u201d\u201e\u2018\u2019]", body):
            errors.append(f"{rel}:{line_of(text, base + mm.start())}: curly quote used as attribute delimiter")
        for mm in re.finditer(r"(?<![\\$])\$[^$\s][^$\n]{0,80}\$", body):
            warnings.append(f"{rel}:{line_of(text, base + mm.start())}: looks like $...$ math -- use \\( ... \\)")
        for mm in re.finditer(r"<h[12][\s>]", body):
            warnings.append(f"{rel}:{line_of(text, base + mm.start())}: use <h3>/<h4> inside content, not <h1>/<h2>")
        tags = re.findall(r"\\tag\{([^}]*)\}", body)
        for t in sorted({t for t in tags if tags.count(t) > 1}):
            warnings.append(f"{rel}: \\tag{{{t}}} appears {tags.count(t)} times (fine in derivations, "
                            f"but the key block should hold the canonical one)")
    return errors, warnings


def find_browser():
    for b in BROWSERS:
        if Path(b).exists():
            return b
    return None


def render_check(files, all_mode, demos):
    exe = find_browser()
    if not exe:
        return None, "no Edge/Chrome found for the render check"
    url = (ROOT / "tools" / "check.html").as_uri() + "?" + urllib.parse.urlencode(
        {"files": ",".join(files), "all": "1" if all_mode else "0", "demos": "1" if demos else "0"})
    with tempfile.TemporaryDirectory(prefix="mfat-check-", ignore_cleanup_errors=True) as prof:
        cmd = [exe, "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
               "--disable-extensions", "--allow-file-access-from-files", f"--user-data-dir={prof}",
               "--virtual-time-budget=8000", "--dump-dom", url]
        try:
            res = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=180)
        except subprocess.TimeoutExpired:
            return None, "headless browser timed out"
    found = re.findall(r'<pre id="report">(.*?)</pre>', res.stdout, re.S)
    if not found or not found[-1].strip():
        return None, "no report from the headless browser (a script probably crashed before the check ran)"
    try:
        return json.loads(html.unescape(found[-1])), None
    except json.JSONDecodeError as e:
        return None, f"could not parse the report: {e}"


def files_from_index():
    idx = (ROOT / "index.html").read_text(encoding="utf-8")
    out, missing = [], []
    for src in re.findall(r'<script src="((?:content|js)/[^"]+)"', idx):
        if src in ("content/manifest.js", "content/home.js") or not (src.startswith("content/") or src.startswith("js/demo_")
                                                                     or src.startswith("js/play_")):
            continue
        (out if (ROOT / src).exists() else missing).append(src)
    return out, missing


def main(argv):
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except AttributeError:
        pass
    args = [a for a in argv if not a.startswith("--")]
    flags = {a for a in argv if a.startswith("--")}
    all_mode = "--all" in flags
    if all_mode:
        files, missing_files = files_from_index()
    else:
        files, missing_files = [], []
        for a in args:
            p = (Path.cwd() / a).resolve() if not Path(a).is_absolute() else Path(a)
            if not p.exists():
                p = (ROOT / a).resolve()
            if not p.exists():
                print(f"ERROR: file not found: {a}")
                return 1
            files.append(p.relative_to(ROOT).as_posix())
    if not files:
        print(__doc__)
        return 1

    errors, warnings = [], []
    for f in missing_files:
        errors.append(f"missing file listed in index.html: {f}")
    for f in files:
        e, w = static_check(ROOT / f)
        errors += e
        warnings += w

    demos = all_mode or any(f.startswith("js/demo_") or f.startswith("js/play_") for f in files)
    report, err = render_check(files, all_mode, demos)
    if err:
        errors.append("render check: " + err)
    else:
        if "--json" in flags:
            print(json.dumps(report, indent=1, ensure_ascii=False))
        if report.get("fatal"):
            errors.append("render check crashed: " + report["fatal"])
        for e in report.get("jsErrors", []):
            errors.append("JavaScript error: " + e)
        for p in report.get("problems", []):
            errors.append(f"{p.get('src')}: {p.get('msg')}")
        for k in report.get("katex", []):
            errors.append(f"KaTeX error in {k['where']}: {k['msg']}  ←  {k['src']!r}")
        for u in report.get("unknown", []):
            errors.append(f"stray element <{u['tag']}> in {u['where']} (often 'a<b' in math) near: {u['context']!r}")
        for l in report.get("leftovers", []):
            errors.append(f"unrendered math delimiter in {l['where']}: {l['text']!r}")
        for l in report.get("links", []):
            errors.append(f"broken link {l['href']} ({l['text']!r}) in {l['where']}")
        for d in report.get("demos", []):
            if not d.get("ok"):
                errors.append(f"demo '{d['demo']}' failed to mount: {d['msg']}")
        for m in report.get("missing", []):
            errors.append("missing: " + m)
        warnings += report.get("warnings", [])

    st = (report or {}).get("stats", {})
    print(f"Checked {len(files)} file(s): {', '.join(files)}")
    if st:
        print(f"Rendered: {st.get('parts', 0)} part(s), {st.get('steps', 0)} step(s), {st.get('refs', 0)} reference page(s), "
              f"{st.get('entries', 0)} entries, {st.get('formulas', 0)} formulas")
    for w in warnings:
        print("  warning:", w)
    for e in errors:
        print("  ERROR:  ", e)
    print("OK — no errors." if not errors else f"{len(errors)} error(s), {len(warnings)} warning(s).")
    return 0 if not errors else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
