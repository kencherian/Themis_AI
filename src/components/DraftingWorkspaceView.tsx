import React, { useState, useEffect } from 'react';
import { 
  PenTool, 
  Copy, 
  Download, 
  Sparkles, 
  AlertCircle, 
  Check, 
  FileText, 
  RotateCcw,
  Scale,
  FolderGit2,
  FileCheck2,
  Plus,
  ArrowRight,
  HelpCircle,
  Layers,
  Wand2
} from 'lucide-react';
import { DraftType, LegalCase, LegalDossier } from '../types/legal';
import { LegalDraftingEngine } from '../services/draftingEngine';

interface DraftingWorkspaceViewProps {
  currentCase: LegalCase | null;
  currentDossier: LegalDossier | null;
  allDossiers?: LegalDossier[];
  initialType?: DraftType;
  onNavigateToAnalysis?: () => void;
}

const DRAFT_TEMPLATES: { type: DraftType; label: string; desc: string; statutoryRef: string }[] = [
  { 
    type: 'Bail Application', 
    label: 'Bail Application', 
    desc: 'Regular bail application before Sessions Court or High Court',
    statutoryRef: 'Sec 439 CrPC / Sec 483 BNSS'
  },
  { 
    type: 'Legal Notice', 
    label: 'Statutory Demand Notice', 
    desc: 'Dishonour of cheque demand or contractual recovery notice',
    statutoryRef: 'Sec 138 NI Act & Sec 318(4) BNS'
  },
  { 
    type: 'Reply to Legal Notice', 
    label: 'Reply to Legal Notice', 
    desc: 'Comprehensive defense, rebuttal of debt presumption & counter-claim',
    statutoryRef: 'Sec 139 NI Act Rebuttal'
  },
  { 
    type: 'Criminal Petition', 
    label: 'Quashing Petition (Sec 482)', 
    desc: 'Inherent powers quashing petition under Bhajan Lal principles',
    statutoryRef: 'Sec 482 CrPC / Sec 528 BNSS'
  },
  { 
    type: 'Affidavit of Verification', 
    label: 'Affidavit of Verification', 
    desc: 'Formal verification on solemn affirmation for court filings',
    statutoryRef: 'High Court Rules & Notaries Act'
  }
];

const PROMPT_SUGGESTION_CHIPS = [
  "Clean antecedents, permanent local resident with deep roots in society, no flight risk.",
  "Dispute is purely civil/commercial arising out of contractual accounting (Satender Kumar Antil v. CBI).",
  "Parity with co-accused who was enlarged on regular bail by learned Sessions Judge.",
  "Investigation complete, documentary evidence already seized, no custodial interrogation required.",
  "15-day statutory period elapsed following service of notice with no liquidation of debt.",
  "Cheque handed over merely as security instrument without existing legally enforceable debt."
];

export const DraftingWorkspaceView: React.FC<DraftingWorkspaceViewProps> = ({
  currentCase,
  currentDossier,
  allDossiers = [],
  initialType = 'Bail Application',
  onNavigateToAnalysis
}) => {
  const [selectedType, setSelectedType] = useState<DraftType>(initialType);
  const [draftContent, setDraftContent] = useState('');
  const [userPrompt, setUserPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  // Selected document context ('none' | 'active-case' | dossierId)
  const [selectedContextId, setSelectedContextId] = useState<string>(
    currentDossier ? currentDossier.id : currentCase ? 'active-case' : 'none'
  );

  // Derive active context object
  const activeDossier = allDossiers.find(d => d.id === selectedContextId) || 
    (selectedContextId === currentDossier?.id ? currentDossier : null);
  const isCaseContext = selectedContextId === 'active-case' && !!currentCase;

  const handleContextChange = (contextId: string) => {
    setSelectedContextId(contextId);
  };

  const handleAddChip = (chip: string) => {
    setUserPrompt(prev => {
      const trimmed = prev.trim();
      if (!trimmed) return chip;
      return `${trimmed}\n• ${chip}`;
    });
  };

  const canGenerate = userPrompt.trim().length > 0 || (selectedContextId !== 'none' && (!!activeDossier || isCaseContext));

  
const handleGenerateDraft = async (useContext: boolean = true) => {
  if (!canGenerate) return;

  setIsGenerating(true);
  setGenerationError('');
  setDraftContent('');

  const contextPayload = useContext
    ? {
        dossier: activeDossier || undefined,
        caseObj: isCaseContext ? currentCase : undefined
      }
    : undefined;

  try {
    const resp = await fetch('/api/draft', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        type: selectedType,
        prompt: userPrompt.trim(),
        customInstructions: userPrompt.trim(),
        context: contextPayload,
        isTemplateOnly: false
      })
    });

    const data = await resp.json().catch(() => ({}));

    if (!resp.ok) {
      throw new Error(
        data.error || `Draft generation failed (${resp.status}).`
      );
    }

    if (typeof data.content !== 'string' || !data.content.trim()) {
      throw new Error('The AI returned an empty draft. Please try again.');
    }

    setDraftContent(data.content);
  } catch (error) {
    setGenerationError(
      error instanceof Error
        ? error.message
        : 'Unable to generate the draft. Please check the server.'
    );
  } finally {
    setIsGenerating(false);
  }
};


  const handleCopy = () => {
    if (!draftContent) return;
    navigator.clipboard.writeText(draftContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!draftContent) return;
    const blob = new Blob([draftContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedType.replace(/\s+/g, '_')}_Draft_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const hasAnyUploadedDocs = allDossiers.length > 0 || !!currentDossier || !!currentCase;
  const [generationError, setGenerationError] = useState('');

  return (
    <div className="max-w-6xl mx-auto px-6 py-6 space-y-6 bg-white text-black">
      {/* Workspace Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase text-black/70">THEMIS AI DRAFTING STUDIO</span>
            <span className="text-[10px] bg-white border border-black text-black px-2 py-0.5 rounded font-mono">
              USER-PROMPTED DRAFTING
            </span>
          </div>
          <h1 className="text-2xl font-display-legal font-bold text-black tracking-tight mt-1">
            Indian Legal Drafting Studio
          </h1>
          <p className="text-xs text-black/70">
            Select a template format, enter your prompt describing the facts/grounds, and generate a customized court draft.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            disabled={!draftContent.trim()}
            className="px-3 py-2 rounded-lg text-xs font-medium bg-white hover:bg-neutral-100 disabled:opacity-40 disabled:hover:bg-white disabled:cursor-not-allowed text-black border border-black transition-colors flex items-center gap-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-black" /> : <Copy className="w-3.5 h-3.5 text-black" />}
            <span>{copied ? "Copied" : "Copy Draft"}</span>
          </button>
          <button
            onClick={handleDownload}
            disabled={!draftContent.trim()}
            className="px-3 py-2 rounded-lg text-xs font-medium bg-white hover:bg-neutral-100 disabled:opacity-40 disabled:hover:bg-white disabled:cursor-not-allowed text-black border border-black transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-black" />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* 1. Draft Type Selector (Each provides a pure template) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-black uppercase tracking-wider flex items-center gap-1.5">
            <Scale className="w-3.5 h-3.5 text-black" />
            <span>1. Select Court Pleading Template</span>
          </label>
          <span className="text-[11px] text-black/70 font-mono">5 Formats Available</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {DRAFT_TEMPLATES.map((tmpl) => (
            <button
              key={tmpl.type}
              onClick={() => setSelectedType(tmpl.type)}
              className={`p-3 rounded-xl border text-left transition-all relative ${
                selectedType === tmpl.type
                  ? 'bg-neutral-100 border-2 border-black text-black shadow-sm'
                  : 'bg-white border-neutral-300 text-black hover:border-black'
              }`}
            >
              <div className="text-xs font-bold truncate text-black">{tmpl.label}</div>
              <div className="text-[10px] text-black/70 line-clamp-2 mt-1 font-sans">
                {tmpl.desc}
              </div>
              <div className="mt-2 text-[9px] font-mono text-black bg-white px-1.5 py-0.5 rounded border border-neutral-300 inline-block">
                {tmpl.statutoryRef}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Document Context Attachment (Draft in context of uploaded document analysis) */}
      <div className="p-4 rounded-xl bg-white border border-neutral-300 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-black" />
            <span className="text-xs font-bold text-black uppercase tracking-wide">
              2. Document Analysis Context (Optional)
            </span>
          </div>
          {onNavigateToAnalysis && (
            <button
              onClick={onNavigateToAnalysis}
              className="text-[11px] text-black hover:underline flex items-center gap-1 font-semibold transition-colors self-start sm:self-auto"
            >
              <span>+ Upload New Document for Context</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>

        {hasAnyUploadedDocs ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <label className="text-xs text-black">Context Source:</label>
              <select
                value={selectedContextId}
                onChange={(e) => handleContextChange(e.target.value)}
                className="bg-white border border-black text-black text-xs rounded-lg px-3 py-1.5 focus:outline-none font-sans"
              >
                <option value="none">No Document Context (Blank Template + My Prompt)</option>
                {allDossiers.map(doc => (
                  <option key={doc.id} value={doc.id}>
                    📄 {doc.fileName} ({doc.documentType}) - {doc.caseNumber || 'No Case No'}
                  </option>
                ))}
                {currentCase && (
                  <option value="active-case">
                    📁 Active Case Workspace: {currentCase.caseTitle} ({currentCase.connectedDocuments.length} docs)
                  </option>
                )}
              </select>
            </div>

            {/* If a context is selected, display the extracted legal intelligence */}
            {(activeDossier || isCaseContext) && (
              <div className="p-3 rounded-lg bg-white border border-neutral-300 space-y-2 text-xs">
                <div className="flex items-center justify-between border-b border-neutral-200 pb-1.5">
                  <span className="font-semibold text-black flex items-center gap-1.5">
                    <FileCheck2 className="w-3.5 h-3.5 text-black" />
                    Context Attached: {activeDossier ? activeDossier.fileName : currentCase?.caseTitle}
                  </span>
                  <span className="text-[10px] font-mono bg-white text-black px-2 py-0.5 rounded border border-black">
                    {activeDossier ? activeDossier.documentType : 'Multi-Doc Case'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-black">
                  <div>
                    <span className="text-black/70 block text-[10px]">CASE / FIR NUMBER:</span>
                    <span className="font-mono text-black font-semibold">
                      {activeDossier?.caseNumber || currentCase?.caseNumber || 'Not specified'}
                    </span>
                  </div>
                  <div>
                    <span className="text-black/70 block text-[10px]">PARTIES IDENTIFIED:</span>
                    <span className="truncate block text-black">
                      {activeDossier 
                        ? activeDossier.parties.map(p => `${p.name} (${p.role})`).join(', ')
                        : currentCase?.masterParties.map(p => p.name).join(', ') || 'N/A'}
                    </span>
                  </div>
                  <div>
                    <span className="text-black/70 block text-[10px]">STATUTORY SECTIONS:</span>
                    <span className="font-mono text-black truncate block">
                      {activeDossier
                        ? activeDossier.validatedSections.map(s => s.normalizedSection).join(', ')
                        : currentCase?.cumulativeSections.map(s => s.normalizedSection).join(', ') || 'N/A'}
                    </span>
                  </div>
                </div>

                {((activeDossier?.legalIssues && activeDossier.legalIssues.length > 0) || (currentCase?.inconsistencies && currentCase.inconsistencies.length > 0)) && (
                  <div className="text-[11px] text-black/80 pt-1 border-t border-neutral-200 flex items-center gap-1.5">
                    <span className="text-black font-semibold">Legal Issues & Discrepancies:</span>
                    <span className="truncate">
                      {activeDossier 
                        ? activeDossier.legalIssues.join('; ')
                        : currentCase?.inconsistencies.map(i => i.explanation).join('; ')}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="p-3 rounded-lg bg-white border border-neutral-300 flex items-center justify-between text-xs text-black/70">
            <span>No documents analyzed yet. Upload an FIR, Charge Sheet, or Judgment to draft directly in its factual context.</span>
            {onNavigateToAnalysis && (
              <button
                onClick={onNavigateToAnalysis}
                className="px-3 py-1.5 rounded-lg bg-white hover:bg-neutral-100 text-black border border-black font-medium shrink-0 ml-2"
              >
                Upload Document
              </button>
            )}
          </div>
        )}
      </div>

      {/* 3. User Prompt & Described Contents */}
      <div className="p-4 rounded-xl bg-white border border-neutral-300 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-black uppercase tracking-wide flex items-center gap-1.5">
            <Wand2 className="w-3.5 h-3.5 text-black" />
            <span>3. Describe Draft Contents, Facts & Specific Grounds</span>
          </label>
          <span className="text-[11px] text-black/70">User Prompt / Instructions</span>
        </div>

        <textarea
          rows={3}
          value={userPrompt}
          onChange={(e) => setUserPrompt(e.target.value)}
          placeholder={`Describe the specific facts, grounds, parties, or dates you want in this ${selectedType} (e.g., 'Accused arrested on 12th Aug by PS Saket. Emphasize no criminal antecedents, cooperation with IO, laptops and records already seized, and parity with co-accused granted bail')...`}
          className="w-full bg-white border border-neutral-400 rounded-lg p-3 text-xs text-black placeholder-black/50 focus:outline-none focus:border-black font-sans"
        />

        {/* Quick Ground Suggestion Chips */}
        <div className="space-y-1.5">
          <div className="text-[11px] text-black/70 flex items-center gap-1">
            <span>Quick-insert Indian legal grounds into your prompt:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PROMPT_SUGGESTION_CHIPS.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleAddChip(chip)}
                className="text-[10px] bg-white hover:bg-neutral-100 text-black px-2.5 py-1 rounded-md border border-neutral-300 hover:border-black transition-colors text-left font-sans"
              >
                + {chip.slice(0, 52)}...
              </button>
            ))}
          </div>
        </div>

        {/* Action Generation Bar */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200">
          <div className="text-xs text-black flex items-center gap-1.5">
            {!userPrompt.trim() && (
              <span className="text-black/80">
                ✍️ Enter your prompt or instructions above to describe the draft contents.
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {generationError && (
              <div
                role="alert"
                className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-800"
              >
                {generationError}
              </div>
            )}
            <button
              disabled={!canGenerate || isGenerating}
              onClick={() => handleGenerateDraft(selectedContextId !== 'none')}
              className="px-5 py-2.5 rounded-lg bg-black hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-black/40 disabled:cursor-not-allowed text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isGenerating 
                  ? "Generating Draft..." 
                  : !canGenerate
                  ? "Enter Prompt to Generate Draft"
                  : selectedContextId !== 'none' && (activeDossier || isCaseContext)
                  ? "Generate Draft (Prompt + Document Context)"
                  : "Generate Draft from Prompt"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mandatory Professional Legal Disclaimer */}
      <div className="p-3.5 rounded-lg bg-white border border-neutral-300 flex items-start gap-3 text-xs text-black/80">
        <AlertCircle className="w-4 h-4 text-black shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <span className="font-semibold text-black mr-1">Statutory Verification Notice:</span>
          All legal pleadings, memos of parties, jurisdiction clauses, statutory provisions under CrPC/BNSS/IPC/BNS, and affidavits must be vetted, verified, and settled by an enrolled Advocate before being filed before any court of law or judicial authority.
        </div>
      </div>

      {/* 4. Editable Legal Canvas (Pleading Paper) */}
      <div className="bg-white border border-black rounded-2xl p-6 sm:p-10 shadow-sm">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-black font-mono pb-2 border-b border-neutral-300">
            <span className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full inline-block ${draftContent.trim() ? 'bg-black' : 'bg-neutral-300'}`} />
              COURT PLEADING CANVAS • {selectedType.toUpperCase()}
            </span>
            <div className="flex items-center gap-3">
              {draftContent.trim() && (
                <>
                  <span>{draftContent.length} Characters • Fully Editable</span>
                  <button
                    onClick={() => setDraftContent('')}
                    className="text-black/70 hover:text-black transition-colors flex items-center gap-1"
                    title="Clear canvas"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {!draftContent.trim() ? (
            <div className="py-20 px-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-white border border-black flex items-center justify-center mx-auto text-black">
                <PenTool className="w-5 h-5 stroke-[1.8]" />
              </div>
              <div className="space-y-1.5 max-w-md mx-auto">
                <h3 className="text-sm font-display-legal font-bold text-black tracking-wide">
                  No Draft Generated Yet
                </h3>
                <p className="text-xs text-black/70 leading-relaxed font-sans">
                  The canvas starts empty. Enter your prompt or describe the contents in Step 3 above (with optional document analysis context), then click <strong className="text-black">"Generate Draft"</strong>.
                </p>
              </div>
            </div>
          ) : (
            <textarea
              rows={24}
              value={draftContent}
              onChange={(e) => setDraftContent(e.target.value)}
              className="w-full bg-white border-0 text-black text-[14px] leading-relaxed font-serif-legal focus:outline-none resize-y selection:bg-black selection:text-white font-normal"
              placeholder="Court pleading will appear here..."
            />
          )}
        </div>
      </div>
    </div>
  );
};
