import { TemplateSuite } from '../../../types/document.types';
import { religionUnmarriedAffidavitDocDef } from './affidavit';
import { religionUnmarriedCdCertificateDocDef } from './cdCertificate';
import { religionUnmarriedCdDocDef } from './cd';
import { religionUnmarriedRequestLetterDocDef } from './requestLetter';
import { religionUnmarriedUndertakingDocDef } from './undertaking';
import { religionUnmarriedWitnessDocDef } from './witness';

export const religionUnmarriedSuite: TemplateSuite = {
  suiteId: 'religion-unmarried',
  suiteName: 'Religion Change of Name (Unmarried)',
  documents: [
    religionUnmarriedAffidavitDocDef,
    religionUnmarriedCdCertificateDocDef,
    religionUnmarriedCdDocDef,
    religionUnmarriedRequestLetterDocDef,
    religionUnmarriedUndertakingDocDef,
    religionUnmarriedWitnessDocDef,
  ],
};
