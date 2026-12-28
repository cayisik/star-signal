from pathlib import Path
import re
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch
from tools import repo_sync as sync
from tools.review_diff import compare


class SnapshotTests(unittest.TestCase):
    def test_archive_has_paired_absolute_dates(self):
        for tr in (sync.ROOT / 'repos').glob('*.md'):
            en = sync.ROOT / 'repos_en' / tr.name
            dates = []
            for path in (tr, en):
                body = '\n'.join(sync.section(path.read_text()))
                self.assertNotRegex(body, r'(?i)\b(today|yesterday|ago|bugün|dün|\d+ gün önce)\b')
                dates.append(re.findall(r'(?:Veri tarihi|Data as of) (\d{4}-\d\d-\d\d)', body))
            self.assertTrue(dates[0], tr)
            self.assertEqual(*dates, tr)

    def test_diff_includes_same_slug_edits(self):
        self.assertEqual(compare({'a':'1'}, {'a':'1'}), {'publish':[], 'only_live':[]})
        self.assertEqual(compare({'a':'2','b':'1'}, {'a':'1','c':'1'}),
                         {'publish':['a','b'], 'only_live':['c']})

    def test_daily_skips_dated_and_full_keeps_failed_date(self):
        with TemporaryDirectory() as tmp, patch.object(sync, 'ROOT', Path(tmp)):
            for folder, heading, label in [('repos','Repo sağlığı','Veri tarihi'),
                                           ('repos_en','Repo health','Data as of')]:
                root = Path(tmp, folder)
                root.mkdir()
                for slug in ['hyperframes','motionmaxxing',sync.COMPARISON]:
                    (root / (slug+'.md')).write_text(
                        f'https://github.com/demo/{slug}\n## {heading}\n- **{label} 2026-01-01:** old\n- note\n\n## End\n')
            with patch.object(sync, 'fetch', return_value={}) as fetch:
                self.assertFalse(sync.sync())
                fetch.assert_called_once_with([])
            item = dict(stargazerCount=1234, forkCount=5, isArchived=False,
                        issues={'totalCount':3}, pullRequests={'totalCount':1},
                        publishedAt=None, latestRelease=None, pushedAt=None, defaultBranchRef=None)
            with patch.object(sync,'fetch', return_value={'demo/hyperframes':(item,'2026-01-08')}) as fetch:
                self.assertTrue(sync.sync(full=True))
                fetch.assert_called_once_with(['demo/hyperframes','demo/motionmaxxing'])
            for folder, count in [('repos','1.234'),('repos_en','1,234')]:
                root = Path(tmp, folder)
                data = (root/'hyperframes.md').read_text()
                self.assertIn(count,data)
                self.assertIn('2026-01-08',data)
                self.assertIn('- note\n\n## End', data)
                self.assertIn('2026-01-01', (root/'motionmaxxing.md').read_text())
                comparison = (root/(sync.COMPARISON+'.md')).read_text()
                self.assertIn('2026-01-01',comparison)
                self.assertIn('2026-01-08',comparison)
