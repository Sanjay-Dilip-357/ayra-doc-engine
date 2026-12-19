// Generated from the original "undertaking.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "Undertaking (Religion)",
  font: "Calibri",
  page: { width: 12240, height: 15840, top: 1000, right: 1320, bottom: 280, left: 1340 },
  paras: [
    P({ size: 28, align: 'center' }, [R("DECLARATION/ UNDERTAKING REGARDING THE GENUINENESS OF DOCUMENTS AND PARTICULARS FURNISHED WITH THE APPLICATION FOR PUBLICATION IN THE GAZETTE OF INDIA", "bu")]),
    P({ size: 32, align: 'center', left: 44, before: 17 }, []),
    P({ size: 28 }, [R("I,"), R(" {{OLD_NAME}} ", "b"), R("{{UPDATE_RELATION}}"), R(" {{FATHER-SPOUSE_NAME}} ", "b"), R("{{WIFE_OF}}"), R(" {{SPOUSE_NAME1}} ", "b"), R("residing at"), R(" {{UPDATE_ADDRESS}},", "b")]),
    P({ size: 30, mark: 28 }, [R("Marital status "), R("Married", "bu"), R(" declare that"), R(":-", "", { size: 28 })]),
    P({ size: 28 }, []),
    P({ size: 24, label: { text: "1.", fmt: "b", size: 26, suff: 'space' } }, [R("The information and documents furnished by me in connection with my application for publication in the "), R("Gazette of India", "b"), R(" are genuine, true, complete and correct. I understand that furnishing any false, forged, fabricated, invalid or incorrect document or information may result in withholding or cancellation of the proposed/earlier Gazette publication and may also attract legal action under the applicable rules. I will be solely responsible for the genuineness, validity and correctness of the documents and particulars furnished by me.")]),
    P({ size: 24 }, []),
    P({ size: 24, label: { text: "2.", fmt: "b", size: 26, suff: 'space' } }, [R(" If any document or particulars furnished by me to the Department at any stage are found to be false, forged, invalid, incorrect, or otherwise not in order, the processing or publication of my request may be withheld or canceled , and the Department of Publication shall be at liberty to refer the matter for appropriate legal action against me.")]),
    P({ size: 24 }, []),
    P({ size: 24, label: { text: "3.", fmt: "b", size: 26, suff: 'space' } }, [R(" I hereby give my consent for the verification of the documents submitted and the particulars furnished by me from the concerned/respective issuing authority or any other competent authority, as may be deemed necessary by the Department of Publication.")]),
    P({ size: 24 }, []),
    P({ size: 24, label: { text: "4.", fmt: "b", size: 26, suff: 'space' } }, [R(" I further agree that my case may be withheld until receipt of the verification report from the concerned/respective issuing authority and may be forwarded for publication in the Gazette of India only after receipt of the verification reports from the concerned verifying authorities.")]),
    P({ size: 28, align: 'both', right: 3484, before: 1, line: 453 }, []),
    P({ size: 28, align: 'both' }, [R("Signature: - ______________")]),
    P({ size: 28, align: 'both' }, [R("Name :- "), R("{{OLD_NAME}}", "bu")]),
    P({ size: 28, align: 'both' }, [R("Fathers/Spouse Name:- "), R("{{FATHER-SPOUSE_NAME}}", "bu")]),
    P({ size: 28, align: 'both' }, [R("Address :- "), R("{{UPDATE_ADDRESS}}.", "bu")]),
    P({ size: 28, align: 'both' }, [R("Mobile No. :- "), R("{{PHONE_UPDATE}} \n", "bu"), R("Email ID :- "), R("{{EMAIL_UPDATE}}", "bu", { size: 24 })]),
    P({ size: 28, align: 'both' }, [R("Date :- "), R("{{NUM_DATE}}", "bu")]),
    P({ size: 28, before: 29 }, []),
    P({ size: 28, before: 29 }, []),
    P({ size: 28, before: 29 }, [R("\t\t\t\t\t\t\t\t\t", "b")]),
    P({ size: 22 }, []),
  ],
};

export function generateReligionUndertakingDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateReligionUndertakingHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
