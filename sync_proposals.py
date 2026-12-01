"""Upload the Word proposals built by proposals/make_proposal.cjs to the admin.

Reads proposals/out/manifest.json, uploads each .docx to the private Supabase Storage bucket
"proposals" (path <research_date>/<file>), then links it to its tender (tenders.proposal_path and
proposal_summary). Needs SUPABASE_URL and SUPABASE_SERVICE_KEY, like sync_tenders.py.
"""
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

url = os.environ.get("SUPABASE_URL", "").rstrip("/")
key = os.environ.get("SUPABASE_SERVICE_KEY", "")
out = sys.argv[1] if len(sys.argv) > 1 else "proposals/out"
if not url or not key:
    print("::warning::Proposal upload skipped: SUPABASE_URL / SUPABASE_SERVICE_KEY secrets are not set.")
    sys.exit(0)

manifest_path = os.path.join(out, "manifest.json")
if not os.path.exists(manifest_path):
    print("No proposals to upload.")
    sys.exit(0)
items = json.load(open(manifest_path, encoding="utf-8"))

auth = {"apikey": key, "Authorization": f"Bearer {key}"}


def call(method, endpoint, data=None, headers=None):
    req = urllib.request.Request(f"{url}{endpoint}", data=data, method=method, headers={**auth, **(headers or {})})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.status, r.read()


try:
    _, resp = call("GET", "/rest/v1/dismissed_tenders?select=id")
    dismissed = {d["id"] for d in json.loads(resp or b"[]")}
except urllib.error.HTTPError:
    dismissed = set()

done = 0
for it in items:
    if it["tender_id"] in dismissed:
        print(f"Skipped {it['buyer']}: marked Not interested in the admin.")
        continue
    path = f"{it['research_date'] or 'draft'}/{it['file']}"
    with open(os.path.join(out, it["file"]), "rb") as fh:
        body = fh.read()
    try:
        call("POST", f"/storage/v1/object/proposals/{urllib.parse.quote(path)}", body, {
            "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "x-upsert": "true",
        })
        status, resp = call("PATCH", f"/rest/v1/tenders?id=eq.{urllib.parse.quote(it['tender_id'])}",
                            json.dumps({"proposal_path": path, "proposal_summary": it.get("summary")}).encode(),
                            {"Content-Type": "application/json", "Prefer": "return=representation"})
        linked = len(json.loads(resp or b"[]"))
        if linked:
            done += 1
            print(f"Uploaded and linked {path} -> {it['buyer']}")
        else:
            print(f"::warning::Uploaded {path} but no tender with id {it['tender_id']} ({it['buyer']}) is in the admin yet.")
    except urllib.error.HTTPError as e:
        print(f"::error::{it['file']}: HTTP {e.code} {e.read().decode()[:300]}")

print(f"{done} of {len(items)} proposal(s) linked in the admin.")
