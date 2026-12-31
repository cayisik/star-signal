"""Check catalog membership and localized links. Editors assess direct competition."""
import json
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://star-signal.winternai.workers.dev"


class CatalogAlternativesTest(unittest.TestCase):
    def targets(self, path, heading, prefix):
        text = path.read_text(encoding="utf-8")
        sections = re.findall(
            rf"^## {heading}[ \t]*\n(.*?)(?=^## |\Z)", text, re.M | re.S
        )
        if not sections:
            return set()
        self.assertEqual(len(sections), 1, path)
        targets = set()
        for line in sections[0].strip().splitlines():
            if not line.strip():
                continue
            match = re.fullmatch(
                r"- \*\*\[([^\]]+)\]\(([^)]+)\)\*\* — \S.*", line
            )
            self.assertIsNotNone(match, f"{path}: {line}")
            slug, url = match.groups()
            self.assertIn(slug, self.slugs)
            self.assertNotEqual(slug, path.stem)
            self.assertNotIn(slug, targets)
            self.assertEqual(url, f"{SITE}{prefix}/repos/{slug}/")
            targets.add(slug)
        self.assertTrue(targets, path)
        return targets

    def test_catalog_competitors_match_across_languages(self):
        catalog = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))
        self.slugs = {entry["slug"] for entry in catalog["repos"]}
        for slug in sorted(self.slugs):
            with self.subTest(slug=slug):
                tr = ROOT / "repos" / f"{slug}.md"
                en = ROOT / "repos_en" / tr.name
                self.assertEqual(
                    self.targets(tr, "Alternatifler", ""),
                    self.targets(en, "Alternatives", "/en"),
                )
