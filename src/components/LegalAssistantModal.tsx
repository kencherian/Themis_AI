import React, { useEffect } from 'react';
import { 
  X, 
  RotateCcw, 
  FileText, 
  FolderGit2, 
  PenTool, 
  BookOpen, 
  Settings, 
  ShieldAlert, 
  CheckCircle2, 
  ExternalLink,
  Info
} from 'lucide-react';
import { ScaleJusticeButton } from './ScaleJusticeButton';
import { ActiveView } from './Sidebar';

interface LegalAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  onResetView: () => void;
}

export const LegalAssistantModal: React.FC<LegalAssistantModalProps> = ({
  isOpen,
  onClose,
  activeView,
  onSelectView,
  onResetView
}) => {
  // Handle keyboard Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const viewModes: { id: ActiveView; label: string; desc: string; icon: React.ReactNode }[] = [
    {
      id: 'new-analysis',
      label: 'New Analysis Launchpad',
      desc: 'Upload legal PDFs or select archetypes',
      icon: <RotateCcw className="w-4 h-4 text-black" />
    },
    {
      id: 'dossier',
      label: 'Document Dossier',
      desc: 'Structured extraction & IPC/BNS validation',
      icon: <FileText className="w-4 h-4 text-black" />
    },
    {
      id: 'case-workspace',
      label: 'Case Workspace',
      desc: 'Multi-document chronological timeline',
      icon: <FolderGit2 className="w-4 h-4 text-black" />
    },
    {
      id: 'drafting',
      label: 'Drafting Studio',
      desc: 'Bail, Writs, Notices & Quashing Petitions',
      icon: <PenTool className="w-4 h-4 text-black" />
    },
    {
      id: 'library',
      label: 'Supreme Court Library',
      desc: '150 Landmark Judgments archive',
      icon: <BookOpen className="w-4 h-4 text-black" />
    },
    {
      id: 'settings',
      label: 'System & IPC/BNS Rules',
      desc: 'Statutory concordance & OCR engine config',
      icon: <Settings className="w-4 h-4 text-black" />
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div 
        className="relative w-full max-w-2xl bg-white rounded-2xl border border-neutral-300 shadow-2xl overflow-hidden z-10 text-black animate-in fade-in zoom-in-95 duration-150"
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
      >
        {/* Header Section with Scale Emblem */}
        <div className="p-6 border-b border-neutral-200 bg-neutral-50 flex items-start justify-between">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Dark squircle Scale of Justice emblem */}
            <ScaleJusticeButton 
              size="lg" 
              onClick={() => {}} 
              ariaLabel="Themis emblem"
              title="Themis Legal Intelligence"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 id="legal-modal-title" className="text-lg font-display-legal font-bold tracking-wider text-black">
                  Themis Legal Intelligence
                </h2>
                <span className="text-[10px] font-mono tracking-widest text-black font-semibold border border-black px-1.5 py-0.5 rounded bg-white">
                  IND
                </span>
              </div>
              <p className="text-xs text-black/70 mt-0.5">
                Statutory Jurisprudence & Multi-Document Analysis System
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-black/60 hover:text-black hover:bg-neutral-200 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Quick Actions & Reset Controls */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-black uppercase tracking-wider">
                Quick Actions & View Mode
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetView();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md bg-neutral-100 hover:bg-black hover:text-white transition-colors border border-neutral-300 hover:border-black cursor-pointer"
                title="Reset view to new document analysis"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset View to Home</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {viewModes.map((v) => {
                const isActive = activeView === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      onSelectView(v.id);
                      onClose();
                    }}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                      isActive 
                        ? 'border-black bg-neutral-100 ring-1 ring-black font-semibold' 
                        : 'border-neutral-200 hover:border-black bg-white hover:bg-neutral-50'
                    }`}
                  >
                    <div className="p-2 rounded-lg bg-neutral-100 border border-neutral-300 shrink-0">
                      {v.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-black truncate flex items-center gap-1.5">
                        <span>{v.label}</span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-black/65 line-clamp-1 mt-0.5">
                        {v.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Statutory Compliance & Regulatory Disclaimer */}
          <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-black uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4 text-black" />
              <span>Indian Legal & Regulatory Notice</span>
            </div>
            
            <p className="text-xs text-black/80 leading-relaxed">
              <strong>Themis AI</strong> is an autonomous legal intelligence and procedural verification engine built for Indian advocates, judicial clerks, law firms, and researchers. It provides automated statutory cross-referencing between the 
              <strong> Indian Penal Code (IPC 1860)</strong> and the <strong>Bharatiya Nyaya Sanhita (BNS 2023)</strong>, 
              as well as procedural verification under the <strong>BNSS 2023</strong> and <strong>BSA 2023</strong>.
            </p>

            <div className="p-3 bg-white rounded-lg border border-neutral-300 text-[11px] text-black/75 space-y-1.5">
              <div className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-black shrink-0 mt-0.5" />
                <div>
                  <strong>Advisory Disclaimer:</strong> This application is a decision-support and analysis tool. It does not constitute formal legal advice or create an advocate-client relationship. Grounded citations must be cross-verified against official court certified copies.
                </div>
              </div>
            </div>
          </div>

          {/* Core System Features */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-black uppercase tracking-wider">
              Verification Standards
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="p-3 rounded-lg border border-neutral-200 bg-white">
                <div className="font-semibold text-black flex items-center gap-1.5 mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-black" />
                  <span>Verbatim Grounding</span>
                </div>
                <p className="text-[11px] text-black/70">
                  Every dossier extraction maps directly to document page numbers and snippet citations.
                </p>
              </div>

              <div className="p-3 rounded-lg border border-neutral-200 bg-white">
                <div className="font-semibold text-black flex items-center gap-1.5 mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-black" />
                  <span>IPC ↔ BNS Concordance</span>
                </div>
                <p className="text-[11px] text-black/70">
                  Dual-statutory analysis highlighting bailable, cognizable, and compoundable status.
                </p>
              </div>

              <div className="p-3 rounded-lg border border-neutral-200 bg-white">
                <div className="font-semibold text-black flex items-center gap-1.5 mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-black" />
                  <span>Procedural Red Flags</span>
                </div>
                <p className="text-[11px] text-black/70">
                  Automated detection of missing signatures, limitation delays, and jurisdictional gaps.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-neutral-100 border-t border-neutral-200 flex items-center justify-between text-xs">
          <span className="text-black/60 font-mono text-[11px]">
            Press <kbd className="px-1.5 py-0.5 rounded bg-white border border-neutral-300 font-sans">Esc</kbd> to close
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-black hover:bg-neutral-800 text-white font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
