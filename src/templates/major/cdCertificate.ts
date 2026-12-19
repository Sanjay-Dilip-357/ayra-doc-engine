// Generated from the original "CD CERTIFICATE.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "CD Certificate (Major)",
  font: "Calibri",
  page: { width: 12240, height: 15840, top: 1440, right: 1440, bottom: 1440, left: 1440 },
  paras: [
    P({ size: 40, align: 'center', after: 280, line: 259 }, [R("CD CERTIFICATE", "bu")]),
    P({ size: 28, before: 280, after: 280, line: 259 }, []),
    P({ size: 28, before: 280, after: 280, line: 259 }, [R("This is to certified that: -", "b")]),
    P({ size: 28, line: 276 }, [R("I, "), R("{{OLD_NAME}}", "b"), R(" {{UPDATE_RELATION}} "), R("{{FATHER-SPOUSE_NAME}}", "b"), R(" {{WIFE_OF}} "), R("{{SPOUSE_NAME1}}", "b"), R(", residing at "), R("{{UPDATE_ADDRESS}}", "b"), R(", do solemnly hereby declare and affirm as under:-")]),
    P({ size: 28 }, []),
    P({ size: 28, left: 420, hanging: 420, label: { text: "1." } }, [R("That the matter in the CD and the hard copy is same and I am responsible for any mismatch.")]),
    P({ size: 28, left: 420, hanging: 420, label: { text: "2." } }, [R("That I am responsible for quality of CD.")]),
    P({ size: 28, left: 420, hanging: 420, label: { text: "3." } }, [R("That the CD in MS Word format.")]),
    P({ size: 28, left: 420, hanging: 420, label: { text: "4." } }, [R("That the above statement is true and correct.")]),
    P({ size: 28 }, []),
    P({ size: 28, before: 280, after: 280, line: 259 }, [R("\t\t\t\t\t\t\t\t\t"), R("Signature Of Applicant", "b")]),
  ],
};

export function generateCdCertificateDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateCdCertificateHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
