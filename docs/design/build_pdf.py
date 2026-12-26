"""Builds a design document PDF from docs/design/<name>/design.md.

Usage: python3 docs/design/build_pdf.py <name> "<cover title>" "<cover subtitle>" "<cover details>"
Needs the Python package markdown, Node and Playwright (Chromium) with a Japanese font.
The PDF is written next to design.md as design.pdf.
"""
import pathlib, subprocess, sys
import markdown

folder = pathlib.Path(__file__).parent / sys.argv[1]
title, subtitle, details = sys.argv[2:5]
body = markdown.markdown((folder / "design.md").read_text(encoding="utf-8"), extensions=["tables", "sane_lists", "fenced_code"])
body = body.replace("<h1>", '<h1 class="first">', 1).replace("<p><img", '<p class="fig"><img class="shot"')
html = f"""<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><style>
body {{ font-family: 'Noto Sans CJK JP', sans-serif; font-size: 10pt; line-height: 1.6; color: #222; }}
h1 {{ font-size: 16pt; border-bottom: 2px solid #ff7043; padding-bottom: 4px; margin-top: 26px; page-break-after: avoid; }}
h1.first {{ page-break-before: always; margin-top: 0; }}
h2 {{ font-size: 12pt; border-left: 5px solid #ff7043; padding-left: 8px; margin-top: 16px; page-break-after: avoid; }}
table {{ border-collapse: collapse; width: 100%; margin: 6px 0 10px; font-size: 9pt; }}
tr {{ page-break-inside: avoid; }}
th, td {{ border: 1px solid #bbb; padding: 3px 6px; vertical-align: top; }}
th {{ background: #fbe9e7; }}
code {{ font-family: 'Noto Sans Mono CJK JP', monospace; background: #f3f3f3; padding: 0 3px; font-size: 9pt; }}
pre {{ background: #f6f6f6; padding: 8px; white-space: pre; page-break-inside: avoid; }}
pre code {{ background: none; padding: 0; }}
.fig {{ text-align: center; page-break-inside: avoid; }}
img.shot {{ border: 1px solid #999; max-width: 80%; max-height: 220mm; }}
.cover {{ text-align: center; padding-top: 70mm; }}
.cover .t {{ font-size: 26pt; font-weight: bold; color: #ff7043; }}
.cover .s {{ font-size: 13pt; margin-top: 8mm; }}
.cover .d {{ font-size: 10pt; margin-top: 30mm; color: #555; line-height: 1.9; }}
</style></head><body>
<div class="cover"><div class="t">{title}</div><div class="s">{subtitle}</div><div class="d">{details}</div></div>
{body}
</body></html>"""
html_path = folder / "design.html"
html_path.write_text(html, encoding="utf-8")
js = f"""const {{ chromium }} = require('playwright');
(async () => {{
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://{html_path.resolve()}'); await p.waitForTimeout(800);
  await p.pdf({{ path: '{(folder / "design.pdf").resolve()}', format: 'A4', printBackground: true,
    displayHeaderFooter: true, headerTemplate: '<div></div>',
    footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#888"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
    margin: {{ top: '16mm', bottom: '18mm', left: '14mm', right: '14mm' }} }});
  await b.close();
}})();"""
subprocess.run(["node", "-e", js], check=True)
html_path.unlink()
