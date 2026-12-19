// src/templates/docspec/renderer.ts
//
// Turns a DocSpec (generated from the original Word file) + the form data into
//   - a real .docx                      -> renderSpecDocx()
//   - a print-ready HTML page fragment  -> renderSpecHtml()  (joined by registry.buildPrintPreviewHtml)
//
// Placeholder rules (same result as the old Flask replace-in-docx):
//   - {{KEY}} is replaced by the value PHP sent (trimmed; case kept, so he/she and son/daughter stay lower case)
//   - when a value is empty, the space it leaves behind is removed, so
//     "NAME {{WIFE_OF}} {{SPOUSE_NAME1}}, residing" prints "NAME, residing"
//   - ALPHA_DATE "19TH Day of DECEMBER 2026" prints the ordinal (TH) as superscript

import {
  Document, Paragraph, TextRun, Tab, AlignmentType, UnderlineType, LineRuleType, TabStopType, LeaderType,
} from 'docx';
import type { NormalizedData } from '../registry.js';
import { calibriWidth } from '../calibriWidths.js';
import { DocSpec, ParaSpec, RunSpec, TabSpec, Align } from './spec.js';

export type Values = Record<string, string>;

// ============================================================================
// 1. VALUES
// ============================================================================

/** Placeholder -> NormalizedData field (normalizeData already applied the fallbacks). */
const FIELDS: [string, keyof NormalizedData][] = [
  ['OLD_NAME', 'oldName'], ['NEW_NAME', 'newName'], ['UPDATE_RELATION', 'updateRelation'],
  ['FATHER-SPOUSE_NAME', 'fatherSpouseName'], ['WIFE_OF', 'wifeOf'], ['SPOUSE_NAME1', 'spouseName1'],
  ['UPDATE_ADDRESS', 'updateAddress'], ['GENDER_UPDATE', 'genderUpdate'], ['CAST_UPDATE', 'castUpdate'],
  ['PHONE_UPDATE', 'phoneUpdate'], ['EMAIL_UPDATE', 'emailUpdate'], ['NUM_DATE', 'numDate'],
  ['ALPHA_DATE', 'alphaDate'], ['WITNESS_NAME1', 'witnessName1'], ['WITNESS_ADDRESS1', 'witnessAddress1'],
  ['WITNESS_PHONE1', 'witnessPhone1'], ['WITNESS_NAME2', 'witnessName2'], ['WITNESS_ADDRESS2', 'witnessAddress2'],
  ['WITNESS_PHONE2', 'witnessPhone2'], ['FATHER-MOTHER_NAME', 'fatherMotherName'], ['SON-DAUGHTER', 'sonDaughter'],
  ['CHILD_DOB', 'childDob'], ['BIRTH_PLACE', 'birthPlace'], ['UPDATE_AGE', 'updateAge'], ['HE_SHE', 'heShe'],
];

export function specValues(data: NormalizedData): Values {
  const v: Values = {};
  for (const [k, val] of Object.entries(data || {})) {
    if (val === null || val === undefined || typeof val === 'object') continue;
    v[k] = String(val).trim();
  }
  for (const [key, field] of FIELDS) {
    const val = (data as any)?.[field];
    if (val !== undefined && val !== null && String(val).trim() !== '') v[key] = String(val).trim();
    else if (v[key] === undefined) v[key] = '';
  }
  return v;
}

// ============================================================================
// 2. TEXT PIPELINE
// ============================================================================

interface Seg {
  t: string; size: number; font: string;
  b?: boolean; i?: boolean; u?: boolean; caps?: boolean; sup?: boolean; sub?: boolean; cs?: number; scale?: number;
}

const TOKEN = /\{\{([A-Z0-9_\-]+)\}\}/g;
const ORDINAL_VALUE = /^(\d{1,2})(ST|ND|RD|TH|st|nd|rd|th)(.*)$/;
const EMPTY = '\u0000'; // marks where a placeholder resolved to nothing

function resolveRuns(runs: RunSpec[], para: ParaSpec, spec: DocSpec, values: Values): Seg[] {
  const segs: Seg[] = [];
  for (const run of runs) {
    const base: Seg = {
      t: '', size: run.size ?? para.size, font: run.font ?? spec.font,
      b: run.b, i: run.i, u: run.u, caps: run.caps, sup: run.sup, sub: run.sub, cs: run.cs, scale: run.scale,
    };
    const text = run.t;
    let last = 0;
    TOKEN.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = TOKEN.exec(text)) !== null) {
      if (m.index > last) segs.push({ ...base, t: text.slice(last, m.index) });
      const key = m[1];
      const val = (values[key] ?? '').trim();
      if (!val) {
        segs.push({ ...base, t: EMPTY });
      } else if (key === 'ALPHA_DATE' && ORDINAL_VALUE.test(val)) {
        const om = val.match(ORDINAL_VALUE)!;
        segs.push({ ...base, t: om[1] });
        segs.push({ ...base, t: om[2], sup: true });
        if (om[3]) segs.push({ ...base, t: om[3] });
      } else {
        segs.push({ ...base, t: val });
      }
      last = m.index + m[0].length;
    }
    if (last < text.length) segs.push({ ...base, t: text.slice(last) });
  }
  return segs;
}

/** Remove the gap an empty placeholder leaves ("A  B" -> "A B", "A ," -> "A,"). */
function closeGaps(segs: Seg[]): Seg[] {
  const chars: { ch: string; seg: Seg }[] = [];
  for (const s of segs) for (const ch of s.t) chars.push({ ch, seg: s });

  for (let i = 0; i < chars.length; i++) {
    if (chars[i].ch !== EMPTY) continue;
    let p = i - 1;
    while (p >= 0 && chars[p].ch === EMPTY) p--;
    let n = i + 1;
    while (n < chars.length && chars[n].ch === EMPTY) n++;
    const prev = p >= 0 ? chars[p].ch : undefined;
    const next = n < chars.length ? chars[n].ch : undefined;
    if (prev === ' ' && (next === undefined || next === ' ' || ',.;:)'.includes(next))) chars[p].ch = EMPTY;
    else if (prev === undefined && next === ' ') chars[n].ch = EMPTY;
  }

  const out: Seg[] = [];
  let lastSrc: Seg | null = null;
  for (const c of chars) {
    if (c.ch === EMPTY) continue;
    if (lastSrc === c.seg && out.length) out[out.length - 1].t += c.ch;
    else out.push({ ...c.seg, t: c.ch });
    lastSrc = c.seg;
  }
  return out;
}

function textSegs(para: ParaSpec, spec: DocSpec, values: Values): Seg[] {
  return closeGaps(resolveRuns(para.runs, para, spec, values));
}

function labelSeg(para: ParaSpec, spec: DocSpec): Seg | null {
  const l = para.label;
  if (!l) return null;
  const f = l.fmt || '';
  return { t: l.text, size: l.size ?? para.size, font: l.font ?? spec.font, b: f.includes('b'), i: f.includes('i'), u: f.includes('u') };
}

const isMarker = (p: ParaSpec) => p.pageBreakBefore && p.size === 0 && p.runs.length === 0;

// ============================================================================
// 3. DOCX
// ============================================================================

function alignOf(a?: Align) {
  switch (a) {
    case 'center': return AlignmentType.CENTER;
    case 'right': return AlignmentType.RIGHT;
    case 'both': return AlignmentType.JUSTIFIED;
    default: return AlignmentType.LEFT;
  }
}

const TAB_TYPE: Record<string, any> = {
  left: TabStopType.LEFT, center: TabStopType.CENTER, right: TabStopType.RIGHT,
  decimal: TabStopType.DECIMAL, bar: TabStopType.BAR,
};
const LEADER: Record<string, any> = {
  dot: LeaderType.DOT, hyphen: LeaderType.HYPHEN, underscore: LeaderType.UNDERSCORE,
  heavy: LeaderType.UNDERSCORE, middleDot: LeaderType.MIDDLE_DOT,
};

function runOpts(s: Seg) {
  return {
    font: s.font, size: s.size,
    bold: s.b || undefined, italics: s.i || undefined,
    underline: s.u ? { type: UnderlineType.SINGLE } : undefined,
    allCaps: s.caps || undefined,
    superScript: s.sup || undefined, subScript: s.sub || undefined,
    characterSpacing: s.cs || undefined,
    scale: s.scale && s.scale !== 100 ? s.scale : undefined,
  };
}

function docxRuns(segs: Seg[]): TextRun[] {
  const out: TextRun[] = [];
  for (const s of segs) {
    const lines = s.t.split('\n');
    lines.forEach((line, li) => {
      if (li > 0) out.push(new TextRun({ ...runOpts(s), break: 1 }));
      line.split('\t').forEach((part, ti) => {
        if (ti > 0) out.push(new TextRun({ ...runOpts(s), children: [new Tab()] }));
        if (part !== '') out.push(new TextRun({ ...runOpts(s), text: part }));
      });
    });
  }
  return out;
}

function lineRule(r?: string) {
  if (r === 'exact') return LineRuleType.EXACT;
  if (r === 'atLeast') return LineRuleType.AT_LEAST;
  return LineRuleType.AUTO;
}

function docxPara(para: ParaSpec, spec: DocSpec, values: Values, breakBefore: boolean): Paragraph {
  const children: TextRun[] = [];
  const lbl = labelSeg(para, spec);
  if (lbl) {
    children.push(new TextRun({ ...runOpts(lbl), text: lbl.t }));
    const suff = para.label!.suff || 'tab';
    if (suff === 'tab') children.push(new TextRun({ ...runOpts(lbl), children: [new Tab()] }));
    else if (suff === 'space') children.push(new TextRun({ ...runOpts(lbl), text: ' ' }));
  }
  children.push(...docxRuns(textSegs(para, spec, values)));

  const indent: any = {};
  if (para.left) indent.left = para.left;
  if (para.right) indent.right = para.right;
  if (para.firstLine) indent.firstLine = para.firstLine;
  if (para.hanging) indent.hanging = para.hanging;

  return new Paragraph({
    alignment: alignOf(para.align),
    indent: Object.keys(indent).length ? indent : undefined,
    spacing: { before: para.before || 0, after: para.after || 0, line: para.line ?? 240, lineRule: lineRule(para.rule) },
    tabStops: para.tabs?.map((t) => ({ type: TAB_TYPE[t.type] ?? TabStopType.LEFT, position: t.pos, leader: t.leader ? LEADER[t.leader] : undefined })),
    pageBreakBefore: breakBefore || undefined,
    run: { size: para.mark ?? para.size, font: para.font ?? spec.font },
    children,
  });
}

export function renderSpecDocx(spec: DocSpec, data: NormalizedData): Document {
  const values = specValues(data);
  const children: Paragraph[] = [];
  let breakNext = false;
  for (const para of spec.paras) {
    if (isMarker(para)) { breakNext = true; continue; }
    children.push(docxPara(para, spec, values, breakNext));
    breakNext = false;
  }
  const p = spec.page;
  return new Document({
    creator: 'AYRA Services',
    title: spec.title,
    styles: {
      default: {
        document: { run: { font: spec.font, size: 22 }, paragraph: { spacing: { before: 0, after: 0, line: 240 } } },
      },
    },
    sections: [{
      properties: {
        page: {
          size: { width: p.width, height: p.height },
          margin: { top: p.top, right: p.right, bottom: p.bottom, left: p.left, header: 720, footer: 720 },
        },
      },
      children,
    }],
  });
}

// ============================================================================
// 4. HTML (one page fragment per document; registry.buildPrintPreviewHtml joins them)
// ============================================================================

const esc = (s: string) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pt = (twips: number) => `${(twips / 20).toFixed(2)}pt`;
const cssAlign = (a?: string) => (a === 'both' ? 'justify' : a || 'left');

/** Single line height of a font, as a multiple of its size (what Word uses for "single"). */
function fontFactor(font: string): number {
  const f = font.toLowerCase();
  if (f.includes('calibri')) return 1.22;
  if (f.includes('cambria')) return 1.17;
  if (f.includes('times')) return 1.15;
  if (f.includes('arial')) return 1.15;
  return 1.2;
}

function cssFont(font: string): string {
  const f = font.toLowerCase();
  if (f.includes('times') || f.includes('cambria') || f.includes('georgia')) return `'${font}', 'Times New Roman', Times, serif`;
  return `'${font}', Calibri, 'Helvetica Neue', Helvetica, Arial, sans-serif`;
}

/** Rough text width in twips (used only to place tab stops in HTML). */
function textWidth(s: string, seg: Seg): number {
  if (/calibri/i.test(seg.font)) {
    return calibriWidth(seg.caps ? s.toUpperCase() : s, seg.size, seg.b) * ((seg.scale || 100) / 100) + (seg.cs || 0) * s.length;
  }
  const em = seg.size * 10; // half-points -> twips per em
  let w = 0;
  for (const ch of seg.caps ? s.toUpperCase() : s) {
    if (ch === ' ') w += 0.23;
    else if (/[A-Z]/.test(ch)) w += ch === 'I' ? 0.27 : ch === 'M' || ch === 'W' ? 0.85 : 0.6;
    else if (/[0-9]/.test(ch)) w += 0.51;
    else if (/[a-z]/.test(ch)) w += 'ijlft'.includes(ch) ? 0.25 : 'mw'.includes(ch) ? 0.75 : 0.48;
    else if (ch === '_') w += 0.5;
    else w += 0.3;
  }
  return w * em * (seg.b ? 1.05 : 1) * ((seg.scale || 100) / 100) + (seg.cs || 0) * s.length;
}

function spanStyle(s: Seg): string {
  const st: string[] = [`font-size:${s.size / 2}pt`];
  if (s.b) st.push('font-weight:bold');
  if (s.i) st.push('font-style:italic');
  if (s.u) st.push('text-decoration:underline');
  if (s.caps) st.push('text-transform:uppercase');
  // Word "Scale" (e.g. 105%) has no CSS equivalent in Dompdf: spread the extra width as letter-spacing
  const extra = (s.cs || 0) / 20 + (s.scale && s.scale !== 100 ? ((s.scale - 100) / 100) * 0.5 * (s.size / 2) : 0);
  if (extra) st.push(`letter-spacing:${extra.toFixed(2)}pt`);
  return st.join(';');
}

function spanHtml(text: string, s: Seg): string {
  const inner = esc(text).replace(/ {2,}/g, (m) => ' ' + '&nbsp;'.repeat(m.length - 1));
  if (s.sup || s.sub) {
    return `<sup style="${spanStyle(s)};font-size:${(s.size / 2) * 0.65}pt;vertical-align:${s.sup ? 'super' : 'sub'};line-height:0">${inner}</sup>`;
  }
  return `<span style="${spanStyle(s)}">${inner}</span>`;
}

const DEFAULT_TAB = 720;
const A4_WIDTH = 11906;

function nextStop(x: number, para: ParaSpec): TabSpec {
  const cands: TabSpec[] = (para.tabs || []).filter((t) => t.type !== 'bar' && t.pos > x + 1);
  const left = para.left || 0;
  if (para.hanging && left > x + 1) cands.push({ pos: left, type: 'left' });
  if (cands.length) return cands.sort((a, b) => a.pos - b.pos)[0];
  const lastCustom = Math.max(0, ...(para.tabs || []).map((t) => t.pos));
  let pos = (Math.floor(Math.max(x, lastCustom) / DEFAULT_TAB) + 1) * DEFAULT_TAB;
  if (pos <= x + 1) pos += DEFAULT_TAB;
  return { pos, type: 'left' };
}

/** Lays out one paragraph: text spans, emulated tab stops, line breaks. */
function htmlLine(segs: Seg[], para: ParaSpec): string {
  // flatten into tokens
  type Tok = { kind: 'text' | 'tab' | 'br'; t: string; seg: Seg };
  const toks: Tok[] = [];
  for (const s of segs) {
    for (const piece of s.t.split(/(\t|\n)/)) {
      if (piece === '') continue;
      toks.push({ kind: piece === '\t' ? 'tab' : piece === '\n' ? 'br' : 'text', t: piece, seg: s });
    }
  }

  let x = (para.left || 0) + (para.firstLine || 0) - (para.hanging || 0);
  let html = '';
  // In a right-aligned or centred line, tabs before the text only pad it out; Word still
  // fits the text on one line, so the HTML skips them instead of forcing a wrap.
  const skipLeadingTabs = para.align === 'right' || para.align === 'center';
  let seenText = false;
  for (let i = 0; i < toks.length; i++) {
    const tk = toks[i];
    if (tk.kind === 'text' && tk.t.trim()) seenText = true;
    if (tk.kind === 'tab' && skipLeadingTabs && !seenText) continue;
    if (tk.kind === 'text') {
      html += spanHtml(tk.t, tk.seg);
      x += textWidth(tk.t, tk.seg);
    } else if (tk.kind === 'br') {
      html += '<br>';
      x = para.left || 0;
    } else {
      const stop = nextStop(x, para);
      let following = 0;
      for (let j = i + 1; j < toks.length && toks[j].kind === 'text'; j++) following += textWidth(toks[j].t, toks[j].seg);
      let width = stop.pos - x;
      if (stop.type === 'right' || stop.type === 'decimal') width -= following;
      if (stop.type === 'center') width -= following / 2;
      width = Math.max(width, 0);
      const line = tk.seg.u || stop.leader ? `border-bottom:${stop.leader === 'dot' ? '1px dotted' : '1px solid'} #000;` : '';
      html += `<span style="display:inline-block;width:${pt(width)};${line}font-size:${tk.seg.size / 2}pt">&nbsp;</span>`;
      x += width;
    }
  }
  return html;
}

function htmlPara(para: ParaSpec, spec: DocSpec, values: Values, breakBefore: boolean): string {
  const segs = textSegs(para, spec, values);
  const lbl = labelSeg(para, spec);
  if (lbl) {
    const suff = para.label!.suff || 'tab';
    segs.unshift(...[{ ...lbl }, ...(suff === 'tab' ? [{ ...lbl, t: '\t', u: false }] : suff === 'space' ? [{ ...lbl, t: ' ' }] : [])]);
  }
  const size = para.mark && !segs.length ? para.mark : para.size;
  const font = para.font ?? spec.font;
  const factor = fontFactor(font);
  const line = para.line ?? 240;
  let lh: string;
  if (para.rule === 'exact') lh = pt(line);
  else if (para.rule === 'atLeast') lh = `${Math.max(line / 20, (size / 2) * factor).toFixed(2)}pt`;
  else lh = ((line / 240) * factor).toFixed(3);

  const indent = (para.firstLine || 0) - (para.hanging || 0);
  const style = [
    breakBefore ? 'page-break-before:always' : '',
    `margin:${pt(para.before || 0)} ${pt(para.right || 0)} ${pt(para.after || 0)} ${pt(para.left || 0)}`,
    indent ? `text-indent:${pt(indent)}` : '',
    `text-align:${cssAlign(para.align)}`,
    `font-size:${size / 2}pt`,
    `line-height:${lh}`,
    font !== spec.font ? `font-family:${cssFont(font)}` : '',
  ].filter(Boolean).join(';');
  const inner = segs.length ? htmlLine(segs, para) : '&nbsp;';
  return `<p style="${style}">${inner}</p>`;
}

/** One document as an HTML fragment; its own page margins are applied as padding. */
export function renderSpecHtml(spec: DocSpec, data: NormalizedData): string {
  const values = specValues(data);
  const parts: string[] = [];
  let breakNext = false;
  // Trailing empty paragraphs are invisible but can spill onto a blank extra page in Dompdf.
  const paras = [...spec.paras];
  while (paras.length && !isMarker(paras[paras.length - 1]) && !paras[paras.length - 1].runs.some((r) => r.t.trim())) paras.pop();
  for (const para of paras) {
    if (isMarker(para)) { breakNext = true; continue; }
    parts.push(htmlPara(para, spec, values, breakNext));
    breakNext = false;
  }
  const p = spec.page;
  // The PHP site prints on A4. A Letter-size original is 334 twips wider, so its side margins are
  // reduced to keep the same text width (and therefore the same line breaks as in Word).
  const shrink = Math.max(0, p.width - A4_WIDTH) / 2;
  const left = Math.max(p.left - shrink, 360);
  const right = Math.max(p.right - shrink, 360);
  return `<div class="docspec" style="padding:${pt(p.top)} ${pt(right)} 0 ${pt(left)};font-family:${cssFont(spec.font)};color:#000">\n${parts.join('\n')}\n</div>`;
}
