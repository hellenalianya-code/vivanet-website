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
RESEARCH_DATE = os.environ.get("RESEARCH_DATE", "20 December 2026")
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
    "and government. This week's new openings are mostly digital and media work: website "
    "rebuilds at ILRI and KeNHA, a Kenya Power data management system, event management and "
    "display-screen hire for ICTA, EBK and KEBS, video production for Kenya Power and Nairobi "
    "Water, several CCTV supply and maintenance tenders, and the Amref Sacco supplier list. "
    "Many deadlines fall over the Christmas break. Deadlines come from public notices and "
    "should be confirmed with the buyer or funder before you apply."))

s.append(callout(
    "Act this week: Kenya Re CRM bid closes Tue 22 Dec, 10:00 AM",
    "The tailored proposal was prepared last week; the KES 600,000 tender security must be "
    "in hand. The same morning, ICTA's National ICT Summit event management RFQ (11:00 AM), "
    "the EBK convention events tender and KEBS display-screen hire (both 10:30 AM) close on "
    "e-GP, and the ICTA Smart Academy portal proposal is due. Next: KeNHA website re-design "
    "(24 Dec, 11:00 AM) and the Amref Sacco supplier list (31 Dec, 10:00 PM). See Sections 3 "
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
    "<b>Closed since last week:</b> the Kenya Catalytic Jobs Fund grant call (RFP KCJF-26-001, "
    "18 Dec) and the Africa Tech Summit Nairobi investment showcase (18 Dec). If Vivanet "
    "applied to KCJF, watch for the shortlist in January."))
s.append(P("Watch list for 2027", h2))
s += bullets([
    "<b>Cartier Women's Initiative:</b> up to USD 100,000 for women-led impact businesses. "
    "The 2027 round closed on 16 Jun 2026, so expect the next call around mid-2027.",
    "<b>Aurora Tech Award (Africa):</b> equity-free grants for women tech founders. "
    "Applications open January 2027. It targets pre-seed and seed startups, so check whether "
    "Vivanet's stage fits.",
])
s.append(P(
    "<b>Recommendation:</b> Get in touch with the Women in Tech Accelerator team about Cohort "
    "10. Line up WEF bid-bond financing before January, when several tenders below need bid "
    "security. Decide by 10 Jan whether a health-sector AV case is strong enough for the Bayer "
    "award (25 Jan)."))

# ---------------- Section 2
s.append(P("2. UN requests for quotes and tenders", h1))
s.append(P(
    "No open UN request for AV, conferencing or software in Nairobi was confirmed on the "
    "research date (UNGM listings need a login, and the UNDP notices page blocks automated "
    "reading). The UNOPS flagship documentary and multimedia package (RFQ/2026/65793, UNGM "
    "notice 324882) was extended to 21 Dec, 10:00, and FAO Kenya's photography and "
    "videography long-term agreement closed on 18 Dec. WIPO is looking for an individual "
    "digital communications consultant (rfx_866, closes 8 Jan 2027). The pipeline is still "
    "large and comes back regularly, so the aim is to get registered on UNGM before the next "
    "round of requests."))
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
    "This week's scan covered counties, state corporations, Saccos, NGOs, research institutes "
    "and donor programmes as well as the ICT Authority. The pattern: the Central Bank, KNH and "
    "Kenya Power are still buying security software and network gear, mostly as OEM-partner "
    "bids, while Kenya Power, WASREB and ICTA want data and records systems built. Several "
    "Kenya Power items were advertised in MyGov on 15 Dec."))

s.append(P("3a. Open software tenders outside the ICT Authority", h2))
s.append(table(
    ["Buyer", "Requirement", "Closes", "Fit / action"],
    [
        ["Kenya Reinsurance Corporation",
         "Cloud-based AML/CFT/CPF screening solution, software as a service (KRC/2026/2994/590)",
         ("not confirmed", "22 Dec 2026"),
         "<b>Possible:</b> SaaS resale and integration with a compliance vendor."],
        ["Central Bank of Kenya",
         "SAN directors, software and support (CBK/073/2026-2027) and Cisco ACI network fabric "
         "(CBK/075/2026-2027) for the Tier IV data centre",
         ("not confirmed", "22 Dec 2026"),
         "<b>Possible:</b> specialist; bid only with a Cisco or storage partner."],
        ["Buyer not shown (ref. NCC/REV/T/130 and 131/2026-2027, Nairobi)",
         "Portable 5G routers, SIM connectivity and airtime package (two tenders)",
         ("not confirmed", "24 Dec 2026"),
         "<b>Low:</b> connectivity resale; only with a telco partner."],
        ["Kenya Sugar Board",
         "Software-defined WAN, internet and web hosting (KSB/SCM/OT/002/2026/2027)",
         ("not confirmed", "29 Dec 2026"),
         "<b>Possible:</b> managed network plus web hosting with an ISP partner."],
        ["Central Bank of Kenya",
         "DDoS mitigation and ADC/web application firewall (CBK/086/2026-2027, 29 Dec) and "
         "enterprise firewall (CBK/076/2026-2027, 30 Dec) for the CBK-IMS Tier IV data centre",
         ("not confirmed", "29 Dec 2026 (firewall 30 Dec)"),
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
        ["Kenya Power",
         "Data network structured cabling materials and installation, Thika new office and "
         "Garissa office (KP10/9A/OT/NER/03/26-27)",
         ("15 Dec 2026", "4 Feb 2027, 10:00 AM"),
         "<b>Good:</b> cabling is core integrator work; documents from 22 Dec."],
    ],
    [34, 66, 34, 40]))

s.append(P("3b. ICT Authority and World Bank (KDEAP) software tenders", h2))
s.append(table(
    ["Reference", "Tender", "Closes", "Fit"],
    [
        ["KE-ICTA-571747-NC-RFP",
         "Enhancement of the Smart Academy portal as Kenya's national digital skills marketplace",
         ("10 Nov 2026", "<b>22 Dec 2026</b>"), "Good: portal development"],
        ["KE-ICTA-571739-NC-RFP",
         "Integrated government resource platform, in 3 lots",
         ("11 Nov 2026", "23 Dec 2026, 10:00 AM"),
         "Large: physical submission only; bid security KES 7M to 12M per lot. Partner or JV"],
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
    "open now and include ICT, web, media or events categories. All of last week's listed "
    "registrations (DTB, BOMA, SEPU, K-Unity, Strathmore) have closed."))
s.append(table(
    ["Organisation", "Software / ICT categories", "Closes", "How"],
    [
        ["Amref Regulated NWDT Sacco (Amref Sacco)",
         "Supplier prequalification 2027-2029, 19 categories, including website design, "
         "development and hosting; event management with sound; photography, videography and "
         "documentaries",
         ("10 Dec 2026", "<b>31 Dec 2026, 10:00 PM</b>"),
         "TenderSure; KES 2,500 per category"],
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
         ("not confirmed", "31 Jan 2027"), "See ke.kcbgroup.com"],
        ["KenTrade and Olkalou Technical and Vocational College",
         "Continuous registration of suppliers (KenTrade categories B1, B2, B7)",
         ("not confirmed", "30 Jun 2027"), "Apply any time before the date"],
    ],
    [38, 70, 36, 30]))

s.append(P("3d. Recently closed: who is buying software (follow up for awards and re-tenders)", h2))
s += bullets([
    "<b>Closed this week:</b> KenGen server, storage, Red Hat, VMware and backup contracts (14 "
    "Dec), Kenya Power SOAR (15 Dec), KRA secret management, network detection and database "
    "monitoring subscriptions (16 Dec), a SASE/ZTNA renewal (17 Dec), Judiciary cloud servers "
    "and storage (17-18 Dec), Kenya Power air-gapped backup and cyber security devices (18 "
    "Dec) and Kisii Teaching and Referral Hospital network, endpoint security and servers (18 "
    "Dec). Ask each buyer for the outcome.",
    "<b>Systems and web:</b> the Registrar of Political Parties IPPMS upgrade (17 Dec, ahead of "
    "the 2027 elections) and the KSEIP-2 NICHE programme website and MIS consultancies (16 "
    "Dec). Ask who won; the IPPMS winner may need support capacity before August 2027.",
    "<b>Supplier lists that closed:</b> DTB (AV, PABX and ICT, 16 Dec), BOMA and SEPU (15 "
    "Dec), K-Unity Sacco (14 Dec) and Strathmore University (17 Dec). If Vivanet applied, "
    "watch for the results.",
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
        ["Kenya Reinsurance Corporation",
         "Supply, installation, commissioning and maintenance of a CRM system "
         "(KRC/2026/3006/600)",
         ("not confirmed", "<b>22 Dec 2026, 10:00 AM</b>"),
         "<b>Strong:</b> tailored proposal ready; KES 600,000 tender security; demo stage."],
        ["ICT Authority (KDEAP)",
         "Enhancement of the Smart Academy portal (KE-ICTA-571747-NC-RFP)",
         ("10 Nov 2026", "22 Dec 2026"),
         "<b>Good:</b> learning portal build (also in 3b)."],
        ["Kenya National Highways Authority (KeNHA)",
         "Website re-design and maintenance (RFQ KENHA/345/RFQ/0334/2026-27)",
         ("not confirmed", "24 Dec 2026, 11:00 AM"),
         "<b>Good:</b> quick RFQ on egpkenya.go.ke; quote design, hosting and support."],
        ["Amref Sacco",
         "Website design, development and web domain hosting (prequalification category)",
         ("10 Dec 2026", "31 Dec 2026, 10:00 PM"),
         "<b>Good:</b> apply with the event and video categories (3c)."],
        ["Kenya Power",
         "Provision of a Data Management System (PDMS) (KP1/9A.2/062/NM/26-27); pre-bid 29 Dec, "
         "10:00 AM, Stima Plaza auditorium",
         ("15 Dec 2026", "12 Jan 2027, 10:00 AM"),
         "<b>Good:</b> data system build or supply; attend the pre-bid to learn the scope."],
        ["International Livestock Research Institute (ILRI)",
         "Design, development and launch of the new ilri.org corporate website, with post-launch "
         "support and maintenance (ILRI/RFP-017/2026)",
         ("23 Nov 2026", "<b>15 Jan 2027, 5:00 PM</b>"),
         "<b>Strong:</b> email submission; 70% technical, 30% price; presentation stage."],
        ["Water Services Regulatory Board (WASREB)",
         "EOI: consultancy to develop an information system for data collection, monitoring "
         "and evaluation of water service providers",
         ("not confirmed", "26 Jan 2027, 10:00 AM"),
         "<b>Good:</b> data system and dashboards; firms submit EOIs."],
        ["ICT Authority (KDEAP)",
         "KE-ICTA-573611-NC-RFP: government EDRMS (Lot 1) and digitisation of manual records for PSC, Civil "
         "Registration, the Attorney General, ODPC and Correctional Services (Lots 2-6); "
         "proposal security KES 1M to 2M per lot",
         ("15 Dec 2026", "28 Jan 2027, 10:00 AM (re-issued notice: 23 Feb 2027)"),
         "<b>Strong:</b> systems plus digitisation; tailored proposal updated."],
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
        ["ICT Authority",
         "Event management for the National ICT Summit and Connected Summit "
         "(ICTA/906/0005/2026-27, e-GP)",
         ("not confirmed", "<b>22 Dec 2026, 11:00 AM</b>"),
         "<b>Good event AV fit.</b> Now confirmed on egpkenya.go.ke."],
        ["Engineers Board of Kenya",
         "Events management for the Engineering Partnership Convention 2027 "
         "(EBK/931/0008/2026-27, e-GP)",
         ("not confirmed", "22 Dec 2026, 10:30 AM"),
         "<b>Good:</b> staging, sound and screens."],
        ["Kenya Bureau of Standards",
         "Hire of display screens and accessories for shows and the innovation pipeline "
         "(KEBS/1029/RFQ/0507/2026-27, e-GP)",
         ("not confirmed", "22 Dec 2026, 10:30 AM"),
         "<b>Strong:</b> straight AV rental."],
        ["Thika Water and Sewerage Company",
         "Event support: tents, chairs, decor, PA, DJ and MC (TWSCL/1880/RFQ/0328/2026-27, "
         "re-advertised)",
         ("not confirmed", "22 Dec 2026, 2:00 PM"),
         "<b>Possible:</b> PA part only; partner for tents and decor."],
        ["Buyer not shown (kenyatenders.com ref. 153870008)",
         "Supply, installation and commissioning of a CCTV surveillance system",
         ("not confirmed", "22 Dec 2026"),
         "Find the buyer today; likely too late unless documents are ready."],
        ["Buyer not shown (kenyatenders.com ref. 154241075)",
         "Installation, testing and commissioning of CCTV surveillance along Galana Catholic Road",
         ("not confirmed", "24 Dec 2026"),
         "<b>Possible:</b> outdoor CCTV."],
        ["Nairobi City Water and Sewerage Company",
         "Audio-visual production of three TV commercials (NCWSC/43/2026, tenders.go.ke)",
         ("not confirmed", "25 Dec 2026, 12:00 PM"),
         "<b>Possible:</b> with a production partner; no tender fee."],
        ["Amref Sacco",
         "Prequalification categories for event management (decor, sound, DJ, branding) and "
         "photography, videography and documentaries",
         ("10 Dec 2026", "31 Dec 2026, 10:00 PM"),
         "<b>Good:</b> apply together with the website category (3c)."],
        ["Kenya Power",
         "New series of animated customer education videos (KP1/9A.2/OT/061/CS/26-27)",
         ("15 Dec 2026", "4 Jan 2027, 10:30 AM"),
         "<b>Possible:</b> with an animation studio."],
        ["MEDA (LEGEND project)",
         "Production of a documentary film and multimedia package (RFQP/MEDA/008/2026)",
         ("not confirmed", "4 Jan 2027"),
         "<b>Possible:</b> email kenyaprocurement@meda.org; bid with a film partner."],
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
    "1. Mon 21 Dec: finalise the Kenya Re CRM bid (22 Dec, 10 AM) and submit on e-GP the ICTA "
    "ICT Summit events RFQ (11 AM), KEBS display-screen hire and EBK convention events (10:30 "
    "AM); decide on the Smart Academy proposal (22 Dec).<br/>"
    "2. By Thu 24 Dec, 11 AM: KeNHA website re-design RFQ on egpkenya.go.ke; check the CCTV "
    "Galana Road tender (24 Dec) and Nairobi Water TV commercials (25 Dec).<br/>"
    "3. Tue 29 Dec, 10 AM: attend the Kenya Power PDMS pre-bid at Stima Plaza; by 31 Dec, 10 PM "
    "file Amref Sacco prequalification (website, events/sound, photo/video; KES 2,500 each).<br/>"
    "4. By 12 Jan: Kenya Power headsets and telephony (AGPO) and PDMS bids; find buyers of the "
    "CCTV access-control (7 Jan) and CCTV maintenance (12 and 15 Jan) tenders.<br/>"
    "5. By 15 Jan, 5 PM: email the ILRI website proposal; confirm the GEDRMS closing date (28 Jan "
    "or 23 Feb) and lots; ASK Mt. Kenya (15 Jan), RBA (29 Jan) and KCB (31 Jan) registrations.",
    bg=LIGHT, line=TEAL)]))

s.append(P("Sources", h2))
src = ParagraphStyle("src", parent=small, textColor=GREY, spaceAfter=2)
for line in [
    "e-GP RFQs (ICTA events, EBK, KEBS screens, TWSCL, KeNHA website), NCWSC TV commercials, "
    "MEDA, ASK Mt. Kenya, KCB EOI, UNOPS RFQ/2026/65793, WIPO rfx_866: asch.africa tender "
    "tracker (checked 19 Dec 2026); egpkenya.go.ke; tenders.go.ke; ungm.org",
    "Kenya Power PDMS, CAD licences, headsets, animated videos and cabling: MyGov 15 Dec 2026 "
    "(gaa.go.ke); kplc.co.ke",
    "CBK, KNH, KSB, KenGen, Kenya Power licences, KE-SDLPP and NCC routers, Kenya Re CRM and AML, "
    "ICTA KDEAP items: kamatatender.co.ke ICT trade list (read 20 Dec 2026)",
    "ICTA GEDRMS: tenderyetu.com (KE-ICTA-574614-NC-RFP, issued 15 Dec 2026, closes 23 Feb "
    "2027); projects.worldbank.org notice OP00481439 via asch.africa (closes 28 Jan 2027); "
    "gaa.go.ke all-tenders list",
    "ILRI website RFP ILRI/RFP-017/2026: ilri.org/tenders; app.easygrant.io summary (issued 23 "
    "Nov 2026)",
    "Amref Sacco prequalification: tenderyetu.com (posted 10 Dec 2026); tenderskenya.co.ke; "
    "globaltenders.com category listings",
    "WASREB information system EOI, K-RISE notice: tenderyetu.com; RBA registration: gaa.go.ke",
    "CCTV tenders (refs. 153870008, 154241075, 153973660, 154240658, 153664197, 153974050): "
    "kenyatenders.com; tendersontime.com",
    "Recently closed items: tenderyetu.com; tenderskenya.co.ke; kamatatender.co.ke; gaa.go.ke",
    "Kenya Catalytic Jobs Fund: acdivoca.org (RFP KCJF-26-001); investor nominations: "
    "techtrendske.co.ke (7 Dec 2026)",
    "Bayer Foundation Women Entrepreneurs Award 2027: fundsforngos.org; bayerfoundation-wea.com",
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
