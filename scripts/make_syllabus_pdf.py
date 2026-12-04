#!/usr/bin/env python3
"""Regenerate the downloadable syllabus PDF from the print page.

    npm run build && python3 scripts/make_syllabus_pdf.py
    python3 scripts/make_syllabus_pdf.py --phone "617-000-0000" --out ~/Desktop/ISOM835_Syllabus_Fall2026.pdf

Without --phone it writes the public copy (public/, then dist/). With --phone it writes ONLY to --out: a copy for
email or Canvas with the instructor's cell number added. The number never goes into this repository or onto the site.

Renders dist/syllabus/print/index.html (self-contained, inline styles) with headless Chromium and writes
public/ISOM835_Syllabus_Fall2026.pdf, then copies it into dist/ so a deploy right after picks it up.
Needs Playwright once:  pip install playwright && python3 -m playwright install chromium
Commit the PDF: Vercel builds without a browser, so the file in public/ is what students download.
"""
import argparse, json, pathlib, shutil, sys
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser()
ap.add_argument('--phone', help='cell number to add (shared copy only)')
ap.add_argument('--out', help='output path for the shared copy (required with --phone)')
args = ap.parse_args()
if args.phone and not args.out:
    sys.exit('--phone needs --out (the shared copy must not overwrite the public PDF)')

root = pathlib.Path(__file__).resolve().parents[1]
src = root / 'dist' / 'syllabus' / 'print' / 'index.html'
out = pathlib.Path(args.out).expanduser().resolve() if args.out else root / 'public' / 'ISOM835_Syllabus_Fall2026.pdf'
if args.phone and root in out.parents:
    sys.exit('the shared copy with a phone number must be written outside the repository')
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
    if args.phone:
        page.evaluate("""(phone) => {
          const row = document.createElement('div');
          row.style.gridColumn = '1 / -1';
          row.innerHTML = '<b>Cell</b> ' + phone + ' (text, WhatsApp, or call)';
          document.getElementById('office-row').before(row);
          const p = document.querySelector('[data-policy="Communication & Office Hours"]');
          p.textContent = p.textContent.replace('expect a reply within one business day.',
            'expect a reply within one business day. For anything quick or urgent, text, WhatsApp, or call ' + phone + '.');
        }""", args.phone)
    page.emulate_media(media='print')
    page.pdf(path=str(out), format='Letter', print_background=True, prefer_css_page_size=True,
             display_header_footer=True, header_template='<span></span>', footer_template=footer,
             margin={'top': '0.7in', 'bottom': '0.75in', 'left': '0.75in', 'right': '0.75in'})
    browser.close()

if not args.phone:
    shutil.copy(out, root / 'dist' / out.name)
print(f'wrote {out} ({out.stat().st_size // 1024} KB)')
