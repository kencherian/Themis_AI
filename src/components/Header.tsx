import React from 'react';
import {
  FileText,
  ExternalLink,
  Download,
  Share2,
  AlertCircle,
  Code,
  Eye,
  FileCheck2,
  FolderGit2
} from 'lucide-react';
import { ScaleJusticeButton } from './ScaleJusticeButton';
import { LegalDossier } from '../types/legal';

interface HeaderProps {
  currentDossier: LegalDossier | null;
  onOpenSourceViewer: () => void;
  onOpenWorkspace: () => void;
  onExportJson: () => void;
  onExportText: () => void;
  isProcessing: boolean;
  onOpenLegalModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentDossier,
  onOpenSourceViewer,
  onOpenWorkspace,
  onExportJson,
  onExportText,
  isProcessing,
  onOpenLegalModal
}) => {
  return (
    <header className="h-14 border-b border-neutral-300 bg-white px-4 sm:px-6 flex items-center justify-between shrink-0 sticky top-0 z-20 text-black">
      {/* Left: Project Title with Interactive Scale of Justice Button & Breadcrumb */}
      <div className="flex items-center gap-3 sm:gap-4 overflow-hidden">
        {/* Project Title & Scale Button container with requested display: flex; align-items: center; gap: 0.75rem */}
        <div
          className="flex items-center shrink-0"
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
        >
          <ScaleJusticeButton
            onClick={onOpenLegalModal}
            size="md"
            ariaLabel="Legal assistant menu - Reset title view and legal info"
            title="Themis Legal Intelligence - Click to view legal info and navigation menu"
          />
          <div className="flex items-center gap-1.5">
            <span className="font-display-legal font-bold text-sm tracking-wider text-black select-none">
              Themis
            </span>
            <span className="text-[10px] font-mono tracking-widest text-black font-semibold border border-black px-1.5 py-0.2 rounded bg-white select-none">
              IND
            </span>
          </div>
        </div>

        {/* Subtle vertical divider */}
        <div className="h-5 w-px bg-neutral-300 shrink-0 hidden sm:block" />

        {/* Active Document Meta & Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-medium text-black/70 overflow-hidden">
          <span className="hidden md:inline">Workspace</span>
          <span className="hidden md:inline">/</span>
        </div>
        {currentDossier ? (
          <div className="flex items-center gap-2.5 truncate">
            <span className="text-xs font-semibold text-black truncate max-w-[120px] sm:max-w-xs md:max-w-md">
              {currentDossier.caseTitle}
            </span>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white text-black border border-black shrink-0">
              {currentDossier.documentType}
            </span>
            {currentDossier.caseNumber && (
              <span className="text-[10px] text-black/70 font-mono hidden lg:inline shrink-0">
                {currentDossier.caseNumber}
              </span>
            )}
          </div>
        ) : (
          <span className="text-xs text-black/60 italic truncate">No document selected</span>
        )}
      </div>

      {/* Right: Actions & Grounded Source Controls */}
      <div className="flex items-center gap-2 shrink-0">
        {currentDossier && !isProcessing && (
          <>
            <button
              onClick={onOpenSourceViewer}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white hover:bg-neutral-100 text-black border border-black transition-colors"
              title="Inspect raw document pages and exact source grounding text citations"
            >
              <Eye className="w-3.5 h-3.5 text-black" />
              <span>View Source</span>
              <span className="text-[10px] bg-neutral-100 text-black px-1.5 py-0.2 rounded font-mono border border-neutral-300">
                {currentDossier.sourceCitations.length}
              </span>
            </button>

            <button
              onClick={onOpenWorkspace}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white hover:bg-neutral-100 text-black border border-black transition-colors"
              title="Open full connected multi-document case workspace"
            >
              <FolderGit2 className="w-3.5 h-3.5 text-black" />
              <span className="hidden md:inline">Case Workspace</span>
            </button>

            <div className="relative group">
              <button
                onClick={onExportJson}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white hover:bg-neutral-100 text-black border border-black transition-colors"
                title="Export Structured Legal JSON / Dossier"
              >
                <Code className="w-3.5 h-3.5 text-black" />
                <span>JSON</span>
              </button>
            </div>

            <button
              onClick={onExportText}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white hover:bg-neutral-100 text-black border border-black transition-colors"
              title="Download text summary"
            >
              <Download className="w-3.5 h-3.5 text-black" />
              <span className="hidden sm:inline">Dossier</span>
            </button>
          </>
        )}

        {/* Regulatory & Advisory Notice Pill */}
        <button
          type="button"
          onClick={onOpenLegalModal}
          className="flex items-center gap-1.5 text-[10px] text-black bg-white hover:bg-neutral-100 border border-neutral-300 hover:border-black px-2 py-1 rounded transition-colors cursor-pointer"
          title="View Themis Legal Advisory & Regulatory Disclaimer"
        >
          <AlertCircle className="w-3 h-3 text-black" />
          <span className="hidden lg:inline">Legal Analysis Aid • Not Advice</span>
        </button>
      </div>
    </header>
  );
};
