from pathlib import Path
import unittest
import xml.etree.ElementTree as ET

SITE = Path(__file__).resolve().parents[1] / '_site'


class Analytics(unittest.TestCase):
    def test_sitemap_and_membership_have_one_tag_each(self):
        paths = {(n.text or '').removeprefix('https://freedomlab.nyc') for n in ET.parse(SITE / 'sitemap.xml').findall('.//{*}loc')}
        self.assertIn('/apply/', paths)
        self.assertNotIn('/apply/form/', paths)
        self.assertFalse(any(p.startswith('/join/') for p in paths))
        for path in sorted(paths | {'/join/', '/apply/form/'}):
            with self.subTest(path=path):
                page = SITE / path.lstrip('/')
                html = (page / 'index.html' if page.is_dir() else page).read_text()
                self.assertEqual(html.count('gtag/js?id=G-5L8YH7QGBD'), 1)
                if path in ('/join/', '/apply/form/'):
                    self.assertIn('noindex', html)
                    self.assertIn('page_location', html)

    def test_private_and_confirmation_pages_excluded(self):
        for path in ('links', 'internal/event-metrics', 'join/confirmation', 'join2'):
            self.assertNotIn('G-5L8YH7QGBD', (SITE / path / 'index.html').read_text())


if __name__ == '__main__':
    unittest.main()
