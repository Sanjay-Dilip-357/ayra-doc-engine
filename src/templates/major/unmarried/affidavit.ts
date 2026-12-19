// Generated from the original "AFFIDAVIT.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "Affidavit (Major, Unmarried)",
  font: "Calibri",
  page: { width: 11910, height: 16840, top: 1580, right: 1400, bottom: 280, left: 1340 },
  paras: [
    P({ size: 40, align: 'center', left: 44, before: 17 }, [R("AFFIDAVIT/", "bu", { scale: 105 }), R(" UNDERTAKING", "bu")]),
    P({ size: 28, before: 97, line: 278 }, []),
    P({ size: 28 }, [R("I, "), R("{{OLD_NAME}}", "b", { scale: 105 }), R(" {{UPDATE_RELATION}} ", "", { scale: 105 }), R("{{FATHER-SPOUSE_NAME}}", "b", { scale: 105 }), R(", R/o ", "", { scale: 105 }), R("{{UPDATE_ADDRESS}}", "b", { scale: 105 }), R(",", "b"), R(" do solemnly hereby declare and affirm as under:-")]),
    P({ size: 28, align: 'both', before: 97 }, []),
    P({ size: 26, left: 425, hanging: 425, tabs: [{ pos: 425, type: 'left' }], label: { text: "1." } }, [R("That I am citizen of India.", "", { scale: 105 })]),
    P({ size: 26, left: 425, hanging: 425, label: { text: "2." } }, [R("l am residing at above said premises. ")]),
    P({ size: 26, left: 425, hanging: 425, tabs: [{ pos: 425, type: 'left' }], label: { text: "3." } }, [R("That I am "), R("Unmarried/Single", "bu"), R(" and have never been married to anyone in India or abroad.")]),
    P({ size: 26, left: 425, hanging: 425, tabs: [{ pos: 425, type: 'left' }], label: { text: "4." } }, [R("I hereby explicitly declare that I am currently"), R(" SINGLE and UNMARRIED.", "b"), R(" I have never been married, and I am the legitimate daughter of "), R("{{FATHER-SPOUSE_NAME}}", "bu", { scale: 105 }), R(".", "b", { scale: 105 })]),
    P({ size: 26, left: 425, hanging: 425, label: { text: "5." } }, [R("Gender is "), R("{{GENDER_UPDATE}}", "bu")]),
    P({ size: 26, left: 425, hanging: 425, label: { text: "6." } }, [R("I am "), R("{{CAST_UPDATE}}", "bu"), R(" ", "b"), R("by birth")]),
    P({ size: 26, left: 425, hanging: 425, label: { text: "7." } }, [R("Now I want to change my name from "), R("{{OLD_NAME}}", "bu", { scale: 105 }), R(" "), R("to ", "", { scale: 105 }), R("{{NEW_NAME}}.", "bu")]),
    P({ size: 26, left: 425, hanging: 425, tabs: [{ pos: 425, type: 'left' }], label: { text: "8." } }, [R("That I in future, should be known as ", "", { scale: 105 }), R("{{NEW_NAME}}", "bu"), R(". ", "", { scale: 105 })]),
    P({ size: 26, left: 425, hanging: 425, label: { text: "9." } }, [R("The title, surname, etc. in my new name belongs to the same category, i.e I am not changing my category.")]),
    P({ size: 26, left: 425, hanging: 425, label: { text: "10." } }, [R("It is my true and correct statement.")]),
    P({ size: 26, left: 425, hanging: 425, label: { text: "11." } }, [R("The contents of the undertaking are correct to best of knowledge and belief and nothing is concealed. I shall be fully responsible for any misrepresentation and consequences if arise in future.")]),
    P({ size: 28 }, []),
    P({ size: 28, left: 7840, hanging: 7840 }, [R("                                                                                                                                                                                                                                               "), R("DEPONENT", "b")]),
    P({ size: 28, left: 100, before: 189 }, []),
    P({ size: 28, left: 100, before: 189 }, [R("VERIFICATION:", "bu")]),
    P({ size: 28 }, [R(" ")]),
    P({ size: 28 }, [R("Verified at Bangalore on this"), R(" {{ALPHA_DATE}}", "b"), R(" that the contents of above affidavit are true to my knowledge and nothing have been concealed thereof.")]),
    P({ size: 28 }, []),
    P({ size: 28 }, []),
    P({ size: 28 }, []),
    P({ size: 28, align: 'right' }, [R("DEPONENT", "b")]),
    P({ size: 28, before: 7 }, []),
    P({ size: 28 }, []),
    P({ size: 28 }, []),
    P({ size: 28, before: 1, line: 278 }, []),
  ],
};

export function generateUnmarriedAffidavitDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateUnmarriedAffidavitHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
