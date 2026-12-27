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
RESEARCH_DATE = os.environ.get("RESEARCH_DATE", "27 December 2026")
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
    "and government. This week's update adds a large batch of Kenya Power notices from the "
    "22 Dec MyGov issue: two CCTV and biometric access control installations (IESR Ruaraka and "
    "major stores and offices), intruder alarms and electric fences, a telecom and IT equipment "
    "repair framework, records scanning and the Twende Digital roadshow. It also adds a website "
    "build for the Sports, Arts and Social Development Fund (closes 6 Jan), an ILO animated "
    "training video request, an Affordable Housing Board roadshow framework and a documentary "
    "and photography job for agroforestry projects. Many deadlines fall over the holidays. "
    "Deadlines come from public notices and should be confirmed with the buyer or funder before "
    "you apply."))

s.append(callout(
    "Act this week: three supplier prequalifications close Thu 31 Dec",
    "Amref Sacco (website, events/sound and photo/video categories; TenderSure, 10:00 PM), "
    "Shirika DT Sacco (CCTV, AV production and telecoms; 5:00 PM) and Drum Major Media (website "
    "management and IT; 5:00 PM), plus Nyeri Water's CCTV and electric fence tender the same day. "
    "Then: Kenya Power animated videos and MEDA documentary (4 Jan), the Kenya Power CCTV and "
    "access control mandatory pre-bid (Tue 5 Jan, 9:30 AM, Stima Plaza), the SAF website (6 Jan, "
    "11:00 AM) and the Kenya Power IESR CCTV site visit (6 Jan, 10:30 AM, Ruaraka). See Sections 3 "
    "and 4."))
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
        ["KCJF investor nominations",
         "UK FCDO (Kenya Catalytic Jobs Fund), with UK-Kenya Tech Hub",
         "Deal-closing technical assistance; possible support to attend Africa Tech Summit",
         "30 Dec 2026",
         "<b>Only via an investor.</b> Angels and early-stage VCs nominate startups. Useful "
         "only if Vivanet is talking to an investor."],
    ],
    [30, 32, 34, 26, 52]))
s.append(P(
    "<b>Recently closed:</b> the Kenya Catalytic Jobs Fund grant call (RFP KCJF-26-001, "
    "18 Dec) and the Africa Tech Summit Nairobi investment showcase (18 Dec). If Vivanet "
    "applied to KCJF, watch for the shortlist in January. No new women-led or tech "
    "grant with a deadline in the next six weeks was confirmed this week (the W-GAP 2027 "
    "accelerator, closing 4 Jan, is for Mombasa businesses only)."))
s.append(P("Watch list for 2027", h2))
s += bullets([
    "<b>Cartier Women's Initiative:</b> up to USD 100,000 for women-led impact businesses. "
    "The 2027 round closed on 16 Jun 2026, so expect the next call around mid-2027.",
    "<b>Aurora Tech Award (Africa):</b> equity-free grants for women tech founders. "
    "Applications open January 2027. It targets pre-seed and seed startups, so check whether "
    "Vivanet's stage fits.",
    "<b>AfriTech Fellowship 2027 (Cohort 4):</b> a free six-month tech and leadership programme "
    "for African women (April to September 2027). Training only, no cash. Deadline 7 Feb 2027 "
    "(msmeafricaonline.com, posted 9 Dec 2026). Useful for a staff member, not for funding.",
])
s.append(P(
    "<b>Recommendation:</b> Get in touch with the Women in Tech Accelerator team about Cohort "
    "10. Line up WEF bid-bond financing before January, when several tenders below need bid "
    "security. Decide by 10 Jan whether a health-sector AV case is strong enough for the Bayer "
    "award (25 Jan)."))

# ---------------- Section 2
s.append(P("2. UN requests for quotes and tenders", h1))
s.append(P(
    "Two open UN requests fit Vivanet this week: the Universal Postal Union wants a new "
    "content management system and website, and the ILO wants animated training videos (below). "
    "Both are run from outside Kenya but bids are open to firms anywhere through UNGM. No open UN request for AV or conferencing in "
    "Nairobi was confirmed (UNGM listings need a login, and the UNDP notices page blocks "
    "automated reading). The UNOPS documentary package closed on 21 Dec. The aim is still to "
    "get registered on UNGM before the next round of Nairobi requests."))
s.append(table(
    ["Buyer", "Requirement", "Closes", "Fit / action"],
    [
        ["Universal Postal Union (UPU), via UNGM",
         "Design, build, content migration, training and maintenance of a new content "
         "management system for the UPU website (RFP-2026-023-DACAB, UNGM notice 325544)",
         ("11 Dec 2026", "2 Feb 2027, 6:00 PM (GMT+1)"),
         "<b>Good:</b> website rebuild; needs a UNGM registration; check language and "
         "hosting rules in the RFP."],
        ["International Labour Organization (ILO), Vision Zero Fund, via UNGM",
         "Development of animated training videos on fundamental principles and rights at work and "
         "OSH risk assessment (rfx_15649_HQ, UNGM notice 326130)",
         ("not confirmed", "14 Jan 2027, 11:00 PM (CET)"),
         "<b>Possible:</b> with an animation partner; listed on asch.africa, confirm on UNGM."],
    ],
    [36, 66, 36, 36]))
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
    "This scan covered counties, state corporations, Saccos, NGOs, foundations, insurers, "
    "research institutes and donor programmes as well as the ICT Authority. The pattern: CBK, "
    "KNH, KRA, KenGen and Kenya Power keep buying security software, licences and network "
    "gear (mostly OEM-partner bids), while KLRC, Britam, the SFA Foundation, Kenya Power and "
    "WASREB want business systems and data platforms built. Saccos and media companies are "
    "running their 2027 supplier prequalifications now."))

s.append(P("3a. Open software tenders outside the ICT Authority", h2))
s.append(table(
    ["Buyer", "Requirement", "Closes", "Fit / action"],
    [
        ["Kenya Sugar Board",
         "Software-defined WAN, internet and web hosting (KSB/SCM/OT/002/2026/2027)",
         ("not confirmed", "29 Dec 2026"),
         "<b>Possible:</b> managed network plus web hosting with an ISP partner."],
        ["Central Bank of Kenya",
         "DDoS mitigation and ADC/web application firewall (CBK/086/2026-2027, 29 Dec) and "
         "enterprise firewall (CBK/076/2026-2027, 30 Dec) for the CBK-IMS Tier IV data centre",
         ("18 Dec 2026", "29 Dec 2026 (firewall 30 Dec)"),
         "<b>Possible:</b> security OEM partner needed."],
        ["Kenyatta National Hospital",
         "Network switches and wireless access points (KNH/T/93/2026-2027, 30 Dec) and "
         "perimeter firewall (KNH/T/95/2026-2027, 6 Jan)",
         ("not confirmed", "30 Dec 2026 (firewall 6 Jan 2027)"),
         "<b>Good:</b> network supply and installation."],
        ["Kenya Power",
         "30 CAD server-based software licences with 3 years' maintenance and 5 Global Mapper "
         "licences (KP1/9A.2/OT/060/ID/26-27); pre-bid 29 Dec, 11:30 AM",
         ("15 Dec 2026", "4 Jan 2027, 10:30 AM"),
         "<b>Possible:</b> licence resale with an Autodesk or similar partner."],
        ["Kenya Power",
         "Additional PAM licences (OT/033, 6 Jan), Active Directory self-service (OT/038, 8 Jan) "
         "and Fortinet licence renewal (OT/41, 14 Jan)",
         ("not confirmed", "6 Jan 2027 (others 8 and 14 Jan)"),
         "<b>Possible:</b> licensing with OEM partners."],
        ["Buyer not shown (tenderskenya.co.ke listing)",
         "Supply, installation, configuration and support of Microsoft licences, enterprise "
         "server, privileged access management and enterprise storage",
         ("not confirmed", "13 Jan 2027"),
         "<b>Possible:</b> find the buyer; Microsoft partner bid."],
        ["Kenya Revenue Authority",
         "Database activity monitoring (DAM) solution for one year (KRA/934/0022/2026-2027); "
         "moved to the KRA SAP portal with a revised closing date",
         ("15 Dec 2026", "14 Jan 2027"),
         "<b>Possible:</b> security software with an OEM partner. kra.go.ke/tenders"],
        ["Kenya Power",
         "Structured cabling for new regional offices and warehouses, Mt. Kenya region "
         "(KP5/9A/3/10/OT/01/26-27)",
         ("22 Dec 2026", "14 Jan 2027, 10:00 AM"),
         "<b>Good:</b> cabling is core integrator work."],
        ["KenGen",
         "Two-year frameworks for ICT handheld devices (KGN-ICT-040-2026) and laptops, "
         "desktops and UPS units (KGN-ICT-041-2026); DLO data back-up system with servers and "
         "storage, Western Region (KGN-SONDU-026-2026, 19 Jan)",
         ("not confirmed", "18 Jan 2027 (back-up 19 Jan)"),
         "<b>Good:</b> frameworks give repeat orders. Documents on kengen.co.ke."],
        ["Buyer not shown (World Bank-funded, ref. KE-SDLPP-576255-GO-RFB)",
         "ICT equipment and a 250kVA UPS with installation and commissioning",
         ("not confirmed", "18 Jan 2027"),
         "<b>Possible:</b> supply and installation."],
        ["KenGen",
         "Storage expansion, licences and server room AC, Eastern region (KGN-HYD-065-2026, "
         "26 Jan); multi-factor authentication licences (KGN-ICT-045-2026, 27 Jan); SD-WAN "
         "design and pilot at selected sites (KGN-ICT-044-2026, 28 Jan)",
         ("22 Dec 2026", "26 Jan 2027, 10:00 AM (others 27 and 28 Jan)"),
         "<b>Good:</b> SD-WAN and storage with OEM partners; bid on the KenGen e-procurement portal."],
        ["Kenya Power",
         "Supply of Android devices for customer service (KP1/9A.3/OT/37/26-27, 14 Jan) and fibre "
         "optic cable installation fittings (KP1/9A.2/OT/071/ICT/26-27, 19 Jan)",
         ("22 Dec 2026", "14 Jan 2027, 10:00 AM (fittings 19 Jan)"),
         "<b>Possible:</b> device and network supply."],
        ["Kenya Power",
         "Completion of standard telecom collocation facilities in selected substations "
         "(KP1/1/3A/4/1/OT/009/26-27); site visit 13 Jan, 9:30 AM, IESR Ruaraka",
         ("22 Dec 2026", "27 Jan 2027, 10:00 AM"),
         "<b>Possible:</b> telecom installation; attend the site visit."],
        ["Kenya Power",
         "Repair of telecommunication and IT equipment, framework contract "
         "(KP1/9A.2/OT/014/ICT/26-27)",
         ("22 Dec 2026", "2 Feb 2027, 10:00 AM"),
         "<b>Good:</b> repeat repair work that suits a support team (Vivanet Care)."],
        ["Kenya Power",
         "Annual support of the PAM system (OT/039, 27 Jan) and a framework for computer parts "
         "and servicing of laptops and desktops (OT/040, 28 Jan)",
         ("22 Dec 2026", "27 Jan 2027, 10:00 AM (framework 28 Jan)"),
         "<b>Good:</b> the servicing framework suits a support team."],
        ["Kenya Power",
         "Data network structured cabling materials and installation, Thika new office and "
         "Garissa office (KP10/9A/OT/NER/03/26-27)",
         ("15 Dec 2026", "4 Feb 2027, 10:00 AM"),
         "<b>Good:</b> cabling is core integrator work; documents from 22 Dec."],
        ["Kenya Ports Authority",
         "Microsoft licences, cloud services, maintenance and proactive support "
         "(KPA/060/2026-27/ICT); addenda issued 7 and 8 Dec",
         ("23 Nov 2026", "not confirmed (check kpa.co.ke/Procurement)"),
         "<b>Possible:</b> Microsoft partner bid; confirm the deadline."],
    ],
    [34, 66, 34, 40]))

s.append(P("3b. ICT Authority and World Bank (KDEAP) software tenders", h2))
s.append(table(
    ["Reference", "Tender", "Closes", "Fit"],
    [
        ["KE-ICTA-571743-NC-RFP",
         "Hardware, analyst compute and SOC security software for the Government Security "
         "Operations Centre",
         ("18 Nov 2026", "7 Jan 2027, 10:00 AM"), "Bid with a partner (joint venture)"],
        ["KE-ICTA-580395-GO-RFB",
         "Four 100G enterprise bandwidth managers and a high-capacity NAT router",
         ("17 Nov 2026", "11 Jan 2027, 10:00 AM"), "Possible: network supply with an OEM"],
        ["KE-ICTA-580413-NC-RFB",
         "Automation of marriage registration, divorce case management and adoption services "
         "for the Attorney General, integrated with eCitizen",
         ("17 Nov 2026", "14 Jan 2027, 10:00 AM"),
         "Strong: custom software build. gaa.go.ke still shows 2 Dec; confirm with ICTA"],
        ["KE-ICTA-573611-NC-RFP (re-issued as KE-ICTA-574614-NC-RFP)",
         "GEDRMS and digitisation of manual records, 6 lots (see 3e)",
         ("15 Dec 2026", "28 Jan 2027, 10:00 AM (re-issued notice: 23 Feb 2027)"),
         "Strong: bid for the lots you can deliver"],
    ],
    [40, 70, 32, 32]))

s.append(P("3c. Get on approved supplier lists (private sector, NGOs, universities)", h2))
s.append(P(
    "Many private buyers only invite registered suppliers to bid. These registrations are "
    "open now and include ICT, web, media, security or events categories. Strathmore "
    "(19 Dec), SNV (11 Dec), NFDK (8 Dec) and De Heus (4 Dec) have closed."))
s.append(table(
    ["Organisation", "Software / ICT categories", "Closes", "How"],
    [
        ["Amref Regulated NWDT Sacco (Amref Sacco)",
         "Supplier prequalification 2027-2029, 19 categories, including website design, "
         "development and hosting; event management with sound; photography, videography and "
         "documentaries",
         ("10 Dec 2026", "<b>31 Dec 2026, 10:00 PM</b>"),
         "TenderSure; KES 2,500 per category"],
        ["Shirika DT Sacco Society Ltd",
         "Prequalification 2027, 22 categories: CCTV, alarms, access control and biometrics "
         "(SHRK/PRQ/27/8); photography, audio-visual production and editing (/20); telephones "
         "and telecoms equipment (/19); computers and software (/2); electronics repair (/10)",
         ("21 Dec 2026", "<b>31 Dec 2026, 5:00 PM</b>"),
         "See tenderyetu.com notice; method and fee not confirmed"],
        ["Drum Major Media",
         "Supplier prequalification 2027: website management and IT services (DMM-01-2027, "
         "open); event management (DMM-02-2027, reserved for youth); marketing and media",
         ("21 Dec 2026", "<b>31 Dec 2026, 5:00 PM</b>"),
         "See tenderyetu.com notice; method and fee not confirmed"],
        ["GROOTS Kenya (NGO)",
         "EOI: prequalification of suppliers for FY 2027 and 2028; sectors include ICT and "
         "telecommunications, security, printing, marketing and media",
         ("15 Dec 2026", "15 Jan 2027"),
         "Details on developmentaid.org and kenyatenders.com; confirm the date"],
        ["Agricultural Society of Kenya, Mt. Kenya Branch",
         "Prequalification 2027/2028: PA systems, photography, videography and livestreaming, "
         "social media, printing and branding",
         ("not confirmed", "15 Jan 2027"),
         "KSh 1,000 per category; sealed bids to Nanyuki"],
        ["Retirement Benefits Authority",
         "Registration of suppliers, contractors and consultants 2026-2028; categories not "
         "confirmed",
         ("not confirmed", "29 Jan 2027"), "See gaa.go.ke notice"],
        ["KCB Bank Kenya",
         "EOI: registration and prequalification of suppliers for operations, marketing, "
         "branding and related services",
         ("22 Oct 2026", "31 Jan 2027"), "See ke.kcbgroup.com/suppliers"],
        ["KenTrade and Olkalou Technical and Vocational College",
         "Continuous registration of suppliers (KenTrade categories B1, B2, B7)",
         ("not confirmed", "30 Jun 2027"), "Apply any time before the date"],
    ],
    [38, 70, 36, 30]))

s.append(P("3d. Recently closed: who is buying software (follow up for awards and re-tenders)", h2))
s += bullets([
    "<b>Closed since 24 Dec:</b> Nairobi City Water TV commercials (25 Dec) and Bandari DT Sacco "
    "EOIs for digital marketing and a customer experience centre (22 Dec). Kenya Power cancelled "
    "its cyber security devices tender (KP1/9A.2/OT/045/ICT/26-27).",
    "<b>Closed 20-24 Dec:</b> Kenya Re CRM system and AML/CFT screening (22 Dec), CBK SAN "
    "directors and Cisco ACI fabric (22 Dec), ICTA Smart Academy portal (22 Dec) and "
    "integrated government resource platform (23 Dec), KeNHA website re-design (24 Dec) and "
    "the portable 5G router tenders (24 Dec). Ask each buyer for the outcome.",
    "<b>Earlier in December:</b> KenGen server, storage and VMware contracts (14 Dec), Kenya "
    "Power SOAR (15 Dec), KRA secret management and network detection (15-16 Dec), Judiciary "
    "cloud servers (17-18 Dec), Kenya Power air-gapped backup (18 Dec), Kisii Teaching and "
    "Referral Hospital network and servers (18 Dec), the Registrar of Political Parties IPPMS "
    "upgrade (17 Dec) and the KSEIP-2 NICHE website and MIS consultancies (16 Dec).",
    "<b>Supplier lists that closed:</b> Strathmore University 2027-2029 (19 Dec), DTB (16 "
    "Dec), BOMA and SEPU (15 Dec), K-Unity Sacco (14 Dec), SNV Kenya (11 Dec), NFDK (8 Dec) "
    "and De Heus Kenya (4 Dec). If Vivanet applied, watch for the results.",
    "<b>Earlier:</b> Nairobi City County asset management system (7 Dec), EACC case "
    "management system (9 Dec), TradeMark Africa CRM (7 Dec), Women Enterprise Fund lending "
    "system (3 Dec), KEBS LIMS and Sage X3 upgrade (20 Nov), Mhasibu and Ardhi Sacco core "
    "banking and ERP (Nov), Kenya Ports Authority mobile app support and Amref LMS (Dec).",
    "<b>Counties:</b> Nyamira County has advertised its revenue collection and management "
    "system twice (closed 23 Nov 2026), a sign it may come back again.",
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
        ["Amref Sacco",
         "Website design, development and web domain hosting (prequalification category)",
         ("10 Dec 2026", "31 Dec 2026, 10:00 PM"),
         "<b>Good:</b> apply with the event and video categories (3c)."],
        ["Sports, Arts and Social Development Fund (SAF)",
         "Design, development, deployment and maintenance of the SAF website; open to all, no bid "
         "security; submit on egpkenya.go.ke",
         ("22 Dec 2026", "<b>6 Jan 2027, 11:00 AM</b>"),
         "<b>Good:</b> small website build with a maintenance tail; very short window. The notice "
         "says 2026 in one clause, so confirm the date on e-GP."],
        ["Ministry of Lands and Physical Planning",
         "Supply and delivery of digitisation equipment, three-year framework "
         "(SDLPP/OT/05/2026/2027)",
         ("23 Dec 2026", "11 Jan 2027"),
         "<b>Good:</b> scanners and digitisation kit; repeat orders over three years."],
        ["Kenya Power",
         "Scanning services for wayleaves records (KP1/9A.2/OT/068/ID/26-27); mandatory site visit "
         "Fri 8 Jan, 10:00 AM, Electricity House wayleaves office",
         ("22 Dec 2026", "12 Jan 2027, 10:30 AM"),
         "<b>Possible:</b> records digitisation; attend the site visit."],
        ["Kenya Power",
         "Provision of a Data Management System (PDMS) (KP1/9A.2/062/NM/26-27); pre-bid 29 Dec, "
         "10:00 AM, Stima Plaza auditorium",
         ("15 Dec 2026", "12 Jan 2027, 10:00 AM"),
         "<b>Good:</b> data system build or supply; attend the pre-bid to learn the scope."],
        ["Kenya Law Reform Commission (KLRC)",
         "Design, supply, implementation, data migration, integration, training and "
         "maintenance of an ERP system (KLRC/800/0017/2026-27)",
         ("22 Dec 2026", "12 Jan 2027, 2:00 PM"),
         "<b>Good:</b> ERP build or partner product; short window over the holidays."],
        ["International Livestock Research Institute (ILRI)",
         "Design, development and launch of the new ilri.org corporate website, with post-launch "
         "support and maintenance (ILRI/RFP-017/2026)",
         ("20 Nov 2026", "<b>15 Jan 2027, 5:00 PM</b>"),
         "<b>Strong:</b> email submission; 70% technical, 30% price; presentation stage."],
        ["Britam Holdings (insurer)",
         "Provision, implementation and configuration of an integrated general insurance "
         "management solution (RFP on ke.britam.com/about-us/open-tenders)",
         ("16 Dec 2026", "23 Jan 2027"),
         "<b>Possible:</b> core insurance software; bid only with a product partner."],
        ["Water Services Regulatory Board (WASREB)",
         "EOI: consultancy to develop an information system for data collection, monitoring "
         "and evaluation of water service providers",
         ("15 Dec 2026", "26 Jan 2027, 10:00 AM"),
         "<b>Good:</b> data system and dashboards; EOI by email to info@wasreb.go.ke."],
        ["ICT Authority (KDEAP)",
         "KE-ICTA-573611-NC-RFP: government EDRMS (Lot 1) and digitisation of manual records for PSC, Civil "
         "Registration, the Attorney General, ODPC and Correctional Services (Lots 2-6); "
         "proposal security KES 1M to 2M per lot",
         ("15 Dec 2026", "28 Jan 2027, 10:00 AM (re-issued notice: 23 Feb 2027)"),
         "<b>Strong:</b> systems plus digitisation; tailored proposal updated."],
        ["Science for Africa Foundation (SFA Foundation)",
         "Consultancy to design and implement a SharePoint intranet, a document management "
         "system and data migration from shared drives (Microsoft 365)",
         ("21 Dec 2026", "<b>29 Jan 2027, 10:00 PM</b>"),
         "<b>Strong:</b> Microsoft 365 build; apply on TenderSure; tailored proposal ready."],
    ],
    [36, 66, 36, 36]))
s += bullets([
    "<b>Coming soon:</b> the K-RISE irrigation project (World Bank, State Department for "
    "Irrigation) has a general procurement notice listing an enterprise architecture and core "
    "platform, farmer digital services, a digital platform, data centre infrastructure and "
    "telemetry. Register interest now.",
    "<b>Digital content:</b> Turkana County (28 Dec), MUSWASCO (27 Jan) and ADAK (social media "
    "creative services, 5 Jan) are buying digital content; useful only if Vivanet offers "
    "content production.",
    "<b>UN website:</b> the UPU content management system and website rebuild (Section 2, "
    "closes 2 Feb 2027) is open to Nairobi firms through UNGM.",
    "<b>AI and process automation:</b> Kenya Re bought an agentic AI automation system with "
    "RPA (KRC/2026/2763/169, closed 4 Aug 2026). Insurers and state corporations are buying "
    "automation; watch for follow-on and support contracts.",
    "<b>LMS and e-learning:</b> ARIPO (LMS development EOI, June 2026), UNICEF Kenya (digital "
    "learning and AI literacy partner, Aug 2026), Fairtrade Africa (learning app, Sep 2026) "
    "and ICTA's earlier review of the Open University of Kenya Moodle LMS.",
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
        ["Amref Sacco",
         "Prequalification categories for event management (decor, sound, DJ, branding) and "
         "photography, videography and documentaries",
         ("10 Dec 2026", "31 Dec 2026, 10:00 PM"),
         "<b>Good:</b> apply together with the website category (3c)."],
        ["Shirika DT Sacco",
         "Prequalification categories for CCTV, alarms, access control and biometrics, and "
         "for photography and audio-visual production (SHRK/PRQ/27/8 and /20)",
         ("21 Dec 2026", "31 Dec 2026, 5:00 PM"),
         "<b>Good:</b> CCTV and AV in one application (3c)."],
        ["Nyeri Water and Sanitation Company",
         "Supply, delivery, installation and maintenance of CCTV cameras and electric fence "
         "(kenyatenders.com ref. 154442837)",
         ("24 Dec 2026", "31 Dec 2026"),
         "<b>Good:</b> CCTV with an electric-fence partner; get the documents now."],
        ["Kenya Power",
         "New series of animated customer education videos (KP1/9A.2/OT/061/CS/26-27)",
         ("15 Dec 2026", "4 Jan 2027, 10:30 AM"),
         "<b>Possible:</b> with an animation studio."],
        ["MEDA (LEGEND project)",
         "Production of a documentary film and multimedia package (RFQP/MEDA/008/2026)",
         ("not confirmed", "4 Jan 2027"),
         "<b>Possible:</b> email kenyaprocurement@meda.org; bid with a film partner."],
        ["Affordable Housing Board",
         "Framework agreement for activation and road show services (AHB/RFP/10/2026-2027); sealed "
         "bids to the tender box, 23rd floor, Prism Tower, 3rd Ngong Avenue",
         ("22 Dec 2026", "7 Jan 2027, 10:00 AM"),
         "<b>Possible:</b> event AV and PA for roadshows, with an activation partner."],
        ["Buyer not shown (kenyatenders.com ref. 153973660)",
         "Supply and delivery of an access control and CCTV surveillance system",
         ("not confirmed", "7 Jan 2027"),
         "<b>Good:</b> core security systems work."],
        ["Kenya Power",
         "Contact centre headsets and telephony spares (KP1/9A.2/OT/051/ICT/26-27), reserved "
         "for youth, women and PWD (AGPO)",
         ("15 Dec 2026", "12 Jan 2027, 10:00 AM"),
         "<b>Good:</b> UC and telephony supply; needs a valid AGPO certificate."],
        ["Buyers not shown (kenyatenders.com refs. 154240658, 153664197, 153974050)",
         "CCTV maintenance services (12 Jan); provision, installation and maintenance of CCTV "
         "(15 Jan); CCTV equipment and security devices with servicing (30 Jan)",
         ("not confirmed", "12 Jan 2027 (others 15 and 30 Jan)"),
         "<b>Good:</b> Vivanet Care-style maintenance contracts."],
        ["National Irrigation Authority",
         "Upgrade of the Biostar 1 access control system to Biostar 2 and installation of CCTV "
         "cameras at NIA head office (kenyatenders.com ref. 154392961)",
         ("23 Dec 2026", "18 Jan 2027"),
         "<b>Strong:</b> access control plus CCTV at one Nairobi site."],
        ["Kenya Power",
         "Design, supply, installation, configuration, integration, testing, commissioning and "
         "maintenance of an IP-CCTV and biometric access control system for the IESR complex and "
         "Liveline phase 2 (KP1/1/3A/4/1/OT/003/26-27); site visit Wed 6 Jan, 10:30 AM, KP Training "
         "School, Ruaraka",
         ("22 Dec 2026", "<b>19 Jan 2027, 10:00 AM</b>"),
         "<b>Strong:</b> one Nairobi site, CCTV plus access control; tailored proposal ready."],
        ["Buyer not shown (tenderskenya.co.ke listing via asch.africa)",
         "Documentary, photography and magazine production for agroforestry projects",
         ("22 Dec 2026", "22 Jan 2027"),
         "<b>Possible:</b> video production; find the buyer on tenderskenya.co.ke."],
        ["Kenya Power",
         "Supply of IP phones (KP1/9A.2/OT/063/ICT/26-27)",
         ("22 Dec 2026", "22 Jan 2027, 10:00 AM"),
         "<b>Good:</b> UC supply; bid with a Cisco, Yealink or similar partner."],
        ["Kenya Power",
         "CCTV, radar and access control in major stores and key offices (KP1/9A.2/OT/025/SS/26-27) "
         "and intruder alarms, electric fences and security management control for key substations "
         "(OT/027); <b>mandatory pre-bid Tue 5 Jan</b> (9:30 and 10:35 AM, Stima Plaza) and "
         "mandatory site visits 5-20 Jan",
         ("22 Dec 2026", "26 Jan 2027, 10:00 AM"),
         "<b>Strong:</b> large security systems jobs; missing the pre-bid disqualifies."],
        ["Kenya Power",
         "Implementation of the Twende Digital Nationwide 2.0 roadshow programme "
         "(KP1/9A.2/OT/066/CS/26-27)",
         ("22 Dec 2026", "29 Jan 2027, 10:00 AM"),
         "<b>Possible:</b> event AV, staging and PA across counties, with an activation partner."],
        ["Buyers not shown (kenyatenders.com refs. 154351274, 153974301)",
         "Event management with PA system, tents, chairs and decor (22 Jan); outdoor event "
         "management with PA system (30 Jan)",
         ("not confirmed", "22 Jan 2027 (other 30 Jan)"),
         "<b>Possible:</b> PA and sound; partner for tents and decor."],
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
         "and 16 Dec 2026; pre-bid meetings are mandatory); KP also buys radio repeaters and "
         "VHF radios (OT/047 and 048, close 11 Jan 2027)",
         "KP1/9A.2/OT/042/SS/26-27; KPI/9A.2/OT/006-007/NM/26-27"],
        ["Kisii Teaching and Referral Hospital",
         "Digital patient queue, biometrics and IP CCTV, AGPO (closed 18 Dec 2026)",
         "KTRH/T/02/2026_2027"],
        ["Diamond Trust Bank and NG-CDF Board",
         "DTB supplier list with AV, PABX and ICT (closed 16 Dec); NG-CDF cameras (closed 16 Dec)",
         "DTB 2026-2028; NG-CDFB/ONT/009/2026-2027"],
        ["Kenyatta International Convention Centre (KICC)",
         "Framework for maintenance of ICT, network, data centre and AV equipment (published 9 "
         "Nov, closed 19 Nov 2026); AV and conference equipment (closed 14 Apr 2026)",
         "KICC/21/2026-2028; KICC/11/2026-2029"],
        ["ICT Authority, Engineers Board of Kenya and KEBS",
         "Event management for the National ICT Summit, EBK convention events and display-screen "
         "hire for KEBS shows (all closed 22 Dec 2026 on e-GP)",
         "ICTA/906/0005/2026-27; EBK/931/0008/2026-27; KEBS/1029/RFQ/0507/2026-27"],
        ["Ethics and Anti-Corruption Commission (EACC)",
         "Installation and maintenance of CCTV and access control systems (addendum lists 24 "
         "Dec 2026); Cisco contact centre licence renewal",
         "EACC/183/0011/2026-27"],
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
    "1. By Thu 31 Dec: file the Amref Sacco (10 PM, TenderSure), Shirika DT Sacco and Drum "
    "Major Media (5 PM) prequalifications; quote Nyeri Water CCTV and electric fence (31 Dec).<br/>"
    "2. Mon 4 to Wed 6 Jan: Kenya Power animated videos and MEDA documentary (4 Jan); attend the "
    "Kenya Power CCTV/access control and alarms pre-bid (Tue 5 Jan, 9:30 AM, Stima Plaza, "
    "mandatory); submit the SAF website on e-GP (6 Jan, 11 AM); attend the IESR CCTV site visit "
    "(6 Jan, 10:30 AM, Ruaraka); decide on the AHB roadshow (7 Jan).<br/>"
    "3. By 11-12 Jan: Lands digitisation equipment (11 Jan), KLRC ERP (12 Jan, 2 PM), Kenya Power "
    "PDMS and headsets (12 Jan, 10 AM) and wayleaves scanning (12 Jan; site visit 8 Jan).<br/>"
    "4. By 15-19 Jan: email the ILRI website proposal (15 Jan, 5 PM); GROOTS and ASK Mt. Kenya "
    "registrations (15 Jan); NIA Biostar and CCTV (18 Jan); Kenya Power IESR CCTV and access "
    "control (19 Jan, 10 AM).<br/>"
    "5. By 26-29 Jan: Kenya Power stores CCTV and alarms (26 Jan), IP phones (22 Jan), GEDRMS lots "
    "(28 Jan), SFA SharePoint intranet on TenderSure (29 Jan, 10 PM); decide on Britam (23 Jan), "
    "WASREB EOI (26 Jan) and the UPU website (2 Feb).",
    bg=LIGHT, line=TEAL)]))

s.append(P("Sources", h2))
src = ParagraphStyle("src", parent=small, textColor=GREY, spaceAfter=2)
for line in [
    "This run (27 Dec 2026): MyGov 22 Dec 2026 (gaa.go.ke): Kenya Power CCTV, access control, "
    "alarms, telecom, scanning, roadshow, Android devices and IP phones notices; KenGen e-procurement "
    "ITT; SAF website; KLRC; Affordable Housing Board roadshow framework",
    "asch.africa tender tracker (checked 27 Dec 2026): ILO animated videos (ungm.org notice 326130), "
    "agroforestry documentary (tenderskenya.co.ke, posted 22 Dec 2026), Amref Sacco, Shirika DT Sacco, "
    "Drum Major Media; tenderyetu.com (Bandari DT Sacco EOI, Sacco prequalifications)",
    "AfriTech Fellowship 2027 and W-GAP 2027: msmeafricaonline.com; opportunitydesk.org",
    "Watchlist pages checked 24 Dec 2026: ilri.org/tenders (ILRI RFP posted 20 Nov 2026); "
    "kra.go.ke/tenders (DAM notice); eacc.go.ke; icta.go.ke/tenders; kicc.co.ke/tenders; "
    "kpa.co.ke/Procurement; ke.kcbgroup.com/suppliers; ke.britam.com/about-us/open-tenders",
    "globaltenders.com Kenya software, information technology and entertainment and media "
    "pages (posted dates; SFA Foundation, Ministry of Lands, Britam, CBK, Shirika DT Sacco, "
    "Drum Major Media)",
    "Shirika DT Sacco and Drum Major Media prequalifications, KLRC ERP, Amref Sacco: "
    "tenderyetu.com (posted 21-22 Dec 2026); asch.africa tender tracker (checked 23 Dec 2026)",
    "SFA Foundation SharePoint intranet RFP: scienceforafrica.foundation/tenders; tendersure.africa",
    "UPU website RFP-2026-023-DACAB: ungm.org notice 325544 (published 11 Dec 2026)",
    "WASREB information system EOI: wasreb.go.ke (published 15 Dec 2026); GROOTS Kenya: "
    "developmentaid.org (posted 15 Dec 2026); kenyatenders.com",
    "Kenya Power IP phones and Mt. Kenya cabling, KenGen SD-WAN, MFA and storage, Kenya Power "
    "PAM support and computer parts, CBK, KNH, KSB, KE-SDLPP and ICTA items: "
    "kamatatender.co.ke ICT trade list (read 24 Dec 2026)",
    "Kenya Power PDMS, CAD licences, headsets, animated videos and Thika/Garissa cabling: MyGov "
    "15 Dec 2026 (gaa.go.ke); kplc.co.ke",
    "CCTV tenders (Nyeri Water, NIA and refs. 153973660, 154240658, 153664197, 153974050) and "
    "event tenders (refs. 154351274, 153974301): kenyatenders.com",
    "ICTA GEDRMS: tenderyetu.com (KE-ICTA-574614-NC-RFP, issued 15 Dec 2026, closes 23 Feb "
    "2027); projects.worldbank.org notice OP00481439 (closes 28 Jan 2027)",
    "NCWSC TV commercials, MEDA, ASK Mt. Kenya, ADAK: asch.africa; tenders.go.ke; egpkenya.go.ke",
    "Recently closed items: tenderyetu.com; tenderskenya.co.ke; kamatatender.co.ke; gaa.go.ke",
    "Kenya Catalytic Jobs Fund: acdivoca.org (RFP KCJF-26-001); investor nominations: "
    "techtrendske.co.ke (7 Dec 2026)",
    "Bayer Foundation Women Entrepreneurs Award 2027: fundsforngos.org; bayerfoundation-wea.com",
    "Women in Tech Accelerator Kenya Cohort 9: opportunitydesk.org; Women Enterprise Fund: wef.co.ke",
    "UNON conference facilities project: unon.org; the-star.co.ke; news.un.org",
    "UNON AV RFI: un.org/Depts/ptd (RFI 22472); UNEA EOI: ungm.org notice 306493",
    "WMO RFQ 2627-26: ungm.org notice 296271; UNOPS awards: ungm.org",
    "State House tender SH/FA/002/2026-2028: president.go.ke; CBK tenders: centralbank.go.ke",
    "Other AV/CCTV notices: mut.ac.ke, housingandurban.go.ke, kenyare.co.ke, tenderyetu.com",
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
