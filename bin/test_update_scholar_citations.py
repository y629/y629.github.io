"""Offline regression tests for the scheduled citation update."""

import json
import os
import unittest
from contextlib import chdir, redirect_stdout
from io import StringIO
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

import requests
import yaml

import update_scholar_citations as updater


def row(article, count):
    return f"""
        <tr class="gsc_a_tr">
          <td class="gsc_a_t"><a class="gsc_a_at"
            href="/citations?hl=en&amp;citation_for_view=USER%3A{article}">Title</a></td>
          <td class="gsc_a_c"><a class="gsc_a_ac gs_ibl">{count}</a></td>
          <td class="gsc_a_y"><span>2026</span></td>
        </tr>"""


def page(*rows, more=False):
    response = requests.Response()
    response.status_code = 200
    response._content = (
        f'<table><tbody id="gsc_a_b">{"".join(rows)}</tbody></table>'
        f'<button id="gsc_bpf_more" {"" if more else "disabled"}>Show more</button>'
    ).encode()
    return response


class CitationUpdateTests(unittest.TestCase):
    def setUp(self):
        directory = self.enterContext(TemporaryDirectory())
        self.enterContext(chdir(directory))
        Path("_data").mkdir()
        Path("_data/socials.yml").write_text("scholar_userid: USER\n")
        self.output = Path("_data/citations.yml")
        self.original = (
            "metadata: {last_updated: '2000-01-01'}\n"
            "papers:\n  USER:A: {title: Title, year: '2026', citations: 1}\n"
        )
        self.output.write_text(self.original)
        self.get = self.enterContext(patch("requests.get"))
        self.enterContext(patch("time.sleep"))

    def test_retry_then_update(self):
        unavailable = requests.Response()
        unavailable.status_code = 503
        self.get.side_effect = [
            requests.Timeout(),
            unavailable,
            page(row("A", "1,234"), row("B", "")),
        ]
        updater.get_scholar_citations()
        self.assertEqual(self.get.call_count, 3)
        connect, read = self.get.call_args.kwargs["timeout"]
        self.assertGreater(min(connect, read), 0)
        self.assertLess(3 * (connect + read) + 6, 90)
        result = yaml.safe_load(self.output.read_text())
        self.assertNotEqual(result["metadata"]["last_updated"], "2000-01-01")
        self.assertEqual(
            result["papers"],
            {
                "USER:A": {"title": "Title", "year": "2026", "citations": 1234},
                "USER:B": {"title": "Title", "year": "2026", "citations": 0},
            },
        )

    def test_unchanged_counts_keep_original_file(self):
        self.get.return_value = page(row("A", "1"))
        updater.get_scholar_citations()
        self.get.assert_called_once()
        self.assertEqual(self.output.read_text(), self.original)

    def test_manual_counts_preserve_paper_metadata_without_fetching(self):
        updater.get_scholar_citations(counts_json='{"USER:A":2}')
        self.get.assert_not_called()
        expected = yaml.safe_load(self.original)["papers"]
        expected["USER:A"]["citations"] = 2
        self.assertEqual(yaml.safe_load(self.output.read_text())["papers"], expected)

    def test_invalid_manual_counts_leave_file_untouched(self):
        for payload in (
            "{", "[]", "{}", '{"USER:B":2}', '{"USER:A":2,"USER:B":0}',
            '{"USER:A":-1}', '{"USER:A":true}', '{"USER:A":1.5}', '{"USER:A":"2"}',
        ):
            with self.subTest(payload=payload):
                with self.assertRaises(ValueError):
                    updater.get_scholar_citations(counts_json=payload)
                self.assertEqual(self.output.read_text(), self.original)
        self.get.assert_not_called()

    @patch("subprocess.run")
    def test_dispatch_sends_only_fetched_counts_without_writing(self, run):
        self.get.return_value = page(row("A", "2"))
        updater.get_scholar_citations(dispatch=True)
        self.get.assert_called_once()
        run.assert_called_once()
        command = run.call_args.args[0]
        self.assertEqual(command[:3], ["gh", "workflow", "run"])
        self.assertTrue(run.call_args.kwargs["check"])
        field = command[command.index("-f") + 1]
        self.assertTrue(field.startswith("citation_counts="))
        self.assertEqual(json.loads(field.split("=", 1)[1]), {"USER:A": 2})
        self.assertEqual(self.output.read_text(), self.original)

    def test_paginated_profile(self):
        self.get.side_effect = [page(row("A", "2"), more=True), page(row("B", "3"))]
        updater.get_scholar_citations()
        self.assertEqual(self.get.call_args.kwargs["params"]["cstart"], 1)
        papers = yaml.safe_load(self.output.read_text())["papers"]
        self.assertEqual(set(papers), {"USER:A", "USER:B"})

    def test_timeout_retries_are_bounded(self):
        self.get.side_effect = requests.Timeout()
        with self.assertRaises(requests.Timeout):
            updater.get_scholar_citations()
        self.assertEqual(self.get.call_count, 3)
        self.assertEqual(self.output.read_text(), self.original)

    def test_access_restrictions_stop_immediately(self):
        for status in (302, 403, 429):
            with self.subTest(status=status):
                self.get.reset_mock()
                self.get.return_value = requests.Response()
                self.get.return_value.status_code = status
                with self.assertRaises(requests.HTTPError):
                    updater.get_scholar_citations()
                self.get.assert_called_once()
                self.assertEqual(self.output.read_text(), self.original)

    def test_schedule_warns_and_preserves_snapshot_when_access_is_restricted(self):
        summary = Path("summary.md")
        with patch.dict(
            os.environ,
            GITHUB_EVENT_NAME="schedule",
            GITHUB_STEP_SUMMARY=str(summary),
            SCHOLAR_CITATION_COUNTS="",
        ):
            for status in (302, 403, 429):
                with self.subTest(status=status), redirect_stdout(StringIO()) as log:
                    self.get.reset_mock()
                    self.get.return_value = requests.Response()
                    self.get.return_value.status_code = status
                    updater.main([])
                    self.get.assert_called_once()
                    self.assertFalse(self.get.call_args.kwargs["allow_redirects"])
                    self.assertIn(f"::warning::Google Scholar returned HTTP {status}", log.getvalue())
                    self.assertIn(f"HTTP {status}", summary.read_text())
                    self.assertEqual(self.output.read_text(), self.original)

    def test_schedule_still_fails_on_unexpected_responses(self):
        missing = requests.Response()
        missing.status_code = 404
        with patch.dict(os.environ, GITHUB_EVENT_NAME="schedule", SCHOLAR_CITATION_COUNTS=""):
            for response in (missing, page(row("A", "?"))):
                with self.subTest(response=response):
                    self.get.return_value = response
                    with self.assertRaisesRegex(SystemExit, "Citation update failed"):
                        updater.main([])
                    self.assertEqual(self.output.read_text(), self.original)

    def test_manual_fetch_reports_restrictions_as_errors(self):
        self.get.return_value = requests.Response()
        self.get.return_value.status_code = 403
        with patch.dict(os.environ, GITHUB_EVENT_NAME="workflow_dispatch", SCHOLAR_CITATION_COUNTS=""):
            with self.assertRaisesRegex(SystemExit, "HTTP 403"):
                updater.main([])
        self.assertEqual(self.output.read_text(), self.original)

    def test_invalid_or_incomplete_results_keep_original_file(self):
        blocked = requests.Response()
        blocked.status_code = 200
        blocked._content = b"<html>CAPTCHA</html>"
        cases = {
            "captcha": [blocked],
            "invalid count": [page(row("A", "?"))],
            "missing count": [page(row("A", "1").replace("gsc_a_ac", "unknown"))],
            "wrong author": [page(row("A", "2").replace("USER", "OTHER"))],
            "repeated page": [page(row("A", "2"), more=True), page(row("A", "2"))],
            "incomplete list": [page(row("A", "2"), more=True), blocked],
        }
        for reason, responses in cases.items():
            with self.subTest(reason=reason):
                self.get.side_effect = responses
                with self.assertRaises(ValueError):
                    updater.get_scholar_citations()
                self.assertEqual(self.output.read_text(), self.original)
