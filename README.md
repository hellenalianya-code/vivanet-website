# Vivanet Solutions – Funding & Tender Opportunities

Tools for tracking donor funding, UN procurement, software tenders and audiovisual (AV) tenders for Vivanet Solutions, Nairobi.

## Contents

| File | Purpose |
|---|---|
| `Vivanet_Funding_and_Tenders_Report.pdf` | Latest report, rebuilt every Monday |
| `build_report.py` | Builds the PDF from the opportunities written in the script |
| `send_report.py` | Emails the PDF as an attachment over SMTP (Gmail or Outlook) |
| `requirements.txt` | Python packages needed (`reportlab`) |
| `.github/workflows/weekly-report.yml` | Weekly automation: build, save and email the report |

## Weekly automation (no manual steps)

Every **Monday at about 07:17 Nairobi time** GitHub Actions:

1. builds the PDF with `build_report.py`,
2. commits the new PDF to this repo,
3. emails it to the `REPORT_TO` addresses.

A scheduled Claude research task runs in the cloud every Sunday evening (no computer needs to be on): it searches for new opportunities, updates `build_report.py` and pushes it here. That push rebuilds the PDF without emailing, so Monday's email always carries the latest research. Run the workflow manually from the Actions tab to email a report at any other time.

### One-time setup

GitHub → **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Value |
|---|---|
| `SMTP_USER` | The Gmail address that sends the report |
| `SMTP_PASSWORD` | A Gmail [App Password](https://myaccount.google.com/apppasswords) for that address |
| `REPORT_TO` | Recipient address(es), separated by spaces or commas |
| `SMTP_HOST` / `SMTP_PORT` | Optional; only for Outlook (`smtp.office365.com` / `587`) |

Until these are added the workflow still builds and saves the PDF, and skips the email with a warning.

### Test it

Actions tab → **Weekly report** → **Run workflow**, enter a test address in "Send to", and run.

## Updating the report content

The opportunities live in `build_report.py`. Edit the tables and bullets there and set `RESEARCH_DATE` at the top of the file to the date of the new research. Pushing the change rebuilds the PDF; the email goes out on Monday's schedule or when the workflow is run manually.

## Running it on your own computer

```bash
pip install -r requirements.txt
python build_report.py                      # writes Vivanet_Funding_and_Tenders_Report.pdf
python build_report.py --output test.pdf    # or somewhere else

export SMTP_USER="you@gmail.com"
export SMTP_PASSWORD="your-app-password"
python send_report.py --to someone@example.com --dry-run   # checks everything, sends nothing
python send_report.py --to someone@example.com
```

`--to` takes one or more addresses (spaces or commas), `--file` attaches a different file, and `--subject` and `--body` change the message.

## Website (`website/`)

A static, multi-page site for Vivanet Solutions (no build step): `index.html`, one page per service (`av.html`, `uc.html`, `cctv.html`, `events.html`, `software.html`, `care.html`) and `contact.html`, sharing `styles.css` and `site.js`.

- **Light / Dark switch** in the header; the choice is remembered across pages.
- **Contact form** opens the visitor's email app addressed to info@vivanetsolutions.com. For direct submissions, connect a form service (e.g. Formspree or Netlify Forms) later.
- **Placeholders to replace before launch:** every `[Photo: …]` box, `[Client name]` / project lines, and the bracketed Vivanet Care details (visits per year, response time, loan equipment).
- To publish: GitHub Pages (Settings → Pages, folder `/website` is not selectable, so either move the files to `/docs` or use Netlify/Cloudflare Pages pointing at `website/`).

## Note

Deadlines in the report come from public notices and should be confirmed with the buyer or funder before applying.
