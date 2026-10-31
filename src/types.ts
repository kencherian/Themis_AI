export interface HighlightCallout {
  id: string;
  type: 'warning' | 'insight' | 'alert' | 'precedent';
  title: string;
  quote: string;
  authorOrSource: string;
  impactLevel: 'Critical' | 'High' | 'Moderate';
}

export interface ExhibitMetadata {
  dkimSignature?: string;
  originatingIp?: string;
  md5Checksum?: string;
  createdTimestamp?: string;
  deviceInfo?: string;
}

export interface ExhibitItem {
  id: string;
  exhibitNumber: string; // e.g. "EXHIBIT A-1"
  title: string;
  caption: string;
  category: 'Document' | 'Log' | 'Affidavit' | 'Photo' | 'Financial';
  badgeTag: string; // e.g. "Admitted Evidence", "Disputed Metadata", "Primary Contract"
  tags: string[];
  snippetText: string;
  date: string;
  relevanceScore: number; // 0 - 100
  imageUrl?: string;
  metadata?: ExhibitMetadata;
}

export interface WorkflowStep {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string; // e.g. "Est. 15 mins • Prerequisite: Context Bundle Review"
  details: string;
  keyTakeaway: string;
  completed: boolean;
  isOptional?: boolean;
  actionShortcutText?: string;
}

export interface TimelineItem {
  id: string;
  dateTag: string; // e.g. "Jan 12, 2026 • 10:35 AM"
  title: string;
  description: string;
  status: 'disputed' | 'admitted' | 'critical';
  badgeTag: string;
  sourceDoc: string;
}

export interface DataTableRow {
  id: string;
  claimElement: string;
  petitionerStance: string;
  respondentDefense: string;
  evidentialWeight: 'Overwhelming' | 'Contested' | 'Weak' | 'Undecided';
  governingRule: string;
}

export interface DataTableConfig {
  tableName: string;
  description: string;
  rows: DataTableRow[];
}

export interface StrategySuggestion {
  id: string;
  category: 'Objection' | 'Go Deeper' | 'Take Action' | 'Strategic Pivot';
  label: string;
  promptText: string;
}

export type SimulationMode = 'cross_exam' | 'witness_deposition' | 'oral_argument';

export type WitnessBehaviorType = 'evasive' | 'hostile' | 'overly_cooperative' | 'expert_technical' | 'whistleblower';

export interface WitnessPersona {
  id: string;
  name: string;
  role: string; // e.g., "Former CFO", "Lead Metallurgical Inspector"
  roleTitle?: string;
  avatarUrl?: string;
  backstory?: string;
  behaviorType: WitnessBehaviorType;
  bias: string;
  underlyingMotive: string;
  swornAffidavitExcerpt: string;
  credibilityScore: number; // 0 - 100
  impeachedPoints: string[];
}

export interface ObjectionInterjection {
  id: string;
  type: 'Hearsay' | 'Leading Question' | 'Lacks Foundation' | 'Relevance' | 'Argumentative' | 'Speculation';
  objector: 'oc' | 'judge';
  basis: string;
  status: 'pending' | 'sustained' | 'overruled';
}

export interface DocumentChunk {
  id: string;
  sourceDocument: string;
  chunkText: string;
  pageNumber?: number;
  extractedFacts: string[];
}

export type JudicialTemperament = 'textualist' | 'proceduralist' | 'impatient' | 'debate_oriented';

export type EvaluatorMode = 'strict_bench' | 'jury_simulation';

export type WarRoomRole = 'lead_counsel' | 'junior_co_counsel';

export type MessageSender = 'oc' | 'user' | 'judge' | 'witness';

export interface Message {
  id: string;
  sender: MessageSender;
  text: string;
  timestamp: string;
  alertTag?: string | null;
  scoreImpact?: number;
  reasoning?: string;
  callout?: HighlightCallout;
  suggestedFollowUps?: StrategySuggestion[];
  rulingType?: 'Sustained' | 'Overruled' | 'Sua Sponte Inquiry' | 'Bench Interruption' | 'Bench Interrogatory';
  witnessName?: string;
  witnessRole?: string;
  witnessCredibilityScore?: number;
  impeachmentAlert?: {
    achieved: boolean;
    contradictoryAffidavitText: string;
    pointsDeducted: number;
  };
  objectionInterjection?: ObjectionInterjection;
}

export interface CasePreset {
  id: string;
  title: string;
  module: string;
  contextBundle: string;
  initialQuestion: string;
  initialAlert: string;
  initialScore: number;
  exhibits: ExhibitItem[];
  workflowSteps: WorkflowStep[];
  timeline: TimelineItem[];
  tableConfig: DataTableConfig;
  highlightCallouts: HighlightCallout[];
  quickStrategySuggestions: StrategySuggestion[];
  witnesses?: WitnessPersona[];
}

export interface SimulationState {
  currentScore: number;
  scoreHistory: number[];
  isThinking: boolean;
  messages: Message[];
  contextBundle: string;
  selectedPresetId: string;
  hearingMode: 'opposing_counsel' | 'strict_bench' | 'arbitrator';
  simulationMode: SimulationMode;
  judicialTemperament: JudicialTemperament;
  evaluatorMode: EvaluatorMode;
  warRoomRole: WarRoomRole;
  audioEnabled: boolean;
  themeMode: 'dark' | 'light';
  activeTab: 'simulation' | 'carousel' | 'sequence' | 'timeline' | 'analysis';
}


