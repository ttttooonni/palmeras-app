from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}'
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox'])
 c=b.new_context(viewport={'width':390,'height':844})
 page=c.new_page(); errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
 page.goto(url);page.locator('.cards .card').first.wait_for()
 assert page.locator('#modules .card').count()==5
 page.locator('.hero').click();page.locator('#history article').first.wait_for()
 assert page.locator('#history article').count()==3
 assert page.locator('#faq details').count()==3
 page.locator('#faq summary').first.click();assert page.locator('#faq details').first.get_attribute('open') is not None
 assert 'pendientes' in page.locator('#date').inner_text()
 for w in [390,320,1024]:
  page.set_viewport_size({'width':w,'height':844})
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),w
 page.evaluate('navigator.serviceWorker.ready')
 page.reload();page.locator('#history article').first.wait_for()
 c.set_offline(True);page.reload();page.locator('#history article').first.wait_for()
 assert not errors,errors
 print('PASS: navegación portal, 5 módulos, historia, FAQ, diseño responsive y elecciones offline')
 b.close()
server.shutdown()
