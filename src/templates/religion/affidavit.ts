// Generated from the original "affidavit.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "Affidavit (Religion)",
  font: "Calibri",
  page: { width: 11910, height: 16840, top: 1580, right: 1400, bottom: 280, left: 1340 },
  paras: [
    P({ size: 40, align: 'center' }, [R("AFFIDAVIT/UNDERTAKING", "bu")]),
    P({ size: 28, before: 97, line: 278 }, []),
    P({ size: 28 }, [R("I,  "), R("{{OLD_NAME}} ", "b"), R("{{UPDATE_RELATION}} "), R("{{FATHER-SPOUSE_NAME}} ", "b"), R("{{WIFE_OF}}"), R(" {{SPOUSE_NAME1}},", "b"), R(" R/o  "), R("{{UPDATE_ADDRESS}}, ", "b"), R("do solemnly hereby declare and affirm as under:-")]),
    P({ size: 28, align: 'both', before: 97 }, []),
    P({ size: 28, left: 720, hanging: 360, line: 276, label: { text: "1.", fmt: "b" } }, [R("That I am citizen of India.")]),
    P({ size: 28, left: 720, hanging: 360, label: { text: "2.", fmt: "b" } }, [R("l am residing at above said premises.")]),
    P({ size: 28, left: 720, hanging: 360, label: { text: "3.", fmt: "b" } }, [R("Gender is "), R("{{GENDER_UPDATE}}", "bu")]),
    P({ size: 28, left: 720, hanging: 360, label: { text: "4.", fmt: "b" } }, [R("I am "), R("{{CAST_UPDATE}} ", "bu"), R("by birth")]),
    P({ size: 28, left: 720, hanging: 360, line: 276, label: { text: "5.", fmt: "b" } }, [R("That now i have changed the name from "), R("{{OLD_NAME}}", "bu"), R(" ", "b"), R("to "), R("{{NEW_NAME}}", "bu"), R(".", "b")]),
    P({ size: 28, left: 720, hanging: 360, line: 276, label: { text: "6.", fmt: "b" } }, [R("That in future, I should be known as "), R("{{NEW_NAME}}", "bu"), R(".", "b")]),
    P({ size: 28, left: 720, hanging: 360, label: { text: "7.", fmt: "b" } }, [R("I have changed my name only and not my religion.", "b")]),
    P({ size: 28, left: 720, hanging: 360, label: { text: "8.", fmt: "b" } }, [R("The title, surname, etc. in my new name belongs to the same category i.e I am not changing my category.")]),
    P({ size: 28, left: 720, hanging: 360, label: { text: "9.", fmt: "b" } }, [R("It is my true and correct statement.")]),
    P({ size: 28, left: 720, hanging: 360, label: { text: "10.", fmt: "b" } }, [R("The contents of the undertaking are correct to best of knowledge and belief and nothing is concealed. I shall be fully responsible for any misrepresentation and consequences if arise in future.")]),
    P({ size: 28, left: 360 }, []),
    P({ size: 28, left: 100, before: 189 }, [R("\t\t\t\t\t\t\t\t\t\t"), R("DEPONENT", "b")]),
    P({ size: 28, left: 101, hanging: 101, before: 189 }, [R("VERIFICATION:", "bu")]),
    P({ size: 28 }, []),
    P({ size: 28 }, [R("Verified at Bangalore on this "), R("{{ALPHA_DATE}} ", "b"), R(" that the contents of above affidavit are true to my knowledge and nothing have been concealed thereof.")]),
    P({ size: 28 }, []),
    P({ size: 28 }, []),
    P({ size: 28 }, []),
    P({ size: 28 }, []),
    P({ size: 28 }, []),
    P({ size: 28 }, [R("\t\t\t\t\t\t\t\t\t\t"), R("DEPONENT", "b")]),
  ],
};

export function generateReligionAffidavitDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateReligionAffidavitHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
