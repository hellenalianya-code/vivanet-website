"""
Email a PDF report as an attachment.

Setup (one time):
  1. Gmail: turn on 2-Step Verification, then create an App Password at
     https://myaccount.google.com/apppasswords  (use it below, not your normal password).
  2. Set your login details as environment variables:
       macOS/Linux:  export SMTP_USER="you@gmail.com"
                     export SMTP_PASSWORD="your-16-char-app-password"
       Windows:      setx SMTP_USER "you@gmail.com"
                     setx SMTP_PASSWORD "your-16-char-app-password"
     For Outlook / Microsoft 365 also set:
                     SMTP_HOST=smtp.office365.com   SMTP_PORT=587

Run:
  python send_report.py --to you@example.com
  python send_report.py --to a@x.com b@y.com --file other.pdf --subject "Weekly tenders"
  python send_report.py --to a@x.com,b@y.com --dry-run     (checks everything, sends nothing)
"""

import argparse
import mimetypes
import os
import smtplib
import ssl
import sys
from email.message import EmailMessage
from pathlib import Path

DEFAULT_FILE = "Vivanet_Funding_and_Tenders_Report.pdf"
DEFAULT_SUBJECT = "Vivanet Solutions - Funding & Tender Opportunities Report"
DEFAULT_BODY = """Hello,

Please find attached the latest Funding & Tender Opportunities Report for Vivanet Solutions.
It covers donor funding (including women-led programmes), UN procurement,
software tenders and audiovisual tenders.

Regards,
Vivanet Solutions
"""


def build_message(sender, recipients, subject, body, attachment):
    msg = EmailMessage()
    msg["From"] = sender
    msg["To"] = ", ".join(recipients)
    msg["Subject"] = subject
    msg.set_content(body)

    ctype, _ = mimetypes.guess_type(attachment.name)
    maintype, subtype = (ctype or "application/octet-stream").split("/", 1)
    msg.add_attachment(attachment.read_bytes(), maintype=maintype,
                       subtype=subtype, filename=attachment.name)
    return msg


def send(msg, host, port, user, password):
    context = ssl.create_default_context()
    if port == 465:
        with smtplib.SMTP_SSL(host, port, context=context) as server:
            server.login(user, password)
            server.send_message(msg)
    else:  # 587 and others: STARTTLS
        with smtplib.SMTP(host, port) as server:
            server.starttls(context=context)
            server.login(user, password)
            server.send_message(msg)


def main():
    p = argparse.ArgumentParser(description="Email a PDF report.")
    p.add_argument("--to", nargs="+", required=True, help="Recipient address(es)")
    p.add_argument("--file", default=DEFAULT_FILE, help="File to attach")
    p.add_argument("--subject", default=DEFAULT_SUBJECT)
    p.add_argument("--body", default=DEFAULT_BODY)
    p.add_argument("--dry-run", action="store_true",
                   help="Build the email and show what would be sent, without sending it")
    args = p.parse_args()

    # Accept addresses separated by spaces and/or commas.
    recipients = [a.strip() for item in args.to for a in item.split(",") if a.strip()]
    if not recipients:
        sys.exit("No recipient addresses given.")

    user = (os.environ.get("SMTP_USER") or "").strip()
    # Gmail shows app passwords as "abcd efgh ijkl mnop"; remove spaces and line breaks.
    password = "".join((os.environ.get("SMTP_PASSWORD") or "").split())
    host = os.environ.get("SMTP_HOST", "smtp.gmail.com")
    port = int(os.environ.get("SMTP_PORT", "465"))

    attachment = Path(args.file)
    if not attachment.is_file():
        sys.exit(f"File not found: {attachment}")

    if args.dry_run:
        msg = build_message(user or "sender@example.com", recipients, args.subject,
                            args.body, attachment)
        print(f"Dry run: would send '{msg['Subject']}' with {attachment.name} "
              f"({attachment.stat().st_size:,} bytes) to {', '.join(recipients)}")
        return

    if not user or not password:
        sys.exit("Set SMTP_USER and SMTP_PASSWORD first (see the notes at the top of this file).")

    # Safe diagnostics (never prints the password itself).
    print(f"SMTP user looks like an email address: {'@' in user and '.' in user.split('@')[-1]}")
    print(f"Password: {len(password)} characters, letters only: {password.isalpha()}"
          f" (a Google App Password is 16 letters)")

    msg = build_message(user, recipients, args.subject, args.body, attachment)
    try:
        try:
            send(msg, host, port, user, password)
        except smtplib.SMTPServerDisconnected:
            if host == "smtp.gmail.com" and port == 465:
                print("Port 465 closed the connection; retrying on port 587 (STARTTLS).")
                send(msg, host, 587, user, password)
            else:
                raise
    except (smtplib.SMTPAuthenticationError, smtplib.SMTPServerDisconnected) as e:
        sys.exit(
            f"Login to {host} failed for {user} ({type(e).__name__}: {e}).\n"
            "Check that SMTP_PASSWORD is a Google App Password created while signed in "
            "as the SMTP_USER account, and that 2-Step Verification is on for that account."
        )
    print(f"Sent {attachment.name} to {', '.join(recipients)}")


if __name__ == "__main__":
    main()
