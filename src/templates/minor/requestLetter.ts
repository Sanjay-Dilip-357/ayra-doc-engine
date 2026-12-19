// Generated from the original "requestletter.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "Request Letter (Minor)",
  font: "Calibri",
  page: { width: 12240, height: 15840, top: 1420, right: 1720, bottom: 280, left: 1340 },
  paras: [
    P({ size: 36, align: 'center', before: 160 }, [R("REQUEST LETTER", "bu")]),
    P({ size: 28, left: 100, before: 160 }, []),
    P({ size: 28, left: 100, before: 160 }, [R("TO,")]),
    P({ size: 28, left: 100, right: 4068, before: 160, line: 352 }, [R("THE CONTROLLER OF PUBLICATION, DEPARTMENT OF PUBLICATION, CIVIL LINES, BEHIND OLD VIDHAN SABHA,")]),
    P({ size: 28, left: 100, right: 4627, line: 352 }, [R("NEAR VIDHAN SABHA METRO STATION, DELHI-110054.")]),
    P({ size: 20 }, []),
    P({ size: 17, before: 1 }, []),
    P({ size: 28, left: 100, firstLine: 100, before: 45 }, [R("SUBJECT: REQUEST FOR CHANGE OF NAME (MINOR)", "b")]),
    P({ size: 28 }, []),
    P({ size: 26, before: 2 }, []),
    P({ size: 28, left: 100 }, [R("Respected Sir/Madam,")]),
    P({ size: 28, left: 100 }, []),
    P({ size: 28, left: 99, right: 975 }, [R("I wish to publish name change my minor {{SON-DAUGHTER}}"), R(" ", "b"), R("{{OLD_NAME}}", "bu"), R(" ", "b"), R("to "), R("{{NEW_NAME}}", "bu")]),
    P({ size: 28, left: 99 }, [R("Kindly notify the same in Gazette of India (Weekly- Part IV). ")]),
    P({ size: 28, left: 99 }, [R("I have completed all the requisite formalities in this respect.")]),
    P({ size: 28, left: 99 }, [R("All the required documents and the CD are attached with this letter. ")]),
    P({ size: 28, left: 200, right: 370, hanging: 100 }, []),
    P({ size: 28, left: 200, right: 370, hanging: 100 }, []),
    P({ size: 28, left: 200, right: 370, hanging: 100 }, [R("Signature of the Applicant:-________________")]),
    P({ size: 28, left: 100, tabs: [{ pos: 8646, type: 'left' }] }, [R("Name of the Applicant: - "), R("{{FATHER-MOTHER_NAME}} ", "bu")]),
    P({ size: 28, align: 'both', firstLine: 100 }, [R("Address of the Applicant:"), R("- ", "b"), R("{{UPDATE_ADDRESS}}.", "bu")]),
    P({ size: 28, left: 100, tabs: [{ pos: 8516, type: 'left' }] }, [R("Mobile Number: - "), R("{{PHONE_UPDATE}}", "bu")]),
    P({ size: 24, mark: 28, left: 100 }, [R("E-mail ID: - ", "", { size: 28 }), R("{{EMAIL_UPDATE}}", "bu")]),
    P({ size: 28, left: 100 }, [R("Date of Submission: - "), R("{{NUM_DATE}}", "bu")]),
  ],
};

export function generateMinorRequestLetterDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateMinorRequestLetterHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
