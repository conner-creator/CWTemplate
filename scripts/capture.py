"""Screenshot every prototype route (or the ones you pass) with Playwright.

    pip install playwright && playwright install chromium
    python scripts/capture.py                      # all routes -> docs/screenshots/
    python scripts/capture.py dashboard max --width 1920 --height 1080 --out out/
"""
import argparse, asyncio, pathlib
from playwright.async_api import async_playwright

ROUTES = ['dashboard', 'websites', 'blog-posts', 'max', 'max-agents', 'playbooks',
          'clienthub/activity', 'clienthub/prospects', 'clienthub/clients', 'clienthub/files',
          'clienthub/tasks', 'clienthub/inbox', 'workflow', 'payments', 'forms', 'calendar',
          'subscriber-lists', 'newsletters', 'smart-bot', 'social-media', 'leads', 'campaigns',
          'reviews', 'profile']

async def main(a):
    root = pathlib.Path(__file__).resolve().parent.parent
    out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={'width': a.width, 'height': a.height}, device_scale_factor=a.scale)
        for r in a.routes or ROUTES:
            await page.goto(f'{(root / "index.html").as_uri()}#/{r}')
            await page.wait_for_timeout(600)
            await page.screenshot(path=str(out / f'{r.replace("/", "_")}.png'), full_page=a.full)
            print('captured', r)
        await browser.close()

if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('routes', nargs='*')
    ap.add_argument('--width', type=int, default=1456)
    ap.add_argument('--height', type=int, default=836)
    ap.add_argument('--scale', type=float, default=1)
    ap.add_argument('--full', action='store_true', help='full-page capture')
    ap.add_argument('--out', default='docs/screenshots')
    asyncio.run(main(ap.parse_args()))
