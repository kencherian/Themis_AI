import React, { useState } from 'react';
import { 
  LegalCase, 
  LegalDossier, 
  CaseEvent, 
  CaseInconsistency 
} from '../types/legal';
import { 
  FolderGit2, 
  Clock, 
  AlertTriangle, 
  FileText, 
  CheckCircle2, 
  ShieldAlert, 
  Users, 
  Scale, 
  ArrowRight, 
  ChevronRight,
  ExternalLink,
  PenTool,
  Info
} from 'lucide-react';

interface CaseWorkspaceViewProps {
  currentCase: LegalCase | null;
  dossiers: LegalDossier[];
  onSelectDossier: (dossierId: string) => void;
  onDraftFromCase: () => void;
  onNewAnalysis?: () => void;
}

export const CaseWorkspaceView: React.FC<CaseWorkspaceViewProps> = ({
  currentCase,
  dossiers,
  onSelectDossier,
  onDraftFromCase,
  onNewAnalysis
}) => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'inconsistencies' | 'documents' | 'parties' | 'provisions'>('timeline');

  if (!currentCase || currentCase.connectedDocuments.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center space-y-5 bg-white text-black">
        <div className="w-14 h-14 rounded-2xl bg-white border border-black flex items-center justify-center mx-auto text-black shadow-sm">
          <FolderGit2 className="w-7 h-7" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-display-legal font-bold text-black">
            No Case Documents Analyzed Yet
          </h2>
          <p className="text-xs text-black/70 max-w-md mx-auto leading-relaxed">
            The Case Workspace automatically constructs a unified chronological timeline, master party roster, and inter-document conflict analysis as you upload filings (FIR → Charge Sheet → Bail Order → Judgment).
          </p>
        </div>
        <div className="flex items-center justify-center pt-2">
          {onNewAnalysis && (
            <button
              onClick={onNewAnalysis}
              className="px-5 py-2.5 rounded-lg bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-2"
            >
              <span>+ Upload Case Document</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-6 space-y-6 bg-white text-black">
      {/* Case Header Card */}
      <div className="p-6 rounded-xl bg-white border border-neutral-300 space-y-4 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-white text-black border border-black">
                MULTI-DOCUMENT CASE WORKSPACE
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-white text-black border border-neutral-300">
                {currentCase.connectedDocuments.length} Documents Connected
              </span>
              <span className="text-xs text-black/70 font-mono">
                {currentCase.caseNumber}
              </span>
            </div>
            <h1 className="text-2xl font-display-legal font-bold text-black tracking-tight">
              {currentCase.caseTitle}
            </h1>
            <p className="text-xs text-black/70">
              Jurisdiction: <span className="text-black font-medium">{currentCase.jurisdiction}</span> • Subject: <span className="text-black font-medium">{currentCase.primarySubject}</span>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onNewAnalysis && (
              <button
                onClick={onNewAnalysis}
                className="px-3 py-2 rounded-lg bg-white hover:bg-neutral-100 text-black border border-black text-xs font-medium transition-all"
              >
                + Connect Another Document
              </button>
            )}
            <button
              onClick={onDraftFromCase}
              className="px-4 py-2 rounded-lg bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-all flex items-center gap-2 shadow-sm"
            >
              <PenTool className="w-3.5 h-3.5 stroke-[2.2]" />
              <span>Draft with Case Context</span>
            </button>
          </div>
        </div>

        {/* Inconsistencies & Conflict Warning Pill */}
        {currentCase.inconsistencies.length > 0 && (
          <div className="p-3 rounded-lg bg-white border border-black flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-black font-medium">
              <AlertTriangle className="w-4 h-4 text-black" />
              <span>
                {currentCase.inconsistencies.length} Inter-Document Discrepancies & Charge Escalations Detected
              </span>
            </div>
            <button
              onClick={() => setActiveTab('inconsistencies')}
              className="text-black hover:underline text-xs font-semibold flex items-center gap-1 shrink-0"
            >
              <span>Inspect Conflicts</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Case Summary */}
        <p className="text-xs text-black leading-relaxed font-serif-legal text-[14px]">
          {currentCase.caseSummary}
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-neutral-300 flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-3 py-2 text-xs font-semibold whitespace-nowrap rounded-t-lg transition-colors border-b-2 flex items-center gap-1.5 ${
            activeTab === 'timeline'
              ? 'border-black text-black bg-neutral-100'
              : 'border-transparent text-black/60 hover:text-black'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Chronological Timeline ({currentCase.timeline.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('inconsistencies')}
          className={`px-3 py-2 text-xs font-semibold whitespace-nowrap rounded-t-lg transition-colors border-b-2 flex items-center gap-1.5 ${
            activeTab === 'inconsistencies'
              ? 'border-black text-black bg-neutral-100'
              : 'border-transparent text-black/60 hover:text-black'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Conflicts & Escalations ({currentCase.inconsistencies.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('documents')}
          className={`px-3 py-2 text-xs font-semibold whitespace-nowrap rounded-t-lg transition-colors border-b-2 flex items-center gap-1.5 ${
            activeTab === 'documents'
              ? 'border-black text-black bg-neutral-100'
              : 'border-transparent text-black/60 hover:text-black'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Connected Documents ({currentCase.connectedDocuments.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('parties')}
          className={`px-3 py-2 text-xs font-semibold whitespace-nowrap rounded-t-lg transition-colors border-b-2 flex items-center gap-1.5 ${
            activeTab === 'parties'
              ? 'border-black text-black bg-neutral-100'
              : 'border-transparent text-black/60 hover:text-black'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Master Parties Roster</span>
        </button>

        <button
          onClick={() => setActiveTab('provisions')}
          className={`px-3 py-2 text-xs font-semibold whitespace-nowrap rounded-t-lg transition-colors border-b-2 flex items-center gap-1.5 ${
            activeTab === 'provisions'
              ? 'border-black text-black bg-neutral-100'
              : 'border-transparent text-black/60 hover:text-black'
          }`}
        >
          <Scale className="w-3.5 h-3.5" />
          <span>Cumulative Provisions ({currentCase.cumulativeSections.length})</span>
        </button>
      </div>

      {/* Tab: Chronological Timeline */}
      {activeTab === 'timeline' && (
        <div className="space-y-6">
          <div className="relative border-l-2 border-black ml-4 pl-6 space-y-8">
            {currentCase.timeline.map((event, idx) => (
              <div key={event.id} className="relative group">
                {/* Timeline node icon */}
                <div className="absolute -left-[35px] top-1 w-5 h-5 rounded-full bg-white border-2 border-black flex items-center justify-center text-[9px] font-bold text-black">
                  {idx + 1}
                </div>

                <div className="p-4 rounded-xl bg-white border border-neutral-300 hover:border-black transition-all space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-black bg-white px-2 py-0.5 rounded border border-black">
                        {event.documentType}
                      </span>
                      <h3 className="text-sm font-bold text-black">{event.title}</h3>
                    </div>
                    <span className="text-xs text-black/70 font-mono">{event.date}</span>
                  </div>

                  <p className="text-xs text-black/80 leading-relaxed font-sans">
                    {event.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-neutral-200 text-xs">
                    <span className="text-black/70">
                      Forum: <span className="text-black font-medium">{event.forum}</span>
                    </span>

                    <button
                      onClick={() => onSelectDossier(event.documentId)}
                      className="text-black flex items-center gap-1 font-semibold group-hover:underline"
                    >
                      <span>Open {event.documentTitle}</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Inconsistencies & Conflicts */}
      {activeTab === 'inconsistencies' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-white border border-neutral-300 space-y-1">
            <h3 className="text-xs font-semibold text-black uppercase tracking-wider font-mono">
              Inter-Document Discrepancy & Conflict Analysis
            </h3>
            <p className="text-xs text-black/70">
              Cross-document reconciliation identifies where allegations, penal sections, or factual claims diverged between procedural stages.
            </p>
          </div>

          <div className="space-y-4">
            {currentCase.inconsistencies.map((inc) => (
              <div key={inc.id} className="p-5 rounded-xl bg-white border border-neutral-300 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded border bg-white text-black border-black">
                      {inc.category}
                    </span>
                    <span className="text-xs font-bold text-black">{inc.severity} SEVERITY</span>
                  </div>
                </div>

                {/* Comparison Columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-white border border-neutral-300 space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-black/70">
                      <span className="font-semibold text-black">{inc.documentA.name}</span>
                      <span>Page {inc.documentA.page}</span>
                    </div>
                    <p className="text-black font-mono text-[11px] leading-relaxed">
                      "{inc.documentA.value}"
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-white border border-neutral-300 space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-black/70">
                      <span className="font-semibold text-black">{inc.documentB.name}</span>
                      <span>Page {inc.documentB.page}</span>
                    </div>
                    <p className="text-black font-mono text-[11px] leading-relaxed">
                      "{inc.documentB.value}"
                    </p>
                  </div>
                </div>

                {/* Legal Commentary */}
                <div className="p-3 rounded-lg bg-white border border-neutral-300 text-xs text-black font-sans leading-relaxed">
                  <span className="text-black/70 font-mono text-[10px] uppercase block mb-0.5">Procedural Impact:</span>
                  {inc.explanation}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Connected Documents */}
      {activeTab === 'documents' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentCase.connectedDocuments.map((doc, idx) => (
            <div
              key={idx}
              onClick={() => onSelectDossier(doc.documentId)}
              className="p-4 rounded-xl bg-white hover:bg-neutral-100 border border-neutral-300 hover:border-black transition-all cursor-pointer group flex items-start justify-between"
            >
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-black border border-black">
                  {doc.documentType}
                </span>
                <h3 className="text-xs font-bold text-black truncate max-w-xs">
                  {doc.fileName}
                </h3>
                <p className="text-[11px] text-black/70 font-mono">
                  Date: {doc.filingOrOrderDate}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-black mt-1" />
            </div>
          ))}
        </div>
      )}

      {/* Tab: Master Parties */}
      {activeTab === 'parties' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentCase.masterParties.map((party, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-white border border-neutral-300 space-y-1.5">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white text-black border border-black">
                {party.role}
              </span>
              <h3 className="text-sm font-bold text-black">{party.name}</h3>
              {party.details && (
                <p className="text-xs text-black/70">{party.details}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tab: Cumulative Provisions */}
      {activeTab === 'provisions' && (
        <div className="space-y-3">
          {currentCase.cumulativeSections.map((sec, idx) => (
            <div key={idx} className="p-3.5 rounded-lg bg-white border border-neutral-300 flex items-center justify-between text-xs">
              <div className="space-y-0.5">
                <span className="font-bold text-black font-mono">{sec.normalizedSection}</span>
                <p className="text-black/70">{sec.notes}</p>
              </div>
              {sec.bnsEquivalent && (
                <span className="text-[11px] font-mono text-black bg-white px-2 py-1 rounded border border-black shrink-0">
                  {sec.bnsEquivalent}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
