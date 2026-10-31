export type DocumentType = 
  | 'Judgment'
  | 'FIR'
  | 'Charge Sheet'
  | 'Bail Order'
  | 'Legal Notice'
  | 'Contract';

export interface SourceCitation {
  id: string;
  documentId: string;
  documentName: string;
  pageNumber: number;
  snippet: string;
  highlightText: string;
  charStart?: number;
  charEnd?: number;
  confidence: number;
}

export type StatutoryValidationStatus = 'VALID' | 'FLAGGED' | 'REPEALED' | 'UNKNOWN' | 'MAPPED_TO_BNS';

export interface IPCSection {
  section: string;
  chapter: string;
  title: string;
  description: string;
  bailable: boolean;
  cognizable: boolean;
  compoundable: boolean;
  punishment: string;
  bnsEquivalent?: string;
  bnsTitle?: string;
}

export interface BNSSection {
  section: string;
  chapter: string;
  title: string;
  description: string;
  ipcEquivalent?: string;
  ipcTitle?: string;
  bailable: boolean;
  cognizable: boolean;
  punishment: string;
  keyChangesFromIpc?: string;
}

export interface SectionValidationResult {
  rawMention: string;
  normalizedSection: string;
  act: 'IPC' | 'BNS' | 'CrPC' | 'BNSS' | 'IEA' | 'BSA' | 'NI_ACT' | 'OTHER';
  status: StatutoryValidationStatus;
  ipcData?: IPCSection;
  bnsData?: BNSSection;
  bnsEquivalent?: string;
  ipcEquivalent?: string;
  cognizable?: boolean;
  bailable?: boolean;
  punishment?: string;
  notes?: string;
  sourceCitation?: SourceCitation;
}

export interface CaseParty {
  name: string;
  role: 'Petitioner' | 'Appellant' | 'Respondent' | 'Informant' | 'Accused' | 'Sender' | 'Recipient' | 'Party_A' | 'Party_B' | 'Other';
  advocate?: string;
  details?: string;
  sourceCitation?: SourceCitation;
}

export interface MissingInformationItem {
  id: string;
  category: 'Procedural' | 'Evidentiary' | 'Statutory' | 'Administrative' | 'Signatures';
  field: string;
  impactLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  description: string;
  recommendedAction: string;
}

export interface DocumentSpecificData {
  // For FIR
  firNumber?: string;
  policeStation?: string;
  district?: string;
  dateOfOccurrence?: string;
  timeOfOccurrence?: string;
  dateReported?: string;
  complainantName?: string;
  accusedNames?: string[];
  investigatingOfficer?: string;
  isCognizable?: boolean;

  // For Charge Sheet
  chargeSheetNumber?: string;
  finalReportType?: string;
  arrestStatus?: string;
  witnessCount?: number;
  propertiesSeized?: string[];

  // For Bail Order
  bailType?: 'Regular' | 'Anticipatory' | 'Interim' | 'Default';
  bailOutcome?: 'Granted' | 'Dismissed' | 'Disposed with Conditions';
  suretyAmount?: string;
  personalBondAmount?: string;
  bailConditions?: string[];
  custodyPeriodServed?: string;

  // For Legal Notice
  noticeType?: 'Section 138 NI Act' | 'Contractual Default' | 'Defamation' | 'Recovery of Dues';
  noticeDate?: string;
  curePeriodDays?: number;
  claimAmount?: string;
  senderAdvocate?: string;

  // For Contract
  agreementTitle?: string;
  effectiveDate?: string;
  governingLaw?: string;
  jurisdiction?: string;
  terminationClause?: string;
  indemnityCap?: string;
  disputeResolution?: string;
}

export interface LegalDossier {
  id: string;
  fileName: string;
  fileSize: string;
  pageCount: number;
  uploadedAt: string;
  documentType: DocumentType;
  classificationConfidence: number;
  classificationReason: string;
  
  // Case metadata
  caseTitle: string;
  caseNumber?: string;
  courtOrAuthority: string;
  benchOrPresidingOfficer?: string;
  decisionDate?: string;
  year?: number;
  
  // Entities
  parties: CaseParty[];
  citations: string[];
  
  // Statutory Provisions
  actsIdentified: string[];
  validatedSections: SectionValidationResult[];
  
  // Analytical Core
  executiveSummary: string;
  legalIssues: string[];
  decisionOrOperativeOrder: string;
  ratioDecidendi?: string;
  
  // Specifics & Checks
  documentSpecific: DocumentSpecificData;
  missingInformation: MissingInformationItem[];
  
  // Source Grounding
  sourceCitations: SourceCitation[];
  rawTextPreview?: string;
  extractedPages: { pageNumber: number; text: string }[];
  
  // Metrics
  processingStats: {
    extractionMethod: 'PDF_TEXT' | 'OCR_FALLBACK' | 'HYBRID';
    ocrConfidence?: number;
    wordCount: number;
    processingTimeMs: number;
    statuteMatchRate: string;
  };
}

export interface CaseEvent {
  id: string;
  date: string;
  documentType: DocumentType;
  documentId: string;
  documentTitle: string;
  title: string;
  description: string;
  forum: string;
  provisionsInvolved: string[];
  keyOutcome?: string;
}

export interface CaseInconsistency {
  id: string;
  severity: 'CRITICAL' | 'WARNING' | 'NOTE';
  category: 'Date Discrepancy' | 'Charge Alteration' | 'Party Name Variance' | 'Statement Contradiction';
  documentA: { id: string; name: string; page?: number; value: string };
  documentB: { id: string; name: string; page?: number; value: string };
  explanation: string;
}

export interface LegalCase {
  id: string;
  caseTitle: string;
  caseNumber: string;
  jurisdiction: string;
  primarySubject: string;
  status: 'Pre-Trial' | 'Under Investigation' | 'Sub-Judice' | 'Disposed / Closed';
  connectedDocuments: {
    documentId: string;
    fileName: string;
    documentType: DocumentType;
    filingOrOrderDate: string;
    dossierId: string;
  }[];
  masterParties: CaseParty[];
  timeline: CaseEvent[];
  cumulativeSections: SectionValidationResult[];
  inconsistencies: CaseInconsistency[];
  caseSummary: string;
  proceduralDefects: string[];
}

export type DraftType = 
  | 'Legal Notice' 
  | 'Bail Application' 
  | 'Reply to Legal Notice' 
  | 'Criminal Petition' 
  | 'Affidavit of Verification';

export interface DraftDocument {
  id: string;
  title: string;
  draftType: DraftType;
  linkedCaseId?: string;
  content: string;
  metadata: {
    courtName?: string;
    parties?: string;
    sectionsInvoked?: string[];
    dateGenerated: string;
    lastModified: string;
  };
}

export interface LandmarkJudgment {
  id: string;
  title: string;
  citation: string;
  petitioner: string;
  respondent: string;
  court: string;
  bench: string;
  judges: string[];
  date: string;
  year: number;
  category: 'Constitutional' | 'Criminal' | 'Civil & Commercial' | 'Bail & Procedure' | 'Fundamental Rights' | 'Arbitration';
  acts: string[];
  sections: string[];
  summary: string;
  holding: string;
  fullTextSnippet: string;
  pages: { pageNumber: number; text: string }[];
}

export type SupremeCourtJudgment = LandmarkJudgment;

export interface PipelineProgress {
  currentStep: number;
  totalSteps: number;
  stepName: string;
  stepDescription: string;
  isComplete: boolean;
  hasError: boolean;
  errorMessage?: string;
}
