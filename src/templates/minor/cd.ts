// Generated from the original "CD.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "CD (Minor)",
  font: "Calibri",
  page: { width: 12240, height: 15840, top: 1440, right: 1440, bottom: 1440, left: 1440 },
  paras: [
    P({ size: 28, line: 276 }, [R("I, {{FATHER-MOTHER_NAME}} {{UPDATE_RELATION}} {{FATHER-SPOUSE_NAME}} {{WIFE_OF}} {{SPOUSE_NAME1}}, residing at {{UPDATE_ADDRESS}}, have changed the name of my minor {{SON-DAUGHTER}} {{OLD_NAME}} aged {{UPDATE_AGE}} years and {{HE_SHE}} shall thereafter be known as {{NEW_NAME}}.")]),
    P({ size: 28 }, []),
    P({ size: 28 }, [R("It is certified that I have complied with other legal requirements in this connection.")]),
    P({ size: 28 }, []),
    P({ size: 28, align: 'right' }, [R("{{FATHER-MOTHER_NAME}}")]),
    P({ size: 28, align: 'right' }, [R("[Signature of Guardian]")]),
  ],
};

export function generateMinorCdDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateMinorCdHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
