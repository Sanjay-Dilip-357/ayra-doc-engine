// src/templates/docspec/spec.ts
//
// Data model for the name-change templates (major / minor / religion suites).
// Each document is described once as a list of paragraphs; renderer.ts turns the same
// description into a .docx AND print-ready HTML, so Word and PDF output can't drift apart.
// The specs are generated from the original Word files by tools/docx_to_spec.py.
//
// Units:  size = half-points (28 = 14pt)
//         left / right / firstLine / hanging / before / after / line / pos / cs = twips (1440 = 1 inch)
//         line with rule 'auto' is in 240ths of a line (240 = single, 360 = 1.5 lines)

export type Align = 'left' | 'center' | 'right' | 'both';

export interface RunSpec {
  /** Text. May contain {{KEY}} tokens, \t (tab) and \n (line break). */
  t: string;
  b?: boolean;
  i?: boolean;
  u?: boolean;
  /** ALL CAPS */
  caps?: boolean;
  sup?: boolean;
  sub?: boolean;
  /** Overrides the paragraph size (half-points). */
  size?: number;
  /** Overrides the document font. */
  font?: string;
  /** Character spacing in twips (negative = condensed). */
  cs?: number;
  /** Character width scale in percent (Word "Scale"), e.g. 105. */
  scale?: number;
}

export interface TabSpec {
  pos: number;
  type: 'left' | 'center' | 'right' | 'decimal' | 'bar';
  leader?: 'dot' | 'hyphen' | 'underscore' | 'heavy' | 'middleDot';
}

export interface LabelSpec {
  /** Printed list label, e.g. "1." "iv)" "•" */
  text: string;
  /** b / i / u */
  fmt?: string;
  size?: number;
  font?: string;
  /** What follows the label (Word default: tab). */
  suff?: 'tab' | 'space' | 'nothing';
}

export interface ParaSpec {
  /** Main text size (half-points); runs inherit it. */
  size: number;
  /** Size of the paragraph mark when it differs (affects empty-line height). */
  mark?: number;
  /** Font of an empty paragraph when it differs from the document font. */
  font?: string;
  align?: Align;
  left?: number;
  right?: number;
  firstLine?: number;
  hanging?: number;
  before?: number;
  after?: number;
  /** Line spacing; default 240 (single) with rule 'auto'. */
  line?: number;
  rule?: 'auto' | 'exact' | 'atLeast';
  tabs?: TabSpec[];
  label?: LabelSpec;
  pageBreakBefore?: boolean;
  runs: RunSpec[];
}

export interface PageSpec {
  width: number;
  height: number;
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface DocSpec {
  title: string;
  /** Font used by every run that doesn't name its own. */
  font: string;
  page: PageSpec;
  paras: ParaSpec[];
}

/**
 * R('text', 'bu', { size: 32 }) → run.
 * fmt letters: b = bold, i = italic, u = underline, c = ALL CAPS, ^ = superscript, _ = subscript.
 */
export function R(t: string, fmt: string = '', extra: Partial<RunSpec> = {}): RunSpec {
  const run: RunSpec = { t, ...extra };
  if (fmt.includes('b')) run.b = true;
  if (fmt.includes('i')) run.i = true;
  if (fmt.includes('u')) run.u = true;
  if (fmt.includes('c')) run.caps = true;
  if (fmt.includes('^')) run.sup = true;
  if (fmt.includes('_')) run.sub = true;
  return run;
}

export function P(opts: Omit<ParaSpec, 'runs'>, runs: RunSpec[]): ParaSpec {
  return { ...opts, runs };
}

/** Marker: the next paragraph starts on a new page. */
export function PAGEBREAK(): ParaSpec {
  return { size: 0, runs: [], pageBreakBefore: true, line: -1 };
}
