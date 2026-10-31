import { IPC_SECTIONS_DATABASE } from '../data/ipcSections';
import { BNS_SECTIONS_DATABASE } from '../data/bnsSections';
import { SectionValidationResult, StatutoryValidationStatus, SourceCitation } from '../types/legal';

export class StatutoryValidator {
  /**
   * Normalizes section strings like "Section 420 IPC", "Sec. 420", "420 IPC", "Section 103(1) BNS"
   */
  public static normalizeSection(raw: string): { act: 'IPC' | 'BNS' | 'CrPC' | 'BNSS' | 'IEA' | 'BSA' | 'NI_ACT' | 'OTHER'; sectionNum: string } {
    const clean = raw.trim();
    const upper = clean.toUpperCase();

    let act: 'IPC' | 'BNS' | 'CrPC' | 'BNSS' | 'IEA' | 'BSA' | 'NI_ACT' | 'OTHER' = 'IPC';

    if (upper.includes('BNS') || upper.includes('BHARATIYA NYAYA')) {
      act = 'BNS';
    } else if (upper.includes('BNSS') || upper.includes('NAGARIK SURAKSHA')) {
      act = 'BNSS';
    } else if (upper.includes('CRPC') || upper.includes('CR.P.C') || upper.includes('CRIMINAL PROCEDURE')) {
      act = 'CrPC';
    } else if (upper.includes('EVIDENCE') || upper.includes('IEA')) {
      act = 'IEA';
    } else if (upper.includes('SAKSHYA') || upper.includes('BSA')) {
      act = 'BSA';
    } else if (upper.includes('NI ACT') || upper.includes('NEGOTIABLE')) {
      act = 'NI_ACT';
    } else if (upper.includes('IPC') || upper.includes('PENAL CODE')) {
      act = 'IPC';
    }

    // Extract section number e.g. "420", "120B", "103(1)", "3(5)", "138"
    const match = clean.match(/(\d+[A-Za-z]*(?:\(\d+[A-Za-z]*\))?)/);
    const sectionNum = match ? match[1] : clean.replace(/[^0-9A-Za-z()]/g, '');

    return { act, sectionNum };
  }

  /**
   * Validates a section mention against official statutory references
   */
  public static validateSection(rawMention: string, citation?: SourceCitation): SectionValidationResult {
    const { act, sectionNum } = this.normalizeSection(rawMention);

    // If explicit BNS or matched to BNS
    if (act === 'BNS' || BNS_SECTIONS_DATABASE[sectionNum]) {
      const bnsData = BNS_SECTIONS_DATABASE[sectionNum];
      if (bnsData) {
        return {
          rawMention,
          normalizedSection: `Section ${sectionNum} BNS, 2023`,
          act: 'BNS',
          status: 'VALID',
          bnsData,
          ipcEquivalent: bnsData.ipcEquivalent ? `Section ${bnsData.ipcEquivalent} IPC` : undefined,
          cognizable: bnsData.cognizable,
          bailable: bnsData.bailable,
          punishment: bnsData.punishment,
          notes: `Validated in Bharatiya Nyaya Sanhita 2023. ${bnsData.keyChangesFromIpc || ''}`,
          sourceCitation: citation
        };
      }
    }

    // Check IPC reference
    if (act === 'IPC' || IPC_SECTIONS_DATABASE[sectionNum]) {
      const ipcData = IPC_SECTIONS_DATABASE[sectionNum];
      if (ipcData) {
        return {
          rawMention,
          normalizedSection: `Section ${sectionNum} IPC, 1860`,
          act: 'IPC',
          status: 'VALID',
          ipcData,
          bnsEquivalent: ipcData.bnsEquivalent ? `Section ${ipcData.bnsEquivalent} BNS, 2023` : undefined,
          cognizable: ipcData.cognizable,
          bailable: ipcData.bailable,
          punishment: ipcData.punishment,
          notes: ipcData.bnsEquivalent 
            ? `Corresponding provision under Bharatiya Nyaya Sanhita (BNS 2023) is Section ${ipcData.bnsEquivalent}: "${ipcData.bnsTitle}".`
            : `Validated under Indian Penal Code 1860: ${ipcData.title}.`,
          sourceCitation: citation
        };
      }
    }

    // Special Statutory Acts (CrPC, Evidence Act, NI Act)
    if (act === 'CrPC' || rawMention.toLowerCase().includes('crpc') || rawMention.toLowerCase().includes('cr.p.c')) {
      const crpcSec = sectionNum;
      let notes = 'Procedural Code provision under Code of Criminal Procedure, 1973';
      let bailable = true;
      let cognizable = false;

      if (crpcSec === '154') {
        notes = 'Mandatory recording of First Information Report (FIR) for cognizable offences. (Successor: Section 173 BNSS, 2023).';
        cognizable = true;
      } else if (crpcSec === '173') {
        notes = 'Police Report on completion of investigation / Charge Sheet. (Successor: Section 193 BNSS, 2023).';
      } else if (crpcSec === '438') {
        notes = 'Direction for grant of bail to person apprehending arrest (Anticipatory Bail). (Successor: Section 482 BNSS).';
      } else if (crpcSec === '439') {
        notes = 'Special powers of High Court or Court of Session regarding bail (Regular Bail). (Successor: Section 483 BNSS).';
      } else if (crpcSec === '482') {
        notes = 'Inherent powers of the High Court to prevent abuse of the process of any court. (Successor: Section 528 BNSS).';
      }

      return {
        rawMention,
        normalizedSection: `Section ${sectionNum} CrPC, 1973`,
        act: 'CrPC',
        status: 'VALID',
        bailable,
        cognizable,
        notes,
        sourceCitation: citation
      };
    }

    if (act === 'NI_ACT' || sectionNum === '138' || sectionNum === '142') {
      return {
        rawMention,
        normalizedSection: `Section ${sectionNum} Negotiable Instruments Act, 1881`,
        act: 'NI_ACT',
        status: 'VALID',
        bailable: true,
        cognizable: false,
        punishment: 'Imprisonment up to two years, or fine up to twice the amount of the cheque, or both',
        notes: 'Statutory quasi-criminal provision for Dishonour of Cheque for insufficiency of funds.',
        sourceCitation: citation
      };
    }

    if (act === 'IEA' || rawMention.toLowerCase().includes('65b') || rawMention.toLowerCase().includes('evidence')) {
      return {
        rawMention,
        normalizedSection: `Section ${sectionNum} Indian Evidence Act, 1872`,
        act: 'IEA',
        status: 'VALID',
        bailable: true,
        cognizable: false,
        notes: 'Admissibility of electronic records and mandatory requirement of Section 65B(4) Certificate. (Successor: Section 63 Bharatiya Sakshya Adhiniyam, 2023).',
        sourceCitation: citation
      };
    }

    // Unmatched / Flagged Section
    return {
      rawMention,
      normalizedSection: rawMention,
      act: 'OTHER',
      status: 'FLAGGED',
      notes: `Unmatched section: "${rawMention}" was not found in standard IPC (1860) or BNS (2023) reference schedules. Flagged for advocate verification.`,
      sourceCitation: citation
    };
  }
}
