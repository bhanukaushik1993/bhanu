"""Turns a STATIC_PREVIEW=1 build (out/) into a folder that works as a claude.ai
artifact: relative asset paths, page links mapped to .html files, and _next renamed
to nx (artifact paths may not start with an underscore).
Usage: python3 scripts/2026-12-19-make-preview.py out /path/to/preview
"""
import os, re, sys, shutil
src, dst = sys.argv[1], sys.argv[2]
shutil.rmtree(dst, ignore_errors=True)
shutil.copytree(src, dst)
pages = {"/": "index.html", "/about": "about.html", "/contact": "contact.html", "/insights": "insights.html", "/site-map": "site-map.html", "/tools": "tools.html"}
roots = ["_next", "media", "brand-logos", "testimonials", "brand", "fonts", "insights"]
nav = """<script>document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');if(!h||!h.startsWith('/'))return;const [p,hash]=h.split('#');const map=%s;const k=p.replace(/\\/$/,'')||'/';if(map[k]){e.preventDefault();e.stopImmediatePropagation();location.href=map[k]+(hash?'#'+hash:'');}},true);</script>""" % (str(pages).replace("'", '"'))
for dp, _, fs in os.walk(dst):
    for f in fs:
        p = os.path.join(dp, f)
        if not f.endswith((".html", ".js", ".css", ".txt")):
            continue
        s = open(p, encoding="utf-8", errors="ignore").read()
        o = s
        for r in roots:
            if f.endswith(".css"):
                s = s.replace(f"url(/{r}/", f"url(../../../{r}/")
            else:
                s = re.sub(rf'(["\'(`])/{r}/', rf'\g<1>./{r}/', s)
                s = s.replace(f'\\"/{r}/', f'\\"./{r}/')
        if f.endswith(".html"):
            s = s.replace("<head>", "<head>" + nav, 1)
        if s != o:
            open(p, "w", encoding="utf-8").write(s)
# drop route payload files the preview does not need
for dp, _, fs in os.walk(dst):
    for f in fs:
        if f.endswith(".txt") and f not in ("robots.txt",):
            os.remove(os.path.join(dp, f))
for dp, _, fs in os.walk(dst):
    for f in fs:
        p = os.path.join(dp, f)
        if f.endswith((".html", ".js", ".css")):
            t = open(p, encoding="utf-8", errors="ignore").read()
            if "_next/" in t:
                open(p, "w", encoding="utf-8").write(t.replace("_next/", "nx/"))
if os.path.isdir(os.path.join(dst, "_next")):
    os.rename(os.path.join(dst, "_next"), os.path.join(dst, "nx"))
for dp, ds, fs in os.walk(dst, topdown=False):
    for f in fs:
        if f.startswith("_"):
            os.remove(os.path.join(dp, f))
    for d in ds:
        if d.startswith("_"):
            shutil.rmtree(os.path.join(dp, d), ignore_errors=True)
for f in ["404.html", ".htaccess"]:
    if os.path.exists(os.path.join(dst, f)):
        os.remove(os.path.join(dst, f))
print(sum(len(fs) for _, _, fs in os.walk(dst)))
