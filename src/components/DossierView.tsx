import React, { useState } from 'react';
import { 
  LegalDossier, 
  SectionValidationResult, 
  CaseParty, 
  MissingInformationItem, 
  SourceCitation 
} from '../types/legal';
import { 
  FileText, 
  ShieldCheck, 
  Scale, 
  AlertTriangle, 
  CheckCircle2, 
  Eye, 
  ExternalLink, 
  Copy, 
  Download, 
  BookOpen, 
  FolderGit2, 
  ArrowRight,
  Info,
  Layers,
  HelpCircle,
  Hash,
  Clock,
  UserCheck
} from 'lucide-react';

interface DossierViewProps {
  dossier: LegalDossier;
  onOpenSourceViewer: (citation?: SourceCitation) => void;
  onOpenWorkspace: () => void;
  onDraftWithContext: (type: any) => void;
}

export const DossierView: React.FC<DossierViewProps> = ({
  dossier,
  onOpenSourceViewer,
  onOpenWorkspace,
  onDraftWithContext
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'provisions' | 'parties' | 'order' | 'missing' | 'sources'>('overview');
  const [copiedNotification, setCopiedNotification] = useState(false);

  const copyDossierSummary = () => {
    const text = `LEGAL DOSSIER: ${dossier.caseTitle}
Document Type: ${dossier.documentType}
Case / FIR No: ${dossier.caseNumber || 'N/A'}
Authority / Court: ${dossier.courtOrAuthority}
Date: ${dossier.decisionDate}

EXECUTIVE SUMMARY:
${dossier.executiveSummary}

STATUTORY PROVISIONS:
${dossier.validatedSections.map(s => `- ${s.normalizedSection}: ${s.notes}`).join('\n')}

OPERATIVE ORDER / HOLDING:
${dossier.decisionOrOperativeOrder}`;

    navigator.clipboard.writeText(text);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-6 space-y-6 bg-white text-black">
      {/* Dossier Header Banner */}
      <div className="p-6 rounded-xl bg-white border border-neutral-300 space-y-4 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[11px] font-mono uppercase bg-white text-black border border-black">
                {dossier.documentType}
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-white text-black border border-neutral-300">
                Confidence: {dossier.classificationConfidence}%
              </span>
              {dossier.caseNumber && (
                <span className="text-xs text-black/70 font-mono">
                  {dossier.caseNumber}
                </span>
              )}
            </div>
            <h1 className="text-xl md:text-2xl font-display-legal font-bold text-black tracking-tight">
              {dossier.caseTitle}
            </h1>
            <p className="text-xs text-black/70">
              Forum: <span className="text-black font-medium">{dossier.courtOrAuthority}</span>
              {dossier.benchOrPresidingOfficer && (
                <> • Bench/Officer: <span className="text-black font-medium">{dossier.benchOrPresidingOfficer}</span></>
              )}
              {dossier.decisionDate && (
                <> • Date: <span className="text-black font-mono">{dossier.decisionDate}</span></>
              )}
            </p>
          </div>

          {/* Header Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => onOpenSourceViewer()}
              className="px-3 py-2 rounded-lg text-xs font-semibold bg-black hover:bg-neutral-800 text-white border border-black transition-colors flex items-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Source Grounding</span>
            </button>
            <button
              onClick={copyDossierSummary}
              className="px-3 py-2 rounded-lg text-xs font-medium bg-white hover:bg-neutral-100 text-black border border-black transition-colors flex items-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5 text-black" />
              <span>{copiedNotification ? "Copied!" : "Copy Summary"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-neutral-300 flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-3 py-2 text-xs font-semibold whitespace-nowrap rounded-t-lg transition-colors border-b-2 ${
            activeTab === 'overview'
              ? 'border-black text-black bg-neutral-100'
              : 'border-transparent text-black/60 hover:text-black'
          }`}
        >
          Executive Summary & Order
        </button>
        <button
          onClick={() => setActiveTab('provisions')}
          className={`px-3 py-2 text-xs font-semibold whitespace-nowrap rounded-t-lg transition-colors border-b-2 flex items-center gap-1.5 ${
            activeTab === 'provisions'
              ? 'border-black text-black bg-neutral-100'
              : 'border-transparent text-black/60 hover:text-black'
          }`}
        >
          <span>IPC & BNS Provisions</span>
          <span className="text-[10px] bg-white text-black border border-black px-1.5 py-0.2 rounded font-mono">
            {dossier.validatedSections.length}
          </span>
        </button>
        <button
          onClick={() => setActiveTab('parties')}
          className={`px-3 py-2 text-xs font-semibold whitespace-nowrap rounded-t-lg transition-colors border-b-2 ${
            activeTab === 'parties'
              ? 'border-black text-black bg-neutral-100'
              : 'border-transparent text-black/60 hover:text-black'
          }`}
        >
          Parties & Authority
        </button>
        <button
          onClick={() => setActiveTab('missing')}
          className={`px-3 py-2 text-xs font-semibold whitespace-nowrap rounded-t-lg transition-colors border-b-2 flex items-center gap-1.5 ${
            activeTab === 'missing'
              ? 'border-black text-black bg-neutral-100'
              : 'border-transparent text-black/60 hover:text-black'
          }`}
        >
          <span>Missing Information & Red Flags</span>
          {dossier.missingInformation.length > 0 && (
            <span className="text-[10px] bg-white text-black border border-black px-1.5 py-0.2 rounded font-mono">
              {dossier.missingInformation.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('sources')}
          className={`px-3 py-2 text-xs font-semibold whitespace-nowrap rounded-t-lg transition-colors border-b-2 ${
            activeTab === 'sources'
              ? 'border-black text-black bg-neutral-100'
              : 'border-transparent text-black/60 hover:text-black'
          }`}
        >
          Source Grounding Citations
        </button>
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Executive Summary */}
          <div className="p-5 rounded-xl bg-white border border-neutral-300 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-black font-mono">
                Executive Legal Summary
              </h2>
              <span className="text-[11px] text-black/70 font-mono">
                {dossier.processingStats.wordCount} words extracted
              </span>
            </div>
            <p className="text-black text-sm leading-relaxed font-serif-legal text-[15px]">
              {dossier.executiveSummary}
            </p>
          </div>

          {/* Decision / Operative Order / Holding */}
          <div className="p-5 rounded-xl bg-white border border-black space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-black font-mono flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-black" />
                Operative Order / Holding / Relief
              </h2>
              <button
                onClick={() => onDraftWithContext(dossier.documentType === 'FIR' ? 'Bail Application' : 'Legal Notice')}
                className="text-xs font-semibold text-black hover:underline flex items-center gap-1"
              >
                <span>Draft from this outcome</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="p-3.5 rounded-lg bg-white border border-neutral-300 text-xs text-black leading-relaxed font-mono">
              {dossier.decisionOrOperativeOrder}
            </div>
            {dossier.ratioDecidendi && (
              <div className="pt-2">
                <span className="text-[11px] font-mono text-black/70 uppercase tracking-wider block mb-1">
                  Ratio Decidendi / Legal Principle:
                </span>
                <p className="text-xs text-black italic font-serif-legal text-[14px]">
                  "{dossier.ratioDecidendi}"
                </p>
              </div>
            )}
          </div>

          {/* Legal Issues & Citations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white border border-neutral-300 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-black font-mono">
                Legal Issues Formulated
              </h3>
              <ul className="space-y-2">
                {dossier.legalIssues.map((issue, idx) => (
                  <li key={idx} className="text-xs text-black flex items-start gap-2">
                    <span className="text-black/70 font-mono text-[10px] mt-0.5">{idx + 1}.</span>
                    <span className="leading-relaxed">{issue}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-white border border-neutral-300 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-black font-mono">
                Authoritative Case Law Citations
              </h3>
              {dossier.citations.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {dossier.citations.map((c, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono px-2.5 py-1 rounded bg-white text-black border border-black"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-black/60 italic">No formal reporter citations extracted.</p>
              )}
            </div>
          </div>

          {/* Document-Specific Metrics (FIR Occurrence, Bail Conditions, Contract Liability) */}
          {dossier.documentSpecific && Object.keys(dossier.documentSpecific).length > 0 && (
            <div className="p-4 rounded-xl bg-white border border-neutral-300 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-black font-mono">
                {dossier.documentType} Specific Parameters
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                {Object.entries(dossier.documentSpecific).map(([k, v]) => {
                  if (Array.isArray(v)) {
                    return (
                      <div key={k} className="col-span-2 p-2.5 rounded bg-white border border-neutral-300">
                        <span className="text-[10px] text-black/70 uppercase font-mono block mb-1">{k}</span>
                        <ul className="list-disc list-inside text-black space-y-0.5">
                          {v.map((item, i) => (
                            <li key={i}>{String(item)}</li>
                          ))}
                        </ul>
                      </div>
                    );
                  }
                  return (
                    <div key={k} className="p-2.5 rounded bg-white border border-neutral-300">
                      <span className="text-[10px] text-black/70 uppercase font-mono block mb-0.5">{k}</span>
                      <span className="text-black font-medium">{String(v)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: IPC & BNS Provisions */}
      {activeTab === 'provisions' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-black/70">
              Statutory verification against Indian Penal Code, 1860 and Bharatiya Nyaya Sanhita (BNS, 2023).
            </p>
            <span className="text-[11px] text-black font-mono">
              Match Rate: {dossier.processingStats.statuteMatchRate}
            </span>
          </div>

          <div className="space-y-3">
            {dossier.validatedSections.map((sec, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-neutral-300 bg-white transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-black font-mono">
                      {sec.normalizedSection}
                    </span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      sec.status === 'VALID'
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-black border-black'
                    }`}>
                      {sec.status === 'VALID' ? 'VALIDATED STATUTE' : 'FLAGGED'}
                    </span>
                  </div>

                  {sec.bnsEquivalent && (
                    <div className="flex items-center gap-1.5 text-xs text-black bg-white px-2.5 py-1 rounded border border-black font-mono">
                      <span className="text-black/70">BNS 2023 Equiv:</span>
                      <span className="text-black font-semibold">{sec.bnsEquivalent}</span>
                    </div>
                  )}

                  {sec.ipcEquivalent && (
                    <div className="flex items-center gap-1.5 text-xs text-black bg-white px-2.5 py-1 rounded border border-black font-mono">
                      <span className="text-black/70">IPC 1860 Equiv:</span>
                      <span className="text-black font-semibold">{sec.ipcEquivalent}</span>
                    </div>
                  )}
                </div>

                {/* Section Details Grid */}
                <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {sec.punishment && (
                    <div className="col-span-2 p-2 rounded bg-white border border-neutral-300">
                      <span className="text-[10px] text-black/70 uppercase font-mono block">Max Punishment</span>
                      <span className="text-black font-medium">{sec.punishment}</span>
                    </div>
                  )}
                  {sec.bailable !== undefined && (
                    <div className="p-2 rounded bg-white border border-neutral-300">
                      <span className="text-[10px] text-black/70 uppercase font-mono block">Bail Classification</span>
                      <span className="font-semibold font-mono text-black">
                        {sec.bailable ? 'BAILABLE' : 'NON-BAILABLE'}
                      </span>
                    </div>
                  )}
                  {sec.cognizable !== undefined && (
                    <div className="p-2 rounded bg-white border border-neutral-300">
                      <span className="text-[10px] text-black/70 uppercase font-mono block">Arrest Power</span>
                      <span className="font-semibold text-black font-mono">
                        {sec.cognizable ? 'COGNIZABLE' : 'NON-COGNIZABLE'}
                      </span>
                    </div>
                  )}
                </div>

                <p className="mt-2.5 text-xs text-black/80 leading-relaxed font-sans">
                  {sec.notes}
                </p>

                {sec.sourceCitation && (
                  <div className="mt-2 pt-2 border-t border-neutral-200 flex items-center justify-between text-[11px]">
                    <span className="text-black/70 font-mono">
                      Source: Page {sec.sourceCitation.pageNumber} • "{sec.sourceCitation.highlightText}"
                    </span>
                    <button
                      onClick={() => onOpenSourceViewer(sec.sourceCitation)}
                      className="text-black hover:underline flex items-center gap-1 font-semibold"
                    >
                      <span>View in Document</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Parties */}
      {activeTab === 'parties' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dossier.parties.map((party, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white border border-neutral-300 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase px-2 py-0.5 rounded bg-white text-black border border-black">
                    {party.role}
                  </span>
                  {party.sourceCitation && (
                    <button
                      onClick={() => onOpenSourceViewer(party.sourceCitation)}
                      className="text-[11px] text-black/70 hover:text-black flex items-center gap-1"
                    >
                      <Eye className="w-3 h-3" />
                      <span>Page {party.sourceCitation.pageNumber}</span>
                    </button>
                  )}
                </div>
                <h3 className="text-sm font-bold text-black">{party.name}</h3>
                {party.details && (
                  <p className="text-xs text-black/70 leading-relaxed">{party.details}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Missing Information & Red Flags */}
      {activeTab === 'missing' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-white border border-neutral-300 space-y-1">
            <h3 className="text-xs font-semibold text-black uppercase tracking-wider font-mono">
              Procedural & Evidentiary Gap Analysis
            </h3>
            <p className="text-xs text-black/70">
              Audit checks verifying compliance with CrPC, BNSS, and Indian Evidence Act standards.
            </p>
          </div>

          <div className="space-y-3">
            {dossier.missingInformation.map((item) => (
              <div key={item.id} className="p-4 rounded-xl bg-white border border-neutral-300 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      item.impactLevel === 'HIGH'
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-black border-black'
                    }`}>
                      {item.impactLevel} IMPACT
                    </span>
                    <span className="text-xs font-semibold text-black">{item.field}</span>
                  </div>
                  <span className="text-[11px] text-black/70 font-mono">{item.category}</span>
                </div>
                <p className="text-xs text-black/80 leading-relaxed">{item.description}</p>
                <div className="p-2.5 rounded bg-white border border-neutral-300 text-xs text-black font-mono">
                  <span className="text-black/70 block text-[10px] uppercase">Recommended Action:</span>
                  {item.recommendedAction}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Source Grounding Citations */}
      {activeTab === 'sources' && (
        <div className="space-y-4">
          <p className="text-xs text-black/70">
            Every legal conclusion and entity extraction is mapped to verifiable source coordinates.
          </p>

          <div className="space-y-2">
            {dossier.sourceCitations.map((cit) => (
              <div
                key={cit.id}
                onClick={() => onOpenSourceViewer(cit)}
                className="p-3.5 rounded-lg bg-white hover:bg-neutral-100 border border-neutral-300 hover:border-black transition-all cursor-pointer flex items-center justify-between group"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white text-black border border-black">
                      Page {cit.pageNumber}
                    </span>
                    <span className="text-xs font-bold text-black">
                      "{cit.highlightText}"
                    </span>
                  </div>
                  <p className="text-[11px] text-black/70 line-clamp-1 italic font-mono">
                    {cit.snippet}
                  </p>
                </div>
                <button className="text-xs text-black flex items-center gap-1 shrink-0 font-semibold group-hover:underline">
                  <span>Inspect</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
