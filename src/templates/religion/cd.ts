// Generated from the original "CD.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "CD (Religion)",
  font: "Calibri",
  page: { width: 11906, height: 16838, top: 1440, right: 1800, bottom: 1440, left: 1800 },
  paras: [
    P({ size: 28 }, [R("I hitherto known as {{OLD_NAME}} {{UPDATE_RELATION}} {{FATHER-SPOUSE_NAME}} {{WIFE_OF}} {{SPOUSE_NAME1}}, R/o {{UPDATE_ADDRESS}}, have changed my name and shall hereafter be known as {{NEW_NAME}}. I have changed my name only and not my religion.")]),
    P({ size: 28 }, []),
    P({ size: 28 }, [R("It is certified that I have complied with other legal requirements in this connection.")]),
    P({ size: 28 }, []),
    P({ size: 28, align: 'right' }, [R("{{OLD_NAME}}")]),
    P({ size: 28, align: 'right' }, [R("\t\t\t\t\t\t[Signature (in existing old name)]")]),
  ],
};

export function generateReligionCdDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateReligionCdHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
