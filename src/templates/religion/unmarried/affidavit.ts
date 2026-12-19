// Generated from the original "affidavit.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "Affidavit (Religion, Unmarried)",
  font: "Calibri",
  page: { width: 11910, height: 16840, top: 1580, right: 1400, bottom: 280, left: 1340 },
  paras: [
    P({ size: 40, align: 'center' }, [R("AFFIDAVIT/UNDERTAKING", "bu")]),
    P({ size: 28, align: 'both', before: 97, line: 278 }, []),
    P({ size: 28, align: 'both' }, [R("I, "), R("{{OLD_NAME}}", "b", { scale: 105 }), R(" ", "", { scale: 105 }), R("{{UPDATE_RELATION}}"), R(" ", "", { scale: 105 }), R("{{FATHER-SPOUSE_NAME}}", "b", { scale: 105 }), R(", R/o ", "", { scale: 105 }), R("{{UPDATE_ADDRESS}},", "b"), R(" do solemnly hereby declare and affirm as under:-")]),
    P({ size: 28, align: 'both', before: 97 }, []),
    P({ size: 28, left: 425, hanging: 425, before: 97, tabs: [{ pos: 425, type: 'left' }], label: { text: "1." } }, [R("That I am citizen of India.", "", { scale: 105 })]),
    P({ size: 28, left: 425, hanging: 425, before: 97, tabs: [{ pos: 425, type: 'left' }], label: { text: "2." } }, [R("I hereby explicitly declare that I am currently"), R(" SINGLE and UNMARRIED.", "b"), R(" I have never been married, and I am the legitimate daughter of "), R("{{FATHER-SPOUSE_NAME}}.", "b", { scale: 105 })]),
    P({ size: 28, left: 425, hanging: 425, before: 97, tabs: [{ pos: 425, type: 'left' }], label: { text: "3." } }, [R("That I am "), R("unmarried/single", "b"), R(" and have never been married to anyone in India or abroad.")]),
    P({ size: 28, left: 425, hanging: 425, before: 97, tabs: [{ pos: 425, type: 'left' }], label: { text: "4." } }, [R("That now I have changed my name from ", "", { scale: 105 }), R("{{OLD_NAME}}", "b", { scale: 105 }), R(" "), R("to ", "", { scale: 105 }), R("{{NEW_NAME}}", "b"), R(".", "b", { scale: 105 })]),
    P({ size: 28, left: 425, hanging: 425, before: 97, tabs: [{ pos: 425, type: 'left' }], label: { text: "5." } }, [R("That I in future, should be known as ", "", { scale: 105 }), R("{{NEW_NAME}}", "b"), R(". ", "", { scale: 105 })]),
    P({ size: 28, left: 425, hanging: 425, before: 97, tabs: [{ pos: 425, type: 'left' }], label: { text: "6." } }, [R(" I have changed my name only not my religion.", "b", { scale: 105 })]),
    P({ size: 28, left: 425, hanging: 425, label: { text: "7." } }, [R("The title, surname, etc. in my new name belongs to the same category i.e I am not changing my category.")]),
    P({ size: 28, left: 425, hanging: 425, label: { text: "8." } }, [R("It is my true and correct statement.")]),
    P({ size: 28, left: 425, hanging: 425, label: { text: "9." } }, [R("The contents of the undertaking are correct to best of knowledge and belief and nothing is concealed. I shall be fully responsible for any misrepresentation and consequences if arise in future.")]),
    P({ size: 28 }, []),
    P({ size: 28, align: 'right', left: 7871, hanging: 7871 }, [R("DEPONENT", "b")]),
    P({ size: 28, left: 100, before: 189 }, []),
    P({ size: 28, before: 189 }, [R("VERIFICATION:", "bu")]),
    P({ size: 28 }, []),
    P({ size: 28 }, [R("Verified at Bangalore on this"), R(" {{ALPHA_DATE}}", "b"), R(" that the contents of above affidavit are true to my knowledge and nothing have been concealed thereof.")]),
    P({ size: 28 }, []),
    P({ size: 28 }, []),
    P({ size: 28 }, []),
    P({ size: 28, align: 'right', before: 1, line: 278 }, [R("DEPONENT", "b")]),
  ],
};

export function generateReligionUnmarriedAffidavitDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateReligionUnmarriedAffidavitHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
