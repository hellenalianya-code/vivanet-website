/**
 * A small Word (.docx) viewer: turns a .docx Blob into page-like HTML elements so a proposal can be
 * read in the admin before downloading. It covers what our proposals use: headings and styles, bold /
 * italic / colours / sizes, yellow highlighted [placeholders], bullet and numbered lists, tables with
 * shaded cells and coloured left borders, links and page breaks. Text is always inserted as text
 * (never as HTML), so a document can't inject anything into the page.
 */
import JSZip from 'jszip';

type Css = Partial<CSSStyleDeclaration>;
interface StyleDef { basedOn?: string; p?: Element; r?: Element }

const kids = (el: Element | null | undefined, name?: string) =>
  el ? Array.from(el.children).filter((c) => !name || c.localName === name) : [];
const kid = (el: Element | null | undefined, name: string) => kids(el, name)[0];
const val = (el: Element | null | undefined, attr = 'val') => el?.getAttribute(`w:${attr}`) ?? null;
const on = (el: Element | undefined) => !!el && !['false', '0', 'none'].includes(val(el) ?? 'true');
const twip = (n: string | null) => (n ? Number(n) / 15 : 0); // twips → CSS px
const hex = (c: string | null) => (c && /^[0-9A-Fa-f]{6}$/.test(c) ? `#${c}` : null);

const HIGHLIGHT: Record<string, string> = {
  yellow: '#ffff00', green: '#00ff00', cyan: '#00ffff', magenta: '#ff00ff', blue: '#0000ff', red: '#ff0000',
  darkBlue: '#000080', darkCyan: '#008080', darkGreen: '#008000', darkMagenta: '#800080', darkRed: '#800000',
  darkYellow: '#808000', darkGray: '#808080', lightGray: '#c0c0c0', black: '#000000', white: '#ffffff',
};

function runCss(rPr: Element | undefined, css: Css) {
  if (!rPr) return;
  const b = kid(rPr, 'b'); if (b) css.fontWeight = on(b) ? '700' : '400';
  const i = kid(rPr, 'i'); if (i) css.fontStyle = on(i) ? 'italic' : 'normal';
  const u = kid(rPr, 'u'); if (u) css.textDecoration = val(u) && val(u) !== 'none' ? 'underline' : 'none';
  const strike = kid(rPr, 'strike'); if (strike && on(strike)) css.textDecoration = 'line-through';
  const c = hex(val(kid(rPr, 'color'))); if (c) css.color = c;
  const sz = val(kid(rPr, 'sz')); if (sz) css.fontSize = `${Number(sz) / 2}pt`;
  const font = kid(rPr, 'rFonts')?.getAttribute('w:ascii'); if (font) css.fontFamily = `"${font}", Arial, sans-serif`;
  const shd = hex(val(kid(rPr, 'shd'), 'fill')); if (shd) css.backgroundColor = shd;
  const hl = val(kid(rPr, 'highlight')); if (hl && HIGHLIGHT[hl]) css.backgroundColor = HIGHLIGHT[hl];
  const va = val(kid(rPr, 'vertAlign')); if (va === 'superscript' || va === 'subscript') { css.verticalAlign = va === 'superscript' ? 'super' : 'sub'; css.fontSize = '0.75em'; }
  if (on(kid(rPr, 'caps'))) css.textTransform = 'uppercase';
}

function paraCss(pPr: Element | undefined, css: Css) {
  if (!pPr) return;
  const jc = val(kid(pPr, 'jc'));
  if (jc) css.textAlign = jc === 'both' ? 'justify' : jc === 'end' || jc === 'right' ? 'right' : jc === 'center' ? 'center' : 'left';
  const sp = kid(pPr, 'spacing');
  if (sp) {
    if (val(sp, 'before') != null) css.marginTop = `${twip(val(sp, 'before'))}px`;
    if (val(sp, 'after') != null) css.marginBottom = `${twip(val(sp, 'after'))}px`;
    const line = val(sp, 'line');
    if (line && (val(sp, 'lineRule') ?? 'auto') === 'auto') css.lineHeight = String(Math.max(1, Number(line) / 240) * 1.15);
  }
  const ind = kid(pPr, 'ind');
  if (ind) {
    const left = val(ind, 'left') ?? val(ind, 'start');
    if (left) css.paddingLeft = `${twip(left)}px`;
  }
  const shd = hex(val(kid(pPr, 'shd'), 'fill')); if (shd) css.backgroundColor = shd;
  const bdr = kid(pPr, 'pBdr');
  for (const side of ['top', 'bottom', 'left', 'right'] as const) {
    const s = kid(bdr, side);
    if (s && val(s) !== 'none' && val(s) !== 'nil') {
      const w = Math.max(1, Number(val(s, 'sz') ?? 4) / 8);
      (css as Record<string, string>)[`border${side[0].toUpperCase()}${side.slice(1)}`] = `${w}px solid ${hex(val(s, 'color')) ?? '#000'}`;
    }
  }
}

function cellBorders(tcPr: Element | undefined, tblBorders: Element | undefined, css: Css) {
  const own = kid(tcPr, 'tcBorders');
  for (const side of ['top', 'bottom', 'left', 'right'] as const) {
    const s = kid(own, side) ?? kid(tblBorders, side === 'left' ? 'left' : side) ?? kid(tblBorders, side === 'left' || side === 'right' ? 'insideV' : 'insideH');
    const key = `border${side[0].toUpperCase()}${side.slice(1)}`;
    if (!s || ['none', 'nil'].includes(val(s) ?? '')) (css as Record<string, string>)[key] = 'none';
    else (css as Record<string, string>)[key] = `${Math.max(1, Number(val(s, 'sz') ?? 4) / 8)}px solid ${hex(val(s, 'color')) ?? '#000'}`;
  }
}

export interface RenderedDoc { pages: HTMLElement[]; pageWidth: number }

export async function renderDocx(blob: Blob): Promise<RenderedDoc> {
  const zip = await JSZip.loadAsync(blob);
  const read = async (p: string) => {
    const f = zip.file(p);
    return f ? new DOMParser().parseFromString(await f.async('text'), 'application/xml') : null;
  };
  const [doc, stylesXml, numXml, relsXml] = await Promise.all([
    read('word/document.xml'), read('word/styles.xml'), read('word/numbering.xml'), read('word/_rels/document.xml.rels'),
  ]);
  if (!doc) throw new Error('This file is not a Word document.');

  // styles
  const styles = new Map<string, StyleDef>();
  let defaultR: Element | undefined, defaultP: Element | undefined, defaultParaStyle = 'Normal';
  if (stylesXml) {
    const dd = kid(stylesXml.documentElement, 'docDefaults');
    defaultR = kid(kid(dd, 'rPrDefault'), 'rPr');
    defaultP = kid(kid(dd, 'pPrDefault'), 'pPr');
    for (const s of kids(stylesXml.documentElement, 'style')) {
      const id = s.getAttribute('w:styleId');
      if (!id) continue;
      if (s.getAttribute('w:type') === 'paragraph' && s.getAttribute('w:default') === '1') defaultParaStyle = id;
      styles.set(id, { basedOn: val(kid(s, 'basedOn')) ?? undefined, p: kid(s, 'pPr'), r: kid(s, 'rPr') });
    }
  }
  const chain = (id: string | null) => {
    const out: StyleDef[] = [];
    for (let cur = id, n = 0; cur && styles.has(cur) && n < 10; n++) { const s = styles.get(cur)!; out.unshift(s); cur = s.basedOn ?? null; }
    return out;
  };

  // numbering
  const numFmt = new Map<string, Map<string, { fmt: string; text: string; indent: number }>>();
  if (numXml) {
    const abstract = new Map<string, Element>();
    for (const a of kids(numXml.documentElement, 'abstractNum')) abstract.set(a.getAttribute('w:abstractNumId') ?? '', a);
    for (const n of kids(numXml.documentElement, 'num')) {
      const a = abstract.get(val(kid(n, 'abstractNumId')) ?? '');
      const lv = new Map<string, { fmt: string; text: string; indent: number }>();
      for (const l of kids(a, 'lvl')) {
        lv.set(l.getAttribute('w:ilvl') ?? '0', {
          fmt: val(kid(l, 'numFmt')) ?? 'bullet',
          text: val(kid(l, 'lvlText')) ?? '•',
          indent: twip(val(kid(kid(l, 'pPr'), 'ind'), 'left')) || 24,
        });
      }
      numFmt.set(n.getAttribute('w:numId') ?? '', lv);
    }
  }
  const counters = new Map<string, number>();

  const rels = new Map<string, string>();
  for (const r of relsXml ? Array.from(relsXml.documentElement.children) : []) rels.set(r.getAttribute('Id') ?? '', r.getAttribute('Target') ?? '');

  // pages
  const body = kid(doc.documentElement, 'body');
  const sect = kid(body, 'sectPr');
  const pgW = twip(val(kid(sect, 'pgSz'), 'w') ?? '11906');
  const pgH = twip(val(kid(sect, 'pgSz'), 'h') ?? '16838');
  const mar = kid(sect, 'pgMar');
  const pad = ['top', 'right', 'bottom', 'left'].map((s) => `${twip(val(mar, s) ?? '1440')}px`).join(' ');
  const pages: HTMLElement[] = [];
  let page!: HTMLElement;
  const newPage = () => {
    page = document.createElement('div');
    page.className = 'docx-page';
    Object.assign(page.style, { width: `${pgW}px`, minHeight: `${pgH}px`, padding: pad });
    pages.push(page);
  };
  newPage();

  const baseRun: Css = { fontFamily: 'Arial, sans-serif', fontSize: '11pt' };
  runCss(defaultR, baseRun);

  const renderRuns = (container: Element, out: HTMLElement, inherited: Css, breakPage: () => void) => {
    for (const node of Array.from(container.children)) {
      if (node.localName === 'hyperlink') {
        const target = rels.get(node.getAttribute('r:id') ?? '') ?? '';
        const a = document.createElement('a');
        if (/^https?:\/\//i.test(target) || /^mailto:/i.test(target)) { a.href = target; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        renderRuns(node, a, inherited, breakPage);
        out.appendChild(a);
      } else if (node.localName === 'r') {
        const css: Css = { ...inherited };
        const rStyle = val(kid(kid(node, 'rPr'), 'rStyle'));
        for (const s of chain(rStyle)) runCss(s.r, css);
        runCss(kid(node, 'rPr'), css);
        for (const c of Array.from(node.children)) {
          if (c.localName === 't') { const span = document.createElement('span'); span.textContent = c.textContent; Object.assign(span.style, css); out.appendChild(span); }
          else if (c.localName === 'tab' || c.localName === 'ptab') { const span = document.createElement('span'); span.textContent = ' '; out.appendChild(span); }
          else if (c.localName === 'br') { if (c.getAttribute('w:type') === 'page') breakPage(); else out.appendChild(document.createElement('br')); }
          else if (c.localName === 'fldSimple' || c.localName === 'instrText') { /* fields (page numbers) skipped */ }
        }
      } else if (['ins', 'smartTag', 'sdt', 'sdtContent', 'customXml'].includes(node.localName)) {
        renderRuns(node, out, inherited, breakPage);
      }
    }
  };

  const renderPara = (p: Element, target: () => HTMLElement, topLevel: boolean) => {
    const pPr = kid(p, 'pPr');
    const styleId = val(kid(pPr, 'pStyle')) ?? defaultParaStyle;
    const pCss: Css = { margin: '0', lineHeight: '1.3', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' };
    const rCss: Css = { ...baseRun };
    paraCss(defaultP, pCss);
    for (const s of chain(styleId)) { paraCss(s.p, pCss); runCss(s.r, rCss); }
    paraCss(pPr, pCss);
    runCss(kid(pPr, 'rPr'), {}); // paragraph-mark formatting doesn't apply to text
    if (topLevel && on(kid(pPr, 'pageBreakBefore')) && page.childElementCount) newPage();

    const isHeading = /^Heading([1-6])$/i.exec(styleId);
    const el = document.createElement(isHeading ? (`h${isHeading[1]}` as 'h1') : 'p');
    Object.assign(el.style, pCss);

    const numPr = kid(pPr, 'numPr');
    if (numPr) {
      const numId = val(kid(numPr, 'numId')) ?? '';
      const ilvl = val(kid(numPr, 'ilvl')) ?? '0';
      const lvl = numFmt.get(numId)?.get(ilvl);
      if (lvl && numId !== '0') {
        const key = `${numId}:${ilvl}`;
        const n = (counters.get(key) ?? 0) + 1;
        counters.set(key, n);
        const marker = document.createElement('span');
        marker.className = 'docx-marker';
        marker.textContent = lvl.fmt === 'bullet' ? '•' : lvl.text.replace(/%\d/, lvl.fmt === 'lowerLetter' ? String.fromCharCode(96 + n) : lvl.fmt === 'upperLetter' ? String.fromCharCode(64 + n) : String(n));
        Object.assign(marker.style, { ...rCss, position: 'absolute', left: `${Math.max(0, lvl.indent - 18)}px`, backgroundColor: 'transparent' });
        el.style.position = 'relative';
        el.style.paddingLeft = `${lvl.indent}px`;
        el.appendChild(marker);
      }
    }

    let afterBreak = false;
    renderRuns(p, el, rCss, () => { afterBreak = true; });
    if (!el.textContent) el.innerHTML = '&nbsp;';
    const hasText = !!el.textContent?.replace(/ /g, '').trim();
    if (!(afterBreak && !hasText)) target().appendChild(el);
    if (afterBreak && topLevel) newPage();
  };

  const renderTable = (tbl: Element, target: () => HTMLElement) => {
    const tblPr = kid(tbl, 'tblPr');
    const tblBorders = kid(tblPr, 'tblBorders');
    const cols = kids(kid(tbl, 'tblGrid'), 'gridCol').map((g) => twip(val(g, 'w')));
    const table = document.createElement('table');
    table.className = 'docx-table';
    const total = cols.reduce((a, b) => a + b, 0);
    if (total) table.style.width = `${total}px`;
    const cg = document.createElement('colgroup');
    for (const w of cols) { const c = document.createElement('col'); c.style.width = `${w}px`; cg.appendChild(c); }
    table.appendChild(cg);
    for (const tr of kids(tbl, 'tr')) {
      const row = document.createElement('tr');
      for (const tc of kids(tr, 'tc')) {
        const tcPr = kid(tc, 'tcPr');
        const vm = kid(tcPr, 'vMerge');
        if (vm && val(vm) !== 'restart') continue;
        const td = document.createElement('td');
        const span = Number(val(kid(tcPr, 'gridSpan')) ?? 1);
        if (span > 1) td.colSpan = span;
        const css: Css = { verticalAlign: val(kid(tcPr, 'vAlign')) === 'center' ? 'middle' : 'top', padding: '4px 7px' };
        const fill = hex(val(kid(tcPr, 'shd'), 'fill')); if (fill) css.backgroundColor = fill;
        cellBorders(tcPr, tblBorders, css);
        const m = kid(tcPr, 'tcMar');
        if (m) css.padding = ['top', 'right', 'bottom', 'left'].map((s) => `${twip(val(kid(m, s), 'w')) || 4}px`).join(' ');
        Object.assign(td.style, css);
        for (const c of Array.from(tc.children)) {
          if (c.localName === 'p') renderPara(c, () => td, false);
          else if (c.localName === 'tbl') renderTable(c, () => td);
        }
        row.appendChild(td);
      }
      table.appendChild(row);
    }
    target().appendChild(table);
  };

  for (const node of kids(body)) {
    if (node.localName === 'p') renderPara(node, () => page, true);
    else if (node.localName === 'tbl') renderTable(node, () => page);
    else if (node.localName === 'sdt') for (const c of kids(kid(node, 'sdtContent'))) c.localName === 'p' ? renderPara(c, () => page, true) : c.localName === 'tbl' && renderTable(c, () => page);
  }
  // drop a trailing empty page
  if (pages.length > 1 && !pages[pages.length - 1].textContent?.replace(/ /g, '').trim()) pages.pop();
  return { pages, pageWidth: pgW };
}
