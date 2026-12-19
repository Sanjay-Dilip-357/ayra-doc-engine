// Generated from the original "requestletter.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "Request Letter (Religion, Unmarried)",
  font: "Calibri",
  page: { width: 12240, height: 15840, top: 1346, right: 1435, bottom: 0, left: 1442 },
  paras: [
    P({ size: 36, align: 'center', left: 166, right: 80, hanging: 166, before: 161, line: 325 }, [R("REQUEST", "bu"), R(" ", "bu", { cs: 22, scale: 101 }), R("LETTER", "bu")]),
    P({ size: 28, line: 243 }, []),
    P({ size: 28, line: 243 }, []),
    P({ size: 28, line: 243 }, []),
    P({ size: 28, before: 67, line: 177 }, [R("To")]),
    P({ size: 28, before: 282 }, [R("The Controller of"), R(" ", "", { cs: 27 }), R("Publication")]),
    P({ size: 28, left: 17, right: 4410, before: 1, line: 220 }, [R("Department of"), R(" ", "", { scale: 101 }), R("Publication, Civil Lines, Behind Old Vidhan Sabha,")]),
    P({ size: 28, left: 17, before: 43, line: 222 }, [R("Behind Vidhan Sabha Metro Station,"), R(" ", "", { scale: 101 }), R("Delhi – 110054")]),
    P({ size: 28, left: 6, right: 79, before: 290, line: 458 }, [R("SUBJECT", "b"), R(" ", "", { cs: 21, scale: 101 }), R(":"), R(" ", "", { scale: 101 }), R("REQUEST FOR CHANGE OF NAME"), R(" ", "", { scale: 101 }), R("MAJOR")]),
    P({ size: 28, left: 6, right: 79, before: 290, line: 458 }, [R(" Sir,")]),
    P({ size: 28, left: 6, right: 79, before: 290 }, [R("I wish to change my name from "), R("{{OLD_NAME}}", "bu", { scale: 105 }), R(" "), R("to ", "", { scale: 105 }), R("{{NEW_NAME}}", "bu"), R(".", "bu", { scale: 105 }), R(" ", "b", { scale: 105 })]),
    P({ size: 28, left: 6, right: 79 }, [R("I have changed my name only not my religion.", "b", { scale: 105 })]),
    P({ size: 28, left: 6, right: 79 }, [R("Kindly notify the same"), R(" ", "", { scale: 101 }), R("in Gazette of"), R(" ", "", { scale: 101 }), R("India (Weekly –"), R(" ", "", { scale: 101 }), R("Part IV) ")]),
    P({ size: 28 }, [R("I have completed all the requisite formalities"), R(" ", "", { scale: 101 }), R("in this"), R(" ", "", { scale: 101 }), R("respect.")]),
    P({ size: 28, left: 719, before: 297, line: 215 }, [R("Thanking you.")]),
    P({ size: 28, align: 'right', before: 295, line: 215 }, [R("Yours faithfully,")]),
    P({ size: 28, line: 247 }, []),
    P({ size: 28, line: 248 }, []),
    P({ size: 28, left: 3570 }, [R("Signature: - ______________")]),
    P({ size: 28, left: 3570 }, [R("Name :- "), R("{{OLD_NAME}}", "bu", { scale: 105 }), R(" ")]),
    P({ size: 28, left: 3570 }, [R("Address :-"), R(" ", "u"), R("{{UPDATE_ADDRESS}}.", "bu", { scale: 105 })]),
    P({ size: 28, left: 3570 }, [R("Mobile No.:-  "), R("{{PHONE_UPDATE}}", "bu")]),
    P({ size: 24, mark: 28, left: 3570 }, [R("Email ID :- ", "", { size: 28 }), R("{{EMAIL_UPDATE}}", "bu", { scale: 105 })]),
  ],
};

export function generateReligionUnmarriedRequestLetterDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateReligionUnmarriedRequestLetterHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
