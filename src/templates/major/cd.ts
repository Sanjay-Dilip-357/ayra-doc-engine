// Generated from the original "CD.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "CD (Major)",
  font: "Calibri",
  page: { width: 12240, height: 15840, top: 1440, right: 1440, bottom: 1440, left: 1440 },
  paras: [
    P({ size: 28, align: 'both', after: 200 }, [R("I hitherto known as {{OLD_NAME}} {{UPDATE_RELATION}} {{FATHER-SPOUSE_NAME}} {{WIFE_OF}} {{SPOUSE_NAME1}}, residing at {{UPDATE_ADDRESS}},  have changed my name and shall hereafter be known as {{NEW_NAME}}.")]),
    P({ size: 28, align: 'both', left: -448, firstLine: 420, after: 200, line: 360 }, [R("It is certified that I have complied with other legal requirements in this connection.")]),
    P({ size: 28, align: 'both', left: -448, firstLine: 420, after: 200, line: 360 }, []),
    P({ size: 28, align: 'right', left: -448, firstLine: 420, line: 360 }, [R("{{OLD_NAME}}")]),
    P({ size: 28, align: 'right', left: -448, firstLine: 432, line: 360 }, [R("[Signature (in existing old name)]")]),
  ],
};

export function generateCdDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateCdHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
