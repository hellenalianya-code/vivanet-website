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
RESEARCH_DATE = os.environ.get("RESEARCH_DATE", "13 December 2026")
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
    "and government. This week's new openings are mostly in security software, data centre "
    "and network supply (KRA, CBK, the Judiciary, Kenya Power, KNH), a CRM system at Kenya Re "
    "and a hospital queue, biometric and CCTV system in Kisii reserved for AGPO firms. "
    "Deadlines come from public notices and should be confirmed with the "
    "buyer or funder before you apply."))

s.append(callout(
    "Act this week: Diamond Trust Bank supplier prequalification closes Wed 16 Dec, 10:00 PM",
    "DTB's 2026-2028 supplier list includes audio-visual equipment (No. 13), telecom/PABX "
    "(No. 14) and ICT equipment (No. 9), with a reduced KES 2,000 fee per category for "
    "women-owned firms. Apply online through TenderSure. Right behind it: the Kenya Catalytic "
    "Jobs Fund grant call (18 Dec, 11:59 PM) and the Kisii Teaching and Referral Hospital "
    "queue, biometric and IP CCTV tender (18 Dec, 11:00 AM, AGPO). See Sections 1, 3c and 4."))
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
         "25 Jan 2027 (window opened 24 Nov 2026)",
         "<b>Conditional.</b> The business must address healthcare or food security, have "
         "revenue up to USD 1M and have been incorporated by 1 Dec 2025. You would need a "
         "health angle, such as telemedicine or video conferencing for hospitals."],
        ["Kenya Catalytic Jobs Fund (RFP KCJF-26-001, issued 19 Nov 2026)",
         "UK FCDO; managed by ACDI/VOCA",
         "GBP 3,600 to 25,000 milestone grants plus technical assistance. Four workstreams, "
         "including Scaling Tech and Digital Startups and Women in Science and Technology",
         "18 Dec 2026, 11:59 PM EAT (rolling review; may close early)",
         "<b>Moderate to strong.</b> Kenyan-registered firms; one workstream per venture. Apply "
         "by email (kcjfgrants@gmail.com) with the form, budget and registration proof."],
        ["KCJF investor nominations",
         "UK FCDO (KCJF), with UK-Kenya Tech Hub",
         "Deal-closing technical assistance; possible support to attend Africa Tech Summit",
         "30 Dec 2026",
         "<b>Only via an investor.</b> Angels and early-stage VCs nominate startups. Useful "
         "only if Vivanet is talking to an investor."],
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
    "<b>Recommendation:</b> Decide by 16 Dec whether to apply to the Kenya Catalytic Jobs Fund "
    "under the Women in Science and Technology or digital startups workstream (closes 18 Dec). "
    "Get in touch with the Women in Tech Accelerator team about Cohort 10. Line up "
    "WEF bid-bond financing so that cash for bid bonds never stops you bidding on a tender. "
    "Decide by early January whether a health-sector AV case is strong enough for the Bayer "
    "award."))

# ---------------- Section 2
s.append(P("2. UN requests for quotes and tenders", h1))
s.append(P(
    "I did not confirm an open UN request for AV or software in Nairobi on UNGM on the research "
    "date (UNGM listings need a login). Two Nairobi media leads appear on the asch.africa "
    "tender tracker and should be checked on UNGM: FAO Kenya's long-term agreement for "
    "photography and videography (2026/619/620, closes 18 Dec, 12:00) and a UNOPS flagship "
    "documentary and multimedia package (RFQ/2026/65793, closes 15 Dec, 10:00). "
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
    "NGOs, universities and donor programmes. The clearest pattern this week: KRA, CBK, the "
    "Judiciary and Kenya Power are buying security software, servers and network gear before "
    "the January budget review, mostly as OEM-partner bids, while Kenya Re and the political "
    "parties registrar want business systems built or upgraded."))

s.append(P("3a. Open software tenders outside the ICT Authority", h2))
s.append(table(
    ["Buyer", "Requirement", "Closes", "Fit / action"],
    [
        ["KenGen",
         "Dell server and storage maintenance (KGN-ICT-029-2026), Red Hat licences (030), "
         "air-gap backup upgrade (031), VMware licences (032), backup support (039)",
         ("1 Dec 2026", "<b>14 Dec 2026, 10:00 AM</b> (032 and 039 at 2:00 PM)"),
         "Only if documents are ready; 030 and 039 are for citizen contractors."],
        ["Kenya Power",
         "Security Orchestration, Automation and Response (SOAR) solution "
         "(KP1/9A.2/OT/011/ICT/26-27)",
         ("not confirmed", "15 Dec 2026, 10:00 AM"),
         "Partner with a SOAR vendor; Vivanet integrates and supports."],
        ["Kenya Revenue Authority",
         "One-year subscriptions: secret management (KRA/934/0019/2026-27), network detection "
         "and response (0021) and database activity monitoring (0022)",
         ("not confirmed", "16 Dec 2026"),
         "<b>Possible:</b> security software resale with an OEM partner."],
        ["Buyer not shown on listing",
         "Secure Access Service Edge (SASE) and Zero Trust Network Access subscription renewal (RFQ)",
         ("3 Dec 2026", "17 Dec 2026"),
         "<b>Possible:</b> licensing. Find the buyer via tenderskenya.co.ke."],
        ["The Judiciary",
         "Cloud servers and storage (JUD/OT/014/2026-2027) and servers (JUD/OT/015/2026-2027): "
         "supply, testing and commissioning",
         ("not confirmed", "17-18 Dec 2026 (listings differ)"),
         "<b>Possible:</b> OEM-partner bid. Confirm the date on the Judiciary notice."],
        ["Kenya Power",
         "Air-gapped backup solution (KP1/9A.2/OT/044/ICT/26-27) and cyber security devices "
         "(KP1/9A.2/OT/045/ICT/26-27)",
         ("4 Dec 2026", "18 Dec 2026, 10:00 AM (devices 10:30 AM)"),
         "<b>Possible:</b> OEM partner. A tenderyetu.com listing shows 14 Jan 2027; confirm on kplc.co.ke."],
        ["Kisii Teaching and Referral Hospital (Kisii County)",
         "Wireless and structured network and endpoint security (KTRH/T/03/2026_2027); "
         "servers, virtualisation, printing and ICT accessories (KTRH/T/04/2026_2027)",
         ("not confirmed", "18 Dec 2026"),
         "<b>Good:</b> pairs with the KTRH CCTV and queue system tender in Section 4."],
        ["Kenya Reinsurance Corporation",
         "Cloud-based AML/CFT/CPF screening solution, software as a service (KRC/2026/2994/590)",
         ("not confirmed", "22 Dec 2026"),
         "<b>Possible:</b> SaaS resale and integration with a compliance vendor."],
        ["Central Bank of Kenya",
         "SAN directors, software and support (CBK/073/2026-2027) and Cisco ACI network fabric "
         "(CBK/075/2026-2027) for the Tier IV data centre",
         ("not confirmed", "22 Dec 2026"),
         "<b>Possible:</b> specialist; bid only with a Cisco or storage partner."],
        ["Kenyatta National Hospital",
         "Network switches and wireless access points (KNH/T/93/2026-2027)",
         ("not confirmed", "30 Dec 2026"),
         "<b>Good:</b> network supply and installation."],
        ["Kenya Power",
         "Additional PAM licences (OT/033, 6 Jan), Active Directory self-service (OT/038, 8 Jan) "
         "and Fortinet licence renewal (OT/41, 14 Jan)",
         ("not confirmed", "6 Jan 2027 (others 8 and 14 Jan)"),
         "<b>Possible:</b> licensing with OEM partners."],
        ["KenGen",
         "Two-year frameworks for ICT handheld devices (KGN-ICT-040-2026) and laptops, "
         "desktops and UPS units (KGN-ICT-041-2026)",
         ("not confirmed", "18 Jan 2027"),
         "<b>Good:</b> frameworks give repeat orders. Documents on kengen.co.ke."],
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
         "Strong: custom software build. Status unclear: one listing shows it closed 2 Dec; confirm with ICTA"],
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
        ["Buyer not shown on listing",
         "Supplier prequalification for 2027: categories include audio-visual, software and "
         "licences, security and surveillance, events management and website development",
         ("13 Nov 2026", "<b>14 Dec 2026</b>"), "Find the buyer via tenderskenya.co.ke today"],
        ["K-Unity Sacco",
         "Supplier prequalification for 2027; categories on k-unity website",
         ("not confirmed", "14 Dec 2026, 5:00 PM"), "Fee KES 1,000"],
        ["BOMA (NGO)",
         "Supplier prequalification 2027-2029, 41 categories; check for ICT, events and "
         "website maintenance",
         ("2 Dec 2026", "15 Dec 2026, 10:00 PM"), "KES 3,000 per category via TenderSure"],
        ["School Equipment Production Unit (SEPU)",
         "Registration of suppliers 2026/27 to 2028/29; categories not shown on listing",
         ("not confirmed", "15 Dec 2026, 10:00 AM"), "See tenderyetu.com listing"],
        ["Strathmore University",
         "119 categories of goods and services, 2027-2029; check ICT and software",
         ("not confirmed", "17 Dec 2026, 10:00 PM"), "Online prequalification"],
        ["Buyer not shown on listing",
         "Prequalification of suppliers of goods, services and works, 2027-2029",
         ("26 Nov 2026", "19 Dec 2026"), "Check categories via tenderskenya.co.ke"],
    ],
    [38, 70, 36, 30]))

s.append(P("3d. Recently closed: who is buying software (follow up for awards and re-tenders)", h2))
s += bullets([
    "<b>Closed this week:</b> Nairobi City County asset management system (7 Dec), KenGen "
    "Microsoft 365 renewal (8 Dec), EACC Intelligent Case Management System (9 Dec), an ERP "
    "solution EOI and an Alcatel IP PABX maintenance contract (11 Dec), and TradeMark Africa's "
    "enterprise CRM build (PRQ20260399, 7 Dec). Ask each buyer for the outcome.",
    "<b>Supplier lists that closed:</b> Yetu DT Sacco (software, CCTV and events categories, "
    "2 Dec), HIAS Kenya (6 Dec), National Fund for the Disabled (8 Dec), Mwito DT Sacco (9 "
    "Dec) and SNV Kenya (11 Dec). If Vivanet applied, watch for the results.",
    "<b>Makueni County</b> revenue management system (CRMIS): the closing date was never "
    "confirmed. Call the county procurement office before assuming it has closed.",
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
        ["Ministry of Labour, State Dept for Children Services (World Bank KSEIP-2)",
         "Programme website for NICHE (KE-MOLSP-572314-CS-QCBS) and NICHE MIS and adoption "
         "platform enhancement (KE-MOLSP-561184-CS-QCBS)",
         ("9 Dec 2026", "16 Dec 2026, 11:00 AM"),
         "<b>Individual consultants only:</b> a Vivanet developer could apply in their own "
         "name. Email pscs@socialprotection.go.ke."],
        ["Office of the Registrar of Political Parties (ref. ORPP/OT/02/2026-2027)",
         "Upgrade and enhancement of the Integrated Political Parties Management System (IPPMS) "
         "ahead of the 2027 General Elections (RFP)",
         ("4 Dec 2026", "17 Dec 2026"),
         "<b>Good:</b> MIS upgrade with a hard election deadline."],
        ["Kenya Reinsurance Corporation",
         "Supply, installation, commissioning and maintenance of a CRM system "
         "(KRC/2026/3006/600)",
         ("not confirmed", "22 Dec 2026, 10:00 AM"),
         "<b>Strong:</b> CRM build or configuration; tender security KES 600,000; demo stage."],
        ["ICT Authority (KDEAP)",
         "Enhancement of the Smart Academy portal (KE-ICTA-571747-NC-RFP)",
         ("10 Nov 2026", "22 Dec 2026"),
         "<b>Good:</b> learning portal build (also in 3b)."],
        ["ICT Authority (KDEAP)",
         "Government Electronic Document and Records Management System (GEDRMS) and "
         "digitisation of manual records, in 6 lots",
         ("not confirmed", "12 Jan 2027"),
         "<b>Strong:</b> systems plus data/digitisation; bid for the lots you can deliver."],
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
         "Maintenance of electronic security systems, Northern East region "
         "(KPI/9A.2/OT/006/NM/26-27) and Mount Kenya region (OT/007/NM/26-27)",
         ("1 Dec 2026", "16 Dec 2026, 10:00 AM"),
         "<b>Only if Vivanet attended</b> the mandatory pre-bid on 8 Dec; otherwise track for next round."],
        ["NG-CDF Board",
         "Supply and delivery of cameras (NG-CDFB/ONT/009/2026-2027)",
         ("not confirmed", "16 Dec 2026, 10:00 AM"),
         "<b>Possible:</b> reserved for AGPO groups. Check camera type in the document."],
        ["ICT Authority",
         "Event management for the National ICT Summit (listed on asch.africa; not confirmed "
         "on icta.go.ke)",
         ("not confirmed", "16 Dec 2026, 11:00 AM"),
         "<b>Good event AV fit.</b> Confirm with ICTA before preparing a bid."],
        ["Diamond Trust Bank (DTB)",
         "Supplier prequalification 2026-2028, including audio-visual equipment (No. 13), "
         "telecom/PABX (No. 14) and ICT equipment (No. 9)",
         ("27 Nov 2026", "<b>16 Dec 2026, 10:00 PM</b>"),
         "Register in all three categories via TenderSure."],
        ["Kisii Teaching and Referral Hospital (Kisii County)",
         "Digital patient queue and flow management, biometric staff data capture, time and "
         "attendance, and IP CCTV surveillance: supply, installation, integration, training "
         "(KTRH/T/02/2026_2027)",
         ("not confirmed", "<b>18 Dec 2026, 11:00 AM</b>"),
         "<b>Strong:</b> CCTV plus software in one bid. Reserved for AGPO groups (women qualify)."],
        ["MEDA (LEGEND project)",
         "Production of a documentary film and multimedia package (RFP)",
         ("not confirmed", "4 Jan 2027"),
         "<b>Possible:</b> video production; bid with a film partner."],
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
        ["Kenya Power",
         "Electronic security systems maintenance by region (several rounds, closed 10 Dec "
         "and 16 Dec 2026; pre-bid meetings are mandatory)",
         "KP1/9A.2/OT/042/SS/26-27; KPI/9A.2/OT/006-007/NM/26-27"],
        ["Kenyatta International Convention Centre (KICC)",
         "Servicing and maintenance of ICT, network, data centre and AV equipment (posted 10 "
         "Nov 2026; closing date not confirmed)",
         "See kicc.co.ke"],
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
    "1. Mon 14 Dec: find the buyer of the 2027 prequalification closing 14 Dec (AV, software, "
    "CCTV, events, web) and file K-Unity Sacco (14 Dec, 5 PM); then BOMA and SEPU by 15 Dec.<br/>"
    "2. By 16 Dec, 10 PM: submit DTB prequalification (AV, PABX, ICT) on TenderSure; confirm "
    "the ICTA ICT Summit event tender (16 Dec, 11 AM); decide on the IPPMS upgrade (17 Dec).<br/>"
    "3. By 18 Dec: bid the Kisii hospital queue, biometric and IP CCTV tender (11 AM, AGPO) and "
    "apply to the Kenya Catalytic Jobs Fund (11:59 PM); Strathmore prequalification by 17 Dec.<br/>"
    "4. By 22 Dec: Kenya Re CRM bid (10 AM, KES 600,000 tender security) and the ICTA Smart "
    "Academy proposal; check KNH network (30 Dec).<br/>"
    "5. Before Christmas: choose GEDRMS lots (12 Jan), line up WEF bid-bond finance, check FAO "
    "and UNOPS media notices on UNGM.",
    bg=LIGHT, line=TEAL)]))

s.append(P("Sources", h2))
src = ParagraphStyle("src", parent=small, textColor=GREY, spaceAfter=2)
for line in [
    "Kenya Power security maintenance, air-gapped backup and GPS notices: tenderyetu.com "
    "(posted 1 Dec 2026); kplc.co.ke",
    "KRA, CBK, Judiciary, KNH, KenGen, Kenya Re CRM and AML, Kisii KTRH and NG-CDF listings: "
    "kamatatender.co.ke (ICT trade list, read 13 Dec 2026)",
    "IPPMS, SASE/ZTNA, MEDA documentary and prequalification listings: tenderskenya.co.ke",
    "KSEIP-2 NICHE website and MIS consultancies: tenderyetu.com (posted 9 Dec 2026)",
    "ICTA ICT Summit event management, FAO Kenya photo/video LTA, UNOPS RFQ/2026/65793: "
    "asch.africa tender tracker (checked 12 Dec 2026)",
    "ICTA KDEAP notices (GEDRMS, SOC, bandwidth managers): gaa.go.ke all-tenders list; "
    "icta.go.ke/tenders; marriage automation: streamlinefeed.co.ke (17 Nov 2026)",
    "BOMA, SEPU, K-Unity, DTB and Strathmore prequalifications: tenderyetu.com",
    "Recently closed (Nairobi County, KenGen M365, EACC, ERP EOI, Alcatel PABX, Yetu DT Sacco): "
    "tenderskenya.co.ke; tenderyetu.com; gaa.go.ke. TradeMark Africa CRM: developmentaid.org",
    "Recently closed (Mhasibu, Ardhi Sacco, KEBS, Women Enterprise Fund, Nyamira): tenderyetu.com; "
    "tenderskenya.co.ke; gaa.go.ke",
    "Amref LMS consultancy: amref.org/tenders; KPA mobile app support: tenderskenya.co.ke; "
    "Kenya Re AI/RPA: kenyare.co.ke",
    "LMS and e-learning buyers: kipi.go.ke/tenders; techreviewafrica.com; ngojobsinafrica.com",
    "Kenya Catalytic Jobs Fund: ACDI/VOCA RFP KCJF-26-001 (acdivoca.org, issued 19 Nov 2026); "
    "investor nominations: hapakenya.com (3 Dec 2026)",
    "Bayer Foundation Women Entrepreneurs Award 2027: opportunitiesforyouth.org (2 Dec 2026); "
    "bayerfoundation-wea.com",
    "Women in Tech Accelerator Kenya Cohort 9: opportunitydesk.org; Women Enterprise Fund: wef.co.ke",
    "UNON conference facilities project: unon.org; the-star.co.ke; news.un.org",
    "UNON AV RFI: un.org/Depts/ptd (RFI 22472); UNEA EOI: ungm.org notice 306493",
    "WMO RFQ 2627-26: ungm.org notice 296271; UNOPS awards: ungm.org",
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
