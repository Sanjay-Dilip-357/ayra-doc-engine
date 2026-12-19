// tools/sample-docs.ts — writes every name-change document with each placeholder filled by its own
// name (OLD_NAME -> "OLD_NAME"), so the output can be compared with the original Word files.
//   npx tsx tools/sample-docs.ts <output folder>
import { Packer } from 'docx';
import { writeFileSync } from 'fs';
import { resolveTemplateSuite, normalizeData, buildPrintPreviewHtml } from '../src/templates/registry.js';
const out = process.argv[2];
const keys = ['OLD_NAME','NEW_NAME','UPDATE_RELATION','FATHER-SPOUSE_NAME','WIFE_OF','SPOUSE_NAME1','UPDATE_ADDRESS','GENDER_UPDATE','CAST_UPDATE','PHONE_UPDATE','EMAIL_UPDATE','NUM_DATE','ALPHA_DATE','WITNESS_NAME1','WITNESS_ADDRESS1','WITNESS_PHONE1','WITNESS_NAME2','WITNESS_ADDRESS2','WITNESS_PHONE2','FATHER-MOTHER_NAME','SON-DAUGHTER','UPDATE_AGE','CHILD_DOB','BIRTH_PLACE','HE_SHE'];
const base: any = {}; for (const k of keys) base[k] = k;
const suites: [string, any][] = [
  ['major', { template_type: 'major_template' }],
  ['major_unmarried', { template_type: 'major_template', folder_type: 'unmarried' }],
  ['minor', { template_type: 'minor_template' }],
  ['religion', { template_type: 'religion_template' }],
  ['religion_unmarried', { template_type: 'religion_template', folder_type: 'unmarried' }],
];
const names: Record<string,string> = { '1_Affidavit':'affidavit','2_Undertaking':'undertaking','3_Witness':'witness','4_CD':'cd','5_CD_Certificate':'cd_certificate','6_Request_Letter':'requestletter','7_Self_Attestation':'selfattestation' };
(async () => {
  for (const [prefix, flags] of suites) {
    const data = normalizeData({ ...base, ...flags });
    const suite = resolveTemplateSuite(data);
    for (const item of suite.generateDocxBundle(data)) {
      const n = names[item.name.replace('.docx','')];
      writeFileSync(`${out}/${prefix}__${n}.docx`, await Packer.toBuffer(item.doc));
    }
    writeFileSync(`${out}/${prefix}__print.html`, buildPrintPreviewHtml({ ...base, ...flags }));
  }
  console.log('ok');
})();
