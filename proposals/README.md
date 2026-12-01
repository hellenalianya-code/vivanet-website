# Tailored proposals

Every week the Sunday research job writes a tailored proposal for the **3–5 best-fit open tenders**
in that week's report. Each proposal is a JSON spec in `proposals/current/`. On the next workflow run
GitHub builds them into Word files (`make_proposal.cjs`), uploads them to the private `proposals`
storage bucket in Supabase and links each one to its tender (`sync_proposals.py`). In the admin they
appear on the **Proposals** page as "Tailored draft"; every other open tender gets an instant
template draft from the browser instead.

When a new week's specs are written, move last week's files to `proposals/archive/<research date>/`.

## Spec fields

Required: `tender_id`, `buyer`, `title`, `summary`, `categories`.

| Field | What to write |
|---|---|
| `tender_id` | The tender's `id` from `tenders.json` (run `python tenders_export.py` first). This is how the draft is linked in the admin. |
| `research_date` | `yyyy-mm-dd` of the report. |
| `short_name` | Short name for the file name, e.g. `KenGen`. |
| `fit` | `Strong`, `Good` or `Possible`. |
| `summary` | 1–3 sentences for the admin card: what it is, why it fits, deadline, any blocker. |
| `buyer`, `title`, `reference`, `posted`, `closes` | From the notice. Unconfirmed facts go in `[square brackets]` (highlighted to confirm). |
| `doc_title` | e.g. `Technical Proposal` or `Application for Supplier Prequalification 2027–2029`. |
| `submission_short` | One line: how and where to submit. |
| `why_bid` | Why this fits Vivanet (Part A). |
| `submission` | List of lines: how the buyer wants it submitted, deadline, portal, help desk, warnings. |
| `fees` | List of lines on fees / tender security. |
| `decisions` | Decisions Vivanet must take before bidding. |
| `documents`, `documents_note` | Documents checklist (defaults to a standard Kenyan list). |
| `rules` | Rules from the notice (no canvassing, etc.). |
| `sources` | Where the facts came from. |
| `addressee`, `buyer_address`, `re_line` | Cover-letter addressing. |
| `cover_intro`, `about`, `why_us` | Cover-letter paragraphs (sensible defaults exist). |
| `understanding` | Paragraph(s) restating the requirement in Vivanet's words. |
| `categories` | List of `{name, scope, approach?, experience?, brands?}`: one per category or work package. |
| `experience` | Rows `[client, work, scope, year, value]`; keep placeholders like `[Company A]` for real projects Vivanet fills in. |
| `staff`, `security`, `price_note`, `extra_declarations` | Optional overrides. |

Never invent facts about a tender (dates, fees, portals, references) or about Vivanet (clients,
certifications, numbers): write what the source confirms, and put everything else in `[brackets]`.

Build locally: `cd proposals && npm install && cd .. && node proposals/make_proposal.cjs proposals/current/*.json --out proposals/out`
