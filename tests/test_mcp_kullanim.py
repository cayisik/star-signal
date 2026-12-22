import importlib.util
import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
_spec = importlib.util.spec_from_file_location("mcp_kullanim", ROOT / "tools" / "mcp-kullanim.py")
mcp_kullanim = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(mcp_kullanim)


class ExtractRowsTest(unittest.TestCase):
    def test_reads_wrangler_json_list_and_merges_results(self):
        payload = [
            {"results": [{"day": "2026-12-22"}], "success": True},
            {"results": [{"day": "2026-12-23"}], "success": True},
        ]
        self.assertEqual(
            mcp_kullanim.extract_rows(payload),
            [{"day": "2026-12-22"}, {"day": "2026-12-23"}],
        )

    def test_reads_single_result_object(self):
        self.assertEqual(
            mcp_kullanim.extract_rows({"results": [{"n": 1}], "success": True}),
            [{"n": 1}],
        )

    def test_unexpected_shape_raises(self):
        with self.assertRaises(ValueError):
            mcp_kullanim.extract_rows("not json")


class BuildReportTest(unittest.TestCase):
    def test_empty_report_says_no_records(self):
        report = mcp_kullanim.build_report(
            days=[],
            clients=[],
            tools=[],
            since="2026-12-16",
            today="2026-12-22",
            days_count=7,
        )
        self.assertIn("son 7 gün (2026-12-16 – 2026-12-22, UTC)", report)
        self.assertIn("Henüz MCP kullanım kaydı yok.", report)

    def test_report_shows_daily_totals_clients_and_tools(self):
        report = mcp_kullanim.build_report(
            days=[
                {"day": "2026-12-21", "visitors": 2, "initializes": 3, "tool_calls": 5},
                {"day": "2026-12-22", "visitors": 1, "initializes": 1, "tool_calls": 2},
            ],
            clients=[
                {"client": "claude-code", "version": "2.1.0", "sessions": 3, "visitor_days": 2},
                {"client": None, "version": None, "sessions": 1, "visitor_days": 1},
            ],
            tools=[
                {"tool": "search_repos", "calls": 4, "visitor_days": 2},
                {"tool": "get_repo_review", "calls": 3, "visitor_days": 1},
            ],
            since="2026-12-16",
            today="2026-12-22",
            days_count=7,
        )
        self.assertIn("2026-12-21", report)
        self.assertIn("2026-12-22", report)
        self.assertIn("Toplam               3           4             7", report)
        self.assertIn("claude-code 2.1.0 — 3 oturum, 2 ziyaretçi-gün", report)
        self.assertIn("bilinmiyor — 1 oturum, 1 ziyaretçi-gün", report)
        self.assertIn("search_repos — 4 çağrı, 2 ziyaretçi-gün", report)
        self.assertIn("get_repo_review — 3 çağrı, 1 ziyaretçi-gün", report)
        self.assertIn("günlük tuzlu HMAC", report)


if __name__ == "__main__":
    unittest.main()
