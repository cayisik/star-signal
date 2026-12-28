"""Run after tools/site-uret.py with Python Playwright and its Chromium installed."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

DIST = Path(__file__).resolve().parents[1] / 'dist'
HOST = 'https://star.test'


def serve(route):
    url = urlsplit(route.request.url)
    path = DIST / url.path.lstrip('/')
    if path.is_dir():
        path /= 'index.html'
    if url.hostname == 'star.test' and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()


def check(page, prefix):
    page.goto(HOST + prefix + '/#katalog')
    assert page.locator('.hero-title').count() and page.locator('#themeChips').count()
    assert not page.locator('.atlas, .horizon').count()
    for value in ['skills', 'github', 'typescript', 'rea typescript', 'morluto', 'güvenlik']:
        page.fill('#catalogSearch', value)
        count = page.locator('#repoGrid .repo-card').count()
        assert count > 0, value
        page.fill('#catalogSearch', value.upper())
        assert count == page.locator('#repoGrid .repo-card').count()
        page.click('.search-trigger')
        page.fill('#paletteInput', value)
        assert page.locator('.pal-item').count() == count
        if value in ('skills', 'rea typescript', 'morluto'):
            assert page.locator('.pal-title').first.inner_text().lower() == ('skills' if value == 'skills' else 'rea')
        page.keyboard.press('Shift+Tab')
        assert page.locator('.pal-item').last.evaluate('a => a === document.activeElement')
        page.keyboard.press('Tab')
        assert page.locator('#paletteInput:focus').count()
        page.fill('#paletteInput', 'never-a-match-987654')
        page.keyboard.press('Shift+Tab')
        assert page.locator('#paletteInput:focus').count()
        page.keyboard.press('Escape')
        assert page.locator('.search-trigger:focus').count()
    page.fill('#catalogSearch', 'rea typescript')
    page.click('.theme-chip[data-theme=guvenlik]')
    page.select_option('#sortSelect', 'name')
    page.click('[data-view="list"]')
    url = page.url
    assert 'q=rea+typescript' in url
    page.reload()
    assert page.input_value('#catalogSearch') == 'rea typescript'
    for selector in ['.crumbs a','a[data-i18n=nav_katalog]', '.btn-outline[href*="#katalog"]', 'footer a[href*="#katalog"]']:
        page.click('#repoGrid a[href*="/repos/rea/"]')
        page.locator(selector).first.click()
        page.wait_for_selector("#repoGrid.is-list .repo-card")
        assert page.url == url, page.url
        assert page.locator('.theme-chip.is-active').get_attribute('data-theme') == 'guvenlik'
        assert page.input_value('#sortSelect') == 'name'
        assert page.locator('#repoGrid.is-list').count()
    page.click('[data-set-lang=' + ('tr' if prefix else 'en') + ']')
    assert urlsplit(page.url).query == urlsplit(url).query
    page.click('.search-trigger')
    page.fill('#paletteInput','skills')
    page.keyboard.press('Tab')
    page.keyboard.press('Tab')
    target = page.locator('.pal-item:focus').evaluate('a => a.href')
    page.keyboard.press('Enter')
    page.wait_for_url(target)
    page.go_back()
    assert page.input_value('#catalogSearch') == 'rea typescript'
    page.fill('#catalogSearch', 'no-matches-for-this-string-123456')
    page.click('#clearFilters')
    assert 'q=' not in page.url and 'theme=' not in page.url
    page.goto(HOST + prefix + '/?theme=bad&view=invalid&sort=invalid#katalog')
    assert page.locator('.theme-chip.is-active').get_attribute('data-theme') == 'all'
    assert not urlsplit(page.url).query
    page.click('.search-trigger')
    missed = page.evaluate('''() => {
        const input = document.querySelector('#paletteInput');
        return window.__ARCHIVE__.repos.filter(r => {
            input.value = r.name;
            input.dispatchEvent(new Event('input'));
            return !Array.from(document.querySelectorAll('.pal-title')).slice(0, 14)
                .some(item => item.textContent === r.name);
        }).map(r => r.slug);
    }''')
    assert not missed, missed
    page.keyboard.press('Escape')


if __name__ == '__main__':
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page(reduced_motion='reduce')
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.route('**/*', serve)
        page.set_default_timeout(4000)
        for prefix in ['/en','']:
            check(page, prefix)
        page.set_viewport_size({'width':375,'height':812})
        for path in ['/','/en/','/repos/rea/','/en/repos/rea/']:
            page.goto(HOST + path)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert not errors, errors
        print('Catalog, palette, navigation and mobile checks passed.')
