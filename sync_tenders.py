"""Upsert tenders.json into the Supabase `tenders` table (the admin dashboard's Tenders board).

Needs two environment variables (GitHub secrets in the weekly workflow):
    SUPABASE_URL          e.g. https://abcd1234.supabase.co
    SUPABASE_SERVICE_KEY  the project's service_role key (never put this in website code)

New tenders are added; ones already in the dashboard get their details and last_seen refreshed.
Your status and notes on a tender are never overwritten, and tenders you marked "Not interested"
(listed in `dismissed_tenders`) are never added back.
"""
import json
import os
import sys
import urllib.error
import urllib.request

url = os.environ.get("SUPABASE_URL", "").rstrip("/")
key = os.environ.get("SUPABASE_SERVICE_KEY", "")
if not url or not key:
    print("::warning::Tender sync skipped. Add the SUPABASE_URL and SUPABASE_SERVICE_KEY secrets to send tenders to the admin dashboard.")
    sys.exit(0)

data = json.load(open("tenders.json", encoding="utf-8"))
fields = ("id", "kind", "section", "buyer", "title", "reference", "posted", "closes", "closes_on", "fit", "link", "last_seen")
rows = [{k: it.get(k) for k in fields} for it in data["items"]]

# skip tenders the admin marked "Not interested" (they were deleted on purpose)
try:
    with urllib.request.urlopen(urllib.request.Request(f"{url}/rest/v1/dismissed_tenders?select=id",
                                headers={"apikey": key, "Authorization": f"Bearer {key}"}), timeout=30) as r:
        dismissed = {d["id"] for d in json.load(r)}
except urllib.error.HTTPError as e:
    dismissed = set()
    if e.code != 404:
        print(f"::warning::Could not read the Not-interested list (HTTP {e.code}); syncing everything.")
skipped = [r for r in rows if r["id"] in dismissed]
rows = [r for r in rows if r["id"] not in dismissed]
if skipped:
    print(f"Skipped {len(skipped)} opportunity(ies) marked Not interested.")
if not rows:
    print("Nothing new to sync.")
    sys.exit(0)

req = urllib.request.Request(
    f"{url}/rest/v1/tenders?on_conflict=id",
    data=json.dumps(rows).encode(),
    method="POST",
    headers={
        "apikey": key,
        "Authorization": f"Bearer {key}",
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates,return=minimal",
    },
)
try:
    with urllib.request.urlopen(req, timeout=30) as r:
        print(f"Synced {len(rows)} opportunities to the admin dashboard (HTTP {r.status}).")
except urllib.error.HTTPError as e:
    print(f"::error::Tender sync failed: HTTP {e.code} {e.read().decode()[:500]}")
    sys.exit(1)
