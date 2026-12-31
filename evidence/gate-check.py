#!/usr/bin/env python3
"""Equivalent mechanical gate for TEN TIDES R8 (owner-approved local run 2026-12-31).
Checks bound hashes, clean unzip, no external refs, JS syntax, headless sim.
Exit 0 only if every check passes. Does not modify game files."""
import hashlib, json, re, subprocess, sys, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "evidence" / "gate-run-20261231"
OUT.mkdir(parents=True, exist_ok=True)
ZIP_SHA = "ee5fb74e7460bd002e94edaccf8fc3d33c3901966959734c5761b296681c55e1"
IDX_SHA = "0316d3829844c18b2b84b64cb2aa5c01bc55885943c9addea85434f0ff44fb5f"
results = []
def check(name, ok, detail=""):
    results.append({"check": name, "pass": bool(ok), "detail": str(detail)})
    print(("PASS " if ok else "FAIL ") + name + (" | " + str(detail) if detail else ""))
    return ok

def sha(p): return hashlib.sha256(Path(p).read_bytes()).hexdigest()

zp, ip = ROOT / "ten-tides.zip", ROOT / "index.html"
check("zip_hash_bound", sha(zp) == ZIP_SHA, sha(zp))
check("index_hash_bound", sha(ip) == IDX_SHA, sha(ip))
check("zip_bytes", zp.stat().st_size == 5138, zp.stat().st_size)
check("index_bytes", ip.stat().st_size == 11873, ip.stat().st_size)

fresh = OUT / "fresh"
fresh.mkdir(exist_ok=True)
with zipfile.ZipFile(zp) as z:
    names = z.namelist()
    check("zip_single_root_index", names == ["index.html"], names)
    z.extractall(fresh)
inner = fresh / "index.html"
check("fresh_unzip_inner_hash", inner.exists() and sha(inner) == IDX_SHA, sha(inner) if inner.exists() else "missing")

html = inner.read_text(encoding="utf-8")
ext = re.findall(r"https?://|src\s*=|url\(|@import|fetch\(|XMLHttpRequest|<link|<img", html)
check("no_external_refs", not ext, ext)
check("canvas_720x1280", "720" in html and "1280" in html)
check("title_present", "TEN TIDES" in html.upper() or "Ten Tides" in html)

m = re.search(r"<script>([\s\S]*)</script>", html)
check("script_block_found", bool(m))
if m:
    jsf = OUT / "extracted.js"; jsf.write_text(m.group(1), encoding="utf-8")
    r = subprocess.run(["node", "--check", str(jsf)], capture_output=True, text=True)
    check("node_check_exit0", r.returncode == 0, (r.stderr or r.stdout).strip()[:300])

r = subprocess.run(["node", str(ROOT / "evidence" / "sim-20261231.js")],
                   capture_output=True, text=True, cwd=str(ROOT))
(OUT / "sim-output.txt").write_text(r.stdout + r.stderr, encoding="utf-8")
check("headless_sim_exit0", r.returncode == 0, r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr[:300])
check("sim_all_pass", "ALL SIM PASS" in r.stdout)

cover = ROOT / "cover-630x500.png"
check("cover_present", cover.exists() and cover.stat().st_size == 20932,
      sha(cover) if cover.exists() else "missing")
for f in ["evidence/anti-collision-20261231.md", "evidence/itch-prefill-20261231.md",
          "evidence/manifest-frozen-20261231.json", "RECHECK.md", "GATE-MATRIX.md", "ISSUES.md"]:
    check("file_present:" + f, (ROOT / f).exists())

ok = all(x["pass"] for x in results)
(OUT / "gate-result.json").write_text(json.dumps(
    {"gate": "equivalent-mechanical", "exit": 0 if ok else 1, "checks": results,
     "zip_sha256": ZIP_SHA, "index_sha256": IDX_SHA}, indent=1), encoding="utf-8")
print("GATE", "PASS exit0" if ok else "FAIL exit1", f"{sum(x['pass'] for x in results)}/{len(results)}")
sys.exit(0 if ok else 1)
