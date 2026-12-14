#!/usr/bin/env python3
"""Update citation counts from the public Google Scholar publications table."""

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


def get_scholar_citations() -> None:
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

    papers = fetch_papers(user_id)
    print(f"Fetched {len(papers)} publications for {user_id}.")
    previous = existing.get("papers", {})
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


if __name__ == "__main__":
    try:
        get_scholar_citations()
    except (OSError, ValueError, yaml.YAMLError, requests.RequestException) as error:
        sys.exit(
            f"Citation update failed. Previous data preserved. {type(error).__name__}: {error}"
        )
