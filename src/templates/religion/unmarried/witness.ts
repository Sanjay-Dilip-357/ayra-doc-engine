// Generated from the original "WITNESS.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "Witness (Religion, Unmarried)",
  font: "Calibri",
  page: { width: 12240, height: 15840, top: 1500, right: 1300, bottom: 280, left: 1320 },
  paras: [
    P({ size: 32, mark: 28, align: 'center', before: 217 }, [R("SPECIMEN FOR CHANGE OF NAME FOR MAJOR", "bu")]),
    P({ size: 28, align: 'center', before: 217 }, []),
    P({ size: 28, align: 'both' }, [R("I hitherto known as "), R("{{OLD_NAME}}", "b"), R(" {{UPDATE_RELATION}} "), R("{{FATHER-SPOUSE_NAME}}", "b"), R(", R/o "), R("{{UPDATE_ADDRESS}},", "b"), R(" have changed my name and shall hereafter be known as "), R("{{NEW_NAME}}", "b"), R(". I have changed my name only not my religion.")]),
    P({ size: 28, align: 'both' }, []),
    P({ size: 28, align: 'both', left: -448, firstLine: 420 }, [R("It is certified that I have complied with other legal requirements in this connection.")]),
    P({ size: 28, align: 'both', left: -448, firstLine: 420 }, []),
    P({ size: 28, align: 'both', left: -448, firstLine: 420 }, []),
    P({ size: 28, align: 'right' }, [R("{{OLD_NAME}}", "b"), R(" ")]),
    P({ size: 28, align: 'right', left: 4592, firstLine: 448 }, [R("[Signature (in existing old name)]")]),
    P({ size: 28, align: 'center', before: 217 }, []),
    P({ size: 28, align: 'right', left: -448 }, []),
    P({ size: 28, align: 'right', left: -448 }, []),
    P({ size: 28 }, []),
    P({ size: 28, before: 3 }, []),
    P({ size: 28, left: 120, line: 216 }, [R("Witness No:- 1", "bu")]),
    P({ size: 28, left: 120, line: 216 }, []),
    P({ size: 28, left: 120, line: 216 }, [R("Full Name:-  "), R("{{WITNESS_NAME1}}", "bu"), R("  Signature :- ______________________")]),
    P({ size: 28, left: 120, line: 216 }, [R("Address :- "), R("{{WITNESS_ADDRESS1}}.", "bu")]),
    P({ size: 28, firstLine: 140, tabs: [{ pos: 9078, type: 'left' }] }, [R("Mobile :- "), R("{{WITNESS_PHONE1}}", "bu")]),
    P({ size: 28, line: 216 }, []),
    P({ size: 28, line: 216 }, []),
    P({ size: 28, left: 120, before: 44, line: 216 }, [R("Witness No:- 2", "bu")]),
    P({ size: 28, left: 120, line: 216 }, []),
    P({ size: 28, left: 120, line: 216 }, [R("Full Name:-"), R("  {{WITNESS_NAME2}}  ", "bu"), R("Signature :- ___________________")]),
    P({ size: 28, left: 120, line: 216 }, [R("Address :-"), R(" {{WITNESS_ADDRESS2}}.", "bu")]),
    P({ size: 28, firstLine: 140, tabs: [{ pos: 9078, type: 'left' }] }, [R("Mobile :-"), R(" {{WITNESS_PHONE2}}", "bu")]),
    P({ size: 28, before: 84, line: 216, tabs: [{ pos: 4245, type: 'left' }, { pos: 9009, type: 'left' }] }, []),
  ],
};

export function generateReligionUnmarriedWitnessDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateReligionUnmarriedWitnessHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
