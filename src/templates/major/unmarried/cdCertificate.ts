// Generated from the original "CD  CERTIFICATE.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "CD Certificate (Major, Unmarried)",
  font: "Calibri",
  page: { width: 11910, height: 16840, top: 1580, right: 1400, bottom: 280, left: 1340 },
  paras: [
    P({ size: 40, align: 'both', right: 3478, firstLine: 2811, before: 9 }, [R("CD  CERTIFICATE", "bu")]),
    P({ size: 28, align: 'both', right: 3478, before: 9 }, []),
    P({ size: 28, align: 'both', right: 3478, before: 9 }, []),
    P({ size: 28, align: 'both', right: 3478, before: 9 }, [R("This is to certified that: -", "b")]),
    P({ size: 28, align: 'both', right: 3478, before: 9 }, []),
    P({ size: 28 }, [R("I, "), R("{{OLD_NAME}}", "b", { scale: 105 }), R(" {{UPDATE_RELATION}} ", "", { scale: 105 }), R("{{FATHER-SPOUSE_NAME}}", "b", { scale: 105 }), R(", R/o ", "", { scale: 105 }), R("{{UPDATE_ADDRESS}}", "b", { scale: 105 }), R(",", "b"), R(" do solemnly hereby declare and affirm as under:-")]),
    P({ size: 28, right: 133, before: 89, tabs: [{ pos: 1600, type: 'left' }, { pos: 1601, type: 'left' }] }, []),
    P({ size: 28, left: 425, hanging: 425, tabs: [{ pos: 425, type: 'left' }], label: { text: "1." } }, [R("That the matter in the CD and the hard copy is same and I am responsible for any mismatch.")]),
    P({ size: 28, left: 425, hanging: 425, tabs: [{ pos: 425, type: 'left' }], label: { text: "2." } }, [R("That I am responsible for quality of CD.")]),
    P({ size: 28, left: 425, hanging: 425, tabs: [{ pos: 425, type: 'left' }], label: { text: "3." } }, [R("That the CD in MS Word format.")]),
    P({ size: 28, left: 425, hanging: 425, tabs: [{ pos: 425, type: 'left' }], label: { text: "4." } }, [R("That the above statement is true and correct.")]),
    P({ size: 28, align: 'both', right: 3478, before: 9 }, [R("                                                                             ", "b")]),
    P({ size: 28, align: 'both', right: 3478, before: 9 }, []),
    P({ size: 28, align: 'both', right: 3478, before: 9 }, []),
    P({ size: 28, align: 'both', right: 3478, before: 9 }, []),
    P({ size: 28, align: 'both', right: 3478, before: 9 }, []),
    P({ size: 28, align: 'right' }, [R("                                                                                              Signature Of Applicant ", "b")]),
    P({ size: 28, align: 'both', right: 114, before: 1 }, []),
  ],
};

export function generateUnmarriedCdCertificateDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateUnmarriedCdCertificateHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
