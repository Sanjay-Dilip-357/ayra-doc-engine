// src/templates/affidavit/spec.ts
//
// Data model for the affidavit templates. Each affidavit is described once as a list of
// "blocks"; renderer.ts turns the same description into a .docx AND a print-ready HTML page,
// so Word and PDF output can never drift apart.
//
// Units:  size  = half-points (30 = 15pt)      after / line = twips (line 240 = single spacing)
//         page / label left & hanging = twips (1440 = 1 inch)

export type Align = 'left' | 'center' | 'right' | 'both';

export interface RunSpec {
  /** Text. May contain {{KEY}} tokens and \t tabs. */
  t: string;
  b?: boolean;
  u?: boolean;
  i?: boolean;
  /** Overrides the paragraph size for this run (half-points). */
  size?: number;
}

export interface LabelSpec {
  /** Printed list label, e.g. "I." "2." "a)" */
  text: string;
  /** 'right' = roman numerals hang to the left of the text column (as in the originals). */
  align: 'left' | 'right';
  left: number;
  hanging: number;
}

export interface ParaOpts {
  align?: Align;
  size: number;
  after: number;
  line: number;
  label?: LabelSpec;
}

export interface SigOpts {
  size: number;
  after: number;
  line: number;
  rightAlign?: 'left' | 'center' | 'right';
}

export interface BlankBlock { type: 'blank'; count: number; size: number; after: number; line: number }
export interface ParaBlock extends ParaOpts { type: 'para'; runs: RunSpec[] }
export interface SigBlock extends SigOpts { type: 'signature'; left: RunSpec[]; right: RunSpec[] }
export interface PageBreakBlock { type: 'pagebreak' }

export type BlockSpec = BlankBlock | ParaBlock | SigBlock | PageBreakBlock;

export interface PageSpec {
  width: number;
  height: number;
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface AffidavitSpec {
  /** Template key, must match AFFIDAVIT_CONFIG in config.php (e.g. dob_correction_adult). */
  key: string;
  title: string;
  page: PageSpec;
  blocks: BlockSpec[];
}

/** R('text', 'bu', 28) → run; fmt letters: b = bold, u = underline, i = italic. */
export function R(t: string, fmt: string = '', size?: number): RunSpec {
  const run: RunSpec = { t };
  if (fmt.includes('b')) run.b = true;
  if (fmt.includes('u')) run.u = true;
  if (fmt.includes('i')) run.i = true;
  if (size) run.size = size;
  return run;
}

export function P(runs: RunSpec[], opts: ParaOpts): ParaBlock {
  return { type: 'para', runs, ...opts };
}

export function BLANK(count: number, size: number, after: number, line: number): BlankBlock {
  return { type: 'blank', count, size, after, line };
}

export function SIG(left: RunSpec[], right: RunSpec[], opts: SigOpts): SigBlock {
  return { type: 'signature', left, right, ...opts };
}

export function PAGEBREAK(): PageBreakBlock {
  return { type: 'pagebreak' };
}
