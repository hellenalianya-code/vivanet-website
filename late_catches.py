"""Find tenders that reached the report late: new this run, but posted well before it.

Compares tenders.json (this run) with the tenders in the previous committed report
(build_report.py at HEAD, exported the same way), and lists every
new item whose posted date is more than LATE_DAYS days before this run's research date.
The research job must then find where each one was posted and add that page to
tender_watchlist.json, so the same kind of tender is not missed again.

    python3 tenders_export.py && python3 late_catches.py
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import date

LATE_DAYS = 4  # runs are twice a week, so anything older than this was missed by an earlier run
MONTHS = {m: i for i, m in enumerate("jan feb mar apr may jun jul aug sep oct nov dec".split(), 1)}


def parse(text):
    m = re.search(r"(\d{1,2})\s+([A-Za-z]{3})[a-z]*\.?\s+(\d{4})", text or "")
    if not m or m.group(2).lower() not in MONTHS:
        return None
    return date(int(m.group(3)), MONTHS[m.group(2).lower()], int(m.group(1)))


def key(item):
    return (item["buyer"].lower()[:40], (item.get("reference") or item["title"]).lower()[:50])


def previous_items(ref="HEAD"):
    """Export the tenders of the report as last committed (the previous run)."""
    old = subprocess.run(["git", "show", f"{ref}:build_report.py"], capture_output=True, text=True)
    if old.returncode:
        sys.exit("No previous build_report.py in git to compare with.")
    tmp = tempfile.mkdtemp()
    try:
        open(os.path.join(tmp, "build_report.py"), "w").write(old.stdout)
        shutil.copy("tenders_export.py", tmp)
        subprocess.run([sys.executable, "tenders_export.py"], cwd=tmp, check=True, capture_output=True)
        return json.load(open(os.path.join(tmp, "tenders.json")))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


now = json.load(open("tenders.json"))
prev = previous_items(sys.argv[1] if len(sys.argv) > 1 else "HEAD")
if prev["research_date"] == now["research_date"]:
    print("Note: tenders.json has the same research date as the last commit; export this run's report first.")

seen = {key(i) for i in prev["items"]} | {i["id"] for i in prev["items"]}
run_day = date.fromisoformat(now["research_date"])
late, undated = [], []
for item in now["items"]:
    if item["id"] in seen or key(item) in seen:
        continue
    posted = parse(item.get("posted"))
    if posted is None:
        undated.append(item)
    elif (run_day - posted).days > LATE_DAYS:
        late.append(((run_day - posted).days, item))

late.sort(key=lambda x: -x[0])
print(f"Research date {now['research_date']}: {len(late)} late catch(es), {len(undated)} new item(s) with no posted date.")
for days, i in late:
    print(f"LATE {days:>3} days | {i['buyer'][:50]} | {i['title'][:70]} | posted {i['posted']} | {i.get('link') or 'no link'}")
for i in undated:
    print(f"NO POSTED DATE | {i['buyer'][:50]} | {i['title'][:70]}")

hist_path = "late_catches_log.json"
try:
    hist = json.load(open(hist_path))
except FileNotFoundError:
    hist = []
hist = [h for h in hist if h["research_date"] != now["research_date"]]
hist.append({"research_date": now["research_date"],
             "late": [{"days": d, "buyer": i["buyer"], "title": i["title"], "posted": i["posted"]} for d, i in late],
             "undated": len(undated)})
json.dump(hist, open(hist_path, "w"), indent=1)
