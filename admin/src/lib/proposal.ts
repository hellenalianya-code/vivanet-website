/**
 * Builds a Word (.docx) proposal draft for any tender, in the browser.
 * Part A = internal guide (not submitted); Part B = cover letter, company profile, capability
 * matched to the tender's wording, experience, staff, certifications, support, security,
 * declarations and enclosures. [Square brackets] are highlighted placeholders to fill in.
 */
import {
  AlignmentType, BorderStyle, Document, Footer, HeadingLevel, LevelFormat, Packer, PageBreak, PageNumber, Paragraph,
  ShadingType, Table, TableCell, TableRow, TabStopType, TextRun, WidthType,
} from 'docx';
import type { Tender } from './types';

const NAVY = '16202B', BLUE = '1F4FD8', GREY = '5B6775', LIGHT = 'EEF3FF', AMBER = 'FFF4DD';
const FONT = 'Arial';
const W = 9638; // A4 text width, 2 cm margins (DXA)

const COMPANY = {
  name: 'Vivanet Solutions Limited',
  address: 'Madonna House, 3rd Floor, Westlands Road, Nairobi',
  phone: '0769 404 537',
  email: 'info@vivanetsolutions.com',
  web: 'vivanetsolutions.com',
};

/** Vivanet capability blocks; chosen by matching the tender's words. */
const CAPABILITIES: { key: RegExp; title: string; scope: string; brands: string }[] = [
  {
    key: /audio|visual|\bav\b|video ?conferenc|conference|boardroom|projector|screen|display|smart ?board|telepresence|digital signage|sound|pa system/i,
    title: 'Audio-visual and video conferencing',
    scope: 'Boardrooms and meeting rooms, Microsoft Teams Rooms and Zoom Rooms, displays, video walls, digital signage, projectors, conference microphones and sound systems, plus preventive maintenance.',
    brands: 'Poly, Logitech, Yealink, Samsung, LG, Epson, Shure, Biamp, Crestron',
  },
  {
    key: /cctv|surveillance|camera|security system|access control|nvr/i,
    title: 'CCTV and security systems',
    scope: 'IP CCTV design and installation, NVRs and storage, remote viewing, access control and intercoms, with maintenance contracts.',
    brands: 'Hikvision, Dahua, Axis, Uniview',
  },
  {
    key: /pabx|telecom|telephon|phone|ip phone|router|cisco|switch|network|unified communication|voip/i,
    title: 'Unified communications, telephony and networking',
    scope: 'IP PABX and Microsoft Teams Phone, desk and conference phones, routers and switches, structured cabling and Wi-Fi, with support contracts.',
    brands: 'Yealink, Grandstream, Cisco, MikroTik, Ubiquiti, Microsoft',
  },
  {
    key: /software|system|website|web|portal|app|application|digital|automation|dashboard|data|erp|crm|lms|e-?learning|records|ict services|mis/i,
    title: 'Software, websites and digital solutions',
    scope: 'Custom business systems, portals and websites, integrations and APIs, dashboards and reporting, workflow automation, website maintenance and hosting support.',
    brands: 'Microsoft 365, cloud hosting partners, open-source platforms as specified',
  },
  {
    key: /event|conference management|exhibition|launch|agm|live ?stream|hybrid|photography|videography|staging|lighting/i,
    title: 'Event AV and technical production',
    scope: 'Staging, sound, LED screens, lighting, interpretation equipment, hybrid meetings and live streaming for conferences, launches and AGMs, with an on-site technical crew.',
    brands: 'Own and partner rental inventory',
  },
  {
    key: /ict equipment|computer|laptop|desktop|printer|hardware|accessor|licen[cs]e/i,
    title: 'ICT equipment and licences',
    scope: 'Laptops, desktops, monitors, meeting-room PCs, peripherals and software licences, set up and delivered ready to use.',
    brands: 'HP, Dell, Lenovo, Microsoft',
  },
];

function runs(text: string, opts: Record<string, unknown> = {}) {
  return text
    .split(/(\[[^\]]+\]|\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((p) =>
      p.startsWith('[') && p.endsWith(']')
        ? new TextRun({ text: p, highlight: 'yellow', font: FONT, ...opts })
        : p.startsWith('**')
          ? new TextRun({ text: p.slice(2, -2), bold: true, font: FONT, ...opts })
          : new TextRun({ text: p, font: FONT, ...opts }),
    );
}
const P = (t: string, run: Record<string, unknown> = {}) => new Paragraph({ children: runs(t, run), spacing: { after: 120 } });
const H = (t: string, heading: (typeof HeadingLevel)[keyof typeof HeadingLevel]) => new Paragraph({ heading, children: [new TextRun({ text: t, font: FONT })] });
const bullet = (t: string) => new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: runs(t), spacing: { after: 60 } });
const num = (t: string, reference: string) => new Paragraph({ numbering: { reference, level: 0 }, children: runs(t), spacing: { after: 60 } });
const spacer = () => new Paragraph({ children: [], spacing: { after: 120 } });

const line = { style: BorderStyle.SINGLE, size: 4, color: 'C8D3DD' };
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
function table(header: string[] | null, rows: string[][], widths: number[]) {
  const cell = (text: string, w: number, head: boolean, shade: boolean) =>
    new TableCell({
      width: { size: w, type: WidthType.DXA },
      borders: { top: line, bottom: line, left: line, right: line },
      shading: head ? { fill: NAVY, type: ShadingType.CLEAR, color: 'auto' } : shade ? { fill: 'F5F7FA', type: ShadingType.CLEAR, color: 'auto' } : undefined,
      margins: { top: 70, bottom: 70, left: 100, right: 100 },
      children: text.split('\n').map((l) => new Paragraph({ children: runs(l, head ? { bold: true, color: 'FFFFFF', size: 19 } : { size: 19 }), spacing: { after: 0 } })),
    });
  return new Table({
    width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA },
    columnWidths: widths,
    rows: [
      ...(header ? [new TableRow({ tableHeader: true, children: header.map((h, i) => cell(h, widths[i], true, false)) })] : []),
      ...rows.map((r, ri) => new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, widths[i], false, ri % 2 === 1)) })),
    ],
  });
}
function box(title: string, lines: string[], fill = LIGHT, edge = BLUE) {
  return new Table({
    width: { size: W, type: WidthType.DXA },
    columnWidths: [W],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: W, type: WidthType.DXA },
            shading: { fill, type: ShadingType.CLEAR, color: 'auto' },
            borders: { top: none, bottom: none, right: none, left: { style: BorderStyle.SINGLE, size: 24, color: edge } },
            margins: { top: 120, bottom: 120, left: 200, right: 200 },
            children: [new Paragraph({ children: runs(title, { bold: true }), spacing: { after: 80 } }), ...lines.map((l) => new Paragraph({ children: runs(l), spacing: { after: 60 } }))],
          }),
        ],
      }),
    ],
  });
}

const longDate = (d = new Date()) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export function matchCapabilities(t: Pick<Tender, 'title' | 'fit' | 'section'>) {
  const text = `${t.title} ${t.fit ?? ''} ${t.section ?? ''}`;
  const hits = CAPABILITIES.filter((c) => c.key.test(text));
  return hits.length ? hits : CAPABILITIES.slice(0, 3);
}

export async function buildProposal(t: Tender): Promise<Blob> {
  const caps = matchCapabilities(t);
  const isPrequal = t.kind === 'prequalification' || /prequalif|supplier list|registration of suppliers/i.test(t.title);
  const docTitle = isPrequal ? 'Application for Supplier Prequalification' : 'Technical Proposal';
  const ref = t.reference ?? '[tender reference]';

  const children: (Paragraph | Table)[] = [
    new Paragraph({ children: [new TextRun({ text: COMPANY.name.toUpperCase(), bold: true, size: 40, color: NAVY, font: FONT })], spacing: { after: 60 } }),
    P(`${COMPANY.address}  |  Tel: ${COMPANY.phone}  |  ${COMPANY.email}  |  ${COMPANY.web}`, { color: GREY, size: 19 }),
    spacer(),
    new Paragraph({ children: [new TextRun({ text: docTitle, bold: true, size: 36, color: NAVY, font: FONT })], spacing: { after: 120 } }),
    new Paragraph({ children: [new TextRun({ text: t.buyer, size: 30, color: BLUE, font: FONT })], spacing: { after: 120 } }),
    P(t.title, { size: 22 }),
    spacer(),
    table(['Item', 'Details'], [
      ['Buyer', t.buyer],
      ['Tender / notice', t.title],
      ['Reference', ref],
      ['Posted', t.posted ?? '[date]'],
      ['Closing date', t.closes ?? '[closing date and time]'],
      ['Applicant', `${COMPANY.name}, a women-led company operating since 2013`],
      ['Contact person', '[Name], [Title]  |  [direct phone]  |  [email]'],
    ], [2600, W - 2600]),
    spacer(),
    P(`Draft generated ${longDate()} from the Vivanet admin. Version: DRAFT for internal review.`, { color: GREY, size: 18 }),
    new Paragraph({ children: [new PageBreak()] }),

    H('Part A. Internal guide (do not submit this part)', HeadingLevel.HEADING_1),
    box('Before you start', [
      `Download the full tender document${t.link ? ` from **${t.link}**` : ''} and read the instructions, evaluation criteria and mandatory documents. Adjust Part B to answer **every** requirement in the order the buyer asks.`,
      `Deadline: **${t.closes ?? '[closing date]'}**. Aim to submit at least 2 working days early.`,
      'Check: submission method (portal, email or tender box), number of copies, tender security / bid bond, fees, and whether a site visit or pre-bid meeting is mandatory.',
      ...(t.fit ? [`Report note on fit: ${t.fit}`] : []),
    ]),
    spacer(),
    H('Documents checklist (typical; confirm against the tender)', HeadingLevel.HEADING_2),
    table(['#', 'Document', 'Status'], [
      'Certificate of incorporation', 'CR12 (not older than 12 months)', 'KRA PIN certificate', 'Valid tax compliance certificate',
      'Single business permit', 'AGPO certificate (women), if the tender reserves for or favours AGPO', 'Audited accounts (2–3 years) or bank statements',
      'Bank reference letter', 'Client reference letters / LPOs / completion certificates', 'Manufacturer authorisation letters', 'Staff CVs and certificates',
      'ODPC (Data Protection) registration', 'Tender security / bid bond (if required)', 'Signed declarations and forms from the tender document',
    ].map((d, i) => [String(i + 1), d, '☐']), [600, 7438, 1600]),
    box('Rules to respect', ['Do not contact the buyer’s staff to influence the decision. Ask questions only through the channel the tender names, before its clarification deadline.'], AMBER, 'C98A00'),
    new Paragraph({ children: [new PageBreak()] }),

    H('Part B. Proposal', HeadingLevel.HEADING_1),
    H('1. Cover letter', HeadingLevel.HEADING_2),
    P('[Date]'),
    P('[Head of Procurement / Tender Committee]'),
    P(t.buyer),
    P('[Address], Kenya'),
    P('Dear Sir/Madam,'),
    P(`**RE: ${t.title.toUpperCase()}${t.reference ? ` (${t.reference})` : ''}**`),
    P(`We refer to the above ${isPrequal ? 'prequalification notice' : 'tender'}. ${COMPANY.name} is pleased to submit this ${isPrequal ? 'application' : 'proposal'}${isPrequal ? ' for the following categories: [list the categories]' : ''}.`),
    P(`Vivanet Solutions is a Nairobi technology company, operating since 2013, that supplies, installs and supports ${caps.map((c) => c.title.toLowerCase()).join(', ')}. We are a **women-led** company with [number] staff, including [number] certified engineers and technicians, and we support clients across Kenya.`),
    P('[One paragraph on why Vivanet is the right partner for this buyer: their sector, their sites, what matters to them (e.g. reliability, security, uptime, value for money).]'),
    P('We confirm that the information in this submission is true and complete, and we look forward to working with you.'),
    P('Yours faithfully,'),
    spacer(),
    P('[Name]'),
    P('[Title]'),
    P(`For and on behalf of ${COMPANY.name}`),
    new Paragraph({ children: [new PageBreak()] }),

    H('2. Company profile', HeadingLevel.HEADING_2),
    table(null, [
      ['Registered name', COMPANY.name], ['Registration number', '[number]'], ['KRA PIN', '[PIN]'], ['Year established', '2013'],
      ['Ownership', 'Women-led. [Women’s ownership share] (see CR12). AGPO certificate no. [number]'], ['Physical address', COMPANY.address],
      ['Telephone / WhatsApp', COMPANY.phone], ['Email', COMPANY.email], ['Website', COMPANY.web], ['Staff', '[number] in total; [number] engineers and technicians'],
      ['Annual turnover', '[last financial year, KES]'],
    ], [3000, W - 3000]),
    spacer(),
    P('**How we work.** Site survey and requirements → design and quotation → supply of genuine equipment → installation and testing → training and handover → support under an agreed service level.'),

    H('3. Understanding of the requirement', HeadingLevel.HEADING_2),
    P(`[Restate the buyer’s requirement in 3–5 sentences, in your own words: what ${t.buyer} needs, where, by when, and what success looks like. Quote the tender’s own scope headings.]`),

    H('4. Our capability and proposed approach', HeadingLevel.HEADING_2),
    ...caps.flatMap((c) => [
      H(c.title, HeadingLevel.HEADING_3),
      P(`**What we offer.** ${c.scope}`),
      P('**Proposed approach for this tender.** [Steps, timeline and deliverables specific to this requirement.]'),
      P('**Relevant experience.** [2–3 sentences on the most relevant past projects: client type, size, year.]'),
      P(`**Brands and partners.** [${c.brands}, as applicable]`),
    ]),

    H('5. Experience and references', HeadingLevel.HEADING_2),
    table(['Client', 'Work done', 'Year', 'Value (KES)'], [
      ['[Company A]', '[project most similar to this tender]', '[year]', '[value]'],
      ['[Company B]', '[project]', '[year]', '[value]'],
      ['[Company C]', '[project]', '[year]', '[value]'],
    ], [2400, 4638, 1000, 1600]),
    spacer(),
    table(['Referee organisation', 'Contact person', 'Title', 'Phone / email'], [
      ['[Company A]', '[Name]', '[Title]', '[contact]'],
      ['[Company B]', '[Name]', '[Title]', '[contact]'],
    ], [2700, 2300, 2000, 2638]),

    H('6. Key staff', HeadingLevel.HEADING_2),
    table(['Name', 'Role on this assignment', 'Qualifications and certifications', 'Years'], [
      ['[Name]', 'Project lead', '[qualification]', '[n]'],
      ['[Name]', 'Lead engineer', '[certifications]', '[n]'],
      ['[Name]', 'Support lead (Vivanet Care)', '[qualification]', '[n]'],
    ], [2000, 2700, 3938, 1000]),

    H('7. Genuine products, warranty and support', HeadingLevel.HEADING_2),
    P('All equipment and software licences we supply are **genuine**, bought through authorised distributors, and carry the **full manufacturer warranty**. Serial numbers and warranty registrations are handed over at delivery.'),
    table(['Priority', 'Response', 'On site (Nairobi)', 'On site (other towns)'], [
      ['Critical (system down)', '30 minutes', '[2] hours', '[24] hours'],
      ['High (partly down)', '1 hour', '[4] hours', '[24–48] hours'],
      ['Normal', '4 hours', 'Next working day', '[2–3] working days'],
    ], [3238, 1800, 2200, 2400]),
    spacer(),
    bullet(`Helpdesk: ${COMPANY.phone} (call or WhatsApp) and [support email], [hours].`),
    bullet('Preventive maintenance visits: [two] per year, with a written report.'),

    H('8. Confidentiality, data protection and safety', HeadingLevel.HEADING_2),
    bullet('Sign the buyer’s non-disclosure agreement; keep all information, drawings and network details confidential.'),
    bullet('Comply with Kenya’s Data Protection Act, 2019 (ODPC Reg. No. [number]).'),
    bullet('Use named, vetted staff on site; follow site rules, access control and change procedures.'),
    bullet('Configure devices securely; dispose of replaced equipment through a licensed e-waste handler.'),
    bullet('Follow health and safety procedures for electrical work and work at height.'),

    H('9. Price', HeadingLevel.HEADING_2),
    P('[Use the buyer’s price schedule / bill of quantities if provided. State currency, VAT treatment, validity period of the offer and payment terms.]'),

    H('10. Declarations', HeadingLevel.HEADING_2),
    ...[
      'The information and documents in this submission are true, complete and correct.',
      'The company, its directors and staff are not debarred or suspended from procurement in Kenya or elsewhere.',
      `We have no conflict of interest with any ${t.buyer} director, employee or their relatives. [Disclose any.]`,
      'We have not offered and will not offer any bribe, gift or inducement.',
      'We are tax compliant and will keep statutory documents valid for the contract period.',
    ].map((d) => num(d, 'decl')),
    spacer(),
    table(null, [['Name', '[Director’s name]'], ['Title', '[Title]'], ['Signature', ''], ['Date', ''], ['Company stamp', '']], [2600, W - 2600]),
  ];

  const doc = new Document({
    creator: 'Vivanet Solutions',
    title: `${COMPANY.name} – ${t.buyer} – ${docTitle}`,
    styles: {
      default: { document: { run: { font: FONT, size: 22, color: '1F2A37' }, paragraph: { spacing: { line: 276 } } } },
      paragraphStyles: [
        { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 32, bold: true, color: NAVY }, paragraph: { spacing: { before: 120, after: 200 }, keepNext: true, outlineLevel: 0 } },
        { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 26, bold: true, color: BLUE }, paragraph: { spacing: { before: 300, after: 120 }, keepNext: true, outlineLevel: 1 } },
        { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 22, bold: true, color: NAVY }, paragraph: { spacing: { before: 200, after: 80 }, keepNext: true, outlineLevel: 2 } },
      ],
    },
    numbering: {
      config: [
        { reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] },
        { reference: 'decl', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] },
      ],
    },
    sections: [
      {
        properties: { page: { margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                tabStops: [{ type: TabStopType.RIGHT, position: W }],
                children: [
                  new TextRun({ text: `Vivanet Solutions – ${t.buyer}`, size: 16, color: GREY, font: FONT }),
                  new TextRun({ children: ['\tPage ', PageNumber.CURRENT], size: 16, color: GREY, font: FONT }),
                ],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });
  return Packer.toBlob(doc);
}

export function proposalFileName(t: Tender) {
  const slug = t.buyer.replace(/\([^)]*\)/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40);
  return `Vivanet_Proposal_${slug}_${new Date().toISOString().slice(0, 10)}.docx`;
}
