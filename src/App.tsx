import React, { useState, useEffect } from 'react';
import { Sidebar, ActiveView } from './components/Sidebar';
import { Header } from './components/Header';
import { NewAnalysisView } from './components/NewAnalysisView';
import { ProcessingView } from './components/ProcessingView';
import { DossierView } from './components/DossierView';
import { CaseWorkspaceView } from './components/CaseWorkspaceView';
import { DraftingWorkspaceView } from './components/DraftingWorkspaceView';
import { LibraryView } from './components/LibraryView';
import { SettingsView } from './components/SettingsView';
import { SourceViewerModal } from './components/SourceViewerModal';
import { LegalAssistantModal } from './components/LegalAssistantModal';

import { LegalDossier, LegalCase, SourceCitation, DraftType, SupremeCourtJudgment } from './types/legal';
import { SAMPLE_DOCUMENTS } from './data/sampleDocuments';
import { PdfExtractionEngine } from './services/pdfExtractor';
import { LegalDocumentAnalyzer } from './services/legalAnalyzer';
import { MultiDocumentCaseLinker } from './services/caseLinker';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('new-analysis');
  const [currentDossier, setCurrentDossier] = useState<LegalDossier | null>(null);
  const [allDossiers, setAllDossiers] = useState<LegalDossier[]>([]);
  const [currentCase, setCurrentCase] = useState<LegalCase | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingFileName, setProcessingFileName] = useState('');
  const [pendingDossier, setPendingDossier] = useState<LegalDossier | null>(null);

  // Legal Assistant & Disclaimer Modal State
  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);

  // Source Viewer Modal State
  const [isSourceViewerOpen, setIsSourceViewerOpen] = useState(false);
  const [activeCitation, setActiveCitation] = useState<SourceCitation | null>(null);

  // Drafting State
  const [draftTypeToOpen, setDraftTypeToOpen] = useState<DraftType>('Bail Application');

  const initializeDefaultCase = async () => {
    try {
      // Find the 4 connected documents in sampleDocuments
      const linkedSamples = SAMPLE_DOCUMENTS.filter(s => s.caseGroup);
      const generatedDossiers: LegalDossier[] = [];

      for (const sample of linkedSamples) {
        const extracted = await PdfExtractionEngine.extractText(sample.name, sample.rawText, false);
        const dossier = await LegalDocumentAnalyzer.analyzeDocument(sample.name, extracted, sample.fileSize);
        generatedDossiers.push(dossier);
      }

      if (generatedDossiers.length > 0) {
        const linkedCase = MultiDocumentCaseLinker.linkDossiersToCase(generatedDossiers);
        setCurrentCase(linkedCase);
        setAllDossiers(generatedDossiers);
        // Default to the first document (Supreme Court Judgment or FIR)
        setCurrentDossier(generatedDossiers[0]);
      }
    } catch (e) {
      console.error("Failed to initialize default case:", e);
    }
  };

  // Start analysis pipeline on user upload or sample select
  const handleStartAnalysis = async (payload: {
    fileName: string;
    content?: string;
    sampleId?: string;
    forceOcr: boolean;
  }) => {
    setProcessingFileName(payload.fileName);
    setIsProcessing(true);
    setActiveView('processing');

    try {
      let dossier: LegalDossier;

      // Try server endpoint first
      try {
        const resp = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (resp.ok) {
          dossier = await resp.json();
        } else {
          throw new Error('API request unsuccessful, falling back to client engine');
        }
      } catch {
        // Deterministic fallback in client
        let textToAnalyze = payload.content || '';
        let fileSize = "190 KB";

        if (payload.sampleId) {
          const sample = SAMPLE_DOCUMENTS.find(s => s.id === payload.sampleId);
          if (sample) {
            textToAnalyze = sample.rawText;
            fileSize = sample.fileSize;
          }
        }

        const extracted = await PdfExtractionEngine.extractText(payload.fileName, textToAnalyze, payload.forceOcr);
        dossier = await LegalDocumentAnalyzer.analyzeDocument(payload.fileName, extracted, fileSize);
      }

      setPendingDossier(dossier);
    } catch (err) {
      console.error("Analysis pipeline error:", err);
      setIsProcessing(false);
      setActiveView('new-analysis');
    }
  };

  const handlePipelineComplete = () => {
    if (pendingDossier) {
      setCurrentDossier(pendingDossier);
      const updatedDossiers = [pendingDossier, ...allDossiers.filter(d => d.id !== pendingDossier.id)];
      setAllDossiers(updatedDossiers);
      // Automatically construct or augment the Case Workspace from the user's analyzed documents
      const linkedCase = MultiDocumentCaseLinker.linkDossiersToCase(updatedDossiers);
      setCurrentCase(linkedCase);
      setPendingDossier(null);
    }
    setIsProcessing(false);
    setActiveView('dossier');
  };

  // Load Full Multi-Document Case Action
  const handleLoadFullCase = async () => {
    await initializeDefaultCase();
    setActiveView('case-workspace');
  };

  // Analyze Judgment from 150 SC Library
  const handleAnalyzeJudgment = async (judgment: SupremeCourtJudgment) => {
    const rawJudgText = `IN THE SUPREME COURT OF INDIA
REPORTABLE
CIVIL / CRIMINAL JURISDICTION
CITATION: ${judgment.citation}
YEAR: ${judgment.year}

${judgment.title.toUpperCase()}
... IN THE MATTER OF

CORAM:
${judgment.bench}

JUDGMENT
1. The present proceedings involve questions of high constitutional and criminal significance.
2. Acts & Provisions Invoked: ${judgment.sections.join(', ')} of ${judgment.acts.join(', ')}.
3. Brief Facts and Background:
${judgment.summary}

4. Holding and Judicial Principle:
${judgment.holding}

Order accordingly.`;

    handleStartAnalysis({
      fileName: `${judgment.title.replace(/[^a-zA-Z0-9]/g, '_')}_${judgment.citation.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
      content: rawJudgText,
      forceOcr: false
    });
  };

  // Open Source Viewer modal with optional anchor citation
  const handleOpenSourceViewer = (citation?: SourceCitation) => {
    setActiveCitation(citation || null);
    setIsSourceViewerOpen(true);
  };

  // Open Drafting with context
  const handleDraftWithContext = (type: DraftType) => {
    setDraftTypeToOpen(type);
    setActiveView('drafting');
  };

  // Export JSON Dossier
  const handleExportJson = () => {
    if (!currentDossier) return;
    const jsonStr = JSON.stringify(currentDossier, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentDossier.fileName.replace(/\.[^/.]+$/, "")}_Dossier.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Export Text Dossier
  const handleExportText = () => {
    if (!currentDossier) return;
    const text = `========================================================
LEGAL DOSSIER: ${currentDossier.caseTitle}
========================================================
Document Type: ${currentDossier.documentType} (Confidence: ${currentDossier.classificationConfidence}%)
Case Number: ${currentDossier.caseNumber || 'N/A'}
Authority / Court: ${currentDossier.courtOrAuthority}
Bench / Presiding Officer: ${currentDossier.benchOrPresidingOfficer || 'N/A'}
Date: ${currentDossier.decisionDate}

EXECUTIVE SUMMARY:
${currentDossier.executiveSummary}

STATUTORY PROVISIONS (IPC 1860 & BNS 2023 VALIDATION):
${currentDossier.validatedSections.map(s => `* ${s.normalizedSection} [${s.status}]
  - Bail Classification: ${s.bailable ? 'Bailable' : 'Non-Bailable'}
  - Arrest Power: ${s.cognizable ? 'Cognizable' : 'Non-Cognizable'}
  - Max Punishment: ${s.punishment || 'N/A'}
  - BNS 2023 Equivalent: ${s.bnsEquivalent || 'N/A'}
  - Notes: ${s.notes}`).join('\n\n')}

PARTIES:
${currentDossier.parties.map(p => `* ${p.role}: ${p.name} (${p.details || ''})`).join('\n')}

OPERATIVE ORDER / HOLDING:
${currentDossier.decisionOrOperativeOrder}

RATIO DECIDENDI:
${currentDossier.ratioDecidendi || 'N/A'}

MISSING INFORMATION & PROCEDURAL RED FLAGS:
${currentDossier.missingInformation.map(m => `* [${m.impactLevel} IMPACT - ${m.category}] ${m.field}: ${m.description} -> Action: ${m.recommendedAction}`).join('\n')}

GROUNDED EVIDENCE CITATIONS:
${currentDossier.sourceCitations.map(c => `* Page ${c.pageNumber}: "${c.highlightText}" - ${c.snippet}`).join('\n')}
========================================================
Generated by Harvey AI - Indian Legal Document Analyzer
`;

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentDossier.fileName.replace(/\.[^/.]+$/, "")}_Summary.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const recentCasesList = allDossiers.map(d => ({
    id: d.id,
    title: d.caseTitle,
    type: d.documentType,
    date: d.decisionDate || "Recent"
  }));

  return (
    <div className="flex h-screen bg-white text-black antialiased overflow-hidden select-none">
      {/* Sidebar Navigation */}
      <Sidebar
        activeView={activeView}
        setActiveView={(v) => {
          if (!isProcessing) setActiveView(v);
        }}
        recentCases={recentCasesList}
        onSelectRecentCase={(id) => {
          const doc = allDossiers.find(d => d.id === id);
          if (doc) {
            setCurrentDossier(doc);
            setActiveView('dossier');
          }
        }}
        activeCaseCount={currentCase?.connectedDocuments.length || 0}
        onOpenLegalModal={() => setIsLegalModalOpen(true)}
      />

      {/* Main App Container */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden bg-white">
        {/* Sticky Header */}
        <Header
          currentDossier={currentDossier}
          onOpenSourceViewer={() => handleOpenSourceViewer()}
          onOpenWorkspace={() => setActiveView('case-workspace')}
          onExportJson={handleExportJson}
          onExportText={handleExportText}
          isProcessing={isProcessing}
          onOpenLegalModal={() => setIsLegalModalOpen(true)}
        />

        {/* Scrollable View Area */}
        <main className="flex-1 overflow-y-auto bg-white">
          {activeView === 'new-analysis' && (
            <NewAnalysisView
              onStartAnalysis={handleStartAnalysis}
            />
          )}

          {activeView === 'processing' && (
            <ProcessingView
              fileName={processingFileName}
              onComplete={handlePipelineComplete}
            />
          )}

          {activeView === 'dossier' && currentDossier && (
            <DossierView
              dossier={currentDossier}
              onOpenSourceViewer={handleOpenSourceViewer}
              onOpenWorkspace={() => setActiveView('case-workspace')}
              onDraftWithContext={handleDraftWithContext}
            />
          )}

          {activeView === 'dossier' && !currentDossier && (
            <div className="max-w-xl mx-auto py-24 px-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-white border border-black flex items-center justify-center mx-auto text-black shadow-sm">
                <span className="text-xl font-serif">§</span>
              </div>
              <div className="space-y-1.5">
                <h2 className="text-lg font-display-legal font-bold text-black">
                  No Legal Document Selected
                </h2>
                <p className="text-xs text-black/70 max-w-sm mx-auto leading-relaxed">
                  Upload an Indian legal document (FIR, Charge Sheet, Bail Order, Judgment, Notice, or Contract) to view its structured dossier.
                </p>
              </div>
              <button
                onClick={() => setActiveView('new-analysis')}
                className="px-4 py-2.5 rounded-lg bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-all shadow-sm"
              >
                + Start New Analysis
              </button>
            </div>
          )}

          {activeView === 'case-workspace' && (
            <CaseWorkspaceView
              currentCase={currentCase}
              dossiers={allDossiers}
              onSelectDossier={(docId) => {
                const doc = allDossiers.find(d => d.id === docId);
                if (doc) {
                  setCurrentDossier(doc);
                  setActiveView('dossier');
                }
              }}
              onDraftFromCase={() => {
                setDraftTypeToOpen('Bail Application');
                setActiveView('drafting');
              }}
              onNewAnalysis={() => setActiveView('new-analysis')}
            />
          )}

          {activeView === 'drafting' && (
            <DraftingWorkspaceView
              currentCase={currentCase}
              currentDossier={currentDossier}
              allDossiers={allDossiers}
              initialType={draftTypeToOpen}
              onNavigateToAnalysis={() => setActiveView('new-analysis')}
            />
          )}

          {activeView === 'library' && (
            <LibraryView onAnalyzeJudgment={handleAnalyzeJudgment} />
          )}

          {activeView === 'settings' && (
            <SettingsView />
          )}
        </main>
      </div>

      {/* Grounded Source Viewer Modal */}
      <SourceViewerModal
        isOpen={isSourceViewerOpen}
        onClose={() => setIsSourceViewerOpen(false)}
        dossier={currentDossier}
        activeCitation={activeCitation}
      />

      {/* Legal Assistant & Disclaimer Modal */}
      <LegalAssistantModal
        isOpen={isLegalModalOpen}
        onClose={() => setIsLegalModalOpen(false)}
        activeView={activeView}
        onSelectView={(v) => {
          if (!isProcessing) setActiveView(v);
        }}
        onResetView={() => {
          if (!isProcessing) setActiveView('new-analysis');
        }}
      />
    </div>
  );
}
