#!/usr/bin/env python3
"""Regenerate the downloadable syllabus PDF from the print page.

    npm run build && python3 scripts/make_syllabus_pdf.py

Renders dist/syllabus/print/index.html (self-contained, inline styles) with headless Chromium and writes
public/ISOM835_Syllabus_Fall2026.pdf, then copies it into dist/ so a deploy right after picks it up.
Needs Playwright once:  pip install playwright && python3 -m playwright install chromium
Commit the PDF: Vercel builds without a browser, so the file in public/ is what students download.
"""
import pathlib, shutil, sys
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parents[1]
src = root / 'dist' / 'syllabus' / 'print' / 'index.html'
out = root / 'public' / 'ISOM835_Syllabus_Fall2026.pdf'
if not src.exists():
    sys.exit('dist/syllabus/print/index.html not found; run `npm run build` first')

footer = ('<div style="width:100%;font:8px Arial,sans-serif;color:#777;padding:0 0.75in;display:flex;justify-content:space-between">'
          '<span>ISOM 835 · Predictive Analytics &amp; Machine Learning · Fall 2026</span>'
          '<span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>')

with sync_playwright() as p:
    launch = {}
    for exe in ('/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'):
        if pathlib.Path(exe).exists(): launch['executable_path'] = exe; break
    browser = p.chromium.launch(**launch)
    page = browser.new_page()
    page.goto(src.as_uri(), wait_until='networkidle')
    page.emulate_media(media='print')
    page.pdf(path=str(out), format='Letter', print_background=True, prefer_css_page_size=True,
             display_header_footer=True, header_template='<span></span>', footer_template=footer,
             margin={'top': '0.7in', 'bottom': '0.75in', 'left': '0.75in', 'right': '0.75in'})
    browser.close()

shutil.copy(out, root / 'dist' / out.name)
print(f'wrote {out.relative_to(root)} ({out.stat().st_size // 1024} KB)')
