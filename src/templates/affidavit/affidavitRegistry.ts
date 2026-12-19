// src/templates/affidavit/affidavitRegistry.ts
// Maps template_key (same keys as AFFIDAVIT_CONFIG in config.php) -> spec.
import { AffidavitSpec } from './spec.js';
import { aadhaarReactivationAdult } from './aadhaarReactivationAdult.js';
import { aadhaarReactivationMinor } from './aadhaarReactivationMinor.js';
import { dobCorrectionAdult } from './dobCorrectionAdult.js';
import { dobCorrectionMinor } from './dobCorrectionMinor.js';
import { passportNameChangeAdult } from './passportNameChangeAdult.js';
import { passportNameChangeMinor } from './passportNameChangeMinor.js';
import { rentalAgreement } from './rentalAgreement.js';

export const AFFIDAVIT_SPECS: Record<string, AffidavitSpec> = {
  aadhaar_reactivation_adult: aadhaarReactivationAdult,
  aadhaar_reactivation_minor: aadhaarReactivationMinor,
  dob_correction_adult: dobCorrectionAdult,
  dob_correction_minor: dobCorrectionMinor,
  passport_name_change_adult: passportNameChangeAdult,
  passport_name_change_minor: passportNameChangeMinor,
  rental_agreement: rentalAgreement,
};

export function getAffidavitSpec(key: string): AffidavitSpec | null {
  return AFFIDAVIT_SPECS[key] || null;
}
