#!/usr/bin/env python3
"""Update citation counts from the public Google Scholar publications table."""

import argparse
import json
import os
import subprocess
import sys
import time
from datetime import date
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

import requests
import yaml
from bs4 import BeautifulSoup

PROFILE_URL = "https://scholar.google.com/citations"
OUTPUT_FILE = Path("_data/citations.yml")
MAX_ATTEMPTS = 3
RETRYABLE_STATUSES = {408, 500, 502, 503, 504}


class ScholarAccessError(requests.HTTPError):
    """Scholar refused, rate-limited or temporarily redirected the request."""


def fetch_page(user_id: str, start: int) -> bytes:
    params = {"user": user_id, "hl": "en", "pagesize": 100}
    if start:
        params["cstart"] = start
    for attempt in range(1, MAX_ATTEMPTS + 1):
        print(f"Fetching Scholar offset {start}, attempt {attempt}/{MAX_ATTEMPTS}.")
        try:
            response = requests.get(
                PROFILE_URL,
                params=params,
                headers={"User-Agent": "CitationUpdater/1.0 (+https://y629.github.io/)"},
                timeout=(5, 12),
                allow_redirects=False,
            )
            if response.status_code in {302, 403, 429}:
                raise ScholarAccessError(f"HTTP {response.status_code}", response=response)
            response.raise_for_status()
            if response.status_code != 200:
                raise ValueError(f"Unexpected Scholar response: HTTP {response.status_code}")
            return response.content
        except (requests.Timeout, requests.ConnectionError, requests.HTTPError) as error:
            # Do not repeatedly request a blocked or rate-limited profile.
            if isinstance(error, requests.HTTPError) and (
                error.response is None or error.response.status_code not in RETRYABLE_STATUSES
            ):
                raise
            if attempt == MAX_ATTEMPTS:
                raise
            delay = 2**attempt
            print(f"{type(error).__name__}: {error}. Retrying in {delay}s.")
            time.sleep(delay)


def fetch_papers(user_id: str) -> dict:
    papers = {}
    while True:
        html = fetch_page(user_id, len(papers))
        profile = BeautifulSoup(html, "html.parser")
        rows = profile.select("#gsc_a_b tr.gsc_a_tr")
        more = profile.select_one("#gsc_bpf_more")
        if not rows or more is None:
            raise ValueError(
                "Missing Scholar publication table or pagination controls. "
                "Check for access restrictions or changed markup."
            )

        for row in rows:
            link = row.select_one("a.gsc_a_at[href]")
            count = row.select_one(".gsc_a_ac")
            year = row.select_one(".gsc_a_y")
            title = link.get_text(strip=True) if link else ""
            if not title or count is None or year is None:
                raise ValueError("Incomplete Scholar publication row.")
            query = parse_qs(urlsplit(link["href"]).query)
            paper_id = query.get("citation_for_view", [""])[0]
            author, _, article = paper_id.partition(":")
            if author != user_id or not article or paper_id in papers:
                raise ValueError(f"Invalid or duplicate Scholar publication ID: {paper_id!r}")

            # Scholar renders an empty citation link for uncited papers.
            value = count.get_text(strip=True).replace(",", "") or "0"
            if not value.isdecimal():
                raise ValueError(f"Invalid citation count for {paper_id}: {value!r}")
            papers[paper_id] = {
                "title": title,
                "year": year.get_text(strip=True) or "Unknown Year",
                "citations": int(value),
            }

        if more.has_attr("disabled"):
            return papers


def validate_counts(previous: dict, counts: dict) -> None:
    """A manual update may only change counts for the complete known profile."""
    if not previous or not isinstance(counts, dict) or counts.keys() != previous.keys():
        raise ValueError("Submitted publication IDs must match all IDs in citations.yml.")
    if any(type(count) is not int or count < 0 for count in counts.values()):
        raise ValueError("Citation counts must be non-negative integers.")


def get_scholar_citations(*, counts_json: str = "", dispatch: bool = False) -> None:
    config = yaml.safe_load(Path("_data/socials.yml").read_text(encoding="utf-8")) or {}
    user_id = config.get("scholar_userid")
    if not user_id:
        raise ValueError("Missing scholar_userid in _data/socials.yml.")

    today = date.today().isoformat()
    existing = {}
    if OUTPUT_FILE.exists():
        existing = yaml.safe_load(OUTPUT_FILE.read_text(encoding="utf-8")) or {}
        if existing.get("metadata", {}).get("last_updated") == today:
            print("Citations already updated today.")
            return

    previous = existing.get("papers", {})
    if counts_json and not dispatch:
        counts = json.loads(counts_json)
        validate_counts(previous, counts)
        papers = {key: {**paper, "citations": counts[key]} for key, paper in previous.items()}
        print(f"Validated locally fetched counts for {len(papers)} publications.")
    else:
        papers = fetch_papers(user_id)
        print(f"Fetched {len(papers)} publications for {user_id}.")

    if dispatch:
        counts = {key: paper["citations"] for key, paper in papers.items()}
        validate_counts(previous, counts)
        subprocess.run(
            [
                "gh", "workflow", "run", "update-citations.yml",
                "--ref", "main", "-f", f"citation_counts={json.dumps(counts)}",
            ],
            check=True,
            timeout=30,
        )
        print("Submitted citation counts to GitHub Actions.")
        return

    if len(papers) < len(previous):
        raise ValueError(
            f"Expected at least {len(previous)} publications. Check for missing or merged papers."
        )
    if papers == previous:
        print("No citation data changed.")
        return

    # Publish only a complete, validated snapshot, even if the job is interrupted.
    data = {"metadata": {"last_updated": today}, "papers": papers}
    temporary = OUTPUT_FILE.with_suffix(".yml.tmp")
    temporary.write_text(yaml.safe_dump(data, width=1000), encoding="utf-8")
    temporary.replace(OUTPUT_FILE)
    print(f"Updated {OUTPUT_FILE}.")


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--dispatch",
        action="store_true",
        help="Fetch locally and submit counts to the main branch workflow via GitHub CLI.",
    )
    args = parser.parse_args(argv)
    try:
        get_scholar_citations(
            counts_json=os.getenv("SCHOLAR_CITATION_COUNTS", ""),
            dispatch=args.dispatch,
        )
    except ScholarAccessError as error:
        message = f"Google Scholar returned {error}. Citation update skipped. Previous data preserved."
        if args.dispatch or os.getenv("GITHUB_EVENT_NAME") != "schedule":
            sys.exit(message)
        print(f"::warning::{message}")
        if summary := os.getenv("GITHUB_STEP_SUMMARY"):
            with open(summary, "a", encoding="utf-8") as output:
                print(f"**{message}**", file=output)
                print(
                    "To submit counts locally, run `python bin/update_scholar_citations.py --dispatch`.",
                    file=output,
                )
    except (OSError, ValueError, yaml.YAMLError, subprocess.SubprocessError) as error:
        sys.exit(
            f"Citation update failed. Previous data preserved. {type(error).__name__}: {error}"
        )


if __name__ == "__main__":
    main()
