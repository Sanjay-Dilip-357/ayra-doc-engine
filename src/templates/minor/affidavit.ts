// Generated from the original "AFFIDAVIT.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "Affidavit (Minor)",
  font: "Calibri",
  page: { width: 11910, height: 16840, top: 1580, right: 1400, bottom: 280, left: 1340 },
  paras: [
    P({ size: 40, mark: 36, align: 'center', line: 278 }, [R("AFFIDAVIT/ UNDERTAKING", "bu", { scale: 105 })]),
    P({ size: 40, align: 'center', left: 100, before: 97, line: 278 }, []),
    P({ size: 28 }, [R("I,"), R(" {{FATHER-MOTHER_NAME}}", "b"), R("  {{UPDATE_RELATION}} "), R("{{FATHER-SPOUSE_NAME}} ", "b"), R("{{WIFE_OF}} "), R("{{SPOUSE_NAME1}}", "b"), R(", residing at"), R(" {{UPDATE_ADDRESS}}, ", "b"), R("do solemnly hereby declare and affirm as", "", { scale: 105 }), R(" ", "b"), R("under: -", "", { scale: 105 })]),
    P({ size: 28, align: 'both', before: 97 }, []),
    P({ size: 28, left: 720, hanging: 360, line: 276, label: { text: "1.", fmt: "b" } }, [R("That I am citizen of India.")]),
    P({ size: 28, left: 720, hanging: 360, line: 276, label: { text: "2.", fmt: "b" } }, [R("That I am the natural and lawful parent of my minor {{SON-DAUGHTER}} "), R("{{OLD_NAME}}", "bu")]),
    P({ size: 28, left: 720, hanging: 360, line: 276, label: { text: "3.", fmt: "b" } }, [R("That now I have changed the name of my minor {{SON-DAUGHTER}} "), R("{{OLD_NAME}} ", "b"), R("aged"), R(" {{UPDATE_AGE}} years ", "b"), R("and {{HE_SHE}} shall thereafter be known as"), R(" {{NEW_NAME}}.", "b")]),
    P({ size: 28, left: 720, hanging: 360, line: 276, label: { text: "4.", fmt: "b" } }, [R("That in future, {{HE_SHE}} should be known as "), R("{{NEW_NAME}}. ", "b")]),
    P({ size: 28, left: 720, hanging: 360, tabs: [{ pos: 316, type: 'left' }, { pos: 8129, type: 'left' }], label: { text: "5.", fmt: "b" } }, [R("The reason for change of name is"), R(" ASTROLOGICAL REASONS", "bu")]),
    P({ size: 28, left: 720, hanging: 360, label: { text: "6.", fmt: "b" } }, [R("That I undertake that this name change is not for any fraudulent or unlawful purpose")]),
    P({ size: 28, left: 720, hanging: 360, label: { text: "7.", fmt: "b" } }, [R("That I will be fully responsible for any consequences arising out of this name change, and we indemnify all concerned authorities from any future disputes related to the same.")]),
    P({ size: 28, left: 720, hanging: 360, tabs: [{ pos: 316, type: 'left' }, { pos: 8129, type: 'left' }], label: { text: "8.", fmt: "b" } }, [R("That I affirm that all the facts stated above are true to the best of my knowledge and belief.")]),
    P({ size: 28, left: 100, line: 276 }, []),
    P({ size: 28, left: 100, line: 276 }, [R("\t\t\t\t\t\t\t\t\t\tDEPONENT", "b")]),
    P({ size: 28, left: 100, line: 276 }, []),
    P({ size: 28, line: 276 }, [R("VERIFICATION:", "bu")]),
    P({ size: 28, line: 276 }, [R("Verified at Bangalore on this "), R("{{ALPHA_DATE}}", "b"), R(" that the contents of above affidavit are true to my knowledge and nothing have been concealed thereof.")]),
    P({ size: 28, line: 276 }, []),
    P({ size: 28, line: 276 }, []),
    P({ size: 28, line: 276 }, []),
    P({ size: 28, mark: 20, line: 276 }, [R("\t\t\t\t\t\t\t\t\t\tDEPONENT", "b")]),
  ],
};

export function generateMinorAffidavitDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateMinorAffidavitHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
