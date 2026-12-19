// src/templates/affidavit/renderer.ts
//
// Turns an AffidavitSpec + form values into
//   - a real .docx (docx library)            -> renderAffidavitDocx()
//   - print-ready HTML for Dompdf / preview  -> renderAffidavitHtml()
//
// Behaviour carried over from the old Flask app (helpers/docx_helpers.py + routes/affidavit.py):
//   - every value is printed in UPPERCASE
//   - ALPHA_DATE ("3RD DAY OF SEPTEMBER 2026") gets a superscript ordinal suffix
//   - double spaces collapse, " ," -> "," and " ." -> "." and paragraphs are trimmed
//   - UPDATE_NAME / CHILD_NAME fall back to NEW_NAME; HE_SHE / HIS_HER are derived from
//     SON-DAUGHTER or the relation (S/o, D/o, W/o)

import { calibriWidth } from '../calibriWidths.js';
import {
  Document, Paragraph, TextRun, Table, TableRow, TableCell, Tab, TabStopType,
  AlignmentType, UnderlineType, WidthType, BorderStyle, LineRuleType, VerticalAlign, LevelFormat,
} from 'docx';
import { AffidavitSpec, RunSpec, ParaBlock, SigBlock, Align } from './spec.js';

export type Values = Record<string, string>;

// ============================================================================
// 1. VALUES
// ============================================================================

const DATE_KEYS = ['NUM_DATE', 'CHILD_DOB', 'C_DOB', 'R_DOB'];
const MONTHS = [
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
  'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER',
];

const pad2 = (n: number) => String(n).padStart(2, '0');

/** Accepts DD/MM/YYYY, DD-MM-YYYY or YYYY-MM-DD -> [d, m, y] or null. */
function parseDate(s: string): [number, number, number] | null {
  const str = String(s || '').trim();
  let m = str.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
  m = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return [Number(m[3]), Number(m[2]), Number(m[1])];
  return null;
}

function toDdMmYyyy(s: string): string {
  const p = parseDate(s);
  return p ? `${pad2(p[0])}/${pad2(p[1])}/${p[2]}` : s;
}

export function ordinal(n: number): string {
  const v = n % 100;
  if (v >= 11 && v <= 13) return `${n}TH`;
  switch (n % 10) {
    case 1: return `${n}ST`;
    case 2: return `${n}ND`;
    case 3: return `${n}RD`;
    default: return `${n}TH`;
  }
}

/** "03/09/2026" -> "3RD DAY OF SEPTEMBER 2026" */
export function alphaDate(numDate: string): string {
  const p = parseDate(numDate);
  if (!p || p[1] < 1 || p[1] > 12) return '';
  return `${ordinal(p[0])} DAY OF ${MONTHS[p[1] - 1]} ${p[2]}`;
}

function ageFromDob(dob: string, asOf: string): string {
  const b = parseDate(dob);
  if (!b) return '';
  const ref = parseDate(asOf);
  const now = new Date();
  const [rd, rm, ry] = ref || [now.getDate(), now.getMonth() + 1, now.getFullYear()];
  let age = ry - b[2];
  if (rm < b[1] || (rm === b[1] && rd < b[0])) age -= 1;
  return age >= 0 ? String(age) : '';
}

/** Normalises whatever PHP sends into the final UPPERCASE values used by the templates. */
export function prepareValues(raw: any): Values {
  const v: Values = {};
  for (const [k, val] of Object.entries(raw || {})) {
    if (val === null || val === undefined || typeof val === 'object') continue;
    v[k] = String(val).trim();
  }

  if (v.NEW_NAME && !v.UPDATE_NAME) v.UPDATE_NAME = v.NEW_NAME;
  if (v.NEW_NAME && !v.CHILD_NAME) v.CHILD_NAME = v.NEW_NAME;

  const sd = (v['SON-DAUGHTER'] || '').toLowerCase();
  const rel = (v.UPDATE_RELATION || '').toLowerCase();
  if (sd === 'son') { v.HE_SHE = 'he'; v.HIS_HER = 'his'; }
  else if (sd === 'daughter') { v.HE_SHE = 'she'; v.HIS_HER = 'her'; }
  else if (rel === 's/o') { v.HE_SHE = v.HE_SHE || 'he'; v.HIS_HER = v.HIS_HER || 'his'; }
  else if (rel === 'd/o' || rel === 'w/o') { v.HE_SHE = v.HE_SHE || 'she'; v.HIS_HER = v.HIS_HER || 'her'; }

  for (const k of DATE_KEYS) if (v[k]) v[k] = toDdMmYyyy(v[k]);

  // Age may arrive as a date of birth (old form field "age_direct_or_dob")
  if (v.UPDATE_AGE && parseDate(v.UPDATE_AGE)) v.UPDATE_AGE = ageFromDob(v.UPDATE_AGE, v.NUM_DATE || '');
  if (!v.UPDATE_AGE && v.CHILD_DOB) v.UPDATE_AGE = ageFromDob(v.CHILD_DOB, v.NUM_DATE || '');

  if (!v.ALPHA_DATE && v.NUM_DATE) v.ALPHA_DATE = alphaDate(v.NUM_DATE);

  for (const k of Object.keys(v)) v[k] = v[k].toUpperCase();
  return v;
}

/** Best label for file names / titles. */
export function primaryName(v: Values): string {
  return v.NEW_NAME || v.UPDATE_NAME || v.CHILD_NAME || v.OLD_NAME || v.LANDLORD_NAME || 'UNNAMED';
}

// ============================================================================
// 2. TEXT PIPELINE (token replacement + the old Flask clean-up rules)
// ============================================================================

interface Seg { t: string; b?: boolean; u?: boolean; i?: boolean; size: number; sup?: boolean }

const TOKEN = /\{\{([A-Z0-9_\-]+)\}\}/g;
const ORDINAL_VALUE = /^(\d{1,2})(ST|ND|RD|TH)(.*)$/;

function resolveRuns(runs: RunSpec[], paraSize: number, values: Values): Seg[] {
  const segs: Seg[] = [];
  for (const run of runs) {
    const base = { b: run.b, u: run.u, i: run.i, size: run.size ?? paraSize };
    const text = run.t;
    let last = 0;
    TOKEN.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = TOKEN.exec(text)) !== null) {
      if (m.index > last) segs.push({ ...base, t: text.slice(last, m.index) });
      const key = m[1];
      const val = values[key] ?? '';
      if (key === 'ALPHA_DATE') {
        const om = val.match(ORDINAL_VALUE);
        if (om) {
          segs.push({ ...base, t: om[1] });
          segs.push({ ...base, t: om[2], sup: true });
          if (om[3]) segs.push({ ...base, t: om[3] });
        } else if (val) segs.push({ ...base, t: val });
      } else if (val) {
        segs.push({ ...base, t: val });
      }
      last = m.index + m[0].length;
    }
    if (last < text.length) segs.push({ ...base, t: text.slice(last) });
  }
  return segs;
}

/** Old Flask clean-up: collapse double spaces, drop space before , or ., trim the paragraph. */
function tidy(segs: Seg[]): Seg[] {
  const chars: { ch: string; seg: Seg }[] = [];
  for (const s of segs) for (const ch of s.t) chars.push({ ch, seg: s });

  const out: { ch: string; seg: Seg }[] = [];
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (c.ch === ' ') {
      const prev = out[out.length - 1];
      if (prev && prev.ch === ' ') continue;
      const next = chars[i + 1];
      if (next && (next.ch === ',' || next.ch === '.')) continue;
    }
    out.push(c);
  }
  while (out.length && out[0].ch === ' ') out.shift();
  while (out.length && out[out.length - 1].ch === ' ') out.pop();

  const grouped: Seg[] = [];
  for (const c of out) {
    const last = grouped[grouped.length - 1];
    const same = last && last.b === c.seg.b && last.u === c.seg.u && last.i === c.seg.i &&
      last.size === c.seg.size && !!last.sup === !!c.seg.sup;
    if (same) last.t += c.ch;
    else grouped.push({ ...c.seg, t: c.ch });
  }
  return grouped;
}

const prepare = (runs: RunSpec[], paraSize: number, values: Values): Seg[] =>
  tidy(resolveRuns(runs, paraSize, values));

// ============================================================================
// 3. DOCX
// ============================================================================

const FONT = 'Calibri';
const NB = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const NO_BORDERS = { top: NB, bottom: NB, left: NB, right: NB, insideHorizontal: NB, insideVertical: NB };

function alignOf(a?: Align) {
  switch (a) {
    case 'center': return AlignmentType.CENTER;
    case 'right': return AlignmentType.RIGHT;
    case 'both': return AlignmentType.JUSTIFIED;
    default: return AlignmentType.LEFT;
  }
}

function textRuns(segs: Seg[]): TextRun[] {
  const out: TextRun[] = [];
  for (const s of segs) {
    s.t.split('\t').forEach((part, idx) => {
      if (idx > 0) out.push(new TextRun({ children: [new Tab()], font: FONT, size: s.size }));
      if (part === '') return;
      out.push(new TextRun({
        text: part, font: FONT, size: s.size,
        bold: s.b || undefined, italics: s.i || undefined,
        underline: s.u ? { type: UnderlineType.SINGLE } : undefined,
        superScript: s.sup || undefined,
      }));
    });
  }
  return out;
}

const spacing = (after: number, line: number) => ({ before: 0, after, line, lineRule: LineRuleType.AUTO });

// ── Real Word numbering (matches the originals: roman numerals hang to the left of the text) ──

type NumKind = 'roman' | 'decimal' | 'letter';
interface NumInfo { kind: NumKind; value: number; suffix: string }

const ROMAN: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100 };

function parseLabel(text: string): NumInfo {
  const m = text.match(/^([A-Za-z0-9]+)([.)]?)$/);
  const body = m ? m[1] : text;
  const suffix = m ? m[2] : '.';
  if (/^\d+$/.test(body)) return { kind: 'decimal', value: Number(body), suffix };
  if (/^[IVXLC]+$/.test(body)) {
    let total = 0;
    for (let i = 0; i < body.length; i++) {
      const cur = ROMAN[body[i]], nxt = ROMAN[body[i + 1]] || 0;
      total += cur < nxt ? -cur : cur;
    }
    return { kind: 'roman', value: total, suffix };
  }
  return { kind: 'letter', value: body.toLowerCase().charCodeAt(0) - 96, suffix };
}

const FORMAT: Record<NumKind, any> = {
  roman: LevelFormat.UPPER_ROMAN,
  decimal: LevelFormat.DECIMAL,
  letter: LevelFormat.LOWER_LETTER,
};

/** Groups consecutive labelled paragraphs into numbering lists (one Word list per group). */
function buildNumbering(spec: AffidavitSpec): { groups: Map<ParaBlock, string>; configs: any[] } {
  const groups = new Map<ParaBlock, string>();
  const configs: any[] = [];
  let prev: { info: NumInfo; block: ParaBlock; ref: string } | null = null;
  for (const block of spec.blocks) {
    if (block.type === 'blank') continue;            // blank lines do not break a list
    if (block.type !== 'para' || !block.label) { prev = null; continue; }
    const info = parseLabel(block.label.text);
    const lb = block.label;
    const continues = prev && prev.info.kind === info.kind && prev.info.suffix === info.suffix &&
      prev.info.value + 1 === info.value && prev.block.label!.left === lb.left &&
      prev.block.label!.hanging === lb.hanging && prev.block.label!.align === lb.align && prev.block.size === block.size;
    if (continues) {
      groups.set(block, prev!.ref);
      prev = { info, block, ref: prev!.ref };
    } else {
      const ref = `aff-list-${configs.length + 1}`;
      configs.push({
        reference: ref,
        levels: [{
          level: 0,
          format: FORMAT[info.kind],
          text: `%1${info.suffix}`,
          alignment: lb.align === 'right' ? AlignmentType.RIGHT : AlignmentType.LEFT,
          start: info.value,
          style: {
            paragraph: { indent: { left: lb.left, hanging: lb.hanging } },
            run: { font: FONT, size: block.size },
          },
        }],
      });
      groups.set(block, ref);
      prev = { info, block, ref };
    }
  }
  return { groups, configs };
}

function docxPara(block: ParaBlock, values: Values, pageBreakBefore: boolean, numRef?: string): Paragraph {
  const body = textRuns(prepare(block.runs, block.size, values));
  return new Paragraph({
    alignment: alignOf(block.align),
    spacing: spacing(block.after, block.line),
    pageBreakBefore: pageBreakBefore || undefined,
    numbering: numRef ? { reference: numRef, level: 0 } : undefined,
    children: body,
  });
}

function docxSignature(block: SigBlock, values: Values, contentWidth: number): Table {
  const w1 = Math.round(contentWidth * 0.5);
  const w2 = contentWidth - w1;
  const cell = (runs: RunSpec[], width: number, align: Align) =>
    new TableCell({
      width: { size: width, type: WidthType.DXA },
      borders: NO_BORDERS,
      margins: { top: 0, bottom: 0, left: 0, right: 0 },
      verticalAlign: VerticalAlign.TOP,
      children: [new Paragraph({
        alignment: alignOf(align),
        spacing: spacing(block.after, block.line),
        children: textRuns(prepare(runs, block.size, values)),
      })],
    });
  return new Table({
    width: { size: contentWidth, type: WidthType.DXA },
    columnWidths: [w1, w2],
    borders: NO_BORDERS,
    rows: [new TableRow({ children: [cell(block.left, w1, 'left'), cell(block.right, w2, block.rightAlign || 'right')] })],
  });
}

export function renderAffidavitDocx(spec: AffidavitSpec, raw: any): Document {
  const values = prepareValues(raw);
  const page = spec.page;
  const contentWidth = page.width - page.left - page.right;
  const children: (Paragraph | Table)[] = [];
  let breakNext = false;
  const numbering = buildNumbering(spec);

  for (const block of spec.blocks) {
    switch (block.type) {
      case 'blank':
        for (let i = 0; i < block.count; i++) {
          children.push(new Paragraph({
            spacing: spacing(block.after, block.line),
            run: { size: block.size, font: FONT },
            children: [],
            pageBreakBefore: breakNext && i === 0 ? true : undefined,
          }));
        }
        breakNext = false;
        break;
      case 'pagebreak':
        breakNext = true;
        break;
      case 'para':
        children.push(docxPara(block, values, breakNext, numbering.groups.get(block)));
        breakNext = false;
        break;
      case 'signature':
        children.push(docxSignature(block, values, contentWidth));
        breakNext = false;
        break;
    }
  }
  if (children[children.length - 1] instanceof Table) children.push(new Paragraph({ children: [] }));

  return new Document({
    creator: 'AYRA Services',
    title: spec.title,
    styles: { default: { document: { run: { font: FONT, size: 24 } } } },
    numbering: { config: numbering.configs },
    sections: [{
      properties: {
        page: {
          size: { width: page.width, height: page.height },
          margin: { top: page.top, right: page.right, bottom: page.bottom, left: page.left, header: 709, footer: 709 },
        },
      },
      children,
    }],
  });
}

// ============================================================================
// 4. HTML (print-preview for Dompdf + on-screen preview)
// ============================================================================

const esc = (s: string) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const DEFAULT_TAB = 720; // Word's default tab stops: every 0.5 inch

/** Dompdf has no tabs: each tab becomes a blank inline box reaching the next default stop. */
function htmlRuns(segs: Seg[]): string {
  let x = 0; // estimated position in the line, twips (tabs appear on single-line paragraphs)
  return segs.map((s) => {
    const st: string[] = [`font-size:${s.size / 2}pt`];
    if (s.b) st.push('font-weight:bold');
    if (s.i) st.push('font-style:italic');
    if (s.u) st.push('text-decoration:underline');
    const inner = s.t.split('\t').map((part, idx) => {
      let tab = '';
      if (idx > 0) {
        const stop = (Math.floor(x / DEFAULT_TAB) + 1) * DEFAULT_TAB;
        tab = `<span style="display:inline-block;width:${pt(stop - x)}">&nbsp;</span>`;
        x = stop;
      }
      x += calibriWidth(part, s.size, s.b);
      return tab + esc(part).replace(/ {2,}/g, (m) => '&nbsp;'.repeat(m.length));
    }).join('');
    if (s.sup) return `<sup style="${st.join(';')};vertical-align:super;line-height:0">${inner}</sup>`;
    return `<span style="${st.join(';')}">${inner}</span>`;
  }).join('');
}

const pt = (twips: number) => `${(twips / 20).toFixed(2)}pt`;
// Calibri's line height in Word is 1.22 em (Dompdf now uses metrics that match it exactly).
const CALIBRI_LINE = 1.22;
const LABEL_RESERVE = 720; // room for a right-aligned number reaching into the left margin (twips)
const lineHeight = (line: number) => ((line / 240) * CALIBRI_LINE).toFixed(3);
const cssAlign = (a?: string) => (a === 'both' ? 'justify' : a || 'left');

// Word squeezes the spaces of a justified line by up to 20% to fit one more word; Dompdf can't (it
// ignores word-spacing when wrapping). PdfService registers "CalibriJ", Calibri with a 20% narrower
// space, for justified text, so lines wrap as in Word and justification widens the spaces back.
const squeeze = (b: { align?: string }) =>
  b.align === 'both' ? `;font-family:'CalibriJ','Calibri','Helvetica Neue',Helvetica,Arial,sans-serif` : '';

// Space after a paragraph is a separate spacer: as a margin or padding, Dompdf makes it fit on the
// page too and moves the paragraph's last line to the next page, where Word keeps it.
const spaceAfter = (after: number) =>
  after > 0 ? `<div style="height:${pt(after)};line-height:0;font-size:0">&nbsp;</div>` : '';

function htmlPara(block: ParaBlock, values: Values, pageBreakBefore: boolean): string {
  const inner = htmlRuns(prepare(block.runs, block.size, values));
  const pb = pageBreakBefore ? 'page-break-before:always;' : '';
  const lh = `line-height:${lineHeight(block.line)};font-size:${block.size / 2}pt;`;
  const lbl = block.label;
  if (!lbl) {
    return `<p style="${pb}margin:0;${lh}text-align:${cssAlign(block.align)}${squeeze(block)}">${inner || '&nbsp;'}</p>` + spaceAfter(block.after);
  }
  // A plain paragraph with a hanging label (not a table: Dompdf drags the line before a table onto
  // the next page when the table doesn't fit). The label sits in a fixed-width box, so a long label
  // ("VIII.") can't push the text right, which Word never does.
  const gap = (w: number) => `<span style="display:inline-block;width:${pt(Math.max(w, 20))};text-indent:0">&nbsp;</span>`;
  const text = `<span style="font-size:${block.size / 2}pt">${esc(lbl.text)}</span>`;
  const labelWidth = calibriWidth(lbl.text, block.size);
  let label: string;
  let indent: number;
  if (lbl.align === 'right') {
    // Word right-aligns the number at the hanging position; it may stick out into the left margin.
    label = gap(LABEL_RESERVE - labelWidth) + text + gap(lbl.hanging);
    indent = LABEL_RESERVE + lbl.hanging;
  } else {
    label = text + gap(lbl.hanging - labelWidth);
    indent = lbl.hanging;
  }
  return `<p style="${pb}margin:0;padding-left:${pt(lbl.left)};text-indent:-${pt(indent)};${lh}` +
         `text-align:${cssAlign(block.align)}${squeeze(block)}">${label}${inner}</p>` + spaceAfter(block.after);
}

function htmlSignature(block: SigBlock, values: Values, pageBreakBefore: boolean): string {
  const style = `font-size:${block.size / 2}pt;line-height:${lineHeight(block.line)}`;
  const pb = pageBreakBefore ? 'page-break-before:always;' : '';
  return `<table style="${pb}width:100%"><tr>` +
    `<td style="width:50%;text-align:left;${style}">${htmlRuns(prepare(block.left, block.size, values))}</td>` +
    `<td style="width:50%;text-align:${block.rightAlign || 'right'};${style}">${htmlRuns(prepare(block.right, block.size, values))}</td>` +
    `</tr></table>` + spaceAfter(block.after);
}

export type HtmlMode = 'print' | 'screen';

/** print = for Dompdf (margins from @page); screen = same content on a white sheet for the admin preview. */
export function renderAffidavitHtml(spec: AffidavitSpec, raw: any, mode: HtmlMode = 'print'): string {
  const values = prepareValues(raw);
  const page = spec.page;
  const parts: string[] = [];
  let breakNext = false;

  for (const block of spec.blocks) {
    switch (block.type) {
      case 'blank': {
        const h = block.count * ((block.size / 2) * CALIBRI_LINE * (block.line / 240) + block.after / 20);
        parts.push(`<div style="${breakNext ? 'page-break-before:always;' : ''}height:${h.toFixed(2)}pt;line-height:0;font-size:0">&nbsp;</div>`);
        breakNext = false;
        break;
      }
      case 'pagebreak': breakNext = true; break;
      case 'para': parts.push(htmlPara(block, values, breakNext)); breakNext = false; break;
      case 'signature': parts.push(htmlSignature(block, values, breakNext)); breakNext = false; break;
    }
  }

  const screenCss = mode === 'screen'
    ? `@media screen{body{background:#e9ecef}.aff-sheet{background:#fff;width:${pt(page.width)};min-height:${pt(page.height)};margin:16px auto;padding:${pt(page.top)} ${pt(page.right)} ${pt(page.bottom)} ${pt(page.left)};box-shadow:0 2px 10px rgba(0,0,0,.2)}}`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(spec.title)} - ${esc(primaryName(values))}</title>
<style>
  @page { size: ${pt(page.width)} ${pt(page.height)}; margin: ${pt(page.top)} ${pt(page.right)} ${pt(page.bottom)} ${pt(page.left)}; }
  * { box-sizing: border-box; }
  body { font-family: 'Calibri', 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #000; margin: 0; padding: 0; background: #fff; }
  p { margin: 0; }
  table { border-collapse: collapse; }
  td { padding: 0; vertical-align: top; }
  ${screenCss}
</style>
</head>
<body>
<div class="aff-sheet">
${parts.join('\n')}
</div>
</body>
</html>`;
}
