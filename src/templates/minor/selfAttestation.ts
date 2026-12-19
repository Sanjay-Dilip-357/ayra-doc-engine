// Generated from the original "selfAttestation.docx" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{KEY}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type { Document } from 'docx';
import type { NormalizedData } from '../registry.js';
import { DocSpec, P, R, PAGEBREAK } from '../docspec/spec.js';
import { renderSpecDocx, renderSpecHtml } from '../docspec/renderer.js';

const SPEC: DocSpec = {
  title: "Self Attestation (Minor)",
  font: "Calibri",
  page: { width: 11906, height: 16838, top: 1440, right: 1800, bottom: 1440, left: 1800 },
  paras: [
    P({ size: 32, font: "Times New Roman" }, []),
    P({ size: 32, font: "Times New Roman" }, []),
    P({ size: 32, font: "Times New Roman" }, []),
    P({ size: 32 }, []),
    P({ size: 40, mark: 24 }, [R("GUARDIAN NAME:", "b", { size: 32 }), R(" ", "b", { size: 96 }), R("{{FATHER-MOTHER_NAME}}", "bu")]),
    P({ size: 32 }, []),
    P({ size: 32 }, []),
    P({ size: 32 }, []),
    P({ size: 32 }, []),
    P({ size: 32 }, []),
    P({ size: 32 }, []),
    P({ size: 32 }, []),
    P({ size: 32 }, [R("  ", "b")]),
    P({ size: 32 }, []),
    P({ size: 32 }, []),
    P({ size: 32 }, []),
    P({ size: 32 }, []),
    P({ size: 32 }, []),
    P({ size: 32 }, []),
    P({ size: 32 }, [R("CHILD NAME: ", "b"), R("{{OLD_NAME}}", "bu", { size: 40 })]),
    P({ size: 32, font: "Times New Roman" }, []),
    P({ size: 32, font: "Times New Roman" }, []),
    P({ size: 32, font: "Times New Roman" }, []),
    P({ size: 32, font: "Times New Roman" }, []),
    P({ size: 32, font: "Times New Roman" }, []),
    P({ size: 32, font: "Times New Roman" }, []),
  ],
};

export function generateMinorSelfAttestationDocx(data: NormalizedData): Document {
  return renderSpecDocx(SPEC, data);
}

export function generateMinorSelfAttestationHtml(data: NormalizedData): string {
  return renderSpecHtml(SPEC, data);
}
