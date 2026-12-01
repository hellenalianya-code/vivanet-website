"""Export the tender and funding rows of this week's report to tenders.json.

Runs build_report.py unchanged (it is rewritten every week by the research job), catches the
story it hands to ReportLab, and reads the tables back out. No changes to build_report.py needed.

    python tenders_export.py            # writes tenders.json
"""
import hashlib
import html
import json
import re
import runpy
import sys
import tempfile
from datetime import date

from reportlab.platypus import Paragraph, SimpleDocTemplate, Table

MONTHS = {m: i for i, m in enumerate(
    ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"], 1)}

# sections that are history or background, not something to bid on now
SKIP = re.compile(r"recently closed|recent un purchases|come back|sources|how to get on", re.I)


def parse_date(text):
    m = re.search(r"(\d{1,2})\s+([A-Za-z]{3})[a-z]*\.?\s+(\d{4})", text or "")
    if not m or m.group(2).lower() not in MONTHS:
        return None
    try:
        return date(int(m.group(3)), MONTHS[m.group(2).lower()], int(m.group(1)))
    except ValueError:
        return None


def raw(cell):
    return cell.text if isinstance(cell, Paragraph) else str(cell or "")


def plain(markup):
    t = re.sub(r"<br\s*/?>", " · ", markup)
    t = re.sub(r"<[^>]+>", "", t)
    return re.sub(r"\s+", " ", html.unescape(t)).strip(" ·")


def first_link(markup):
    m = re.search(r'href="([^"]+)"', markup)
    return m.group(1) if m else None


def capture_story():
    story = {}

    def fake_build(self, flowables, *a, **k):
        story["s"] = list(flowables)

    original = SimpleDocTemplate.build
    SimpleDocTemplate.build = fake_build
    argv = sys.argv
    try:
        with tempfile.NamedTemporaryFile(suffix=".pdf") as tmp:
            sys.argv = ["build_report.py", "--output", tmp.name]
            ns = runpy.run_path("build_report.py", run_name="__main__")
    finally:
        SimpleDocTemplate.build = original
        sys.argv = argv
    return story["s"], ns.get("RESEARCH_DATE", "")


def col(header, *names):
    for i, h in enumerate(header):
        if any(h.lower().startswith(n) for n in names):
            return i
    return None


def main():
    story, research_date = capture_story()
    research = parse_date(research_date) or date.today()
    section, sub, items = "", "", []

    for f in story:
        if isinstance(f, Paragraph) and f.style.name in ("h1", "h2"):
            if f.style.name == "h1":
                section, sub = plain(f.text), ""
            else:
                sub = plain(f.text)
            continue
        if not isinstance(f, Table):
            continue
        cells = f._cellvalues
        if len(cells) < 2 or len(cells[0]) < 3:
            continue  # callout boxes are single-cell tables
        heading = sub if len(sub) > 12 else (f"{section}: {sub}" if sub else section)
        if SKIP.search(heading) or SKIP.search(section):
            continue
        header = [plain(raw(c)) for c in cells[0]]
        i_buyer = col(header, "buyer", "organisation", "funder")
        i_title = col(header, "requirement", "tender", "software", "opportunity")
        i_ref = col(header, "reference")
        i_close = col(header, "posted / closes", "deadline", "closes")
        i_fit = col(header, "fit", "how")
        i_support = col(header, "support")
        kind = ("funding" if re.search(r"fund", section, re.I)
                else "prequalification" if re.search(r"supplier list|prequal", heading, re.I)
                else "tender")

        for row in cells[1:]:
            r = [raw(c) for c in row]
            get = lambda i: plain(r[i]) if i is not None and i < len(r) else ""
            title = get(i_title) or get(0)
            buyer = get(i_buyer) if i_buyer is not None and i_buyer != i_title else ""
            if not buyer:
                buyer = re.sub(r"^\d+[a-z]?\.\s*", "", heading)
            close_txt = get(i_close)
            posted = closes = None
            m = re.match(r"Posted:\s*(.*?)\s*·\s*Closes:\s*(.*?)(?:\s*·\s*.*)?$", close_txt)
            if m:
                posted, closes = m.group(1), m.group(2)
            else:
                closes = close_txt or None
            fit = get(i_fit)
            if i_support is not None:
                fit = f"{get(i_support)} — {fit}" if fit else get(i_support)
            closes_on = parse_date(closes or "")
            if not title or title == "No open items this week.":
                continue
            if closes_on and closes_on < research and kind != "funding":
                continue  # already closed on the research date: not an opportunity any more
            code = re.search(r"\b[A-Z]{2,}-[A-Z]{2,}-\d{5,}\b", f"{get(i_ref)} {title}")
            basis = code.group(0) if code else f"{buyer.lower()}|{title.lower()}"
            key = hashlib.sha1(basis.encode()).hexdigest()[:16]
            items.append({
                "id": key,
                "kind": kind,
                "section": heading,
                "buyer": buyer[:300],
                "title": title[:600],
                "reference": get(i_ref) or None,
                "posted": posted,
                "closes": closes,
                "closes_on": closes_on.isoformat() if closes_on else None,
                "fit": fit[:800] or None,
                "link": next((first_link(x) for x in r if first_link(x)), None),
                "last_seen": research.isoformat(),
            })

    # same tender listed twice in one report: keep the first
    seen, unique = set(), []
    for it in items:
        if it["id"] not in seen:
            seen.add(it["id"])
            unique.append(it)

    with open("tenders.json", "w", encoding="utf-8") as fh:
        json.dump({"research_date": research.isoformat(), "items": unique}, fh, ensure_ascii=False, indent=1)
    print(f"Exported {len(unique)} opportunities (research date {research}) to tenders.json")


if __name__ == "__main__":
    main()
