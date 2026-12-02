#!/usr/bin/env node
/**
 * Builds tailored Word proposals from JSON specs written by the weekly research.
 *
 *   node proposals/make_proposal.cjs proposals/current/*.json --out proposals/out
 *
 * Each spec describes one tender (see proposals/README.md for the fields). The output folder gets
 * one .docx per spec plus manifest.json, which sync_proposals.py uploads to the admin.
 * [Square brackets] in any text become yellow-highlighted placeholders for Vivanet to fill in.
 */
const fs = require('fs');
const path = require('path');
const {
  AlignmentType, BorderStyle, Document, Footer, HeadingLevel, LevelFormat, Packer, PageBreak, PageNumber, Paragraph,
  ShadingType, Table, TableCell, TableRow, TabStopType, TextRun, WidthType,
} = require('docx');

const NAVY = '16202B', BLUE = '1F4FD8', GREY = '5B6775', LIGHT = 'EEF3FF', AMBER = 'FFF4DD';
const FONT = 'Arial';
const W = 9638; // A4 text width with 2 cm margins

const COMPANY = {
  name: 'Vivanet Solutions Limited',
  address: 'Madonna House, 3rd Floor, Westlands Road, Nairobi',
  phone: '0769 404 537',
  email: 'hellenalianya@gmail.com',
  web: 'vivanetsolutions.co.ke',
};

// ── text helpers ─────────────────────────────────────────────────────────
function runs(text, opts = {}) {
  return String(text)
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
const P = (t, run = {}) => new Paragraph({ children: runs(t, run), spacing: { after: 120 } });
const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: t, font: FONT })] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: t, font: FONT })] });
const H3 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: t, font: FONT })] });
const bullet = (t) => new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: runs(t), spacing: { after: 60 } });
const numbered = (t, reference) => new Paragraph({ numbering: { reference, level: 0 }, children: runs(t), spacing: { after: 60 } });
const spacer = () => new Paragraph({ children: [], spacing: { after: 120 } });
const pageBreak = () => new Paragraph({ children: [new PageBreak()] });

const line = { style: BorderStyle.SINGLE, size: 4, color: 'C8D3DD' };
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
function table(header, rows, widths) {
  const cell = (text, w, head, shade) =>
    new TableCell({
      width: { size: w, type: WidthType.DXA },
      borders: { top: line, bottom: line, left: line, right: line },
      shading: head ? { fill: NAVY, type: ShadingType.CLEAR, color: 'auto' } : shade ? { fill: 'F5F7FA', type: ShadingType.CLEAR, color: 'auto' } : undefined,
      margins: { top: 70, bottom: 70, left: 100, right: 100 },
      children: String(text ?? '').split('\n').map((l) => new Paragraph({ children: runs(l, head ? { bold: true, color: 'FFFFFF', size: 19 } : { size: 19 }), spacing: { after: 0 } })),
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
function box(title, lines, fill = LIGHT, edge = BLUE) {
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

// ── defaults used when a spec leaves a section out ───────────────────────
const DEFAULT_DOCS = [
  'Certificate of incorporation', 'CR12 (not older than 12 months)', 'KRA PIN certificate', 'Valid tax compliance certificate',
  'Single business permit', 'AGPO certificate (women) / proof of women ownership', 'Audited accounts (2–3 years) or bank statements',
  'Bank reference letter', 'Client reference letters / LPOs / completion certificates', 'Manufacturer / distributor authorisation letters',
  'Staff CVs and certificates', 'ODPC (Data Protection) registration certificate', 'Signed declarations and forms from the tender document',
];
const DEFAULT_SECURITY = [
  'Sign the buyer’s non-disclosure agreement and keep all information, drawings and network details confidential.',
  'Use only named, vetted staff on site, with company ID; follow site rules, access control and change procedures.',
  'Comply with Kenya’s Data Protection Act, 2019 (ODPC Reg. No. [number]).',
  'Configure devices securely: change default passwords, apply firmware updates, follow the buyer’s IT security standards.',
  'Dispose of replaced equipment through a licensed e-waste handler.',
  'Follow health and safety procedures for electrical work and work at height.',
];

function build(spec) {
  const s = { documents: DEFAULT_DOCS, security: DEFAULT_SECURITY, rules: ['Do not contact the buyer’s staff to influence the decision; ask questions only through the channel the notice names.'], ...spec };
  const kind = s.doc_title || 'Technical Proposal';
  const cats = s.categories || [];

  const children = [
    // cover
    new Paragraph({ children: [new TextRun({ text: COMPANY.name.toUpperCase(), bold: true, size: 40, color: NAVY, font: FONT })], spacing: { after: 60 } }),
    P(`${COMPANY.address}  |  Tel: ${COMPANY.phone}  |  ${COMPANY.email}  |  ${COMPANY.web}`, { color: GREY, size: 19 }),
    spacer(),
    new Paragraph({ children: [new TextRun({ text: kind, bold: true, size: 36, color: NAVY, font: FONT })], spacing: { after: 120 } }),
    new Paragraph({ children: [new TextRun({ text: s.buyer, size: 30, color: BLUE, font: FONT })], spacing: { after: 120 } }),
    P(s.title),
    spacer(),
    table(['Item', 'Details'], [
      ['Applicant', `${COMPANY.name}, a women-led company operating since 2013`],
      ...(cats.length ? [['Scope / categories', cats.map((c) => c.name).join('\n')]] : []),
      ['Reference', s.reference || '[reference]'],
      ['Posted', s.posted || 'not confirmed'],
      ['Closing date', s.closes || '[closing date]'],
      ['Submission', s.submission_short || '[how to submit]'],
      ['Contact person', '[Name], [Title]  |  [direct phone]  |  [email]'],
    ], [2600, W - 2600]),
    spacer(),
    P(`Researched and drafted for Vivanet on ${s.research_date || ''}. Version: DRAFT for internal review.`, { color: GREY, size: 18 }),
    pageBreak(),

    // Part A
    H1('Part A. Internal guide (do not submit this part)'),
    box('Why bid, and how', [...(s.why_bid ? [`**Why this fits Vivanet:** ${s.why_bid}`] : []), ...(s.submission || [])]),
    spacer(),
    ...(s.fees ? [H2('Fees and security'), ...[].concat(s.fees).map((f) => P(f))] : []),
    ...(s.decisions?.length ? [H2('Decisions to make before submitting'), ...s.decisions.map((d) => numbered(d, 'decisions'))] : []),
    H2('Documents checklist'),
    ...(s.documents_note ? [P(s.documents_note)] : []),
    table(['#', 'Document', 'Status'], s.documents.map((d, i) => [String(i + 1), d, '☐']), [600, 7438, 1600]),
    box('Rules to respect', s.rules, AMBER, 'C98A00'),
    ...(s.sources?.length ? [P(`Sources: ${s.sources.join('; ')}`, { color: GREY, size: 17 })] : []),
    pageBreak(),

    // Part B
    H1(`Part B. ${kind}`),
    H2('1. Cover letter'),
    P('[Date]'),
    P(s.addressee || '[Head of Procurement]'),
    P(s.buyer),
    P(s.buyer_address || 'Nairobi, Kenya'),
    P('Dear Sir/Madam,'),
    P(`**RE: ${(s.re_line || s.title).toUpperCase()}${s.reference && !String(s.re_line || '').includes(s.reference) ? ` (${s.reference})` : ''}**`),
    P(s.cover_intro || `We refer to your notice for ${s.title}. ${COMPANY.name} is pleased to submit this ${kind.toLowerCase()}.`),
    ...(cats.length && s.list_categories_in_letter !== false ? cats.map((c) => bullet(c.name)) : []),
    P(s.about || 'Vivanet Solutions is a Nairobi technology company, operating since 2013, that supplies, installs and supports audio-visual and video conferencing, unified communications and telephony, ICT equipment, software and websites, CCTV and event technology. We are a **women-led** company with [number] staff, including [number] certified engineers and technicians, and we support clients across Kenya.'),
    ...(s.why_us ? [P(s.why_us)] : []),
    P('We confirm that the information in this submission is true and complete, and we look forward to working with you.'),
    P('Yours faithfully,'),
    spacer(),
    P('[Name]'),
    P('[Title]'),
    P(`For and on behalf of ${COMPANY.name}`),
    pageBreak(),

    H2('2. Company profile'),
    table(null, [
      ['Registered name', COMPANY.name], ['Registration number', '[number]'], ['KRA PIN', '[PIN]'], ['Year established', '2013'],
      ['Ownership', 'Women-led. [Women’s ownership share] (see CR12). AGPO certificate no. [number]'], ['Physical address', COMPANY.address],
      ['Telephone / WhatsApp', COMPANY.phone], ['Email', COMPANY.email], ['Website', COMPANY.web],
      ['Staff', '[number] in total; [number] engineers and technicians'], ['Annual turnover', '[last financial year, KES]'],
    ], [3000, W - 3000]),
    spacer(),
    P('**How we work.** Site survey and requirements → design and quotation → supply of genuine equipment → installation and testing → training and handover → support under an agreed service level.'),

    ...(s.understanding ? [H2('3. Our understanding of the requirement'), ...[].concat(s.understanding).map((u) => P(u))] : []),

    H2(s.understanding ? '4. Capability and proposed approach' : '3. Capability and proposed approach'),
    ...cats.flatMap((c) => [
      H3(c.name),
      ...(c.scope ? [P(`**What we offer.** ${c.scope}`)] : []),
      ...(c.approach ? [P(`**Approach for ${s.buyer}.** ${c.approach}`)] : []),
      P(`**Relevant experience.** ${c.experience || '[2–3 sentences on the most relevant past projects: client type, size, year.]'}`),
      P(`**Brands and partners.** ${c.brands || '[brands, as applicable]'}`),
    ]),

    H2('Experience and references'),
    table(['Client', 'Work done', 'Scope', 'Year', 'Value (KES)'], s.experience || [
      ['[Company A]', '[project most similar to this tender]', '[scope]', '[year]', '[value]'],
      ['[Company B]', '[project]', '[scope]', '[year]', '[value]'],
      ['[Company C]', '[project]', '[scope]', '[year]', '[value]'],
    ], [2200, 3638, 1200, 1000, 1600]),
    spacer(),
    table(['Referee organisation', 'Contact person', 'Title', 'Phone / email'], [
      ['[Company A]', '[Name]', '[Title]', '[contact]'],
      ['[Company B]', '[Name]', '[Title]', '[contact]'],
      ['[Company C]', '[Name]', '[Title]', '[contact]'],
    ], [2700, 2300, 2000, 2638]),

    H2('Key staff'),
    table(['Name', 'Role', 'Qualifications and certifications', 'Years'], s.staff || [
      ['[Name]', 'Managing Director', '[qualification]', '[n]'],
      ['[Name]', 'Technical lead', '[certifications]', '[n]'],
      ['[Name]', 'Support lead (Vivanet Care)', '[qualification]', '[n]'],
    ], [2000, 2700, 3938, 1000]),

    H2('Genuine products, warranty and support'),
    P('All equipment and software licences we supply are **genuine**, bought through authorised distributors, and carry the **full manufacturer warranty**. Serial numbers and warranty registrations are handed over at delivery.'),
    table(['Priority', 'Response', 'On site (Nairobi)', 'On site (other towns)'], [
      ['Critical (system down)', '30 minutes', '[2] hours', '[24] hours'],
      ['High (partly down)', '1 hour', '[4] hours', '[24–48] hours'],
      ['Normal', '4 hours', 'Next working day', '[2–3] working days'],
    ], [3238, 1800, 2200, 2400]),
    spacer(),
    bullet(`Helpdesk: ${COMPANY.phone} (call or WhatsApp) and [support email], [hours].`),
    bullet('Preventive maintenance visits: [two] per year, with a written report.'),

    H2('Confidentiality, data protection and safety'),
    ...s.security.map((x) => bullet(x)),

    ...(s.price_note ? [H2('Price'), P(s.price_note)] : []),

    H2('Declarations'),
    ...[
      'The information and documents in this submission are true, complete and correct.',
      'The company, its directors and staff are not debarred, suspended or excluded from procurement in Kenya or elsewhere.',
      `We have no conflict of interest with any ${s.buyer} director, employee or their relatives. [Disclose any.]`,
      'We have not offered, and will not offer, any bribe, gift or inducement, and have not tried to influence this process.',
      'We are tax compliant and will keep our statutory documents valid throughout.',
      ...(s.extra_declarations || []),
    ].map((d) => numbered(d, 'decl')),
    spacer(),
    table(null, [['Name', '[Director’s name]'], ['Title', '[Title]'], ['Signature', ''], ['Date', ''], ['Company stamp', '']], [2600, W - 2600]),
  ];

  return new Document({
    creator: 'Vivanet Solutions',
    title: `${COMPANY.name} – ${s.buyer} – ${kind}`,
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
        ...['decisions', 'decl'].map((reference) => ({ reference, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] })),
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
                  new TextRun({ text: `Vivanet Solutions – ${s.buyer}`, size: 16, color: GREY, font: FONT }),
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
}

const REQUIRED = ['tender_id', 'buyer', 'title', 'summary', 'categories'];

async function main() {
  const args = process.argv.slice(2);
  const outIdx = args.indexOf('--out');
  const out = outIdx >= 0 ? args[outIdx + 1] : 'proposals/out';
  const files = args.filter((a, i) => a.endsWith('.json') && i !== outIdx + 1);
  fs.mkdirSync(out, { recursive: true });
  const manifest = [];
  let failed = 0;
  for (const f of files) {
    try {
      const spec = JSON.parse(fs.readFileSync(f, 'utf8'));
      const missing = REQUIRED.filter((k) => !spec[k] || (Array.isArray(spec[k]) && !spec[k].length));
      if (missing.length) throw new Error(`missing ${missing.join(', ')}`);
      const slug = (spec.short_name || spec.buyer).replace(/\([^)]*\)/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40);
      const file = `Vivanet_Proposal_${slug}_${spec.research_date || 'draft'}.docx`;
      const buf = await Packer.toBuffer(build(spec));
      fs.writeFileSync(path.join(out, file), buf);
      manifest.push({ tender_id: spec.tender_id, research_date: spec.research_date, file, summary: spec.summary, buyer: spec.buyer });
      console.log(`Built ${file} (${Math.round(buf.length / 1024)} KB) from ${path.basename(f)}`);
    } catch (e) {
      failed++;
      console.error(`::error::${path.basename(f)}: ${e.message}`);
    }
  }
  fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 1));
  console.log(`${manifest.length} proposal(s) built, ${failed} failed.`);
  if (failed && !manifest.length) process.exit(1);
}

main();
