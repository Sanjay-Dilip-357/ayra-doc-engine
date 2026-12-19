// Generated from the original "CD.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "CD (Major, Unmarried)",
  font: "Calibri",
  page: { width: 12240, height: 15840, top: 1440, right: 1440, bottom: 1440, left: 1440 },
  paras: [
    P({ size: 28, align: 'both', after: 200 }, [R("I hitherto known as "), R("{{OLD_NAME}} {{UPDATE_RELATION}} {{FATHER-SPOUSE_NAME}}, R/o {{UPDATE_ADDRESS}}", "", { scale: 105 }), R(", have changed my name and shall hereafter be known as {{NEW_NAME}}"), R(".", "", { scale: 105 })]),
    P({ size: 28, align: 'both', left: -448, firstLine: 420 }, [R("It is certified that I have complied with other legal requirements in this                     ")]),
    P({ size: 28, align: 'both', left: -448, firstLine: 420 }, [R("connection.")]),
    P({ size: 28, align: 'right' }, [R("\t         "), R("{{OLD_NAME}}", "", { scale: 105 }), R("                 ")]),
    P({ size: 28, align: 'right', left: 4592, firstLine: 448 }, [R("[Signature (in existing old name)]")]),
    P({ size: 28, align: 'right', left: -448 }, []),
    P({ size: 28, align: 'right', left: -448 }, []),
    P({ size: 28, align: 'right', left: -448 }, []),
  ],
};

export function generateUnmarriedCdDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateUnmarriedCdHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
