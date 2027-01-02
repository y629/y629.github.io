#!/usr/bin/env python3
"""Check the publication search controls and timelines after the Markdown build."""

import argparse
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import sys
from urllib.parse import unquote


class PublicationPage(HTMLParser):
    TAB = "publication-tab-timeline"
    PANEL = "publication-panel-timeline"

    def __init__(self):
        super().__init__()
        self.inputs = []
        self.filters = 0
        self.ids = Counter()
        self.tab = False
        self.panel_stack = []
        self.timeline_ids = set()
        self.fragments = set()
        self.years = []
        self.headings = []
        self.has_journal_first = False
        self.clickable_journal_first = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        element_id = attrs.get("id")
        if element_id:
            self.ids[element_id] += 1
        if tag == "input" and element_id == "bibsearch":
            self.inputs.append(attrs)
        if tag == "div" and element_id == "bib-filters":
            self.filters += 1
        if tag == "button" and element_id == self.TAB:
            self.tab = attrs.get("role") == "tab" and attrs.get("aria-controls") == self.PANEL

        classes = attrs.get("class", "").split()
        if not self.panel_stack and not (tag == "section" and element_id == self.PANEL and "publication-panel" in classes):
            return
        if element_id:
            self.timeline_ids.add(element_id)
        if tag == "a" and attrs.get("href", "").startswith("#"):
            self.fragments.add(unquote(attrs["href"][1:]))
        if "data-chart-year" in attrs:
            self.years.append(attrs["data-chart-year"])
        if "data-chart-year-trigger" in attrs:
            self.headings.append(attrs["data-chart-year-trigger"])

        # Check the bar itself, nested controls and links wrapping the bar.
        journal_first = "journal-first" in classes
        clickable = tag in ("a", "button") or "href" in attrs or attrs.get("role") in ("button", "link")
        if self.panel_stack:
            journal_first |= self.panel_stack[-1][1]
            clickable |= self.panel_stack[-1][2]
        self.has_journal_first |= journal_first
        self.clickable_journal_first |= journal_first and clickable
        if tag in ("section", "span", "a", "button") or "journal-first" in classes:
            self.panel_stack.append((tag, journal_first, clickable))

    def handle_endtag(self, tag):
        if self.panel_stack and self.panel_stack[-1][0] == tag:
            self.panel_stack.pop()

    def timeline_errors(self):
        if not self.tab or "timeline" not in self.timeline_ids:
            yield "expected a timeline tab linked to a panel containing #timeline"
        if not self.fragments:
            yield "timeline has no fragment links"
        for target in sorted(self.timeline_ids | self.fragments | {self.TAB, self.PANEL}):
            if self.ids[target] != 1:
                yield f"expected exactly one #{target} on the page, found {self.ids[target]}"
        expected = [str(2021 + index) for index in range(len(self.years))]
        if not self.years or self.years != expected or self.headings != expected:
            yield "expected matching timeline headings and columns beginning in 2021"
        if not self.has_journal_first or self.clickable_journal_first:
            yield "expected Journal First bars without links or buttons"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("site_directory", nargs="?", type=Path, default=Path("_site"))
    args = parser.parse_args()
    errors = []
    # CSSminify2 can corrupt var(--...) inside calc(), collapsing all funding rows.
    chart_css = args.site_directory / "assets/sracc/style.css"
    if not chart_css.is_file() or "var(--_sracc-period-row-index)" not in chart_css.read_text(encoding="utf-8"):
        errors.append(f"{chart_css}: missing timeline row positioning")
    pages = {
        "publications/index.html": "Type to filter",
        "ja/publications/index.html": "キーワードで絞り込み",
    }
    for relative_path, placeholder in pages.items():
        path = args.site_directory / relative_path
        controls = PublicationPage()
        try:
            controls.feed(path.read_text(encoding="utf-8"))
            controls.close()
        except (OSError, UnicodeError) as error:
            errors.append(f"{path}: cannot read HTML: {error}")
            continue
        if len(controls.inputs) != 1:
            errors.append(f"{path}: expected one input#bibsearch, found {len(controls.inputs)}")
        else:
            for attribute, expected in (("type", "text"), ("placeholder", placeholder)):
                actual = controls.inputs[0].get(attribute)
                if actual != expected:
                    errors.append(f"{path}: input#bibsearch {attribute} is {actual!r}, expected {expected!r}")
        if controls.filters != 1:
            errors.append(f"{path}: expected one div#bib-filters, found {controls.filters}")
        errors.extend(f"{path}: {message}" for message in controls.timeline_errors())
    if errors:
        sys.exit("Publication checks failed:\n" + "\n".join(errors))
    print("Publication search controls and timelines verified on English and Japanese pages.")


if __name__ == "__main__":
    main()
