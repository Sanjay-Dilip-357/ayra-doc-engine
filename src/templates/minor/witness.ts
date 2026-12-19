// Generated from the original "WITNESS.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "Witness (Minor)",
  font: "Calibri",
  page: { width: 12240, height: 15840, top: 980, right: 1260, bottom: 280, left: 1320 },
  paras: [
    P({ size: 36, align: 'center' }, [R("SPECIMEN FORM FOR CHANGE OF NAME OF MINOR", "u")]),
    P({ size: 32, align: 'center', left: 880, right: 1834, before: 18 }, []),
    P({ size: 15, before: 2 }, []),
    P({ size: 28, left: -100, line: 276 }, [R("I, "), R(" {{FATHER-MOTHER_NAME}} ", "b"), R("{{UPDATE_RELATION}} "), R("{{FATHER-SPOUSE_NAME}} ", "b"), R("{{WIFE_OF}} "), R("{{SPOUSE_NAME1}}, ", "b"), R("residing at"), R(" {{UPDATE_ADDRESS}}, ", "b"), R("have changed the name of my minor {{SON-DAUGHTER}}"), R(" {{OLD_NAME}} ", "b"), R("aged"), R(" {{UPDATE_AGE}} years ", "b"), R("and {{HE_SHE}} shall thereafter be known as"), R(" {{NEW_NAME}}.", "b")]),
    P({ size: 28, left: -100 }, []),
    P({ size: 28, left: -100 }, [R("It is certified that I have complied with other legal requirements in this connection.")]),
    P({ size: 28, left: -100 }, []),
    P({ size: 28, left: -100 }, []),
    P({ size: 28, align: 'right', left: -100, line: 276 }, [R("{{FATHER-MOTHER_NAME}}", "b")]),
    P({ size: 28, mark: 36, align: 'right', left: -100, line: 276 }, [R("\t\t\t\t\t\t\t\t\t\tSignature of Guardian")]),
    P({ size: 26 }, []),
    P({ size: 26 }, []),
    P({ size: 28, left: 106, before: 177 }, [R("Witness No.1", "bu")]),
    P({ size: 28, mark: 14, left: 106, before: 84, tabs: [{ pos: 2918, type: 'left' }] }, [R("Signature:-_____________Full Name:- "), R("{{WITNESS_NAME1}}", "bu")]),
    P({ size: 28, left: 106, before: 84, tabs: [{ pos: 6160, type: 'left' }] }, [R("Address:-"), R(" ", "b"), R("{{WITNESS_ADDRESS1}}.", "bu")]),
    P({ size: 28, mark: 20, firstLine: 140 }, [R("Mobile:- "), R("{{WITNESS_PHONE1}}", "bu")]),
    P({ size: 25, font: "Times New Roman", before: 2 }, []),
    P({ size: 28, before: 44 }, [R("Witness No.2", "bu")]),
    P({ size: 13, before: 4 }, []),
    P({ size: 28, left: 106, before: 84, tabs: [{ pos: 2918, type: 'left' }] }, [R("Signature:-_____________Full Name: - "), R("{{WITNESS_NAME2}}", "bu")]),
    P({ size: 28, left: 106, before: 84, tabs: [{ pos: 2918, type: 'left' }] }, [R("Address:-"), R(" ", "u"), R("{{WITNESS_ADDRESS2}}.", "bu")]),
    P({ size: 28, mark: 20, left: 106, before: 84, tabs: [{ pos: 6160, type: 'left' }] }, [R("Mobile:- "), R("{{WITNESS_PHONE2}}", "bu")]),
  ],
};

export function generateMinorWitnessDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateMinorWitnessHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
