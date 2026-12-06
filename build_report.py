from reportlab.lib.pagesizes import A4
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, Table,
                                TableStyle, KeepTogether)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import mm
import argparse
import re
import os
from datetime import date

# Update RESEARCH_DATE whenever the opportunities below are refreshed.
RESEARCH_DATE = os.environ.get("RESEARCH_DATE", "6 December 2026")
GENERATED = date.today().strftime("%d %B %Y").lstrip("0")
OUTPUT = "Vivanet_Funding_and_Tenders_Report.pdf"

NAVY = colors.HexColor("#1F3A5F")
TEAL = colors.HexColor("#2A7F8E")
LIGHT = colors.HexColor("#EEF3F7")
AMBER = colors.HexColor("#FFF4E0")
AMBER_LINE = colors.HexColor("#E0A030")
GREY = colors.HexColor("#555555")

ss = getSampleStyleSheet()
body = ParagraphStyle("body", parent=ss["Normal"], fontName="Helvetica",
                      fontSize=10.5, leading=14.5, spaceAfter=6)
small = ParagraphStyle("small", parent=body, fontSize=9, leading=12, spaceAfter=0)
smallb = ParagraphStyle("smallb", parent=small, fontName="Helvetica-Bold",
                        textColor=colors.white)
h_title = ParagraphStyle("t", parent=body, fontName="Helvetica-Bold",
                         fontSize=21, leading=26, textColor=NAVY, spaceAfter=4)
h_sub = ParagraphStyle("s", parent=body, fontSize=11, textColor=GREY, spaceAfter=14)
h1 = ParagraphStyle("h1", parent=body, fontName="Helvetica-Bold", fontSize=15,
                    leading=19, textColor=NAVY, spaceBefore=16, spaceAfter=6)
h2 = ParagraphStyle("h2", parent=body, fontName="Helvetica-Bold", fontSize=11.5,
                    leading=15, textColor=TEAL, spaceBefore=8, spaceAfter=4)
bullet = ParagraphStyle("b", parent=body, leftIndent=12, bulletIndent=2, spaceAfter=3)


LINK_RE = re.compile(
    r"(?<![@\w/.-])((?:[a-z0-9-]+\.)+(?:com|org|net|gov|ke)(?:/[A-Za-z0-9_\-./]*[A-Za-z0-9_\-/])?)(?![\w-])")


def linkify(text):
    """Turn bare web addresses (e.g. icta.go.ke/tenders) into clickable links."""
    return LINK_RE.sub(
        lambda m: f'<a href="https://{m.group(1)}" color="#1F5FA8"><u>{m.group(1)}</u></a>', text)


def P(t, s=body):
    return Paragraph(linkify(t), s)


def bullets(items):
    return [Paragraph(linkify(i), bullet, bulletText="•") for i in items]


MONTHS = {m: i for i, m in enumerate(
    ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"], 1)}


def parse_date(text):
    """First 'd Mon yyyy' date in text, or None."""
    m = re.search(r"(\d{1,2})\s+([A-Za-z]{3})[a-z]*\.?\s+(\d{4})", re.sub("<[^>]+>", "", text))
    if not m or m.group(2).lower() not in MONTHS:
        return None
    return date(int(m.group(3)), MONTHS[m.group(2).lower()], int(m.group(1)))


def posted_closes(posted, closes):
    """Cell text showing when a tender was posted, when it closes and how long is left."""
    out = f'<font color="#5B6B7A">Posted: {posted}</font><br/>Closes: {closes}'
    p, c, today = parse_date(posted), parse_date(closes), parse_date(RESEARCH_DATE)
    notes = []
    if p and c:
        notes.append(f"open {(c - p).days} days")
    if c and today:
        left = (c - today).days
        if left < 0:
            notes.append("closed")
        elif left == 0:
            notes.append('<font color="#C0392B"><b>closes today</b></font>')
        elif left <= 7:
            notes.append(f'<font color="#C0392B"><b>{left} days left</b></font>')
        else:
            notes.append(f"{left} days left")
    if notes:
        out += f'<br/><font size="7" color="#5B6B7A">{", ".join(notes)}</font>'
    return out


def still_open(row):
    """False if the row's (posted, closes) tuple shows a closing date before RESEARCH_DATE."""
    today = parse_date(RESEARCH_DATE)
    for c in row:
        if isinstance(c, tuple) and len(c) == 2:
            closes = parse_date(c[1])
            if closes and today and closes < today:
                return False
    return True


def table(header, rows, widths):
    # Safety net: never show a tender that has already closed, even if last week's row was left in.
    if "Closes" in header:
        dropped = [r for r in rows if not still_open(r)]
        for r in dropped:
            print(f"Dropped closed item: {re.sub('<[^>]+>', '', str(r[0]))[:60]}")
        rows = [r for r in rows if still_open(r)]
        if not rows:
            rows = [["No open items this week."] + [""] * (len(header) - 1)]
    header = ["Posted / closes" if h == "Closes" else h for h in header]
    rows = [[posted_closes(*c) if isinstance(c, tuple) else c for c in r] for r in rows]
    data = [[P(h, smallb) for h in header]]
    data += [[P(c, small) for c in r] for r in rows]
    t = Table(data, colWidths=[w * mm for w in widths], repeatRows=1)
    style = [
        ("BACKGROUND", (0, 0), (-1, 0), NAVY),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#C8D3DD")),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
        ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
    ]
    for i in range(1, len(data)):
        if i % 2 == 0:
            style.append(("BACKGROUND", (0, i), (-1, i), LIGHT))
    t.setStyle(TableStyle(style))
    return t


def callout(title, text, bg=AMBER, line=AMBER_LINE):
    t = Table([[P(f"<b>{title}</b><br/>{text}", body)]], colWidths=[174 * mm])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), bg),
        ("LINEBEFORE", (0, 0), (0, -1), 3, line),
        ("LEFTPADDING", (0, 0), (-1, -1), 10),
        ("RIGHTPADDING", (0, 0), (-1, -1), 10),
        ("TOPPADDING", (0, 0), (-1, -1), 8),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    return t


def footer(canvas, doc):
    canvas.saveState()
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(GREY)
    canvas.drawString(18 * mm, 10 * mm,
                      f"Vivanet Solutions | Funding & Tender Opportunities | Research date: {RESEARCH_DATE}")
    canvas.drawRightString(192 * mm, 10 * mm, f"Page {doc.page}")
    canvas.restoreState()


s = []
s.append(P("Funding &amp; Tender Opportunities Report", h_title))
s.append(P(f"Prepared for Vivanet Solutions, Nairobi | Research date: {RESEARCH_DATE} | "
           f"Generated: {GENERATED}", h_sub))

s.append(P(
    "This report covers four areas that match Vivanet's services: donor funding "
    "(including funding for women-led businesses), UN procurement, software tenders and "
    "audiovisual (AV) tenders. Most of the funding currently on offer in Kenya targets "
    "startups, climate or agriculture, so the strongest openings for an established "
    "integrator are women-led programmes and supplier contracts paid for by donors, the UN "
    "and government. This week's new openings are mostly in software and security systems "
    "(Kenya Power, KenGen, EACC and several NGO supplier lists). Deadlines come from public notices and should be confirmed with the "
    "buyer or funder before you apply."))

s.append(callout(
    "Act Monday: Kenya Power security systems maintenance, mandatory pre-bid 8 Dec, 9:00 AM",
    "Tender KP1/9A.2/OT/042/SS/26-27 is a two-year service and maintenance contract for "
    "electronic security systems (CCTV and related) in the Northeastern and Mt. Kenya regions. "
    "The pre-bid meeting at Stima Plaza Auditorium on Tuesday 8 Dec, 9:00 to 10:00 AM is "
    "mandatory, and bids close Thursday 10 Dec at 10:00 AM. Download the documents from "
    "kplc.co.ke today. See Section 4."))
s.append(Spacer(1, 6))

# ---------------- Section 1
s.append(P("1. Donor funding (including women-led)", h1))
s.append(P(
    "Because Vivanet is women-led, it qualifies for women-in-tech programmes that a typical "
    "integrator could not apply to. The opportunities below are ranked by fit."))
s.append(table(
    ["Opportunity", "Funder", "Support", "Deadline", "Fit for Vivanet"],
    [
        ["Women in Tech Accelerator Kenya",
         "Standard Chartered Foundation; run by Village Capital and @iBizAfrica (Strathmore)",
         "Up to USD 10,000 equity-free grant, plus 12 weeks of training and mentorship",
         "Cohort 9 opened July 2026, with no deadline published. It has probably closed.",
         "<b>Strong.</b> It is for women-led, tech-enabled businesses headquartered in Kenya. "
         "Contact iBizAfrica now so you are on the list for Cohort 10."],
        ["Women Enterprise Fund (WEF)",
         "Government of Kenya",
         "KSh 50,000 to 750,000 <b>loans</b>, including LPO financing and bid bond loans",
         "Ongoing",
         "<b>Very practical.</b> This is a loan, not a grant, but it can pay for bid bonds and "
         "for delivering on the tenders in Sections 3 and 4."],
        ["Bayer Foundation Women Entrepreneurs Award 2027",
         "Bayer Foundation, with Impact Hub",
         "EUR 25,000 equity-free, plus 6 months of investment-readiness support",
         "25 Jan 2027",
         "<b>Conditional.</b> The business must address healthcare or food security, have "
         "revenue up to USD 1M and have been incorporated by 1 Dec 2025. You would need a "
         "health angle, such as telemedicine or video conferencing for hospitals."],
        ["Kenya Catalytic Jobs Fund: Scaling Innovative Tech and Digital Startups",
         "UK FCDO",
         "GBP 5,000 to 25,000 grants plus technical assistance",
         "18 Dec 2026 (the 2 Dec first-review date has passed)",
         "<b>Moderate.</b> Open to Kenyan-registered tech businesses that create jobs. Pitch a "
         "Vivanet software or Vivanet Care product that can scale and hire young people."],
        ["Africa Tech Summit Nairobi Investment Showcase",
         "Africa Tech Summit",
         "Investor access. This is not a grant.",
         "18 Dec 2026",
         "<b>Optional.</b> You would pitch in person in Nairobi on 10 to 11 Feb 2027."],
    ],
    [30, 32, 34, 26, 52]))
s.append(P("Watch list for 2027", h2))
s += bullets([
    "<b>Cartier Women's Initiative:</b> up to USD 100,000 for women-led impact businesses. "
    "The 2027 round closed on 16 Jun 2026, so expect the next call around mid-2027.",
    "<b>Aurora Tech Award (Africa):</b> equity-free grants for women tech founders. "
    "Applications open January 2027. It targets pre-seed and seed startups, so check whether "
    "Vivanet's stage fits.",
])
s.append(P(
    "<b>Recommendation:</b> Get in touch with the Women in Tech Accelerator team now. Line up "
    "WEF bid-bond financing so that cash for bid bonds never stops you bidding on a tender. "
    "Decide by early January whether a health-sector AV case is strong enough for the Bayer "
    "award."))

# ---------------- Section 2
s.append(P("2. UN requests for quotes and tenders", h1))
s.append(P(
    "I did not find an open UN request for AV or software in Nairobi on the research date. "
    "Most UN notices are filtered and sent out through the UN Global Marketplace (UNGM), "
    "which needs a login. The pipeline is still large and comes back regularly, so the "
    "aim is to get registered before the next round of requests."))
s.append(P("The big opportunity: rebuilding the UNON conference facilities", h2))
s += bullets([
    "UN member states approved a USD 265.6 million upgrade of the conference facilities at "
    "the UN Office at Nairobi (UNON). Construction is expected from the end of 2026, with "
    "completion in 2030.",
    "It will raise meeting capacity from about 2,000 to 9,000 people and add a 1,600-seat "
    "assembly hall. That means a lot of conference systems, AV and support work.",
    "UNON has already issued a Request for Information for <b>conference management "
    "systems and audio-visual technology services</b>, delivered as lease, maintenance and "
    "support. That is the same model as Vivanet Care.",
])
s.append(P("Recent UN purchases in Nairobi that show what they buy", h2))
s.append(table(
    ["Buyer", "Requirement", "Reference / status"],
    [
        ["UNON on behalf of UNEP",
         "Event management for the UN Environment Assembly: sound, LED screens, "
         "livestreaming, cameras, microphones and lighting",
         "Expression of interest; closed 6 Aug 2026"],
        ["WMO",
         "Computing and audiovisual conferencing equipment for RSMC Nairobi",
         "RFQ 2627-26; closed 16 Apr 2026"],
        ["UNOPS Kenya office",
         "Preventive maintenance of ICT equipment, Gigiri",
         "RFQ/2024/52983; awarded for USD 14,586"],
        ["UNOPS",
         "Supply and delivery of ICT equipment, Nairobi",
         "RFQ/2026/62899; awarded for USD 9,600 (Jun 2026)"],
        ["FAO (Kenya)",
         "Invitation to bid for IT equipment",
         "ITB 2026/558; listed 17 Nov 2026. Check UNGM for status."],
    ],
    [38, 88, 48]))
s.append(P("How to get on the UN supplier lists", h2))
s += bullets([
    "Register Vivanet on <b>ungm.org</b>. Most UN organisations need only Basic level. "
    "Higher-value contracts can need Level 1 or Level 2.",
    "In your registration, select the UN organisations based in Nairobi: UNON, UNEP, "
    "UN-Habitat, UNOPS, UNDP, UNICEF, WMO and FAO.",
    "Tag your products with the UN product codes (UNSPSC): 45111900 (phone and video "
    "conference equipment), 45111901 and 45111902 (audio and video conferencing systems) "
    "and 43230000 (software). Add the codes for surveillance and CCTV equipment too.",
    "UNOPS takes bids only through its eSourcing system, which you reach from UNGM.",
    "Also check embassy requests for quotes. For example, the US Embassy in Nairobi posts "
    "RFQs at ke.usembassy.gov, and in 2025 the British High Commission tendered a CCTV "
    "contract worth about GBP 95,600.",
])

# ---------------- Section 3
s.append(P("3. Software and systems opportunities", h1))
s.append(P(
    "This week's scan went beyond the ICT Authority to counties, state corporations, Saccos, "
    "NGOs, universities and donor programmes. The clearest pattern: Saccos and counties are "
    "buying core banking, ERP, revenue and asset systems, and several private and NGO buyers "
    "are opening supplier registration for 2027 right now."))

s.append(P("3a. Open software tenders outside the ICT Authority", h2))
s.append(table(
    ["Buyer", "Requirement", "Closes", "Fit / action"],
    [
        ["Nairobi City County Government",
         "Supply, installation and customisation of an asset management system, plus asset "
         "verification and tagging",
         ("not confirmed", "<b>7 Dec 2026</b>"),
         "<b>Strong:</b> custom system build with field work. Get documents now."],
        ["County Government of Makueni",
         "Integrated County Revenue Management Information System (CRMIS): configuration, "
         "integration, data migration, POS devices, support",
         ("6 Nov 2026", "Not confirmed; see tender document on makueni.go.ke"),
         "<b>Strong:</b> confirm the closing date today; clarifications already issued."],
        ["Kenya Power",
         "Security Orchestration, Automation and Response (SOAR) solution "
         "(KP1/9A.2/OT/011/ICT/26-27)",
         ("not confirmed", "15 Dec 2026, 10:00 AM"),
         "Partner with a SOAR vendor; Vivanet integrates and supports."],
        ["KenGen",
         "Renewal of Microsoft 365 licences (KGN-ICT-033-2026); Exinda and PhoneXone "
         "licences and HA firewalls in the same notice",
         ("not confirmed", "8 Dec 2026, 2:00 PM (others to 10 Dec)"),
         "<b>Good:</b> M365/Teams licensing fits the unified communications offer."],
        ["Ethics and Anti-Corruption Commission (EACC)",
         "Intelligent Case Management System (ICMS), 2 lots: investigations and chain of "
         "custody modules (EACC/183/RFP/0081/2026-27); core and reporting modules "
         "(EACC/183/RFP/0082/2026-27). Extended EOI",
         ("10 Nov 2026", "<b>9 Dec 2026</b> (new closing date)"),
         "<b>Strong:</b> custom software build. Submit on the e-GP portal; queries to "
         "supply-chain@integrity.go.ke."],
        ["Kenya Power",
         "Air-gapped backup solution (KP1/9A.2/OT/044/ICT/26-27) and cyber security devices "
         "(KP1/9A.2/OT/045/ICT/26-27)",
         ("4 Dec 2026", "18 Dec 2026, 10:00 AM (devices 10:30 AM)"),
         "<b>Possible:</b> supply and integration with an OEM partner. Documents on kplc.co.ke."],
        ["KenGen",
         "Dell server and storage maintenance (KGN-ICT-029-2026), Red Hat licences (030), "
         "air-gap backup upgrade (031), VMware licences (032), backup support (039)",
         ("1 Dec 2026", "14 Dec 2026, 10:00 AM (032 and 039 at 2:00 PM)"),
         "<b>Possible:</b> licensing and support; 030 and 039 are for citizen contractors. "
         "Confirm on kengen.co.ke."],
        ["Buyer not shown on listing",
         "Enterprise digital forensic acquisition, imaging and evidence management solution, "
         "3-year framework",
         ("2 Dec 2026", "11 Dec 2026"),
         "<b>Possible:</b> partner-led. Identify the buyer via tenderskenya.co.ke."],
    ],
    [34, 66, 34, 40]))

s.append(P("3b. ICT Authority and World Bank (KDEAP) software tenders", h2))
s.append(table(
    ["Reference", "Tender", "Closes", "Fit"],
    [
        ["KE-ICTA-571747-NC-RFP",
         "Enhancement of the Smart Academy portal as Kenya's national digital skills marketplace",
         ("10 Nov 2026", "22 Dec 2026"), "Good: portal development"],
        ["KE-ICTA-571739-NC-RFP",
         "Integrated government resource platform, in 3 lots",
         ("11 Nov 2026", "23 Dec 2026, 10:00 AM"),
         "Large: physical submission only; bid security KES 7M to 12M per lot. Partner or JV"],
        ["KE-ICTA-571743-NC-RFP",
         "Hardware, analyst compute and SOC security software for the Government Security "
         "Operations Centre",
         ("18 Nov 2026", "7 Jan 2027, 10:00 AM"), "Bid with a partner (joint venture)"],
        ["KE-ICTA-580413-NC-RFB",
         "Automation of marriage registration, divorce case management and adoption services "
         "for the Attorney General, integrated with eCitizen",
         ("17 Nov 2026", "14 Jan 2027, 10:00 AM"),
         "Strong: custom software build. A notice copy is marked cancelled; confirm status"],
        ["KE-ICTA-580395-GO-RFB",
         "Four 100G enterprise bandwidth managers and a high-capacity NAT router",
         ("17 Nov 2026", "11 Jan 2027, 10:00 AM"), "Possible: network supply with an OEM"],
    ],
    [40, 70, 32, 32]))

s.append(P("3c. Get on approved supplier lists (private sector, NGOs, universities)", h2))
s.append(P(
    "Many private buyers only invite registered suppliers to bid. These registrations are "
    "open now and include software or ICT categories."))
s.append(table(
    ["Organisation", "Software / ICT categories", "Closes", "How"],
    [
        ["National Fund for the Disabled of Kenya",
         "Computers, computer software and accessories (ADM/2/2026)",
         ("27 Nov 2026", "8 Dec 2026, 12:00 noon"), "Prequalification 2027-2029; fee KES 2,000"],
        ["Mwito DT Sacco",
         "Supply and maintenance of software: core banking, ERP, HR, Microsoft Office, antivirus "
         "(MWS/06); software and licences (MWS/08)",
         ("not confirmed", "9 Dec 2026, 12:00 noon"), "Fee KES 2,000"],
        ["HIAS Kenya (NGO)",
         "ICT equipment supply and maintenance (HIAS/01/2027); security equipment installation "
         "and maintenance (HIAS/05/2027)",
         ("not confirmed", "6 Dec 2026"), "KES 2,000 per category; request the form by email (address in the HIAS notice)"],
        ["SNV Kenya (NGO)",
         "Supplier prequalification 2027-2028; check the ICT categories",
         ("25 Nov 2026", "11 Dec 2026, 10:00 PM"), "KES 3,000 per category via TenderSure"],
        ["K-Unity Sacco",
         "Supplier prequalification for 2027; categories on k-unity website",
         ("not confirmed", "14 Dec 2026, 5:00 PM"), "Fee KES 1,000"],
        ["BOMA (NGO)",
         "Supplier prequalification 2027-2029, 41 categories; check for ICT and events",
         ("2 Dec 2026", "15 Dec 2026, 10:00 PM"), "KES 3,000 per category via TenderSure"],
        ["School Equipment Production Unit (SEPU)",
         "Registration of suppliers 2026/27 to 2028/29; categories not shown on listing",
         ("not confirmed", "15 Dec 2026, 10:00 AM"), "See tenderyetu.com listing"],
        ["Strathmore University",
         "119 categories of goods and services, 2027-2029; check ICT and software",
         ("not confirmed", "17 Dec 2026, 10:00 PM"), "Online prequalification"],
    ],
    [38, 70, 36, 30]))

s.append(P("3d. Recently closed: who is buying software (follow up for awards and re-tenders)", h2))
s += bullets([
    "<b>Saccos:</b> Mhasibu DT Sacco (Microsoft Dynamics 365 ERP, mobile banking app and USSD, "
    "closed 10 Nov) and Ardhi Sacco (core banking system, closed 20 Nov). Saccos are an "
    "active, fast-deciding buyer group for core banking, ERP and mobile apps.",
    "<b>State corporations:</b> KEBS (laboratory information management system and Sage X3 "
    "ERP upgrade, closed 20 Nov) and the Women Enterprise Fund (lending management system: "
    "supply, integration, hosting and support, closed 3 Dec). Ask for the shortlist and "
    "watch for re-tenders.",
    "<b>Apps and LMS:</b> Kenya Ports Authority (mobile application maintenance and support, "
    "closed 3 Dec) and Amref Health Africa (LMS restoration and upgrade consultancy, closed "
    "2 Dec). Ask both who won and offer support capacity.",
    "<b>Counties:</b> Nyamira County has advertised its revenue collection and management "
    "system twice (Sep and Nov 2026), a sign it may come back again.",
])
s.append(P(
    "<b>Tip:</b> software tenders from Saccos, banks and NGOs are often advertised only through "
    "TenderSure, tenderyetu.com or the organisation's own website, not on the government "
    "portal. Register on TenderSure and set alerts for \"system\", \"ERP\", \"core banking\" "
    "and \"portal\"."))

s.append(P("3e. Web, apps, data, automation and digital solutions", h2))
s.append(P(
    "Websites and portals, mobile apps, LMS and e-learning, data dashboards, records "
    "digitisation, AI and process automation. Where a buyer also needs a training room, "
    "studio or control room, bundle Vivanet's AV work into the bid."))
s.append(table(
    ["Buyer", "Requirement", "Closes", "Fit / action"],
    [
        ["Buyer not shown on listing",
         "Expression of interest: ERP system solution and implementation services",
         ("4 Dec 2026", "11 Dec 2026"),
         "<b>Good:</b> ERP implementation. Find the buyer via tenderskenya.co.ke."],
        ["Buyer not shown on listing (political parties register)",
         "Upgrade and enhancement of the Integrated Political Parties Management System (IPPMS) "
         "ahead of the 2027 General Elections (RFP)",
         ("4 Dec 2026", "17 Dec 2026"),
         "<b>Good:</b> MIS upgrade with a hard election deadline."],
        ["ICT Authority (KDEAP)",
         "Government Electronic Document and Records Management System (GEDRMS) and "
         "digitisation of manual records, in 6 lots",
         ("not confirmed", "12 Jan 2027"),
         "<b>Strong:</b> systems plus data/digitisation; bid for the lots you can deliver."],
        ["ICT Authority (KDEAP)",
         "Enhancement of the Smart Academy portal (KE-ICTA-571747-NC-RFP)",
         ("10 Nov 2026", "22 Dec 2026"),
         "<b>Good:</b> learning portal build (also in 3b)."],
    ],
    [36, 66, 36, 36]))
s += bullets([
    "<b>AI and process automation:</b> Kenya Re bought an agentic AI automation system with "
    "RPA (KRC/2026/2763/169, closed 4 Aug 2026) after an earlier RPA-with-AI tender "
    "(KRC/2025/2582/202). Insurers and state corporations are now buying automation; watch "
    "for follow-on and support contracts.",
    "<b>LMS and e-learning:</b> ARIPO (LMS development EOI via the Kenya Industrial Property "
    "Institute, June 2026), UNICEF Kenya (digital learning and AI literacy partner, Aug "
    "2026) and Fairtrade Africa (online learning app with M-Pesa payments, Sep 2026).",
    "<b>Websites:</b> website design, hosting and maintenance is a standard category in state "
    "corporation supplier registrations (e.g. Kenya Development Corporation B14, Kenya Space "
    "Agency B19). These open mostly between June and August.",
])

# ---------------- Section 4
s.append(P("4. Audiovisual, CCTV and event AV tenders", h1))
s.append(P("Open now", h2))
s.append(table(
    ["Buyer", "Requirement", "Closes", "Action"],
    [
        ["Kenya Power",
         "Two years' service and maintenance of electronic security systems, Northeastern and "
         "Mt. Kenya regions (KP1/9A.2/OT/042/SS/26-27)",
         ("2 Dec 2026", "<b>10 Dec 2026, 10:00 AM</b>"),
         "<b>Strong CCTV fit.</b> Mandatory pre-bid 8 Dec, 9:00 AM, Stima Plaza."],
        ["Buyer not shown on listing",
         "Comprehensive maintenance of an Alcatel UC IP PABX (Release 100.1), one year, "
         "renewable up to three years",
         ("30 Nov 2026", "11 Dec 2026"),
         "<b>Good:</b> unified communications support. Find buyer via tenderskenya.co.ke."],
        ["Kenyatta International Convention Centre (KICC)",
         "Comprehensive servicing and maintenance of ICT, network, data centre and AV "
         "equipment",
         ("10 Nov 2026", "Not confirmed"),
         "Check kicc.co.ke. A strong fit for Vivanet Care."],
        ["Diamond Trust Bank (DTB)",
         "Supplier prequalification 2026-2028, including audio-visual equipment (No. 13), "
         "telecom/PABX (No. 14) and ICT equipment (No. 9)",
         ("not confirmed", "16 Dec 2026, 10:00 PM"),
         "Register in all three categories."],
    ],
    [34, 70, 36, 34]))
s.append(P("Buyers who come back regularly (track for the next round)", h2))
s.append(table(
    ["Buyer", "Recent requirement", "Reference"],
    [
        ["Jhpiego Kenya",
         "Supplier list 2027-2028: AV and video conferencing, CCTV, IT and software licences, "
         "events (closed 30 Nov 2026)",
         "NAI-A13, A8, A14, A3"],
        ["State House (Executive Office of the President)",
         "Framework agreement for audio visual and sound services, used as and when "
         "required, 2026 to 2028",
         "SH/FA/002/2026-2028"],
        ["Central Bank of Kenya",
         "Video walls and interactive screens (closed 10 Aug 2026); AV system upgrade "
         "(closed 26 Mar 2026)",
         "CBK/007/2026-2027; CBK/098/2025-2026"],
        ["Murang'a University of Technology",
         "Supply and installation of sound, video and conferencing equipment",
         "MUT/T 06/2025-2026"],
        ["Kenya Space Agency",
         "Supplier registration, including AV production and public address (closed 12 Aug 2026)",
         "KSA/B1/2026-2028"],
        ["State Department for Housing",
         "CCTV framework for Affordable Housing estates, 2026 to 2029",
         "TENDER/HUD/011/2026"],
        ["Kenya Re",
         "CCTV control room and incident desk services (closed Aug 2026)",
         "KRC/2026/2725/249"],
    ],
    [44, 86, 44]))
s.append(Spacer(1, 4))
s.append(P(
    "<b>Tip:</b> Kenyan public bodies usually open supplier registration between June and "
    "August, ahead of the financial year that starts in July. Put that window in the "
    "calendar so Vivanet is prequalified with CBK, KICC, State House, the universities and "
    "the county assemblies."))

# ---------------- Next steps
s.append(Spacer(1, 6))
s.append(KeepTogether([callout(
    "Next steps, by priority",
    "1. Mon 7 Dec: download Kenya Power security systems tender; attend the mandatory pre-bid "
    "on 8 Dec, 9:00 AM; bid by 10 Dec, 10:00 AM.<br/>"
    "2. By 8 Dec: decide on EACC ICMS (9 Dec, e-GP) and file NFDK (8 Dec noon) and Mwito "
    "Sacco (9 Dec).<br/>"
    "3. By 11 Dec: SNV prequalification, the ERP EOI and the Alcatel PABX tender; then "
    "K-Unity (14 Dec), BOMA (15 Dec), DTB (16 Dec), Strathmore (17 Dec).<br/>"
    "4. By 14 Dec: decide on KenGen licensing and support (14 Dec) and the IPPMS upgrade "
    "(17 Dec); apply to the Kenya Catalytic Jobs Fund by 18 Dec.<br/>"
    "5. Before 22 Dec: submit the ICTA Smart Academy proposal and choose GEDRMS lots "
    "(12 Jan); register on UNGM.",
    bg=LIGHT, line=TEAL)]))

s.append(P("Sources", h2))
src = ParagraphStyle("src", parent=small, textColor=GREY, spaceAfter=2)
for line in [
    "Kenya Power (security systems, backup, cyber devices), KenGen ICT and EACC ICMS notices: MyGov "
    "weekly of 1 Dec 2026 on gaa.go.ke; kplc.co.ke; kengen.co.ke",
    "ERP EOI, IPPMS, Alcatel PABX and digital forensics listings: tenderskenya.co.ke (IT category)",
    "BOMA, SEPU, SNV and NFDK prequalifications: tenderyetu.com; HIAS Kenya: freehire.me listing",
    "ICTA IGRP RFP (KE-ICTA-571739-NC-RFP): tenders.go.ke; ICTA notices: MyGov 17 Nov 2026 on gaa.go.ke",
    "Jhpiego Kenya tender listing: tenderyetu.com (posted 18 Nov 2026)",
    "ICT Authority open tenders: icta.go.ke/tenders; KDEAP notices: tenderyetu.com",
    "Nairobi County asset management system: tenderskenya.co.ke; Makueni CRMIS: makueni.go.ke",
    "Kenya Power SOAR and KenGen M365 tenders: tenderyetu.com (posted 24 Nov 2026)",
    "Supplier prequalifications (NFDK, Mwito Sacco, SNV, K-Unity, DTB, Strathmore): tenderyetu.com",
    "Recently closed (Mhasibu, Ardhi Sacco, KEBS, Women Enterprise Fund, Nyamira): tenderyetu.com; "
    "tenderskenya.co.ke; gaa.go.ke",
    "Amref LMS consultancy: tenderimpulse.com listing; amref.org/tenders",
    "KPA mobile app support: tenderskenya.co.ke; ICTA GEDRMS: gaa.go.ke; Kenya Re AI/RPA: kenyare.co.ke",
    "LMS and e-learning buyers: kipi.go.ke/tenders; techreviewafrica.com; ngojobsinafrica.com",
    "Women in Tech Accelerator Kenya Cohort 9: opportunitydesk.org; msmeafricaonline.com",
    "Women Enterprise Fund: grantedai.com listing (Government of Kenya)",
    "Bayer Foundation Women Entrepreneurs Award 2027: africanfundingbestie.substack.com; "
    "bayerfoundation-wea.com; globalsouthopportunities.com (6 Dec 2026)",
    "Kenya Catalytic Jobs Fund call: ACDI/VOCA RFP (Nov 2026); fundsforngos.org",
    "UNON conference facilities project: unon.org; the-star.co.ke; news.un.org",
    "UNON AV RFI: un.org/Depts/ptd (RFI 22472); UNEA EOI: ungm.org notice 306493",
    "WMO RFQ 2627-26: ungm.org notice 296271; UNOPS awards: ungm.org",
    "UNGM registration levels: UNGM vendor registration guide",
    "State House tender SH/FA/002/2026-2028: president.go.ke; CBK tenders: centralbank.go.ke",
    "KICC AV maintenance notice: globaltenders.com; other AV/CCTV notices: mut.ac.ke, "
    "housingandurban.go.ke, kenyare.co.ke, tenderyetu.com",
]:
    s.append(P(line, src))

parser = argparse.ArgumentParser(description="Build the Vivanet funding and tender PDF report.")
parser.add_argument("--output", default=OUTPUT, help="PDF file to write (default: %(default)s)")
args = parser.parse_args()

doc = SimpleDocTemplate(args.output,
                        pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm,
                        topMargin=16 * mm, bottomMargin=18 * mm,
                        title="Vivanet Solutions - Funding & Tender Opportunities",
                        author="Prepared for Vivanet Solutions")
doc.build(s, onFirstPage=footer, onLaterPages=footer)
print(f"Wrote {args.output} (research date {RESEARCH_DATE}, generated {GENERATED})")
