import pathlib, sys
from playwright.sync_api import sync_playwright
root = pathlib.Path(sys.argv[1])
BUB='M25 30 H75 a9 9 0 0 1 9 9 V60 a9 9 0 0 1 -9 9 H47 L33 80 V69 H25 a9 9 0 0 1 -9 -9 V39 a9 9 0 0 1 9 -9 Z'
HEART='M50 60 s-12 -7 -12 -14.5 a6.5 6.5 0 0 1 12 -3.4 a6.5 6.5 0 0 1 12 3.4 c0 7.5 -12 14.5 -12 14.5z'
G=f'<path d="{BUB}" fill="none" stroke="#1f2a28" stroke-width="3.4" stroke-linejoin="round"/><path d="{HEART}" fill="#c8102e"/>'
def svg(rx=22, scale=1.0):
    t = f'translate({50-50*scale} {50-50*scale}) scale({scale})'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="{rx}" fill="#EFE9DF"/><g transform="{t}">{G}</g></svg>'
(root/'public/icons/icon.svg').write_text(svg(), encoding='utf8')
jobs=[('icon-192.png',192,svg(),True),('icon-512.png',512,svg(),True),('maskable-512.png',512,svg(0,.8),False),('apple-touch-icon.png',180,svg(0),False)]
with sync_playwright() as pw:
    b=pw.chromium.launch()
    for name,s,sv,transp in jobs:
        pg=b.new_page(viewport={'width':s,'height':s})
        sized = sv.replace('<svg ', '<svg width="%d" height="%d" ' % (s, s), 1)
        pg.set_content('<html><body style="margin:0;background:transparent">' + sized + '</body></html>')
        pg.screenshot(path=str(root/'public/icons'/name),omit_background=transp); pg.close()
    b.close()
print(svg().replace('"',"'"))
